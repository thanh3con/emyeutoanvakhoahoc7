/* Nhạc nền nhẹ trong lúc học sinh suy nghĩ câu hỏi.
   app.js gọi NemNhacNen.create(...) một lần, rồi gọi update(đang suy nghĩ?, mã câu) sau mỗi lần vẽ màn hình.
   Muốn đổi nhạc: thay tệp assets/nhac-suy-nghi.mp3 (nhạc nên thu nhỏ sẵn vì iPhone không cho web chỉnh âm lượng). */
window.NemNhacNen = (() => {
  "use strict";
  const SRC = "./assets/nhac-suy-nghi.mp3";
  const FADE_MS = 700;

  // isOn: đang bật nhạc và bật âm thanh chung; toggle: đổi lựa chọn và lưu lại.
  function create({ isOn, toggle }) {
    const synth = window.speechSynthesis;
    let audio = null;
    let thinking = false;
    let questionKey = "";
    let playing = false;
    let blocked = false; // trình duyệt chặn tiếng vì em chưa chạm màn hình
    let watcher = 0;
    let fader = 0;

    // Nhường tiếng khi app đang đọc Tiếng Anh, khi app bị ẩn hoặc máy tạm khóa.
    const shouldPlay = () => thinking && isOn() && !blocked && !document.hidden && !synth?.speaking && !synth?.pending;

    function fadeIn() {
      window.clearInterval(fader);
      const from = Date.now();
      audio.volume = 0;
      fader = window.setInterval(() => {
        const level = Math.min(1, (Date.now() - from) / FADE_MS);
        audio.volume = level;
        if (level === 1) window.clearInterval(fader);
      }, 40);
    }
    function play() {
      if (!audio) { audio = new Audio(SRC); audio.loop = true; }
      playing = true;
      fadeIn();
      audio.play()?.catch(error => { if (error.name === "NotAllowedError") { blocked = true; pause(); } });
    }
    function pause() {
      window.clearInterval(fader);
      audio?.pause();
      playing = false;
    }
    function sync() {
      const want = shouldPlay();
      if (want && !playing) play();
      else if (!want && playing) pause();
    }

    function update(isThinking, key = "") {
      thinking = isThinking;
      // Câu mới thì nhạc bắt đầu lại từ đầu; chọn lại đáp án hay mở gợi ý thì nhạc chạy tiếp.
      if (isThinking && key !== questionKey && !playing && audio) audio.currentTime = 0;
      questionKey = key;
      sync();
      if (thinking && !watcher) watcher = window.setInterval(sync, 250);
      if (!thinking) { window.clearInterval(watcher); watcher = 0; }
    }

    function buttonHtml() {
      const on = isOn();
      return `<button type="button" class="nhac-nut ${on ? "is-on" : ""}" data-nhac aria-pressed="${on}"><span aria-hidden="true">♪</span> Nhạc nền: ${on ? "bật" : "tắt"}</button>`;
    }
    function refresh() {
      document.querySelectorAll("[data-nhac]").forEach(button => {
        const focused = document.activeElement === button;
        button.outerHTML = buttonHtml();
        if (focused) document.querySelector("[data-nhac]")?.focus({ preventScroll: true });
      });
      sync();
    }

    // Chạm hoặc gõ phím là lúc trình duyệt cho phép phát lại.
    document.addEventListener("click", event => {
      blocked = false;
      if (event.target.closest("[data-nhac]")) { toggle(); refresh(); }
      else sync();
    });
    document.addEventListener("keydown", () => { blocked = false; sync(); });
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pagehide", pause);
    window.addEventListener("pageshow", sync);

    return { update, refresh, buttonHtml };
  }

  return { create };
})();
