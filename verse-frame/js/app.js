        (() => {
            const fileInput = document.getElementById('music-file');
            const audio = document.getElementById('audio-player');
            const uploadStatus = document.getElementById('upload-status');
            const lyricsList = document.getElementById('lyrics-list');
            const canvas = document.getElementById('preview');
            const ctx = canvas.getContext('2d');
            const currentTime = document.getElementById('current-time');
            const currentSeconds = document.getElementById('current-seconds');
            const cornerText = document.getElementById('corner-text');
            const cornerPosition = document.getElementById('corner-position');
            const backgroundFile = document.getElementById('background-file');
            const backgroundStatus = document.getElementById('background-status');
            const shortcutDialog = document.getElementById('shortcut-dialog');
            const seekSlider = document.getElementById('seek-slider');
            const seekCurrentTime = document.getElementById('seek-current-time');
            const seekCurrentSeconds = document.getElementById('seek-current-seconds');
            const seekDuration = document.getElementById('seek-duration');
            const playbackDock = document.getElementById('playback-dock');
            const playerTrackTitle = document.getElementById('player-track-title');
            const floatingPreview = document.getElementById('floating-preview');
            const floatingPreviewCanvas = document.getElementById('floating-preview-canvas');
            const mainPreviewWrap = document.querySelector('.preview-wrap');
            const exportButton = document.getElementById('export-video');
            const exportStatus = document.getElementById('export-status');
            const renderResult = document.getElementById('render-result');
            const videoDownload = document.getElementById('video-download');
            const progressFile = document.getElementById('progress-file');
            const saveProgressButton = document.getElementById('save-progress');
            const importProgressButton = document.getElementById('import-progress');
            const toast = document.getElementById('toast');
            let audioUrl = null;
            let musicFile = null;
            let backgroundUrl = null;
            let backgroundImage = null;
            let backgroundVideo = null;
            let backgroundVideoPlaybackBlocked = false;
            let backgroundAsset = null;
            let backgroundLoadPromise = Promise.resolve();
            let exportSnapshot = null;
            let renderUrls = [];
            let isRendering = false;
            let isProjectBusy = false;
            let toastTimer = null;
            let lyricErrorId = 0;
            let mainPreviewIsVisible = true;
            let isAutofillRunning = false;

            function formatTime(seconds) {
                if (!Number.isFinite(seconds)) return '00:00.0';
                const minutes = Math.floor(seconds / 60);
                const remainder = (seconds % 60).toFixed(1).padStart(4, '0');
                return `${String(minutes).padStart(2, '0')}:${remainder}`;
            }

            function makeLyricRow(start = '', end = '', text = '', insertAfter = null) {
                const row = document.createElement('div');
                row.className = 'lyric-row';

                const fields = [
                    { label: 'Start (s)', type: 'number', value: start, min: '0', step: '0.5', className: 'lyric-start' },
                    { label: 'End (s)', type: 'number', value: end, min: '0', step: '0.5', className: 'lyric-end' },
                    { label: 'Lyric', type: 'text', value: text, placeholder: 'Type a line…', className: 'lyric-text' }
                ];
                for (const field of fields) {
                    const wrapper = document.createElement('div');
                    const label = document.createElement('label');
                    const input = document.createElement('input');
                    label.textContent = field.label;
                    input.type = field.type;
                    input.value = field.value;
                    input.className = field.className;
                    if (field.min) input.min = field.min;
                    if (field.step) input.step = field.step;
                    if (field.placeholder) input.placeholder = field.placeholder;
                    input.addEventListener('input', () => {
                        if (input.classList.contains('lyric-end')) alignNextLyricStart(row);
                        if (input.classList.contains('lyric-start')) alignPreviousLyricEnd(row);
                        updateLyricValidation();
                        drawPreview();
                    });
                    wrapper.append(label, input);
                    row.append(wrapper);
                }

                const controls = document.createElement('div');
                controls.className = 'lyric-row-controls';
                const insert = document.createElement('button');
                insert.type = 'button';
                insert.className = 'insert-row';
                insert.setAttribute('aria-label', 'Insert a lyric line after this one');
                insert.title = 'Insert a lyric line after this one';
                insert.textContent = '+ After';
                insert.addEventListener('click', () => {
                    const previousEnd = row.querySelector('.lyric-end').value.trim();
                    const insertedRow = makeLyricRow(previousEnd, '', '', row);
                    insertedRow.querySelector('.lyric-start').focus();
                });

                const remove = document.createElement('button');
                remove.type = 'button';
                remove.className = 'remove-row';
                remove.setAttribute('aria-label', 'Remove lyric line');
                remove.title = 'Remove line';
                remove.textContent = '×';
                remove.addEventListener('click', () => {
                    row.remove();
                    updateEmptyState();
                    drawPreview();
                });
                controls.append(insert, remove);
                row.append(controls);
                const duration = document.createElement('p');
                duration.className = 'lyric-duration';
                duration.hidden = true;
                row.append(duration);
                const error = document.createElement('p');
                error.className = 'lyric-time-error';
                error.id = `lyric-time-error-${++lyricErrorId}`;
                error.hidden = true;
                error.setAttribute('role', 'status');
                error.setAttribute('aria-live', 'polite');
                for (const input of row.querySelectorAll('.lyric-start, .lyric-end')) {
                    input.setAttribute('aria-describedby', error.id);
                }
                row.append(error);
                if (insertAfter) insertAfter.after(row);
                else lyricsList.append(row);
                updateEmptyState();
                updateLyricValidation();
                return row;
            }

            function updateEmptyState() {
                const existing = lyricsList.querySelector('.empty-state');
                const hasRows = Boolean(lyricsList.querySelector('.lyric-row'));
                if (hasRows && existing) existing.remove();
                if (!hasRows && !existing) {
                    const empty = document.createElement('div');
                    empty.className = 'empty-state';
                    empty.textContent = 'No lyric lines yet. Add one to get started.';
                    lyricsList.append(empty);
                }
            }

            function getLyricValues() {
                return [...lyricsList.querySelectorAll('.lyric-row')].map(row => ({
                    start: row.querySelector('.lyric-start').value,
                    end: row.querySelector('.lyric-end').value,
                    text: row.querySelector('.lyric-text').value
                }));
            }

            function updateLyricValidation() {
                for (const row of lyricsList.querySelectorAll('.lyric-row')) {
                    const startInput = row.querySelector('.lyric-start');
                    const endInput = row.querySelector('.lyric-end');
                    const error = row.querySelector('.lyric-time-error');
                    const hasText = row.querySelector('.lyric-text').value.trim().length > 0;
                    const startRaw = startInput.value.trim();
                    const endRaw = endInput.value.trim();
                    const start = Number(startRaw);
                    const end = Number(endRaw);
                    const valid = startRaw !== '' && endRaw !== '' &&
                        Number.isFinite(start) && Number.isFinite(end) && start >= 0 && end > start;
                    const invalid = hasText && !valid;
                    const duration = row.querySelector('.lyric-duration');
                    startInput.toggleAttribute('aria-invalid', invalid);
                    endInput.toggleAttribute('aria-invalid', invalid);
                    duration.hidden = !valid;
                    const durationSeconds = end - start;
                    const displayedDuration = Number.isInteger(durationSeconds) ? durationSeconds : durationSeconds.toFixed(1);
                    duration.textContent = valid ? `Duration: ${displayedDuration} seconds` : '';
                    error.hidden = !invalid;
                    error.textContent = invalid ? 'Enter a valid start and end time; the end time must be after the start.' : '';
                }
            }

            function alignNextLyricStart(row) {
                const endInput = row.querySelector('.lyric-end');
                const endRaw = endInput.value.trim();
                const end = Number(endRaw);
                if (!endRaw || !Number.isFinite(end) || end < 0) return;

                const rows = [...lyricsList.querySelectorAll('.lyric-row')];
                const nextRow = rows[rows.indexOf(row) + 1];
                if (!nextRow) return;
                const nextStart = nextRow.querySelector('.lyric-start');
                const nextRaw = nextStart.value.trim();
                if (!nextRaw || !Number.isFinite(Number(nextRaw)) || Number(nextRaw) < end) {
                    nextStart.value = endRaw;
                }
            }

            function alignPreviousLyricEnd(row) {
                const startInput = row.querySelector('.lyric-start');
                const startRaw = startInput.value.trim();
                const start = Number(startRaw);
                if (!startRaw || !Number.isFinite(start) || start < 0) return;

                const rows = [...lyricsList.querySelectorAll('.lyric-row')];
                const previousRow = rows[rows.indexOf(row) - 1];
                if (!previousRow) return;
                const previousEnd = previousRow.querySelector('.lyric-end');
                const previousEndValue = previousEnd.value.trim();
                if (previousEndValue && Number.isFinite(Number(previousEndValue)) && Number(previousEndValue) > start) {
                    previousEnd.value = startRaw;
                }
            }

            function readLyrics() {
                return getLyricValues().filter(line => line.start.trim() !== '' && line.end.trim() !== '')
                    .map(line => ({
                        start: Number(line.start),
                        end: Number(line.end),
                        text: line.text.trim()
                    }))
                    .filter(line => line.text && Number.isFinite(line.start) && Number.isFinite(line.end) &&
                        line.start >= 0 && line.end > line.start);
            }

            function detectVoiceSections(audioBuffer) {
                const frameDuration = 0.02;
                const frameSize = Math.max(1, Math.round(audioBuffer.sampleRate * frameDuration));
                const frameCount = Math.ceil(audioBuffer.length / frameSize);
                const channelData = Array.from({ length: audioBuffer.numberOfChannels }, (_, channel) =>
                    audioBuffer.getChannelData(channel)
                );
                const levels = new Float64Array(frameCount);

                for (let frame = 0; frame < frameCount; frame += 1) {
                    const start = frame * frameSize;
                    const end = Math.min(start + frameSize, audioBuffer.length);
                    let sumSquares = 0;
                    let sampleCount = 0;
                    for (const channel of channelData) {
                        for (let index = start; index < end; index += 1) {
                            sumSquares += channel[index] * channel[index];
                            sampleCount += 1;
                        }
                    }
                    levels[frame] = sampleCount ? Math.sqrt(sumSquares / sampleCount) : 0;
                }

                const sortedLevels = [...levels].sort((a, b) => a - b);
                const peakLevel = sortedLevels[sortedLevels.length - 1] || 0;
                if (peakLevel < 0.00005) return [];

                const noiseLevel = sortedLevels[Math.floor((sortedLevels.length - 1) * 0.1)];
                const threshold = Math.min(peakLevel * 0.8, Math.max(noiseLevel * 3.2, peakLevel * 0.012));
                const regions = [];
                let regionStart = -1;
                for (let frame = 0; frame <= frameCount; frame += 1) {
                    const active = frame < frameCount && levels[frame] >= threshold;
                    if (active && regionStart < 0) regionStart = frame;
                    if (!active && regionStart >= 0) {
                        regions.push({ start: regionStart, end: frame });
                        regionStart = -1;
                    }
                }

                const mergeGapFrames = Math.ceil(0.18 / frameDuration);
                const minimumVoiceFrames = Math.ceil(0.12 / frameDuration);
                const mergedRegions = [];
                for (const region of regions) {
                    const previous = mergedRegions[mergedRegions.length - 1];
                    if (previous && region.start - previous.end <= mergeGapFrames) {
                        previous.end = region.end;
                    } else {
                        mergedRegions.push({ ...region });
                    }
                }

                return mergedRegions
                    .filter(region => region.end - region.start >= minimumVoiceFrames)
                    .map(region => ({
                        start: region.start * frameDuration,
                        end: Math.min(region.end * frameDuration, audioBuffer.duration)
                    }));
            }

            function createAutofillWindows(voiceSections, duration) {
                return voiceSections.map((section, index) => ({
                    start: section.start,
                    end: voiceSections[index + 1]?.start ?? duration
                })).filter(window => window.end > window.start);
            }

            function mapAutofillWindows(windows, lyricCount) {
                if (windows.length === lyricCount) return windows;
                if (windows.length > lyricCount) {
                    return Array.from({ length: lyricCount }, (_, index) => {
                        const first = Math.floor(index * windows.length / lyricCount);
                        const afterLast = Math.floor((index + 1) * windows.length / lyricCount);
                        return { start: windows[first].start, end: windows[afterLast - 1].end };
                    });
                }

                const rowsPerWindow = windows.map(() => 1);
                for (let remaining = lyricCount - windows.length; remaining > 0; remaining -= 1) {
                    let longestWindow = 0;
                    for (let index = 1; index < windows.length; index += 1) {
                        const currentLength = (windows[index].end - windows[index].start) / rowsPerWindow[index];
                        const longestLength = (windows[longestWindow].end - windows[longestWindow].start) /
                            rowsPerWindow[longestWindow];
                        if (currentLength > longestLength) longestWindow = index;
                    }
                    rowsPerWindow[longestWindow] += 1;
                }

                return windows.flatMap((window, index) => {
                    const rowCount = rowsPerWindow[index];
                    const rowDuration = (window.end - window.start) / rowCount;
                    return Array.from({ length: rowCount }, (_, row) => ({
                        start: window.start + row * rowDuration,
                        end: window.start + (row + 1) * rowDuration
                    }));
                });
            }

            window.autofillLyrics = async function autofillLyrics() {
                if (isAutofillRunning) throw new Error('Autofill is already analyzing the audio.');
                if (!musicFile) throw new Error('Upload an audio file before running autofillLyrics().');

                isAutofillRunning = true;
                try {
                    const sourceFile = musicFile;
                    const audioBuffer = await VerseFrameRenderer.decodeAudioFile(sourceFile);
                    if (sourceFile !== musicFile) throw new Error('The uploaded audio changed during analysis. Run autofillLyrics() again.');

                    const windows = createAutofillWindows(detectVoiceSections(audioBuffer), audioBuffer.duration);
                    if (!windows.length) throw new Error('No sustained audio sections were detected; no lyric times were changed.');
                    console.info('Autofill is experimental and energy-based; loud instrumental audio may be misclassified as vocals.');

                    let rows = [...lyricsList.querySelectorAll('.lyric-row')];
                    const hasLyrics = rows.some(row => row.querySelector('.lyric-text').value.trim());
                    if (!hasLyrics) {
                        while (rows.length < windows.length) {
                            rows.push(makeLyricRow());
                        }
                        while (rows.length > windows.length) {
                            rows.pop().remove();
                        }
                        rows = [...lyricsList.querySelectorAll('.lyric-row')];
                    } else if (rows.length !== windows.length) {
                        console.warn(
                            `Autofill found ${windows.length} vocal sections for ${rows.length} lyric rows; it will group or split timings to fit.`
                        );
                    }

                    const timings = mapAutofillWindows(windows, rows.length);
                    const formatSeconds = value => String(Number(value.toFixed(2)));
                    rows.forEach((row, index) => {
                        row.querySelector('.lyric-start').value = formatSeconds(timings[index].start);
                        row.querySelector('.lyric-end').value = formatSeconds(timings[index].end);
                    });
                    updateEmptyState();
                    updateLyricValidation();
                    drawPreview();

                    const result = {
                        detectedSections: windows.length,
                        timedRows: rows.length,
                        timings: timings.map(({ start, end }) => ({
                            start: Number(formatSeconds(start)),
                            end: Number(formatSeconds(end))
                        }))
                    };
                    console.info(`Autofill assigned timings to ${rows.length} lyric rows.`);
                    return result;
                } finally {
                    isAutofillRunning = false;
                }
            };

            function updateActiveLyricRows(time) {
                const isPlaying = !audio.paused && !audio.ended;
                for (const row of lyricsList.querySelectorAll('.lyric-row')) {
                    const start = Number(row.querySelector('.lyric-start').value);
                    const end = Number(row.querySelector('.lyric-end').value);
                    const hasText = row.querySelector('.lyric-text').value.trim().length > 0;
                    const isActive = isPlaying && hasText && Number.isFinite(start) && Number.isFinite(end) &&
                        start >= 0 && end > start && time >= start && time < end;
                    row.classList.toggle('is-active', isActive);
                }
            }

            function getTextDirection(text) {
                return /[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufefc]/i.test(text) ? 'rtl' : 'ltr';
            }

            function wrapText(text, maxWidth, font, drawingContext = ctx) {
                drawingContext.font = font;
                drawingContext.direction = getTextDirection(text);
                const words = text.split(/\s+/);
                const lines = [];
                let line = '';
                for (const word of words) {
                    const candidate = line ? `${line} ${word}` : word;
                    if (line && drawingContext.measureText(candidate).width > maxWidth) {
                        lines.push(line);
                        line = word;
                    } else {
                        line = candidate;
                    }
                }
                if (line) lines.push(line);
                return lines;
            }

            function drawTextBacking(drawingContext, x, y, width, height, radius) {
                drawingContext.fillStyle = 'rgba(0, 0, 0, .72)';
                drawingContext.beginPath();
                drawingContext.roundRect(x, y, width, height, radius);
                drawingContext.fill();
            }

            function drawPreview(time = audio.currentTime || 0, targetCanvas = canvas) {
                const drawingContext = targetCanvas === canvas ? ctx : targetCanvas.getContext('2d');
                const width = targetCanvas.width;
                const height = targetCanvas.height;
                const image = exportSnapshot ? exportSnapshot.backgroundImage : backgroundImage;
                const video = exportSnapshot ? exportSnapshot.backgroundVideo : backgroundVideo;
                if (!exportSnapshot && video) syncBackgroundVideo(time);
                const media = video && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA
                    ? video
                    : image && image.complete && image.naturalWidth ? image : null;
                const mediaWidth = media ? (media === video ? video.videoWidth : media.naturalWidth) : 0;
                const mediaHeight = media ? (media === video ? video.videoHeight : media.naturalHeight) : 0;
                if (media && mediaWidth && mediaHeight) {
                    drawingContext.fillStyle = '#090a0d';
                    drawingContext.fillRect(0, 0, width, height);
                    const scale = Math.min(width / mediaWidth, height / mediaHeight);
                    const imageWidth = mediaWidth * scale;
                    const imageHeight = mediaHeight * scale;
                    drawingContext.drawImage(media, (width - imageWidth) / 2, (height - imageHeight) / 2, imageWidth, imageHeight);
                    drawingContext.fillStyle = 'rgba(5, 6, 10, .38)';
                    drawingContext.fillRect(0, 0, width, height);
                } else {
                    const gradient = drawingContext.createLinearGradient(0, 0, width, height);
                    gradient.addColorStop(0, '#1d2130');
                    gradient.addColorStop(.52, '#11131a');
                    gradient.addColorStop(1, '#281e2a');
                    drawingContext.fillStyle = gradient;
                    drawingContext.fillRect(0, 0, width, height);

                    drawingContext.fillStyle = 'rgba(196, 242, 103, 0.08)';
                    drawingContext.beginPath();
                    drawingContext.arc(width * .78, height * .32, height * .3, 0, Math.PI * 2);
                    drawingContext.fill();
                }

                const lyrics = exportSnapshot ? exportSnapshot.lyrics : readLyrics();
                const activeLines = lyrics.filter(line => time >= line.start && time < line.end);
                if (activeLines.length) {
                    const font = '700 58px system-ui, sans-serif';
                    const lines = activeLines.flatMap(line => wrapText(line.text, width * .78, font, drawingContext));
                    const lineHeight = 76;
                    drawingContext.font = font;
                    const boxWidth = Math.min(width * .9, Math.max(...lines.map(line => {
                        drawingContext.direction = getTextDirection(line);
                        return drawingContext.measureText(line).width;
                    })) + 48);
                    const boxHeight = lines.length * lineHeight + 28;
                    drawTextBacking(drawingContext, (width - boxWidth) / 2, (height - boxHeight) / 2, boxWidth, boxHeight, 14);
                    const startY = height / 2 - ((lines.length - 1) * lineHeight) / 2;
                    drawingContext.textAlign = 'center';
                    drawingContext.textBaseline = 'middle';
                    drawingContext.font = font;
                    drawingContext.shadowColor = 'rgba(0, 0, 0, .55)';
                    drawingContext.shadowBlur = 18;
                    drawingContext.fillStyle = '#fffef9';
                    lines.forEach((line, index) => {
                        drawingContext.direction = getTextDirection(line);
                        drawingContext.fillText(line, width / 2, startY + index * lineHeight, width * .82);
                    });
                    drawingContext.shadowBlur = 0;
                } else {
                    drawingContext.textAlign = 'center';
                    drawingContext.textBaseline = 'middle';
                    drawingContext.font = '600 27px system-ui, sans-serif';
                    drawingContext.fillStyle = 'rgba(255,255,255,.32)';
                    if (!audio.src) drawingContext.fillText('Your video preview', width / 2, height / 2);
                }

                const text = exportSnapshot ? exportSnapshot.cornerText : cornerText.value.trim();
                const position = exportSnapshot ? exportSnapshot.position : cornerPosition.value;
                if (text) {
                    const margin = 36;
                    const isLeft = position.endsWith('left');
                    const isTop = position.startsWith('top');
                    drawingContext.textAlign = isLeft ? 'left' : 'right';
                    drawingContext.textBaseline = isTop ? 'top' : 'bottom';
                    drawingContext.font = '600 23px system-ui, sans-serif';
                    const cornerLines = text.split('\n').flatMap(line => wrapText(line, width * .45, '600 23px system-ui, sans-serif', drawingContext));
                    const lineHeight = 30;
                    const padding = 12;
                    const cornerWidth = Math.min(width * .5, Math.max(...cornerLines.map(line => {
                        drawingContext.direction = getTextDirection(line);
                        return drawingContext.measureText(line).width;
                    })) + padding * 2);
                    const cornerHeight = cornerLines.length * lineHeight + padding * 2;
                    const cornerX = isLeft ? margin - padding : width - margin - cornerWidth;
                    const cornerY = isTop ? margin - padding : height - margin - cornerHeight;
                    drawTextBacking(drawingContext, cornerX, cornerY, cornerWidth, cornerHeight, 9);
                    drawingContext.fillStyle = 'rgba(255,255,255,.9)';
                    drawingContext.shadowColor = 'rgba(0,0,0,.7)';
                    drawingContext.shadowBlur = 8;
                    cornerLines.forEach((line, index) => {
                        const x = isLeft ? cornerX + padding : cornerX + cornerWidth - padding;
                        const y = isTop
                            ? cornerY + padding + index * lineHeight
                            : cornerY + cornerHeight - padding - (cornerLines.length - 1 - index) * lineHeight;
                        drawingContext.direction = getTextDirection(line);
                        drawingContext.fillText(line, x, y, width * .45);
                    });
                    drawingContext.shadowBlur = 0;
                }

                if (targetCanvas === canvas) {
                    currentTime.textContent = formatTime(time);
                    currentSeconds.textContent = `${Math.floor(Math.max(0, time))}s`;
                    if (!exportSnapshot) updateActiveLyricRows(time);
                }
            }

            function updateSeekControls() {
                const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
                seekSlider.max = String(duration);
                seekSlider.value = String(Math.min(audio.currentTime || 0, duration));
                seekSlider.disabled = !duration;
                const elapsedSeconds = Math.floor(Math.max(0, audio.currentTime || 0));
                seekCurrentTime.textContent = formatTime(audio.currentTime || 0);
                seekCurrentSeconds.textContent = `${elapsedSeconds}s`;
                seekDuration.textContent = formatTime(duration);
                for (const id of ['play-pause', 'seek-back', 'seek-forward']) {
                    document.getElementById(id).disabled = !duration;
                }
            }

            function setExportMessage(message, type = '') {
                exportStatus.textContent = message;
                exportStatus.className = `export-status${type ? ` ${type}` : ''}`;
            }

            async function saveProgress() {
                if (isProjectBusy || isRendering) return;
                isProjectBusy = true;
                saveProgressButton.disabled = true;
                importProgressButton.disabled = true;
                exportButton.disabled = true;
                showToast('Preparing your progress ZIP…');
                try {
                    await downloadProgressZip();
                    showToast('Progress ZIP saved. You can import it later to continue.');
                } catch (error) {
                    showToast(error instanceof Error ? `Could not save progress: ${error.message}` : 'Could not save progress.', 'error');
                } finally {
                    isProjectBusy = false;
                    saveProgressButton.disabled = false;
                    importProgressButton.disabled = false;
                    exportButton.disabled = !musicFile;
                }
            }

            async function downloadProgressZip() {
                const savedMusic = musicFile;
                const savedBackground = backgroundAsset;
                const project = {
                    app: 'VerseFrame',
                    version: 1,
                    lyrics: getLyricValues(),
                    cornerText: cornerText.value,
                    cornerPosition: cornerPosition.value,
                    currentTime: Number.isFinite(audio.currentTime) ? audio.currentTime : 0,
                    volume: audio.volume,
                    playbackRate: audio.playbackRate,
                    muted: audio.muted,
                    music: savedMusic ? {
                        entry: 'music.bin',
                        name: savedMusic.name,
                        type: savedMusic.type || 'application/octet-stream',
                        lastModified: savedMusic.lastModified
                    } : null,
                    background: savedBackground ? {
                        entry: 'background.bin',
                        name: savedBackground.name,
                        type: savedBackground.type || 'application/octet-stream',
                        lastModified: savedBackground.lastModified
                    } : null
                };
                const entries = [{
                    name: 'project.json',
                    data: new TextEncoder().encode(JSON.stringify(project, null, 2))
                }];
                if (savedMusic) entries.push({ name: 'music.bin', data: new Uint8Array(await savedMusic.arrayBuffer()) });
                if (savedBackground) entries.push({ name: 'background.bin', data: new Uint8Array(await savedBackground.arrayBuffer()) });
                const archive = await VerseFrameProjectZip.createProgressZip(entries);
                const url = URL.createObjectURL(archive);
                const link = document.createElement('a');
                link.href = url;
                link.download = makeProgressFilename(savedMusic);
                document.body.append(link);
                link.click();
                link.remove();
                setTimeout(() => URL.revokeObjectURL(url), 60_000);
            }

            function makeOutputBasename(file) {
                if (!file) return 'verseframe-progress';
                const extensionIndex = file.name.lastIndexOf('.');
                const songName = extensionIndex > 0 ? file.name.slice(0, extensionIndex) : file.name;
                const safeName = songName.replace(/[<>:"\/\\|?*\u0000-\u001f]/g, '-').replace(/[. ]+$/g, '').trim();
                return `${safeName || 'verseframe'}-progress`;
            }

            function makeProgressFilename(file) {
                return `${makeOutputBasename(file)}.zip`;
            }

            function makeVideoFilename(file) {
                return `${makeOutputBasename(file)}.webm`;
            }

            function setImportedFileInput(input, file) {
                const transfer = new DataTransfer();
                transfer.items.add(file);
                input.files = transfer.files;
            }

            async function importProgress(file) {
                if (isProjectBusy || isRendering) return;
                isProjectBusy = true;
                saveProgressButton.disabled = true;
                importProgressButton.disabled = true;
                exportButton.disabled = true;
                showToast('Importing your progress…');
                try {
                    const files = await VerseFrameProjectZip.readProgressZip(file);
                    const project = VerseFrameProjectZip.validateProgressProject(
                        JSON.parse(new TextDecoder().decode(files.get('project.json'))),
                        files
                    );
                    const importedMusic = project.music
                        ? new File([files.get('music.bin')], project.music.name, { type: project.music.type, lastModified: project.music.lastModified })
                        : null;
                    const importedBackground = project.background
                        ? new File([files.get('background.bin')], project.background.name, { type: project.background.type, lastModified: project.background.lastModified })
                        : null;

                    clearRenderResults();
                    fileInput.value = '';
                    backgroundFile.value = '';
                    lyricsList.replaceChildren();
                    for (const line of project.lyrics) makeLyricRow(line.start, line.end, line.text);
                    updateEmptyState();
                    cornerText.value = project.cornerText;
                    cornerPosition.value = project.cornerPosition;
                    if (project.volume !== undefined) audio.volume = project.volume;
                    if (project.playbackRate !== undefined) audio.playbackRate = project.playbackRate;
                    if (project.muted !== undefined) audio.muted = project.muted;
                    if (importedMusic) {
                        setImportedFileInput(fileInput, importedMusic);
                        loadMusicFile(importedMusic, project.currentTime || 0);
                    } else clearMusicFile();
                    if (importedBackground) {
                        setImportedFileInput(backgroundFile, importedBackground);
                        await loadBackgroundFile(importedBackground);
                    } else clearBackgroundFile();
                    drawPreview();
                    showToast('Progress imported. You can continue where you left off.');
                } catch (error) {
                    showToast(error instanceof Error ? `Could not import progress: ${error.message}` : 'Could not import progress.', 'error');
                } finally {
                    progressFile.value = '';
                    isProjectBusy = false;
                    saveProgressButton.disabled = false;
                    importProgressButton.disabled = false;
                    exportButton.disabled = !musicFile;
                }
            }

            function showToast(message, type = '') {
                toast.textContent = message;
                toast.className = `toast visible${type ? ` ${type}` : ''}`;
                clearTimeout(toastTimer);
                toastTimer = setTimeout(() => toast.classList.remove('visible'), 8_000);
            }

            saveProgressButton.addEventListener('click', saveProgress);
            importProgressButton.addEventListener('click', () => progressFile.click());
            progressFile.addEventListener('change', () => {
                const file = progressFile.files && progressFile.files[0];
                if (file) importProgress(file);
            });
            setInterval(() => showToast('Don’t forget to save your progress'), 150_000);

            function loadMusicFile(file, seekTime = 0) {
                musicFile = file;
                playbackDock.hidden = false;
                document.body.classList.add('has-audio');
                playerTrackTitle.textContent = file.name;
                updateFloatingPreviewVisibility();
                clearRenderResults();
                if (audioUrl) URL.revokeObjectURL(audioUrl);
                audioUrl = URL.createObjectURL(file);
                audio.addEventListener('loadedmetadata', () => {
                    if (seekTime > 0 && Number.isFinite(audio.duration)) {
                        audio.currentTime = Math.min(seekTime, audio.duration);
                    }
                    updateSeekControls();
                    drawPreview();
                }, { once: true });
                audio.src = audioUrl;
                audio.hidden = false;
                uploadStatus.textContent = `${file.name} · ${(file.size / (1024 * 1024)).toFixed(1)} MB`;
                exportButton.disabled = isRendering || isProjectBusy;
                setExportMessage('');
                updateSeekControls();
                drawPreview();
            }

            function clearMusicFile() {
                musicFile = null;
                playbackDock.hidden = true;
                document.body.classList.remove('has-audio');
                playerTrackTitle.textContent = '';
                updateFloatingPreviewVisibility();
                if (audioUrl) URL.revokeObjectURL(audioUrl);
                audioUrl = null;
                audio.pause();
                audio.removeAttribute('src');
                audio.load();
                audio.hidden = true;
                uploadStatus.textContent = 'No track selected.';
                exportButton.disabled = true;
                updateSeekControls();
                drawPreview();
            }

            fileInput.addEventListener('change', () => {
                const file = fileInput.files && fileInput.files[0];
                if (file) loadMusicFile(file);
            });

            function addLyricAtPlayhead() {
                const start = Math.max(0, audio.currentTime || 0);
                const row = makeLyricRow(start.toFixed(1), (start + 3).toFixed(1));
                row.querySelector('.lyric-text').focus();
            }

            function addBlankLyric() {
                const row = addLyricRow();
                row.querySelector('.lyric-start').focus();
            }

            function addLyricRow() {
                const rows = [...lyricsList.querySelectorAll('.lyric-row')];
                const previousEnd = rows.length ? rows[rows.length - 1].querySelector('.lyric-end').value.trim() : '';
                return makeLyricRow(previousEnd, '', '');
            }

            function seekBy(seconds) {
                if (!Number.isFinite(audio.duration)) return;
                audio.currentTime = Math.max(0, Math.min(audio.duration, audio.currentTime + seconds));
                drawPreview();
                updateSeekControls();
            }

            document.getElementById('add-lyric').addEventListener('click', addLyricRow);
            document.getElementById('add-current-lyric').addEventListener('click', addLyricAtPlayhead);
            document.getElementById('play-pause').addEventListener('click', () => {
                if (audio.paused) {
                    audio.play().catch(error => setExportMessage(error.message || 'Could not play this audio file.', 'error'));
                } else {
                    audio.pause();
                }
            });
            document.getElementById('seek-back').addEventListener('click', () => seekBy(-5));
            document.getElementById('seek-forward').addEventListener('click', () => seekBy(5));
            seekSlider.addEventListener('input', () => {
                audio.currentTime = Number(seekSlider.value);
                drawPreview();
                updateSeekControls();
            });
            document.getElementById('open-shortcuts').addEventListener('click', () => shortcutDialog.showModal());
            audio.addEventListener('timeupdate', updateSeekControls);
            audio.addEventListener('timeupdate', drawPreview);
            audio.addEventListener('seeked', updateSeekControls);
            audio.addEventListener('seeked', drawPreview);
            audio.addEventListener('loadedmetadata', updateSeekControls);
            audio.addEventListener('loadedmetadata', drawPreview);
            cornerText.addEventListener('input', drawPreview);
            cornerPosition.addEventListener('change', drawPreview);
            function clearBackgroundFile() {
                backgroundAsset = null;
                if (backgroundVideo) {
                    backgroundVideo.pause();
                    backgroundVideo.removeAttribute('src');
                    backgroundVideo.load();
                }
                backgroundVideo = null;
                backgroundVideoPlaybackBlocked = false;
                if (backgroundUrl) URL.revokeObjectURL(backgroundUrl);
                backgroundUrl = null;
                backgroundImage = null;
                backgroundLoadPromise = Promise.resolve();
                backgroundFile.value = '';
                backgroundStatus.textContent = 'Using the built-in gradient background.';
                drawPreview();
            }

            function loadBackgroundFile(file) {
                backgroundAsset = file;
                clearRenderResults();
                if (backgroundVideo) {
                    backgroundVideo.pause();
                    backgroundVideo.removeAttribute('src');
                    backgroundVideo.load();
                }
                backgroundVideo = null;
                backgroundVideoPlaybackBlocked = false;
                if (backgroundUrl) URL.revokeObjectURL(backgroundUrl);
                backgroundUrl = URL.createObjectURL(file);
                backgroundImage = null;
                backgroundStatus.textContent = `Loading ${file.name}…`;
                const imageUrl = backgroundUrl;
                const isVideo = file.type.startsWith('video/') || /\.(mp4|webm|ogg|mov|m4v)$/i.test(file.name);
                if (isVideo) {
                    const video = document.createElement('video');
                    video.muted = true;
                    video.defaultMuted = true;
                    video.volume = 0;
                    video.loop = true;
                    video.playsInline = true;
                    video.preload = 'auto';
                    video.addEventListener('loadeddata', () => {
                        if (backgroundUrl !== imageUrl) return;
                        backgroundVideo = video;
                        backgroundStatus.textContent = `${file.name} · muted background video`;
                        syncBackgroundVideo(audio.currentTime || 0);
                        drawPreview();
                    }, { once: true });
                    video.addEventListener('error', () => {
                        if (backgroundUrl !== imageUrl) return;
                        backgroundStatus.textContent = 'Could not load this background video. Choose another file.';
                        backgroundFile.value = '';
                        backgroundAsset = null;
                    }, { once: true });
                    backgroundLoadPromise = new Promise((resolve, reject) => {
                        video.addEventListener('loadeddata', () => resolve(), { once: true });
                        video.addEventListener('error', () => reject(new Error('Could not load this background video.')), { once: true });
                    });
                    video.src = backgroundUrl;
                    return backgroundLoadPromise;
                }

                const image = new Image();
                backgroundLoadPromise = new Promise(resolve => {
                    image.onload = () => {
                        if (backgroundUrl === imageUrl) {
                            backgroundImage = image;
                            backgroundStatus.textContent = `${file.name} · ${(file.size / (1024 * 1024)).toFixed(1)} MB`;
                            drawPreview();
                        }
                        resolve();
                    };
                    image.onerror = () => {
                        if (backgroundUrl === imageUrl) {
                            backgroundStatus.textContent = 'Could not load this picture. Choose another image.';
                            backgroundFile.value = '';
                            backgroundAsset = null;
                        }
                        resolve();
                    };
                });
                image.src = backgroundUrl;
                return backgroundLoadPromise;
            }

            function backgroundTime(time, video) {
                if (!Number.isFinite(video.duration) || video.duration <= 0) return 0;
                return ((time % video.duration) + video.duration) % video.duration;
            }

            function syncBackgroundVideo(time) {
                const video = backgroundVideo;
                if (!video || video.readyState < HTMLMediaElement.HAVE_METADATA) return;
                const targetTime = backgroundTime(time, video);
                const drift = Math.abs(video.currentTime - targetTime);
                const driftThreshold = audio.paused || audio.ended ? 0.04 : 0.5;
                if (drift > driftThreshold) video.currentTime = targetTime;
                if (audio.paused || audio.ended) {
                    video.pause();
                } else if (video.paused && !backgroundVideoPlaybackBlocked) {
                    video.play().catch(() => {
                        backgroundVideoPlaybackBlocked = true;
                        backgroundStatus.textContent = 'Background video preview could not play; it can still be included in exports.';
                    });
                }
            }

            async function prepareBackgroundFrame(time) {
                const video = exportSnapshot?.backgroundVideo;
                if (!video || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
                video.pause();
                const targetTime = backgroundTime(time, video);
                if (Math.abs(video.currentTime - targetTime) < 0.001) return;
                await new Promise((resolve, reject) => {
                    const onSeeked = () => {
                        video.removeEventListener('error', onError);
                        resolve();
                    };
                    const onError = () => {
                        video.removeEventListener('seeked', onSeeked);
                        reject(new Error('Could not seek the background video while rendering.'));
                    };
                    video.addEventListener('seeked', onSeeked, { once: true });
                    video.addEventListener('error', onError, { once: true });
                    video.currentTime = targetTime;
                });
            }

            backgroundFile.addEventListener('change', () => {
                const file = backgroundFile.files && backgroundFile.files[0];
                if (file) loadBackgroundFile(file).catch(error => {
                    showToast(error instanceof Error ? error.message : 'Could not load the background art.', 'error');
                });
            });
            updateEmptyState();
            updateSeekControls();
            drawPreview();
            let previewIntersectionObserver = null;
            function observePreviewVisibility() {
                if (previewIntersectionObserver) previewIntersectionObserver.disconnect();
                const dockInset = playbackDock.hidden ? 0 : Math.ceil(playbackDock.getBoundingClientRect().height);
                previewIntersectionObserver = new IntersectionObserver(entries => {
                    mainPreviewIsVisible = entries[0].intersectionRatio === 1;
                    updateFloatingPreviewVisibility();
                }, {
                    rootMargin: `0px 0px -${dockInset}px 0px`,
                    threshold: [0, 1]
                });
                previewIntersectionObserver.observe(mainPreviewWrap);
            }
            const dockResizeObserver = new ResizeObserver(() => {
                document.documentElement.style.setProperty(
                    '--playback-dock-height',
                    `${playbackDock.getBoundingClientRect().height}px`
                );
                observePreviewVisibility();
            });
            dockResizeObserver.observe(playbackDock);
            observePreviewVisibility();
            const animatePreview = () => {
                drawPreview();
                if (floatingPreview.classList.contains('visible')) {
                    drawPreview(audio.currentTime || 0, floatingPreviewCanvas);
                }
                requestAnimationFrame(animatePreview);
            };
            requestAnimationFrame(animatePreview);

            function updateFloatingPreviewVisibility() {
                floatingPreview.classList.toggle('visible', Boolean(musicFile) && !mainPreviewIsVisible);
            }

            document.addEventListener('keydown', event => {
                if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
                    event.preventDefault();
                    saveProgress();
                    return;
                }
                if (shortcutDialog.open) return;
                const target = event.target;
                const isNumberControl = target instanceof HTMLElement && target.matches('input[type="number"], input[type="range"]');
                if (event.key.toLowerCase() === 'n' && isNumberControl) {
                    event.preventDefault();
                    addBlankLyric();
                    return;
                }
                if (target instanceof HTMLElement && (target.isContentEditable || target.matches('input, textarea, select, button'))) return;
                if (event.code === 'Space') {
                    event.preventDefault();
                    document.getElementById('play-pause').click();
                } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                    event.preventDefault();
                    const amount = event.shiftKey ? 1 : 5;
                    seekBy(event.key === 'ArrowLeft' ? -amount : amount);
                } else if (event.key.toLowerCase() === 'n') {
                    event.preventDefault();
                    addBlankLyric();
                } else if (event.key.toLowerCase() === 'u') {
                    event.preventDefault();
                    fileInput.click();
                } else if (event.key.toLowerCase() === 'h' || event.key === '?') {
                    event.preventDefault();
                    shortcutDialog.showModal();
                }
            });

            function clearRenderResults() {
                renderUrls.forEach(url => URL.revokeObjectURL(url));
                renderUrls = [];
                renderResult.hidden = true;
            }

            exportButton.addEventListener('click', async () => {
                if (isRendering || isProjectBusy) return;
                isRendering = true;
                exportButton.disabled = true;
                backgroundFile.disabled = true;
                saveProgressButton.disabled = true;
                importProgressButton.disabled = true;
                clearRenderResults();
                setExportMessage('Decoding audio locally…');

                try {
                    const file = musicFile;
                    if (!file) throw new Error('Choose an audio file before rendering.');
                    await backgroundLoadPromise;
                    exportSnapshot = {
                        lyrics: readLyrics(),
                        cornerText: cornerText.value.trim(),
                        position: cornerPosition.value,
                        backgroundImage,
                        backgroundVideo
                    };
                    const audioBuffer = await VerseFrameRenderer.decodeAudioFile(file);
                    setExportMessage('Encoding audio offline…');
                    const { packets: audioPackets, opusHead } = await VerseFrameRenderer.encodeAudio(audioBuffer, setExportMessage);
                    setExportMessage('Encoding video offline…');
                    const videoPackets = await VerseFrameRenderer.encodeVideo(audioBuffer, {
                        canvas,
                        drawPreview,
                        prepareFrame: prepareBackgroundFrame,
                        onProgress: setExportMessage
                    });
                    const videoBlob = VerseFrameRenderer.createWebmBlob(
                        videoPackets,
                        audioPackets,
                        opusHead,
                        canvas.width,
                        canvas.height,
                        audioBuffer.duration
                    );
                    const videoUrl = URL.createObjectURL(videoBlob);
                    renderUrls = [videoUrl];
                    videoDownload.href = videoUrl;
                    videoDownload.download = makeVideoFilename(file);
                    renderResult.hidden = false;
                    videoDownload.click();
                    try {
                        await downloadProgressZip();
                        setExportMessage('Fast render complete. Your progress ZIP was downloaded automatically.', 'success');
                        showToast('Video and progress ZIP downloaded.');
                    } catch (error) {
                        const message = error instanceof Error ? error.message : 'Unknown error';
                        setExportMessage(`Fast render complete, but the progress ZIP could not be saved: ${message}`, 'error');
                        showToast('Video exported, but its progress ZIP could not be saved.', 'error');
                    }
                } catch (error) {
                    setExportMessage(error instanceof Error ? error.message : 'Something went wrong while rendering.', 'error');
                } finally {
                    exportSnapshot = null;
                    isRendering = false;
                    exportButton.disabled = !musicFile;
                    backgroundFile.disabled = false;
                    saveProgressButton.disabled = false;
                    importProgressButton.disabled = false;
                    drawPreview();
                }
            });
        })();
