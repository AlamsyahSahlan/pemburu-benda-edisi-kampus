'use strict';

(() => {
  const ROUND_SECONDS = 30;
  const SCAN_GAP_MS = 600;
  const MIN_CONF = 0.5;
  const CONFIRM_FRAMES = 2;
  const $ = (selector) => document.querySelector(selector);
  const state = {
    queue: [], index: 0, score: 0, timeLeft: ROUND_SECONDS, timer: null, done: true,
    results: [], live: false, stream: null, round: 0, streak: 0, facing: 'environment',
    requesting: false, controller: null, photoBusy: false, errorPaused: false,
    retryResolver: null, pendingAction: null, retryAction: 'start', actionBusy: false, qrToken: 0, qrTimer: null,
    previewUrl: null, testPreviewUrl: null
  };
  const screens = ['start', 'play', 'end'].map((name) => $(`#screen-${name}`));

  function show(name) {
    screens.forEach((screen) => { screen.hidden = screen.id !== `screen-${name}`; });
  }

  function delay(ms) {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
  }

  function sound(kind) {
    try {
      const context = new (window.AudioContext || window.webkitAudioContext)();
      const sequences = {
        start: [440, 660], win: [523, 659, 784, 1047], lose: [392, 330, 262], tick: [880]
      };
      (sequences[kind] || []).forEach((frequency, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.frequency.value = frequency;
        oscillator.type = 'square';
        gain.gain.setValueAtTime(0.06, context.currentTime + index * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + index * 0.09 + 0.08);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(context.currentTime + index * 0.09);
        oscillator.stop(context.currentTime + index * 0.09 + 0.08);
      });
      window.setTimeout(() => context.close(), 800);
    } catch (error) {
      console.warn('Suara tidak tersedia:', error.message);
    }
  }

  function setStartMessage(message, kind = '') {
    const element = $('#start-status');
    element.textContent = message;
    element.className = `notice ${kind}`;
  }

  function setStartBusy(busy) {
    state.actionBusy = busy;
    $('#btn-start').disabled = busy;
    $('#btn-test-camera').disabled = busy;
  }

  function setStatus(message, kind = '') {
    const element = $('#status');
    element.textContent = message;
    element.className = `status ${kind}`;
  }

  function makeError(message, details = {}) {
    const error = new Error(message);
    Object.assign(error, details);
    return error;
  }

  async function checkHealth() {
    let response;
    try {
      response = await fetch('/api/health', { cache: 'no-store' });
    } catch {
      throw makeError('Tidak dapat menghubungi server game. Periksa jaringan lalu coba lagi.', {
        code: 'NETWORK_ERROR', retryable: true, retryAfterMs: 2000
      });
    }
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.configured) {
      throw makeError(result.error || 'Layanan deteksi belum siap. Coba lagi ya.', {
        code: result.code || 'HEALTH_FAILED', retryable: false
      });
    }
  }

  async function detect(blob) {
    if (!(blob instanceof Blob) || !blob.size) {
      throw makeError('Gambar kosong atau tidak dapat dibaca.', { retryable: false });
    }
    if (state.requesting) throw makeError('Pemeriksaan lain masih berjalan.', { retryable: true });
    state.requesting = true;
    const controller = new AbortController();
    state.controller = controller;
    const timeout = window.setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch('/api/detect', {
        method: 'POST',
        headers: { 'Content-Type': 'image/jpeg' },
        body: blob,
        signal: controller.signal
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw makeError(result.error || 'Pemeriksaan gagal. Coba lagi ya.', {
          code: result.code, status: response.status, retryable: Boolean(result.retryable),
          retryAfterMs: Number(result.retryAfterMs) || 2000
        });
      }
      if (!Array.isArray(result.labels) || !Number.isFinite(result.ms)) {
        throw makeError('Jawaban layanan deteksi tidak sesuai format.', { code: 'INVALID_RESPONSE', retryable: false });
      }
      return result;
    } catch (error) {
      if (controller.signal.aborted) {
        throw makeError('Pemeriksaan dibatalkan.', { code: 'ABORTED', retryable: false });
      }
      if (error.name === 'TypeError') {
        throw makeError('Tidak dapat menghubungi server game. Periksa jaringan lalu coba lagi.', {
          code: 'NETWORK_ERROR', retryable: true, retryAfterMs: 2000
        });
      }
      throw error;
    } finally {
      window.clearTimeout(timeout);
      if (state.controller === controller) state.controller = null;
      state.requesting = false;
    }
  }

  function abortRequest() {
    if (state.controller) state.controller.abort();
  }

  function readFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      return Promise.reject(makeError('Pilih file gambar yang didukung.', { retryable: false }));
    }
    return new Promise((resolve, reject) => {
      const image = new Image();
      const url = URL.createObjectURL(file);
      image.onload = () => {
        URL.revokeObjectURL(url);
        if (!image.naturalWidth || !image.naturalHeight) {
          reject(makeError('Foto tidak dapat dibaca.', { retryable: false }));
          return;
        }
        resolve({ image, width: image.naturalWidth, height: image.naturalHeight });
      };
      image.onerror = () => {
        URL.revokeObjectURL(url);
        reject(makeError('Foto tidak dapat dibaca. Coba pilih gambar lain.', { retryable: false }));
      };
      image.src = url;
    });
  }

  function canvasBlob(source, width, height, maxSide) {
    const scale = Math.min(1, maxSide / Math.max(width, height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const context = canvas.getContext('2d');
    if (!context) return Promise.reject(makeError('Gambar tidak dapat diproses di browser.', { retryable: false }));
    context.drawImage(source, 0, 0, canvas.width, canvas.height);
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (!blob || !blob.size) reject(makeError('Foto kosong atau tidak dapat diproses.', { retryable: false }));
        else resolve(blob);
      }, 'image/jpeg', 0.8);
    });
  }

  async function resizeImage(file) {
    const decoded = await readFile(file);
    const blob = await canvasBlob(decoded.image, decoded.width, decoded.height, 1024);
    return { blob, preview: URL.createObjectURL(blob) };
  }

  async function waitForVideo(video) {
    if (video.readyState >= 2 && video.videoWidth && video.videoHeight) return;
    await new Promise((resolve, reject) => {
      const timeout = window.setTimeout(() => finish(makeError('Kamera belum siap. Gunakan Foto Sekarang.', { retryable: false })), 5000);
      function finish(error) {
        window.clearTimeout(timeout);
        video.removeEventListener('loadeddata', onReady);
        if (error) reject(error);
        else resolve();
      }
      function onReady() {
        if (video.readyState >= 2 && video.videoWidth && video.videoHeight) finish();
      }
      video.addEventListener('loadeddata', onReady);
      onReady();
    });
  }

  async function grabFrame() {
    const video = $('#video');
    await waitForVideo(video);
    return canvasBlob(video, video.videoWidth, video.videoHeight, 640);
  }

  async function openStream(facing) {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: facing }, width: { ideal: 1280 }, height: { ideal: 720 } },
      audio: false
    });
    $('#video').srcObject = stream;
    $('#video').classList.toggle('mirror', facing === 'user');
    await $('#video').play();
    try {
      await waitForVideo($('#video'));
    } catch (error) {
      stream.getTracks().forEach((track) => track.stop());
      $('#video').srcObject = null;
      throw error;
    }
    state.stream = stream;
    state.facing = facing;
    try {
      localStorage.setItem('facing', facing);
    } catch (error) {
      console.warn('Pilihan kamera tidak dapat disimpan:', error.message);
    }
  }

  function stopCamera() {
    if (state.stream) state.stream.getTracks().forEach((track) => track.stop());
    state.stream = null;
    $('#video').srcObject = null;
    $('#btn-flip').hidden = true;
  }

  async function startCamera() {
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) return false;
    let facing = 'environment';
    try {
      facing = localStorage.getItem('facing') || facing;
    } catch (error) {
      console.warn('Pilihan kamera tidak dapat dibaca:', error.message);
    }
    try {
      await openStream(facing);
      const devices = await navigator.mediaDevices.enumerateDevices();
      $('#btn-flip').hidden = devices.filter((device) => device.kind === 'videoinput').length < 2;
      return true;
    } catch (error) {
      stopCamera();
      return false;
    }
  }

  function hasLabel(labels, wanted) {
    return labels.some((entry) => entry.label === wanted &&
      (entry.confidence === null || entry.confidence === undefined || entry.confidence >= MIN_CONF));
  }

  function isMatch(labels, target) {
    const requirements = target.all || [target.label];
    return requirements.every((required) => {
      const accepted = window.ALIASES[required] || [required];
      return [...accepted, ...(target.also || [])].some((label) => hasLabel(labels, label));
    });
  }

  function describe(labels) {
    const names = [...new Set(labels
      .filter((entry) => entry.label !== 'person')
      .map((entry) => window.LABEL_ID[entry.label] || entry.label))];
    return names.length ? `👀 AI melihat: ${names.join(', ')}` : '🤔 AI belum melihat benda apa pun.';
  }

  function selectedTargets() {
    const level = Number($('#level').value);
    const candidates = window.TARGETS.filter((target) => level === 0 || target.level === level);
    const unique = new Map();
    candidates.forEach((target) => {
      const key = target.all ? [...target.all].sort().join('+') : target.label;
      if (!unique.has(key)) unique.set(key, target);
    });
    const result = [...unique.values()];
    for (let index = result.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      [result[index], result[swap]] = [result[swap], result[index]];
    }
    return result.slice(0, Number($('#rounds').value));
  }

  function showTestResult(previewUrl, result) {
    if (state.testPreviewUrl) URL.revokeObjectURL(state.testPreviewUrl);
    state.testPreviewUrl = previewUrl;
    let panel = $('#start-test-result');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'start-test-result';
      panel.className = 'test-result';
      panel.setAttribute('aria-live', 'polite');
      $('#screen-start').insertBefore(panel, $('#btn-start-retry'));
    }
    panel.replaceChildren();
    const image = document.createElement('img');
    image.src = previewUrl;
    image.alt = 'Gambar yang benar-benar dikirim ke layanan deteksi';
    image.className = 'test-preview';
    const detail = document.createElement('p');
    detail.textContent = `${describe(result.labels)} • ${result.ms} ms • ${result.labels
      .filter((entry) => entry.label !== 'person')
      .map((entry) => `${window.LABEL_ID[entry.label] || entry.label}: ${entry.confidence == null ? 'skor tidak tersedia' : `${Math.round(entry.confidence * 100)}%`}`)
      .join(', ') || 'Tidak ada label terdeteksi'}`;
    panel.append(image, detail);
  }

  async function preflight(blob, previewUrl, forGame) {
    await checkHealth();
    const result = await detect(blob);
    showTestResult(previewUrl, result);
    if (forGame) {
      state.queue = selectedTargets();
      if (!state.queue.length) throw makeError('Belum ada target untuk level ini.', { retryable: false });
      state.index = 0;
      state.score = 0;
      state.results = [];
      state.live = Boolean(state.stream);
      show('play');
      startRound();
    } else {
      setStartMessage('✅ Uji selesai. Layanan menjawab dengan gambar yang kamu kirim.', 'ok');
    }
  }

  async function requestFallbackFile(action) {
    state.pendingAction = action;
    setStartMessage(action === 'start'
      ? 'Pilih foto untuk menguji layanan sebelum ronde pertama.'
      : 'Pilih foto untuk menguji kamera dan layanan.');
    $('#camera').click();
  }

  async function startGame() {
    if (state.actionBusy) return;
    setStartBusy(true);
    state.retryAction = 'start';
    setStartMessage('');
    $('#btn-start-retry').hidden = true;
    state.queue = selectedTargets();
    if (!state.queue.length) {
      setStartMessage('Target untuk level ini belum tersedia.', 'fail');
      setStartBusy(false);
      return;
    }
    const cameraReady = await startCamera();
    if (!cameraReady) {
      state.live = false;
      await requestFallbackFile('start');
      setStartBusy(false);
      return;
    }
    try {
      setStartMessage('Memeriksa konfigurasi dan menguji satu gambar nyata...');
      await checkHealth();
      const frame = await grabFrame();
      const previewUrl = URL.createObjectURL(frame);
      await preflight(frame, previewUrl, true);
    } catch (error) {
      if (error.code === 'ABORTED') return;
      stopCamera();
      setStartMessage(error.message, 'fail');
      $('#btn-start-retry').hidden = false;
    } finally {
      setStartBusy(false);
    }
  }

  async function runCameraTest() {
    if (state.actionBusy) return;
    setStartBusy(true);
    state.retryAction = 'test';
    setStartMessage('Menguji konfigurasi dan mengambil satu gambar...');
    $('#btn-start-retry').hidden = true;
    const cameraReady = await startCamera();
    if (!cameraReady) {
      stopCamera();
      await requestFallbackFile('test');
      setStartBusy(false);
      return;
    }
    try {
      await checkHealth();
      const frame = await grabFrame();
      const previewUrl = URL.createObjectURL(frame);
      const result = await detect(frame);
      showTestResult(previewUrl, result);
      setStartMessage('✅ Uji selesai. Skor dan waktu permainan tidak berubah.', 'ok');
      stopCamera();
    } catch (error) {
      stopCamera();
      setStartMessage(error.message, 'fail');
      $('#btn-start-retry').hidden = false;
    } finally {
      setStartBusy(false);
    }
  }

  async function onFileSelected(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) {
      state.pendingAction = null;
      return;
    }
    if (state.pendingAction) {
      const action = state.pendingAction;
      state.pendingAction = null;
      state.retryAction = action;
      setStartBusy(true);
      try {
        setStartMessage('Membaca dan memeriksa foto...');
        const resized = await resizeImage(file);
        await preflight(resized.blob, resized.preview, action === 'start');
      } catch (error) {
        setStartMessage(error.message, 'fail');
        $('#btn-start-retry').hidden = false;
      } finally {
        setStartBusy(false);
      }
      return;
    }
    if (state.done || state.requesting) {
      setStatus('Tunggu pemeriksaan yang sedang berjalan selesai dulu.', 'fail');
      return;
    }
    state.photoBusy = true;
    $('#btn-skip').disabled = true;
    setStatus('Memeriksa foto...');
    try {
      const resized = await resizeImage(file);
      while (state.requesting && !state.done) await delay(100);
      if (state.done) return;
      if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
      state.previewUrl = resized.preview;
      const result = await detect(resized.blob);
      $('#seen').textContent = describe(result.labels);
      if (isMatch(result.labels, state.queue[state.index])) {
        $('#preview').src = resized.preview;
        $('#preview').hidden = false;
        endRound(true, '🎉 Ketemu!');
      } else {
        setStatus('😅 Belum tepat, coba foto lain!', 'fail');
      }
    } catch (error) {
      if (error.code !== 'ABORTED') setStatus(`⚠️ ${error.message}`, 'fail');
    } finally {
      state.photoBusy = false;
      $('#btn-skip').disabled = false;
    }
  }

  function renderTimer() {
    $('#time-left').textContent = String(state.timeLeft);
    $('#timer-bar').style.width = `${Math.max(0, state.timeLeft / ROUND_SECONDS * 100)}%`;
    const warning = state.timeLeft <= 10;
    $('#timer-bar').classList.toggle('warn', warning);
    $('#time-pill').classList.toggle('warn', warning);
    if (warning && state.timeLeft > 0) sound('tick');
  }

  function tick() {
    if (state.done || state.photoBusy || state.errorPaused) return;
    state.timeLeft -= 1;
    renderTimer();
    if (state.timeLeft <= 0) endRound(false, '⏰ Waktu habis!');
  }

  function startRound() {
    window.clearInterval(state.timer);
    state.round += 1;
    const token = state.round;
    state.done = false;
    state.streak = 0;
    state.errorPaused = false;
    state.timeLeft = ROUND_SECONDS;
    const target = state.queue[state.index];
    $('#round-no').textContent = String(state.index + 1);
    $('#round-total').textContent = String(state.queue.length);
    $('#score').textContent = String(state.score);
    $('#target-emoji').textContent = target.emoji;
    $('#target').textContent = target.name.toLocaleUpperCase('id-ID');
    $('#hint').textContent = target.hint;
    $('#seen').textContent = '';
    if (state.previewUrl) {
      URL.revokeObjectURL(state.previewUrl);
      state.previewUrl = null;
    }
    $('#preview').hidden = true;
    $('#scan').classList.remove('hit');
    $('#btn-skip').hidden = false;
    $('#btn-next').hidden = true;
    $('#btn-retry').hidden = true;
    $('#btn-skip').disabled = false;
    setStatus('🔍 Mencari benda...');
    renderTimer();
    state.timer = window.setInterval(tick, 1000);
    if (state.live) void scanLoop(token);
  }

  async function waitForRetry(token) {
    if (state.round !== token || state.done) return;
    $('#btn-retry').hidden = false;
    await new Promise((resolve) => { state.retryResolver = resolve; });
    return state.round === token && !state.done;
  }

  async function retryService() {
    if (!state.errorPaused || state.requesting) return;
    $('#btn-retry').disabled = true;
    setStatus('Menguji layanan kembali...');
    try {
      await checkHealth();
      const frame = await grabFrame();
      const result = await detect(frame);
      if (state.done) return;
      $('#seen').textContent = describe(result.labels);
      state.errorPaused = false;
      $('#btn-retry').hidden = true;
      setStatus('✅ Layanan siap. Permainan dilanjutkan.', 'ok');
      if (state.retryResolver) {
        state.retryResolver();
        state.retryResolver = null;
      }
    } catch (error) {
      setStatus(`⚠️ ${error.message}`, 'fail');
    } finally {
      $('#btn-retry').disabled = false;
    }
  }

  async function scanLoop(token) {
    let retries = 0;
    while (state.round === token && !state.done) {
      if (state.requesting) {
        await delay(50);
        continue;
      }
      if (state.photoBusy) {
        await delay(150);
        continue;
      }
      let blob;
      try {
        blob = await grabFrame();
      } catch (error) {
        if (state.round !== token || state.done) return;
        state.errorPaused = true;
        setStatus(`⚠️ ${error.message}`, 'fail');
        if (!await waitForRetry(token)) return;
        continue;
      }
      if (state.round !== token || state.done) return;
      try {
        const result = await detect(blob);
        if (state.round !== token || state.done) return;
        retries = 0;
        if (state.errorPaused) state.errorPaused = false;
        $('#seen').textContent = describe(result.labels);
        if (isMatch(result.labels, state.queue[state.index])) {
          state.streak += 1;
          $('#scan').classList.add('hit');
          if (state.streak >= CONFIRM_FRAMES) {
            if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
            $('#preview').src = URL.createObjectURL(blob);
            state.previewUrl = $('#preview').src;
            $('#preview').hidden = false;
            endRound(true, '🎉 Ketemu!');
            return;
          }
          setStatus('👀 Sepertinya ketemu… tahan sebentar!', 'ok');
        } else {
          state.streak = 0;
          $('#scan').classList.remove('hit');
          setStatus('🔍 Mencari benda...');
        }
      } catch (error) {
        if (state.round !== token || state.done || error.code === 'ABORTED') return;
        state.streak = 0;
        $('#scan').classList.remove('hit');
        state.errorPaused = true;
        setStatus(`⚠️ ${error.message}`, 'fail');
        while (error.retryable && retries < 3 && state.round === token && !state.done) {
          retries += 1;
          await delay(Math.max(0, error.retryAfterMs || 2000));
          if (state.round !== token || state.done) return;
          try {
            const retryFrame = await grabFrame();
            const retryResult = await detect(retryFrame);
            if (state.round !== token || state.done) return;
            retries = 0;
            state.errorPaused = false;
            $('#seen').textContent = describe(retryResult.labels);
            if (isMatch(retryResult.labels, state.queue[state.index])) {
              state.streak = 1;
              setStatus('👀 Sepertinya ketemu… tahan sebentar!', 'ok');
            } else {
              setStatus('🔍 Mencari benda...');
            }
            break;
          } catch (retryError) {
            if (state.round !== token || state.done || retryError.code === 'ABORTED') return;
            error = retryError;
            state.streak = 0;
            setStatus(`⚠️ ${error.message}`, 'fail');
          }
        }
        if (state.errorPaused && !await waitForRetry(token)) return;
      }
      if (state.round === token && !state.done) await delay(SCAN_GAP_MS);
    }
  }

  function endRound(success, message) {
    if (state.done) return;
    state.done = true;
    window.clearInterval(state.timer);
    abortRequest();
    state.errorPaused = false;
    if (state.retryResolver) {
      state.retryResolver();
      state.retryResolver = null;
    }
    const target = state.queue[state.index];
    const points = success ? 100 + state.timeLeft * 10 : 0;
    state.score += points;
    $('#score').textContent = String(state.score);
    state.results.push({ target, success, points });
    setStatus(success ? `${message} +${points}` : message, success ? 'ok' : 'fail');
    $('#btn-skip').hidden = true;
    $('#btn-next').hidden = false;
    $('#btn-retry').hidden = true;
    $('#scan').classList.toggle('hit', success);
    if (success) {
      sound('win');
      confetti();
    } else {
      sound('lose');
      if (navigator.vibrate) navigator.vibrate(140);
      $('#target-card').classList.remove('shake');
      void $('#target-card').offsetWidth;
      $('#target-card').classList.add('shake');
    }
  }

  function confetti() {
    const root = $('#confetti');
    const colors = ['#22283e', '#e5392a', '#ff7a59', '#6f7fb3', '#ffd23f'];
    for (let index = 0; index < 80; index += 1) {
      const piece = document.createElement('i');
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[index % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.8}s`;
      root.append(piece);
      window.setTimeout(() => piece.remove(), 4200);
    }
  }

  function nextRound() {
    if (!state.done) return;
    if (state.index + 1 < state.queue.length) {
      state.index += 1;
      startRound();
    } else {
      endGame();
    }
  }

  function endGame() {
    stopCamera();
    if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
    state.previewUrl = null;
    $('#preview').hidden = true;
    const successes = state.results.filter((result) => result.success).length;
    let stars = 0;
    let message = 'Jangan menyerah! 💪';
    if (successes === state.results.length) {
      stars = 3;
      message = 'Pemburu Hebat! 🎉';
    } else if (successes >= state.results.length / 2) {
      stars = 2;
      message = 'Bagus sekali! 👏';
    } else if (successes > 0) {
      stars = 1;
      message = 'Ayo coba lagi! 🙂';
    }
    $('#stars').textContent = `${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}`;
    $('#stars').setAttribute('aria-label', `${stars} dari 3 bintang`);
    $('#final-score').textContent = String(state.score);
    $('#end-message').textContent = message;
    const summary = $('#summary');
    summary.replaceChildren();
    state.results.forEach(({ target, success, points }) => {
      const item = document.createElement('li');
      if (!success) item.classList.add('miss');
      const name = document.createElement('span');
      name.textContent = `${target.emoji} ${target.name}`;
      const result = document.createElement('span');
      result.textContent = success ? `+${points}` : '❌';
      item.append(name, result);
      summary.append(item);
    });
    show('end');
  }

  async function switchCamera() {
    if (!state.live || state.done || state.requesting) return;
    const nextFacing = state.facing === 'environment' ? 'user' : 'environment';
    const token = ++state.round;
    state.streak = 0;
    abortRequest();
    stopCamera();
    try {
      await openStream(nextFacing);
      const devices = await navigator.mediaDevices.enumerateDevices();
      $('#btn-flip').hidden = devices.filter((device) => device.kind === 'videoinput').length < 2;
      if (state.round === token && !state.done) void scanLoop(token);
    } catch (error) {
      state.live = false;
      stopCamera();
      setStatus('Kamera tidak dapat diganti. Gunakan Foto Sekarang.', 'fail');
    }
  }

  function closeQr() {
    state.qrToken += 1;
    window.clearTimeout(state.qrTimer);
    const image = $('#qr-image');
    image.onload = null;
    image.onerror = null;
    image.removeAttribute('src');
    $('#qr-dialog').close();
  }

  async function loadQrAddresses() {
    const token = ++state.qrToken;
    window.clearTimeout(state.qrTimer);
    $('#qr-error').textContent = '';
    $('#qr-status').textContent = 'Memeriksa alamat jaringan...';
    $('#qr-image').hidden = true;
    $('#qr-address').replaceChildren();
    $('#qr-link').hidden = true;
    $('#btn-qr-copy').disabled = true;
    $('#btn-qr-download').disabled = true;
    $('#btn-qr-retry').hidden = true;
    try {
      const response = await fetch('/api/share', { cache: 'no-store' });
      const result = await response.json();
      if (token !== state.qrToken) return;
      if (!result.available || !result.urls?.length) {
        $('#qr-status').textContent = result.reason === 'HTTPS_NOT_READY'
          ? 'HTTPS belum aktif. Jalankan npm run cert, lalu mulai ulang server.'
          : 'Alamat LAN belum ditemukan. Sambungkan Wi-Fi atau hotspot lalu coba lagi.';
        $('#btn-qr-retry').hidden = false;
        return;
      }
      result.urls.forEach((url) => {
        const option = document.createElement('option');
        option.value = url;
        option.textContent = url;
        $('#qr-address').append(option);
      });
      makeQr(token, result.urls[0]);
    } catch (error) {
      if (token !== state.qrToken) return;
      $('#qr-status').textContent = 'Alamat server tidak dapat diperiksa.';
      $('#qr-error').textContent = error.message;
      $('#btn-qr-retry').hidden = false;
    }
  }

  function makeQr(token, selectedUrl) {
    const image = $('#qr-image');
    const qrUrl = new URL('https://api.qrserver.com/v1/create-qr-code/');
    qrUrl.searchParams.set('size', '320x320');
    qrUrl.searchParams.set('format', 'png');
    qrUrl.searchParams.set('ecc', 'M');
    qrUrl.searchParams.set('qzone', '4');
    qrUrl.searchParams.set('color', '000000');
    qrUrl.searchParams.set('bgcolor', 'ffffff');
    qrUrl.searchParams.set('data', selectedUrl);
    $('#qr-link').href = selectedUrl;
    $('#qr-link').textContent = selectedUrl;
    $('#qr-link').hidden = false;
    $('#qr-status').textContent = 'QR sedang dibuat...';
    $('#qr-error').textContent = '';
    $('#btn-qr-copy').disabled = false;
    $('#btn-qr-download').disabled = true;
    image.hidden = true;
    image.onload = () => {
      if (token !== state.qrToken) return;
      window.clearTimeout(state.qrTimer);
      image.hidden = false;
      $('#qr-status').textContent = 'Pindai QR dengan HP yang tersambung ke jaringan yang sama.';
      $('#btn-qr-download').disabled = false;
    };
    image.onerror = () => {
      if (token !== state.qrToken) return;
      window.clearTimeout(state.qrTimer);
      $('#qr-status').textContent = 'QR gagal dimuat. Tautan di atas tetap bisa dibuka atau disalin.';
      $('#qr-error').textContent = 'Periksa internet lalu pilih Coba Lagi.';
      $('#btn-qr-retry').hidden = false;
    };
    state.qrTimer = window.setTimeout(() => {
      if (token !== state.qrToken || !image.hidden) return;
      image.onload = null;
      image.onerror = null;
      $('#qr-status').textContent = 'QR terlalu lama dimuat. Tautan di atas tetap tersedia.';
      $('#qr-error').textContent = 'Periksa internet lalu pilih Coba Lagi.';
      $('#btn-qr-retry').hidden = false;
    }, 10000);
    image.src = qrUrl.toString();
  }

  document.querySelectorAll('.choices').forEach((group) => {
    group.addEventListener('click', (event) => {
      const chip = event.target.closest('.chip');
      if (!chip || !group.contains(chip)) return;
      group.querySelectorAll('.chip').forEach((item) => {
        const active = item === chip;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      $(`#${group.dataset.target}`).value = chip.dataset.value;
    });
  });
  $('#btn-start').addEventListener('click', () => { sound('start'); void startGame(); });
  $('#btn-start-retry').addEventListener('click', () => {
    if (state.retryAction === 'test') void runCameraTest();
    else void startGame();
  });
  $('#btn-test-camera').addEventListener('click', () => { void runCameraTest(); });
  $('#camera').addEventListener('change', (event) => { void onFileSelected(event); });
  $('#camera').addEventListener('cancel', () => { state.pendingAction = null; });
  $('#btn-flip').addEventListener('click', () => { void switchCamera(); });
  $('#btn-skip').addEventListener('click', () => endRound(false, '⏭️ Dilewati'));
  $('#btn-next').addEventListener('click', nextRound);
  $('#btn-retry').addEventListener('click', () => { void retryService(); });
  $('#btn-back').addEventListener('click', () => {
    state.round += 1;
    state.done = true;
    window.clearInterval(state.timer);
    abortRequest();
    if (state.retryResolver) {
      state.retryResolver();
      state.retryResolver = null;
    }
    stopCamera();
    if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
    state.previewUrl = null;
    show('start');
  });
  $('#btn-again').addEventListener('click', () => {
    state.done = true;
    show('start');
  });

  $('#btn-qr-open').addEventListener('click', () => {
    $('#qr-dialog').showModal();
    void loadQrAddresses();
  });
  $('#btn-qr-close').addEventListener('click', closeQr);
  $('#btn-qr-done').addEventListener('click', closeQr);
  $('#qr-dialog').addEventListener('cancel', (event) => {
    event.preventDefault();
    closeQr();
  });
  $('#btn-qr-retry').addEventListener('click', () => { void loadQrAddresses(); });
  $('#qr-address').addEventListener('change', () => {
    const token = ++state.qrToken;
    window.clearTimeout(state.qrTimer);
    const image = $('#qr-image');
    image.onload = null;
    image.onerror = null;
    image.hidden = true;
    makeQr(token, $('#qr-address').value);
  });
  $('#btn-qr-copy').addEventListener('click', async () => {
    const link = $('#qr-link').textContent;
    try {
      await navigator.clipboard.writeText(link);
      $('#qr-error').textContent = 'Tautan berhasil disalin.';
    } catch {
      $('#qr-error').textContent = 'Tidak bisa menyalin otomatis. Pilih dan salin tautan yang tampil di atas.';
    }
  });
  $('#btn-qr-download').addEventListener('click', async () => {
    const imageUrl = $('#qr-image').src;
    $('#btn-qr-download').disabled = true;
    let downloaded = false;
    try {
      const response = await fetch(imageUrl);
      if (!response.ok) throw new Error('Layanan QR menolak unduhan.');
      const blob = await response.blob();
      if (!blob.size) throw new Error('Gambar QR kosong.');
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = 'pemburu-benda-qr.png';
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      downloaded = true;
      $('#qr-error').textContent = 'Unduhan QR dimulai.';
    } catch (error) {
      $('#qr-error').textContent = `Unduhan gagal: ${error.message} Buka QR pada tab baru untuk menyimpannya.`;
      const fallback = document.createElement('a');
      fallback.href = imageUrl;
      fallback.target = '_blank';
      fallback.rel = 'noreferrer';
      fallback.textContent = 'Buka gambar QR';
      $('#qr-error').append(' ', fallback);
    } finally {
      $('#btn-qr-download').disabled = !downloaded;
    }
  });
})();
