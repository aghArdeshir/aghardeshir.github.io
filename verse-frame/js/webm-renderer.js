(() => {
    async function decodeAudioFile(file) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) throw new Error('This browser does not support local audio decoding.');
        const context = new AudioContextClass({ sampleRate: 48_000 });
        try {
            return await context.decodeAudioData(await file.arrayBuffer());
        } finally {
            await context.close();
        }
    }

    function ebmlId(hex) {
        return Uint8Array.from(hex.match(/../g), byte => parseInt(byte, 16));
    }

    function ebmlSize(size) {
        const value = BigInt(size);
        for (let length = 1; length <= 8; length += 1) {
            if (value < (1n << BigInt(length * 7)) - 1n) {
                let encoded = value | (1n << BigInt(length * 7));
                const bytes = new Uint8Array(length);
                for (let index = length - 1; index >= 0; index -= 1) {
                    bytes[index] = Number(encoded & 0xffn);
                    encoded >>= 8n;
                }
                return bytes;
            }
        }
        throw new Error('The rendered video is too large to mux.');
    }

    function ebmlElement(id, content) {
        const payload = content instanceof Blob ? content : new Blob([content]);
        return new Blob([ebmlId(id), ebmlSize(payload.size), payload]);
    }

    function ebmlMaster(id, children) {
        return ebmlElement(id, new Blob(children));
    }

    function ebmlUIntValue(value) {
        let bytes = 1;
        while (value >= 256 ** bytes && bytes < 8) bytes += 1;
        const output = new Uint8Array(bytes);
        for (let index = bytes - 1; index >= 0; index -= 1) {
            output[index] = value & 0xff;
            value = Math.floor(value / 256);
        }
        return output;
    }

    function ebmlUInt(id, value) {
        return ebmlElement(id, ebmlUIntValue(value));
    }

    function ebmlFloat(id, value) {
        const bytes = new ArrayBuffer(8);
        new DataView(bytes).setFloat64(0, value, false);
        return ebmlElement(id, bytes);
    }

    function ebmlText(id, value) {
        return ebmlElement(id, new TextEncoder().encode(value));
    }

    function makeOpusHead(channels) {
        const header = new Uint8Array(19);
        header.set(new TextEncoder().encode('OpusHead'), 0);
        header[8] = 1;
        header[9] = channels;
        new DataView(header.buffer).setUint16(10, 312, true);
        new DataView(header.buffer).setUint32(12, 48_000, true);
        return header;
    }

    async function createWebmBlob(videoPackets, audioPackets, opusHead, width, height, duration, onProgress) {
        if (!videoPackets.length || !audioPackets.length) throw new Error('The encoders did not produce both video and audio.');
        const headerText = new TextEncoder().encode('OpusHead');
        if (opusHead.length < 19 || headerText.some((byte, index) => opusHead[index] !== byte)) {
            throw new Error('Chrome did not provide a valid Opus audio configuration.');
        }
        const opusPreSkip = opusHead[10] | (opusHead[11] << 8);
        const audioChannels = opusHead[9];
        if (audioChannels < 1 || audioChannels > 2) throw new Error('The Opus encoder returned an unsupported channel layout.');
        const info = ebmlMaster('1549A966', [
            ebmlUInt('2AD7B1', 1_000_000),
            ebmlFloat('4489', duration * 1_000),
            ebmlText('4D80', 'VerseFrame'),
            ebmlText('5741', 'VerseFrame')
        ]);
        const videoTrack = ebmlMaster('AE', [
            ebmlUInt('D7', 1),
            ebmlUInt('73C5', 1),
            ebmlUInt('83', 1),
            ebmlText('86', 'V_VP9'),
            ebmlMaster('E0', [ebmlUInt('B0', width), ebmlUInt('BA', height)])
        ]);
        const audioTrack = ebmlMaster('AE', [
            ebmlUInt('D7', 2),
            ebmlUInt('73C5', 2),
            ebmlUInt('83', 2),
            ebmlText('86', 'A_OPUS'),
            ebmlElement('63A2', opusHead),
            ebmlUInt('56AA', Math.round(opusPreSkip * 1_000_000_000 / 48_000)),
            ebmlUInt('56BB', 80_000_000),
            ebmlMaster('E1', [ebmlFloat('B5', 48_000), ebmlUInt('9F', audioChannels)])
        ]);
        const tracks = ebmlMaster('1654AE6B', [videoTrack, audioTrack]);
        const clusters = [];
        let clusterBase = null;
        let clusterBlocks = [];
        const flushCluster = () => {
            if (clusterBase === null) return;
            clusters.push(ebmlMaster('1F43B675', [
                ebmlUInt('E7', clusterBase),
                ...clusterBlocks
            ]));
        };
        let videoIndex = 0;
        let audioIndex = 0;
        let packetCount = 0;
        const totalPackets = videoPackets.length + audioPackets.length;
        while (videoIndex < videoPackets.length || audioIndex < audioPackets.length) {
            const videoPacket = videoPackets[videoIndex];
            const audioPacket = audioPackets[audioIndex];
            const useVideoPacket = audioPacket === undefined ||
                (videoPacket !== undefined && videoPacket.timestamp <= audioPacket.timestamp);
            const sourcePacket = useVideoPacket ? videoPackets[videoIndex++] : audioPackets[audioIndex++];
            const packet = {
                ...sourcePacket,
                track: useVideoPacket ? 1 : 2,
                keyFrame: useVideoPacket ? sourcePacket.keyFrame : true,
                timeMs: Math.max(0, Math.round(sourcePacket.timestamp / 1_000))
            };
            const base = Math.floor(packet.timeMs / 1_000) * 1_000;
            if (clusterBase !== base) {
                flushCluster();
                clusterBase = base;
                clusterBlocks = [];
            }
            const relativeTime = packet.timeMs - clusterBase;
            const blockHeader = new Uint8Array([
                packet.track === 1 ? 0x81 : 0x82,
                (relativeTime >> 8) & 0xff,
                relativeTime & 0xff,
                packet.keyFrame ? 0x80 : 0
            ]);
            clusterBlocks.push(ebmlElement('A3', new Blob([blockHeader, packet.data])));
            packetCount += 1;
            if (packetCount % 1_000 === 0) {
                onProgress?.(`Muxing video and audio… ${Math.floor(packetCount / totalPackets * 100)}%`);
                await new Promise(resolve => setTimeout(resolve, 0));
            }
        }
        flushCluster();
        onProgress?.('Muxing video and audio… 100%');

        const ebmlHeader = ebmlMaster('1A45DFA3', [
            ebmlUInt('4286', 1),
            ebmlUInt('42F7', 1),
            ebmlUInt('42F2', 4),
            ebmlUInt('42F3', 8),
            ebmlText('4282', 'webm'),
            ebmlUInt('4287', 4),
            ebmlUInt('4285', 2)
        ]);
        const segment = ebmlMaster('18538067', [info, tracks, ...clusters]);
        return new Blob([ebmlHeader, segment], { type: 'video/webm' });
    }

    async function encodeAudio(audioBuffer, onProgress) {
        if (typeof AudioEncoder === 'undefined' || typeof AudioData === 'undefined') {
            throw new Error('This Chrome installation does not support WebCodecs Opus audio encoding.');
        }
        if (audioBuffer.sampleRate !== 48_000) throw new Error('Audio could not be decoded at 48 kHz for Opus encoding.');
        const channels = audioBuffer.numberOfChannels;
        if (channels < 1 || channels > 2) throw new Error('Fast rendering currently supports mono or stereo audio.');
        const config = { codec: 'opus', sampleRate: 48_000, numberOfChannels: channels, bitrate: 160_000 };
        const support = await AudioEncoder.isConfigSupported(config);
        if (!support.supported) throw new Error('This Chrome installation cannot encode Opus audio with WebCodecs.');

        const packets = [];
        let opusHead = null;
        let encoderError = null;
        const encoder = new AudioEncoder({
            output: (chunk, metadata) => {
                const description = metadata && metadata.decoderConfig && metadata.decoderConfig.description;
                if (!opusHead && description) {
                    if (description instanceof ArrayBuffer) {
                        opusHead = new Uint8Array(description);
                    } else if (ArrayBuffer.isView(description)) {
                        opusHead = new Uint8Array(description.buffer, description.byteOffset, description.byteLength);
                    }
                }
                const data = new Uint8Array(chunk.byteLength);
                chunk.copyTo(data);
                packets.push({ data, timestamp: chunk.timestamp });
            },
            error: error => { encoderError = error; }
        });
        const channelData = Array.from({ length: channels }, (_, channel) => audioBuffer.getChannelData(channel));
        const framesPerChunk = 960;
        try {
            encoder.configure(support.config);
            for (let offset = 0; offset < audioBuffer.length; offset += framesPerChunk) {
                const frameCount = Math.min(framesPerChunk, audioBuffer.length - offset);
                const planarData = new Float32Array(frameCount * channels);
                for (let channel = 0; channel < channels; channel += 1) {
                    planarData.set(channelData[channel].subarray(offset, offset + frameCount), channel * frameCount);
                }
                const audioFrame = new AudioData({
                    format: 'f32-planar',
                    sampleRate: 48_000,
                    numberOfFrames: frameCount,
                    numberOfChannels: channels,
                    timestamp: Math.round(offset * 1_000_000 / 48_000),
                    data: planarData
                });
                try {
                    encoder.encode(audioFrame);
                } finally {
                    audioFrame.close();
                }
                if ((offset + frameCount) % (framesPerChunk * 20) === 0 || offset + frameCount === audioBuffer.length) {
                    await encoder.flush();
                    if (encoderError) throw encoderError;
                    const percent = Math.floor((offset + frameCount) / audioBuffer.length * 100);
                    onProgress(`Encoding audio… ${percent}%`);
                    await new Promise(resolve => setTimeout(resolve, 0));
                }
            }
            await encoder.flush();
            if (encoderError) throw encoderError;
        } finally {
            if (encoder.state !== 'closed') encoder.close();
        }
        return { packets, opusHead: opusHead || makeOpusHead(channels) };
    }

    async function encodeVideo(audioBuffer, { canvas, drawPreview, prepareFrame, onProgress }) {
        if (typeof VideoEncoder === 'undefined' || typeof VideoFrame === 'undefined') {
            throw new Error('WebCodecs is unavailable. Open this page in the latest Chrome to use fast rendering.');
        }
        const fps = 30;
        const width = canvas.width;
        const height = canvas.height;
        const configurations = [
            { codec: 'vp09.00.30.08', width, height, bitrate: 4_000_000, framerate: fps, latencyMode: 'realtime', hardwareAcceleration: 'prefer-hardware' },
            { codec: 'vp09.00.30.08', width, height, bitrate: 4_000_000, framerate: fps, latencyMode: 'realtime' }
        ];
        let config = null;
        for (const candidate of configurations) {
            const support = await VideoEncoder.isConfigSupported(candidate);
            if (support.supported) {
                config = support.config;
                break;
            }
        }
        if (!config) throw new Error('This Chrome installation cannot encode VP9 video with WebCodecs.');

        const packets = [];
        let encoderError = null;
        const encoder = new VideoEncoder({
            output: chunk => {
                const data = new Uint8Array(chunk.byteLength);
                chunk.copyTo(data);
                packets.push({ data, timestamp: chunk.timestamp, keyFrame: chunk.type === 'key' });
            },
            error: error => { encoderError = error; }
        });
        const renderCanvas = document.createElement('canvas');
        renderCanvas.width = width;
        renderCanvas.height = height;
        const totalFrames = Math.ceil(audioBuffer.duration * fps);
        const frameDuration = Math.round(1_000_000 / fps);
        try {
            encoder.configure(config);
            for (let frameIndex = 0; frameIndex < totalFrames; frameIndex += 1) {
                const timestamp = Math.round(frameIndex * 1_000_000 / fps);
                if (prepareFrame) await prepareFrame(timestamp / 1_000_000);
                drawPreview(timestamp / 1_000_000, renderCanvas);
                const frame = new VideoFrame(renderCanvas, { timestamp, duration: frameDuration });
                try {
                    encoder.encode(frame, { keyFrame: frameIndex === 0 || frameIndex % (fps * 5) === 0 });
                } finally {
                    frame.close();
                }
                if ((frameIndex + 1) % 60 === 0 || frameIndex + 1 === totalFrames) {
                    await encoder.flush();
                    if (encoderError) throw encoderError;
                }
                if ((frameIndex + 1) % 10 === 0 || frameIndex + 1 === totalFrames) {
                    if (encoderError) throw encoderError;
                    const percent = Math.floor((frameIndex + 1) / totalFrames * 100);
                    onProgress(`Encoding video frames… ${percent}%`);
                    await new Promise(resolve => setTimeout(resolve, 0));
                }
            }
        } finally {
            if (encoder.state !== 'closed') encoder.close();
        }
        if (encoderError) throw encoderError;
        return packets;
    }


    window.VerseFrameRenderer = {
decodeAudioFile,
encodeAudio,
encodeVideo,
createWebmBlob
    };
})();
