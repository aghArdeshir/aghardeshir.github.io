(() => {
    const crcTable = new Uint32Array(256);
    for (let tableIndex = 0; tableIndex < crcTable.length; tableIndex += 1) {
        let value = tableIndex;
        for (let bit = 0; bit < 8; bit += 1) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
        crcTable[tableIndex] = value >>> 0;
    }

    async function crc32(data) {
        let value = 0xffffffff;
        const isBlob = data instanceof Blob;
        const byteLength = isBlob ? data.size : data.byteLength;
        const chunkSize = 1_048_576;
        for (let offset = 0; offset < byteLength; offset += chunkSize) {
            const bytes = isBlob
                ? new Uint8Array(await data.slice(offset, offset + chunkSize).arrayBuffer())
                : data.subarray(offset, Math.min(offset + chunkSize, byteLength));
            for (const byte of bytes) value = crcTable[(value ^ byte) & 0xff] ^ (value >>> 8);
            if (offset + bytes.length < byteLength) await new Promise(resolve => setTimeout(resolve, 0));
        }
        return (value ^ 0xffffffff) >>> 0;
    }

    function zipLocalHeader(name, checksum, size) {
        const header = new Uint8Array(30 + name.length);
        const view = new DataView(header.buffer);
        view.setUint32(0, 0x04034b50, true);
        view.setUint16(4, 20, true);
        view.setUint16(10, 0, true);
        view.setUint16(12, 0x21, true);
        view.setUint32(14, checksum, true);
        view.setUint32(18, size, true);
        view.setUint32(22, size, true);
        view.setUint16(26, name.length, true);
        header.set(name, 30);
        return header;
    }

    function zipCentralHeader(name, checksum, size, localOffset) {
        const header = new Uint8Array(46 + name.length);
        const view = new DataView(header.buffer);
        view.setUint32(0, 0x02014b50, true);
        view.setUint16(4, 20, true);
        view.setUint16(6, 20, true);
        view.setUint16(12, 0, true);
        view.setUint16(14, 0x21, true);
        view.setUint32(16, checksum, true);
        view.setUint32(20, size, true);
        view.setUint32(24, size, true);
        view.setUint16(28, name.length, true);
        view.setUint32(42, localOffset, true);
        header.set(name, 46);
        return header;
    }

    async function createProgressZip(entries) {
        const localParts = [];
        const centralParts = [];
        let localOffset = 0;
        for (const entry of entries) {
            const name = new TextEncoder().encode(entry.name);
            const data = entry.data;
            const dataSize = data instanceof Blob ? data.size : data.byteLength;
            if (dataSize > 0xffffffff || localOffset + 30 + name.length + dataSize > 0xffffffff) {
                throw new Error('This project is too large for a standard ZIP file.');
            }
            const checksum = await crc32(data);
            const localHeader = zipLocalHeader(name, checksum, dataSize);
            localParts.push(localHeader, data);
            centralParts.push(zipCentralHeader(name, checksum, dataSize, localOffset));
            localOffset += localHeader.length + dataSize;
        }

        const centralSize = centralParts.reduce((total, part) => total + part.length, 0);
        if (entries.length > 0xffff || localOffset + centralSize > 0xffffffff) {
            throw new Error('This project is too large for a standard ZIP file.');
        }
        const end = new Uint8Array(22);
        const view = new DataView(end.buffer);
        view.setUint32(0, 0x06054b50, true);
        view.setUint16(8, entries.length, true);
        view.setUint16(10, entries.length, true);
        view.setUint32(12, centralSize, true);
        view.setUint32(16, localOffset, true);
        return new Blob([...localParts, ...centralParts, end], { type: 'application/zip' });
    }

    async function readProgressZip(file) {
        const bytes = new Uint8Array(await file.arrayBuffer());
        const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
        const minDirectoryEnd = Math.max(0, bytes.length - 65_557);
        let endOffset = -1;
        for (let offset = bytes.length - 22; offset >= minDirectoryEnd; offset -= 1) {
            if (view.getUint32(offset, true) === 0x06054b50) {
                endOffset = offset;
                break;
            }
        }
        if (endOffset < 0) throw new Error('This is not a valid progress ZIP.');
        const entryCount = view.getUint16(endOffset + 10, true);
        const centralSize = view.getUint32(endOffset + 12, true);
        const centralOffset = view.getUint32(endOffset + 16, true);
        if (view.getUint16(endOffset + 4, true) !== 0 || view.getUint16(endOffset + 6, true) !== 0 ||
            view.getUint16(endOffset + 8, true) !== entryCount ||
            centralOffset + centralSize > endOffset) {
            throw new Error('The ZIP directory is invalid or uses an unsupported ZIP format.');
        }

        const files = new Map();
        const decoder = new TextDecoder();
        let position = centralOffset;
        for (let index = 0; index < entryCount; index += 1) {
            if (position + 46 > bytes.length || view.getUint32(position, true) !== 0x02014b50) {
                throw new Error('The ZIP directory contains an invalid entry.');
            }
            const flags = view.getUint16(position + 8, true);
            const method = view.getUint16(position + 10, true);
            const checksum = view.getUint32(position + 16, true);
            const compressedSize = view.getUint32(position + 20, true);
            const uncompressedSize = view.getUint32(position + 24, true);
            const nameLength = view.getUint16(position + 28, true);
            const extraLength = view.getUint16(position + 30, true);
            const commentLength = view.getUint16(position + 32, true);
            const localOffset = view.getUint32(position + 42, true);
            const nameStart = position + 46;
            const nameEnd = nameStart + nameLength;
            if (nameEnd + extraLength + commentLength > bytes.length) throw new Error('The ZIP directory entry is truncated.');
            const name = decoder.decode(bytes.subarray(nameStart, nameEnd));
            position = nameEnd + extraLength + commentLength;
            if (!['project.json', 'music.bin', 'background.bin'].includes(name)) continue;
            if (files.has(name)) throw new Error(`The ZIP contains duplicate ${name} files.`);
            if ((flags & 1) !== 0 || (flags & 8) !== 0 || method !== 0 || compressedSize !== uncompressedSize) {
                throw new Error('Import a progress ZIP created by VerseFrame; compressed ZIP entries are not supported.');
            }
            if (localOffset + 30 > bytes.length || view.getUint32(localOffset, true) !== 0x04034b50) {
                throw new Error(`The ${name} file header is invalid.`);
            }
            const localNameLength = view.getUint16(localOffset + 26, true);
            const localExtraLength = view.getUint16(localOffset + 28, true);
            const dataStart = localOffset + 30 + localNameLength + localExtraLength;
            const dataEnd = dataStart + compressedSize;
            if (dataEnd > bytes.length) throw new Error(`The ${name} file is truncated.`);
            const data = bytes.slice(dataStart, dataEnd);
            if (await crc32(data) !== checksum) throw new Error(`The ${name} file failed its ZIP checksum.`);
            files.set(name, data);
        }
        if (!files.has('project.json')) throw new Error('This ZIP does not contain a VerseFrame project.');
        return files;
    }

    function validateProgressProject(project, files) {
        const positions = ['bottom-right', 'bottom-left', 'top-right', 'top-left'];
        if (!project || project.app !== 'VerseFrame' || project.version !== 1 ||
            !Array.isArray(project.lyrics) || typeof project.cornerText !== 'string' ||
            !positions.includes(project.cornerPosition)) {
            throw new Error('The progress ZIP contains an unsupported or invalid project file.');
        }
        if (!project.lyrics.every(line => line && typeof line.start === 'string' &&
            typeof line.end === 'string' && typeof line.text === 'string')) {
            throw new Error('The progress ZIP contains invalid lyric entries.');
        }
        for (const [metadata, expectedEntry] of [[project.music, 'music.bin'], [project.background, 'background.bin']]) {
            if (metadata !== null && (!metadata || metadata.entry !== expectedEntry ||
                typeof metadata.name !== 'string' || typeof metadata.type !== 'string' ||
                !files.has(expectedEntry))) {
                throw new Error(`The progress ZIP is missing its ${expectedEntry} media file.`);
            }
        }
        if (project.currentTime !== undefined && (!Number.isFinite(project.currentTime) || project.currentTime < 0)) {
            throw new Error('The progress ZIP contains an invalid playback position.');
        }
        if (project.volume !== undefined && (!Number.isFinite(project.volume) || project.volume < 0 || project.volume > 1)) {
            throw new Error('The progress ZIP contains an invalid volume setting.');
        }
        if (project.playbackRate !== undefined && (!Number.isFinite(project.playbackRate) || project.playbackRate <= 0)) {
            throw new Error('The progress ZIP contains an invalid playback speed.');
        }
        if (project.muted !== undefined && typeof project.muted !== 'boolean') {
            throw new Error('The progress ZIP contains an invalid mute setting.');
        }
        return project;
    }


    window.VerseFrameProjectZip = {
        createProgressZip,
        readProgressZip,
        validateProgressProject
    };
})();
