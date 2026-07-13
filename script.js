const correctPass = "1407";
let enteredPass = "";
const dots = document.querySelectorAll(".dot");
const keys = document.querySelectorAll(".key[data-value]");
const deleteKey = document.getElementById("key-del");
const passwordScreen = document.getElementById("password-screen");
const passwordContent = document.querySelector(".password-content");
const mainExperience = document.getElementById("main-experience");

const muteBtn = document.getElementById('mute-btn');
const muteIcon = document.getElementById('mute-icon');
const volumeSlider = document.getElementById('volume-slider');
const bgMusic = document.getElementById('bg-music');

// Biến lưu lại mức âm lượng trước khi bấm mute (mặc định là tối đa 1)
let lastVolume = 1;

if (muteBtn && bgMusic && volumeSlider) {
  
  // 1. Xử lý khi kéo thanh âm lượng
  volumeSlider.addEventListener('input', (e) => {
    e.stopPropagation();
    const currentVolume = parseFloat(e.target.value);
    bgMusic.volume = currentVolume; // Thay đổi âm lượng nhạc nền
    
    // Cập nhật icon loa dựa trên mức âm lượng
    if (currentVolume === 0) {
      bgMusic.muted = true;
      muteIcon.innerText = "🔇";
    } else {
      bgMusic.muted = false;
      if (currentVolume < 0.5) {
        muteIcon.innerText = "🔉"; // Loa nhỏ
      } else {
        muteIcon.innerText = "🔊"; // Loa to
      }
    }
  });

  // 2. Xử lý khi click vào nút loa để Mute nhanh
  muteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    
    if (bgMusic.muted || bgMusic.volume === 0) {
      // Nếu đang tắt thì bật lại mức âm lượng trước đó
      bgMusic.muted = false;
      if (lastVolume === 0) lastVolume = 1; // Tránh trường hợp trước đó kéo về 0
      bgMusic.volume = lastVolume;
      volumeSlider.value = lastVolume;
      
      if (lastVolume < 0.5) {
        muteIcon.innerText = "🔉";
      } else {
        muteIcon.innerText = "🔊";
      }
    } else {
      // Nếu đang bật thì tắt hẳn đi và lưu lại mức âm lượng cũ
      lastVolume = bgMusic.volume;
      bgMusic.muted = true;
      bgMusic.volume = 0;
      volumeSlider.value = 0;
      muteIcon.innerText = "🔇";
    }
  });
}

function updateDots() {
  dots.forEach((dot, index) => {
    if (index < enteredPass.length) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}

function checkPass() {
  if (enteredPass === correctPass) {
    passwordScreen.style.opacity = "0";
    passwordScreen.style.visibility = "hidden";
    setTimeout(() => {
      passwordScreen.style.display = "none";
      mainExperience.style.display = "block";
      updateInstruction("Nhấn vào bánh để thắp nến");
    }, 500);
  } else {
    passwordContent.classList.add("shake-content");
    setTimeout(() => {
      passwordContent.classList.remove("shake-content");
      enteredPass = "";
      updateDots();
    }, 500);
  }
}

keys.forEach((key) => {
  key.addEventListener("click", (e) => {
    e.stopPropagation();

    popSound.currentTime = 0;
    popSound.play().catch((e) => console.log("Pop sound deferred"));

    if (bgMusic.paused) {
      bgMusic.play().catch((e) => console.log("Music waiting for interaction"));
    }

    if (enteredPass.length < 4) {
      enteredPass += key.getAttribute("data-value");
      updateDots();
      if (enteredPass.length === 4) {
        setTimeout(checkPass, 300);
      }
    }
  });
});

deleteKey.addEventListener("click", (e) => {
  e.stopPropagation();

  popSound.currentTime = 0;
  popSound.play().catch((e) => console.log("Pop sound deferred"));

  if (enteredPass.length > 0) {
    enteredPass = enteredPass.slice(0, -1);
    updateDots();
  }
});

const cake = document.getElementById("cake-clickable");
const candle = document.getElementById("candle-img");
const instruction = document.getElementById("instruction-text");
const popSound = document.getElementById("pop-sound");
const candleSound = document.getElementById("candle-sound");
const fireworkSound = document.getElementById("firework-sound");
// const bgMusic = document.getElementById("bg-music");

let state = "initial";

document.addEventListener("click", (e) => {
  if (e.target.id === "candle-img" && state === "lit") return;
  if (e.target.classList.contains("key")) return;

  popSound.currentTime = 0;
  popSound.play().catch((e) => console.log("Audio play deferred"));
});

function updateInstruction(text) {
  if (!instruction) return;
  instruction.classList.remove("bounce-up");
  void instruction.offsetWidth;

  instruction.innerText = text;
  instruction.classList.add("bounce-up");
}

cake.addEventListener("click", (e) => {
  if (state === "initial") {
    candle.classList.add("candle-appearing");
    // updateInstruction("Nhấn vào nến để thổi nến");
    updateInstruction("Hãy ghé sát Micro và THỔI MẠNH để tắt nến! 🌬️\n" +
                        "Nếu không được, hãy nhấn vào nến để tắt nến nhé! 🕯️");
    state = "lit";

    startBlowDetection();
  }
});

const balloons = [
  "asset/balloon/balloon (1).png",
  "asset/balloon/balloon (2).png",
  "asset/balloon/balloon (3).png",
  "asset/balloon/balloon (4).png",
];
const emojis = [
  "❤️",
  "🎂",
  "🥰",
  "💗",
  "✨",
  "🎉",
  "🎁",
  "🎈",
  "💖",
  "⭐",
  "🌈",
  "🍭",
];
const container = document.getElementById("floating-elements");

function spawnCelebration() {
  const burstCount = Math.floor(Math.random() * 2) + 1;

  for (let i = 0; i < burstCount; i++) {
    const isBalloon = Math.random() > 0.4;

    if (isBalloon) {
      const balloon = document.createElement("img");
      balloon.src = balloons[Math.floor(Math.random() * balloons.length)];
      balloon.className = "celebration-item";
      balloon.style.left = Math.random() * 90 + "vw";
      balloon.style.width = Math.random() * 60 + 40 + "px";
      balloon.style.animationDuration = Math.random() * 4 + 6 + "s";
      balloon.style.animationDelay = Math.random() * 2 + "s";
      container.appendChild(balloon);

      setTimeout(() => balloon.remove(), 10000);
    } else {
      const emoji = document.createElement("div");
      emoji.className = "floating-emoji";
      emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
      emoji.style.left = Math.random() * 95 + "vw";
      emoji.style.fontSize = Math.random() * 1.5 + 1.5 + "rem";
      emoji.style.animationDuration = Math.random() * 3 + 5 + "s";
      emoji.style.animationDelay = Math.random() * 1 + "s";
      container.appendChild(emoji);

      setTimeout(() => emoji.remove(), 8000);
    }
  }
}

candle.addEventListener("click", (e) => {
  e.stopPropagation();
  // if (state === "lit") {
  //   candleSound.play().catch((e) => console.log("Candle sound deferred"));
  //   candle.src = "asset/candle_no_fire.png";
  //   updateInstruction("✨ HAPPY BIRTHDAY! ✨");
  //   state = "blown";

  //   for (let i = 0; i < 5; i++) {
  //     setTimeout(spawnCelebration, i * 200);
  //   }
  //   setInterval(spawnCelebration, 400);
  //   setTimeout(() => {
  //     const letter = document.getElementById("letter-container");
  //     letter.classList.add("show");

  //     setTimeout(() => {
  //       letter.classList.add("show-text");
  //     }, 1600);
  //   }, 3000);
  // }
  triggerBlowOutSuccess();
});

const letterContainer = document.getElementById("letter-container");
const modal = document.getElementById("message-modal");
const fireworksContainer = document.getElementById("fireworks-container");
const closeBtn = document.getElementById("close-modal");

function createFirework() {
  const colors = [
    "#ff47a1",
    "#ffc107",
    "#00bcd4",
    "#4caf50",
    "#ffffff",
    "#e91e63",
    "#9c27b0",
    "#ff5722",
    "#00ff00",
    "#ffff00",
    "#00ffff",
  ];
  const x = Math.random() * 100;
  const targetHeight = Math.random() * 50 + 30;
  const color = colors[Math.floor(Math.random() * colors.length)];
  const rocket = document.createElement("div");
  rocket.className = "rocket";
  rocket.style.left = x + "%";
  rocket.style.setProperty("--target-height", targetHeight + "vh");
  rocket.style.backgroundColor = color;
  rocket.style.boxShadow = `0 0 10px ${color}`;
  fireworksContainer.appendChild(rocket);

  setTimeout(() => {
    rocket.remove();

    const sound = fireworkSound.cloneNode();
    sound.volume = 0.7;
    sound.currentTime = 0;
    sound.play().catch((e) => console.log("Firework sound deferred"));

    setTimeout(() => {
      sound.pause();
      sound.remove();
    }, 2000);

    const particleCount = 50;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div");
      particle.className = "particle";
      particle.style.backgroundColor = color;
      particle.style.left = x + "%";
      particle.style.bottom = targetHeight + "vh";
      particle.style.boxShadow = `0 0 10px ${color}, 0 0 20px ${color}`;

      const angle = ((Math.PI * 2) / particleCount) * i;
      const velocity = Math.random() * 200 + 100;
      const dx = Math.cos(angle) * velocity + "px";
      const dy = Math.sin(angle) * velocity + "px";

      particle.style.setProperty("--dx", dx);
      particle.style.setProperty("--dy", dy);

      fireworksContainer.appendChild(particle);
      setTimeout(() => particle.remove(), 1200);
    }
  }, 1000);
}

let fireworkInterval;

function fireBurst() {
  const count = Math.floor(Math.random() * 3) + 2;
  for (let i = 0; i < count; i++) {
    setTimeout(createFirework, i * 600);
  }
}

letterContainer.addEventListener("click", () => {
  modal.classList.add("show");
  fireBurst();
  fireworkInterval = setInterval(fireBurst, 2500);
});

closeBtn.addEventListener("click", () => {
  modal.classList.remove("show");
  clearInterval(fireworkInterval);
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("show");
    clearInterval(fireworkInterval);
  }
});




// --- THÊM TOÀN BỘ ĐOẠN NÀY VÀO CUỐI FILE SCRIPT.JS ---

function startBlowDetection() {
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({ audio: true, video: false })
      .then(function(stream) {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const analyser = audioContext.createAnalyser();
        const microphone = audioStream = audioContext.createMediaStreamSource(stream);
        const javascriptNode = audioContext.createScriptProcessor(2048, 1, 1);

        analyser.smoothingTimeConstant = 0.8;
        analyser.fftSize = 1024;

        microphone.connect(analyser);
        analyser.connect(javascriptNode);
        javascriptNode.connect(audioContext.destination);

        javascriptNode.onaudioprocess = function() {
          if (state !== "lit") return; // Nếu nến đã tắt bằng cách click thì dừng

          const array = new Uint8Array(analyser.frequencyBinCount);
          analyser.getByteFrequencyData(array);
          let values = 0;

          for (let i = 0; i < array.length; i++) {
            values += array[i];
          }

          const average = values / array.length;

          // Nếu tiếng ồn (tiếng thổi) vượt ngưỡng 65
          if (average > 65) {
            // Tắt mic ngay để tiết kiệm pin và bảo mật
            stream.getTracks().forEach(track => track.stop());
            audioContext.close();

            // Kích hoạt chuỗi hiệu ứng tắt nến thành công
            triggerBlowOutSuccess();
          }
        };
      })
      .catch(function(err) {
        console.log("Không mở được mic hoặc bị từ chối quyền:", err);
        // Fallback: Nếu lỗi mic, đổi lại hướng dẫn để họ click bằng tay như cũ
        updateInstruction("Hãy nhấn vào nến để thổi nến nhé! 🕯️");
      });
  } else {
    updateInstruction("Hãy nhấn vào nến để thổi nến nhé! 🕯️");
  }
}

// Hàm chạy chuỗi hiệu ứng tắt nến (gộp từ sự kiện click nến của bạn)
function triggerBlowOutSuccess() {
  if (state === "lit") {
    candleSound.play().catch((e) => console.log("Candle sound deferred"));
    candle.src = "asset/candle_no_fire.png";
    updateInstruction("✨ HAPPY BIRTHDAY! ✨");
    state = "blown";

    // Chạy các hiệu ứng pháo hoa ăn mừng của bạn
    for (let i = 0; i < 5; i++) {
      setTimeout(spawnCelebration, i * 200);
    }
    setInterval(spawnCelebration, 400);
    
    setTimeout(() => {
      const letter = document.getElementById("letter-container");
      if (letter) {
        letter.classList.add("show");
        setTimeout(() => {
          letter.classList.add("show-text");
        }, 1600);
      }
    }, 3000);
  }
}