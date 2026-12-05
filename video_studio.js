const canvas = document.getElementById('video-canvas');
const ctx = canvas.getContext('2d');
const imageInput = document.getElementById('image-input');
const audioInput = document.getElementById('audio-input');
const textFileInput = document.getElementById('text-file-input');
const textInput = document.getElementById('text-input');
const textModeInput = document.getElementById('text-mode-input');
const imageFitInput = document.getElementById('image-fit-input');
const effectInput = document.getElementById('effect-input');
const speedInput = document.getElementById('speed-input');
const durationInput = document.getElementById('duration-input');
const durationNumber = document.getElementById('duration-number');
const fontSizeInput = document.getElementById('font-size-input');
const fontInput = document.getElementById('font-input');
const textColorInput = document.getElementById('text-color-input');
const positionXInput = document.getElementById('position-x-input');
const positionYInput = document.getElementById('position-y-input');
const maxLinesInput = document.getElementById('max-lines-input');
const panelWidthInput = document.getElementById('panel-width-input');
const previewButton = document.getElementById('preview-button');
const exportButton = document.getElementById('export-button');
const resetButton = document.getElementById('reset-button');
const fitDurationButton = document.getElementById('fit-duration-button');
const imageName = document.getElementById('image-name');
const audioName = document.getElementById('audio-name');
const textFileName = document.getElementById('text-file-name');
const speedValue = document.getElementById('speed-value');
const durationValue = document.getElementById('duration-value');
const fontSizeValue = document.getElementById('font-size-value');
const positionXValue = document.getElementById('position-x-value');
const positionYValue = document.getElementById('position-y-value');
const maxLinesValue = document.getElementById('max-lines-value');
const panelWidthValue = document.getElementById('panel-width-value');
const timeValue = document.getElementById('time-value');
const previewSeekInput = document.getElementById('preview-seek-input');
const previewSeekValue = document.getElementById('preview-seek-value');
const statusText = document.getElementById('studio-status');
const progressBar = document.getElementById('progress-bar');

const state = {
    image: null,
    imageUrl: null,
    audioUrl: null,
    audioFile: null,
    audio: new Audio(),
    previewing: false,
    previewFrame: null,
    previewStartedAt: 0,
    previewOffset: 0,
    exporting: false,
    ffmpeg: null,
    lastFfmpegLog: '',
    transcodeDuration: 0,
    transcodeStartedAt: 0,
};

state.audio.preload = 'auto';
state.audio.loop = true;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const lerp = (from, to, amount) => from + (to - from) * amount;

function easeOutCubic(value) {
    return 1 - Math.pow(1 - clamp(value, 0, 1), 3);
}

function getSettings() {
    return {
        text: textInput.value.trim(),
        textMode: textModeInput.value,
        imageFit: imageFitInput.value,
        effect: effectInput.value,
        speed: Number(speedInput.value),
        duration: clamp(Number(durationInput.value), 5, 1800),
        fontSize: Number(fontSizeInput.value),
        font: fontInput.value,
        color: textColorInput.value,
        positionX: Number(positionXInput.value),
        positionY: Number(positionYInput.value),
        maxLines: Number(maxLinesInput.value),
        panelWidth: Number(panelWidthInput.value),
    };
}

function updateLabels() {
    speedValue.textContent = `${Number(speedInput.value).toFixed(1)}x`;
    durationValue.textContent = `${durationInput.value} giây · tối đa 30 phút`;
    durationNumber.value = durationInput.value;
    fontSizeValue.textContent = `${fontSizeInput.value}px`;
    positionXValue.textContent = `${positionXInput.value}%`;
    positionYValue.textContent = `${positionYInput.value}%`;
    maxLinesValue.textContent = `${maxLinesInput.value} dòng`;
    panelWidthValue.textContent = `${panelWidthInput.value}%`;
    timeValue.textContent = `0.0 / ${Number(durationInput.value).toFixed(1)} giây`;
    previewSeekInput.max = durationInput.value;
    previewSeekInput.value = String(clamp(Number(previewSeekInput.value), 0, Number(durationInput.value)));
    previewSeekValue.textContent = `${Number(previewSeekInput.value).toFixed(1)} giây`;
}

function setDuration(value) {
    const duration = clamp(Math.round(Number(value) || 5), 5, 1800);
    durationInput.value = String(duration);
    durationNumber.value = String(duration);
    updateLabels();
}

function setStatus(message, progress = null) {
    statusText.textContent = message;
    if (progress !== null) {
        progressBar.style.width = `${clamp(progress, 0, 100)}%`;
    }
}

function describeError(error) {
    if (error instanceof Error && error.message) return error.message;
    if (typeof error === 'string' && error) return error;
    try {
        const serialized = JSON.stringify(error);
        if (serialized && serialized !== '{}') return serialized;
    } catch (serializationError) {
        // Keep the fallback below for non-serializable browser errors.
    }
    return state.lastFfmpegLog || 'Không xác định được nguyên nhân. Hãy mở Console để xem chi tiết.';
}

function wrapText(text, maxWidth, font) {
    ctx.font = font;
    const words = text.split(/\s+/).filter(Boolean);
    const lines = [];
    let line = '';

    words.forEach((word) => {
        const candidate = line ? `${line} ${word}` : word;
        if (ctx.measureText(candidate).width <= maxWidth || !line) {
            line = candidate;
        } else {
            lines.push(line);
            line = word;
        }
    });
    if (line) lines.push(line);
    return lines;
}

function drawImage(image, fitMode) {
    const scale = fitMode === 'contain'
        ? Math.min(canvas.width / image.width, canvas.height / image.height)
        : Math.max(canvas.width / image.width, canvas.height / image.height);
    const width = image.width * scale;
    const height = image.height * scale;
    ctx.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
}

function drawBackground() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const settings = getSettings();
    if (state.image && state.image.complete && state.image.naturalWidth) {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        drawImage(state.image, settings.imageFit);
    } else {
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#0f766e');
        gradient.addColorStop(1, '#1d4ed8');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.beginPath();
        ctx.arc(canvas.width * 0.82, canvas.height * 0.22, canvas.height * 0.34, 0, Math.PI * 2);
        ctx.fill();
    }

    if (!state.image) {
        const shade = ctx.createLinearGradient(0, canvas.height * 0.42, 0, canvas.height);
        shade.addColorStop(0, 'rgba(2, 6, 23, 0)');
        shade.addColorStop(1, 'rgba(2, 6, 23, 0.28)');
        ctx.fillStyle = shade;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
}

function drawText(settings, elapsed) {
    if (!settings.text) return;

    const font = `700 ${settings.fontSize}px "${settings.font}", Arial, sans-serif`;
    const panelWidth = canvas.width * (settings.panelWidth / 100);
    const textWidth = panelWidth - canvas.width * 0.08;
    const lineHeight = settings.fontSize * 1.18;
    const fitLineLimit = Math.max(2, Math.floor((canvas.height * 0.56 - 56) / lineHeight));
    const maxVisibleLines = Math.min(settings.maxLines, fitLineLimit);
    const allLines = wrapText(settings.text, textWidth, font);
    const durationProgress = clamp(elapsed / settings.duration, 0, 1);
    let visibleLines = allLines;

    if (settings.textMode === 'typewriter') {
        const visibleCharacters = Math.floor(settings.text.length * durationProgress);
        const partialText = settings.text.slice(0, Math.max(1, visibleCharacters));
        const typedLines = wrapText(partialText, textWidth, font);
        visibleLines = typedLines.slice(-maxVisibleLines);
    } else if (allLines.length > maxVisibleLines) {
        const maxStart = allLines.length - maxVisibleLines;
        const start = Math.floor(maxStart * durationProgress);
        visibleLines = allLines.slice(start, start + maxVisibleLines);
    }

    const totalHeight = Math.min(canvas.height * 0.56 - 56, visibleLines.length * lineHeight);
    const panelHeight = totalHeight + 56;
    const targetX = canvas.width * (settings.positionX / 100);
    const targetY = canvas.height * (settings.positionY / 100);
    const introDuration = Math.min(3, 1.8 / settings.speed);
    const introProgress = easeOutCubic(elapsed / introDuration);
    const holdTime = Math.max(0, elapsed - introDuration);
    let x = targetX;
    let y = targetY;
    let opacity = 1;
    let scale = 1;
    let rotation = 0;

    if (settings.effect === 'slide-left') x = lerp(-canvas.width * 0.65, targetX, introProgress);
    if (settings.effect === 'slide-right') x = lerp(canvas.width * 1.65, targetX, introProgress);
    if (settings.effect === 'float') {
        y += lerp(52, 0, introProgress) + Math.sin(holdTime * 2.2) * 9;
        rotation = Math.sin(holdTime * 1.6) * 0.012;
    }
    if (settings.effect === 'zoom') scale = lerp(0.35, 1, introProgress);
    if (settings.effect === 'fade') opacity = introProgress;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.scale(scale, scale);
    ctx.globalAlpha = opacity;
    ctx.translate(-panelWidth / 2, -panelHeight / 2);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.66)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(0, 0, panelWidth, panelHeight, 24);
    } else {
        ctx.rect(0, 0, panelWidth, panelHeight);
    }
    ctx.fill();
    ctx.stroke();

    ctx.font = font;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = Math.max(2, settings.fontSize * 0.08);
    ctx.strokeStyle = 'rgba(2, 6, 23, 0.6)';
    ctx.fillStyle = settings.color;

    visibleLines.forEach((line, index) => {
        const lineY = 28 + (index + 0.5) * lineHeight;
        ctx.strokeText(line, 28, lineY, textWidth);
        ctx.fillText(line, 28, lineY, textWidth);
    });
    ctx.restore();
}

function drawFrame(elapsed) {
    const settings = getSettings();
    const safeElapsed = clamp(elapsed, 0, settings.duration);
    drawBackground();
    drawText(settings, safeElapsed);
    timeValue.textContent = `${safeElapsed.toFixed(1)} / ${settings.duration.toFixed(1)} giây`;
    previewSeekInput.value = String(safeElapsed);
    previewSeekValue.textContent = `${safeElapsed.toFixed(1)} giây`;
}

function stopPreview(resetTime = false) {
    state.previewing = false;
    if (state.previewFrame) cancelAnimationFrame(state.previewFrame);
    state.previewFrame = null;
    state.audio.pause();
    if (resetTime) state.audio.currentTime = 0;
    previewButton.innerHTML = '<i class="fas fa-play mr-2"></i>Xem trước';
}

function previewTick(timestamp) {
    if (!state.previewing) return;
    const duration = getSettings().duration;
    const elapsed = state.previewOffset + (timestamp - state.previewStartedAt) / 1000;
    if (elapsed >= duration) {
        drawFrame(duration);
        stopPreview(true);
        setStatus('Đã xem hết video. Bạn có thể chỉnh lại rồi xem tiếp.');
        return;
    }
    drawFrame(elapsed);
    state.previewFrame = requestAnimationFrame(previewTick);
}

async function startPreview() {
    if (state.exporting) return;
    if (state.previewing) {
        stopPreview(true);
        setStatus('Đã tạm dừng xem trước.');
        return;
    }
    const settings = getSettings();
    const startAt = clamp(Number(previewSeekInput.value), 0, settings.duration);
    state.previewing = true;
    state.previewOffset = startAt >= settings.duration ? 0 : startAt;
    state.previewStartedAt = performance.now();
    state.audio.currentTime = state.previewOffset;
    previewButton.innerHTML = '<i class="fas fa-stop mr-2"></i>Dừng xem trước';
    setStatus('Đang xem trước...');
    if (state.audioFile) {
        try {
            await state.audio.play();
        } catch (error) {
            setStatus('Không thể phát nhạc trong trình duyệt này. Video vẫn có thể xuất không nhạc.');
        }
    }
    drawFrame(state.previewOffset);
    state.previewStartedAt = performance.now();
    state.previewFrame = requestAnimationFrame(previewTick);
    durationValue.textContent = `${settings.duration} giây`;
}

function chooseRecorderMimeType() {
    const candidates = [
        'video/webm;codecs=vp9,opus',
        'video/webm;codecs=vp8,opus',
        'video/webm',
    ];
    return candidates.find((type) => MediaRecorder.isTypeSupported(type)) || '';
}

async function recordWebm() {
    if (!canvas.captureStream || !window.MediaRecorder) {
        throw new Error('Trình duyệt chưa hỗ trợ ghi video canvas. Hãy dùng Chrome, Edge hoặc Cốc Cốc mới nhất.');
    }

    if (state.audioFile) {
        state.audio.currentTime = 0;
        await state.audio.play();
    }

    const stream = canvas.captureStream(30);
    if (state.audioFile) {
        const captureAudio = state.audio.captureStream || state.audio.mozCaptureStream;
        if (!captureAudio) throw new Error('Trình duyệt chưa hỗ trợ ghép file nhạc vào video.');
        captureAudio.call(state.audio).getAudioTracks().forEach((track) => stream.addTrack(track));
    }

    const mimeType = chooseRecorderMimeType();
    const recorder = new MediaRecorder(stream, mimeType ? { mimeType, videoBitsPerSecond: 6000000 } : undefined);
    const chunks = [];
    let frame = null;

    const blobPromise = new Promise((resolve, reject) => {
        recorder.ondataavailable = (event) => {
            if (event.data && event.data.size) chunks.push(event.data);
        };
        recorder.onerror = () => reject(new Error('Không thể ghi video trên trình duyệt này.'));
        recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType || 'video/webm' }));
    });

    const duration = getSettings().duration;
    const startedAt = performance.now();
    const finish = () => {
        if (frame) cancelAnimationFrame(frame);
        if (recorder.state !== 'inactive') recorder.stop();
        state.audio.pause();
        state.audio.currentTime = 0;
        stream.getTracks().forEach((track) => track.stop());
    };
    const tick = (timestamp) => {
        const elapsed = (timestamp - startedAt) / 1000;
        const percent = clamp((elapsed / duration) * 50, 0, 50);
        drawFrame(Math.min(elapsed, duration));
        setStatus(`Đang ghi hình... ${Math.round((elapsed / duration) * 100)}%`, percent);
        if (elapsed >= duration) finish();
        else frame = requestAnimationFrame(tick);
    };

    recorder.start(250);
    state.audio.currentTime = 0;
    if (state.audioFile && state.audio.paused) await state.audio.play();
    frame = requestAnimationFrame(tick);
    return blobPromise;
}

async function loadFfmpeg() {
    if (state.ffmpeg) return state.ffmpeg;
    setStatus('Đang tải bộ mã xuất MP4 lần đầu...', 52);
    const [{ FFmpeg }, { fetchFile }] = await Promise.all([
        import('./vendor/ffmpeg/index.js'),
        import('./vendor/ffmpeg-util/index.js'),
    ]);
    const ffmpeg = new FFmpeg();
    ffmpeg.on('log', ({ message }) => {
        state.lastFfmpegLog = message || '';
        const timeMatch = String(message || '').match(/time=(\d+):(\d+):(\d+(?:\.\d+)?)/);
        if (timeMatch && state.transcodeDuration > 0) {
            const seconds = Number(timeMatch[1]) * 3600 + Number(timeMatch[2]) * 60 + Number(timeMatch[3]);
            const progress = clamp(seconds / state.transcodeDuration, 0, 1);
            setStatus(`Đang chuyển sang MP4... ${Math.round(progress * 100)}%`, 50 + progress * 50);
        }
    });
    ffmpeg.on('progress', ({ progress }) => {
        const normalized = Number(progress);
        if (Number.isFinite(normalized) && normalized >= 0 && normalized <= 1) {
            setStatus(`Đang chuyển sang MP4... ${Math.round(normalized * 100)}%`, 50 + normalized * 50);
        } else {
            setStatus('Đang chuyển sang MP4... FFmpeg đang xử lý', 60);
        }
    });
    const baseURL = new URL('./vendor/ffmpeg-core/', document.baseURI);
    await ffmpeg.load({
        classWorkerURL: new URL('./vendor/ffmpeg/worker.js', document.baseURI).href,
        coreURL: new URL('ffmpeg-core.js', baseURL).href,
        wasmURL: new URL('ffmpeg-core.wasm', baseURL).href,
    });
    state.ffmpeg = { engine: ffmpeg, fetchFile };
    return state.ffmpeg;
}

async function exportMp4() {
    if (state.exporting) return;
    stopPreview(true);
    state.exporting = true;
    state.lastFfmpegLog = '';
    state.transcodeDuration = getSettings().duration;
    state.transcodeStartedAt = performance.now();
    exportButton.disabled = true;
    previewButton.disabled = true;
    resetButton.disabled = true;
    progressBar.style.width = '0%';

    try {
        const webm = await recordWebm();
        const { engine, fetchFile } = await loadFfmpeg();
        await engine.writeFile('input.webm', await fetchFile(webm));
        const execTimeout = Math.max(120000, getSettings().duration * 15000);
        await engine.exec([
            '-i', 'input.webm',
            '-c:v', 'libx264',
            '-preset', 'ultrafast',
            '-crf', '23',
            '-pix_fmt', 'yuv420p',
            '-c:a', 'aac',
            '-b:a', '128k',
            '-movflags', '+faststart',
            '-t', String(getSettings().duration),
            'output.mp4',
        ], execTimeout);
        const data = await engine.readFile('output.mp4');
        const mp4 = new Blob([data], { type: 'video/mp4' });
        const url = URL.createObjectURL(mp4);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'video-chu-chuyen-dong.mp4';
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        setStatus('Đã xuất MP4 và bắt đầu tải xuống.', 100);
        drawFrame(getSettings().duration);
    } catch (error) {
        console.error(error);
        setStatus(`Xuất video thất bại: ${describeError(error)}`, 0);
    } finally {
        state.exporting = false;
        exportButton.disabled = false;
        previewButton.disabled = false;
        resetButton.disabled = false;
    }
}

function loadImage(file) {
    if (state.imageUrl) URL.revokeObjectURL(state.imageUrl);
    state.imageUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
        state.image = image;
        drawFrame(0);
        setStatus('Đã tải ảnh. Bạn có thể xem trước hoặc xuất MP4.');
    };
    image.src = state.imageUrl;
    imageName.textContent = file.name;
}

function loadAudio(file) {
    if (state.audioUrl) URL.revokeObjectURL(state.audioUrl);
    state.audioUrl = URL.createObjectURL(file);
    state.audioFile = file;
    state.audio.src = state.audioUrl;
    state.audio.load();
    audioName.textContent = file.name;
    setStatus('Đã tải nhạc. Nhạc sẽ được lặp nếu dài hơn thời lượng video.');
}

async function loadTextFile(file) {
    try {
        let text = '';
        if (file.name.toLowerCase().endsWith('.docx')) {
            if (!window.mammoth) throw new Error('Chưa tải được bộ đọc Word. Hãy kiểm tra kết nối Internet.');
            const result = await window.mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
            text = result.value || '';
        } else {
            text = await file.text();
        }
        textInput.value = text.trim();
        textFileName.textContent = `${file.name} · ${textInput.value.length.toLocaleString('vi-VN')} ký tự`;
        setStatus('Đã nạp nội dung. Bạn có thể tự tính thời lượng theo số ký tự.');
        updateLabels();
        drawFrame(0);
    } catch (error) {
        textFileName.textContent = 'Không đọc được file nội dung';
        setStatus(`Không thể đọc nội dung: ${error.message || 'lỗi không xác định'}`);
    }
}

function resetStudio() {
    stopPreview(true);
    if (state.imageUrl) URL.revokeObjectURL(state.imageUrl);
    if (state.audioUrl) URL.revokeObjectURL(state.audioUrl);
    state.image = null;
    state.imageUrl = null;
    state.audioUrl = null;
    state.audioFile = null;
    state.audio.removeAttribute('src');
    imageInput.value = '';
    audioInput.value = '';
    textFileInput.value = '';
    imageName.textContent = 'Chưa chọn ảnh';
    audioName.textContent = 'Chưa chọn nhạc';
    textFileName.textContent = 'Có thể tải nội dung từ Word (.docx) hoặc TXT';
    textInput.value = 'Chúc bạn học tốt và đạt kết quả cao!';
    textModeInput.value = 'typewriter';
    imageFitInput.value = 'contain';
    effectInput.value = 'slide-left';
    speedInput.value = '1';
    durationInput.value = '120';
    durationNumber.value = '120';
    fontSizeInput.value = '54';
    fontInput.value = 'Inter';
    textColorInput.value = '#ffffff';
    positionXInput.value = '50';
    positionYInput.value = '62';
    maxLinesInput.value = '6';
    panelWidthInput.value = '86';
    previewSeekInput.value = '0';
    updateLabels();
    progressBar.style.width = '0%';
    setStatus('Đã đặt lại. Hãy chọn ảnh hoặc bắt đầu bằng nền màu.');
    drawFrame(0);
}

imageInput.addEventListener('change', () => {
    if (imageInput.files[0]) loadImage(imageInput.files[0]);
});

audioInput.addEventListener('change', () => {
    if (audioInput.files[0]) loadAudio(audioInput.files[0]);
});

textFileInput.addEventListener('change', () => {
    if (textFileInput.files[0]) loadTextFile(textFileInput.files[0]);
});

durationNumber.addEventListener('input', () => setDuration(durationNumber.value));

fitDurationButton.addEventListener('click', () => {
    const settings = getSettings();
    const charactersPerSecond = settings.textMode === 'typewriter' ? 18 : 25;
    const calculated = Math.ceil(settings.text.length / charactersPerSecond + 4);
    setDuration(calculated);
    setStatus(`Đã tính thời lượng khoảng ${getSettings().duration} giây theo nội dung.`);
});

previewSeekInput.addEventListener('input', () => {
    if (state.previewing) stopPreview(false);
    const seekTime = Number(previewSeekInput.value);
    drawFrame(seekTime);
    setStatus(`Đang xem khung hình tại ${seekTime.toFixed(1)} giây. Bấm Xem trước để chạy từ vị trí này.`);
});

[textInput, textModeInput, imageFitInput, effectInput, speedInput, durationInput, fontSizeInput, fontInput, textColorInput, positionXInput, positionYInput, maxLinesInput, panelWidthInput].forEach((control) => {
    const refreshPreview = () => {
        if (control === durationInput) durationNumber.value = durationInput.value;
        updateLabels();
        if (!state.previewing) drawFrame(0);
    };
    control.addEventListener('input', refreshPreview);
    control.addEventListener('change', refreshPreview);
});

previewButton.addEventListener('click', startPreview);
exportButton.addEventListener('click', exportMp4);
resetButton.addEventListener('click', resetStudio);

updateLabels();
drawFrame(0);
