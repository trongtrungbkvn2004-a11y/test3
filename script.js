const loveBtn = document.getElementById("loveBtn");
const heartRain = document.getElementById("heartRain");

// Khi bấm nút sẽ hiện trái tim và phát nhạc
loveBtn.addEventListener("click", () => {
  alert("Anh yêu em nhiều lắm 💖 Chúc em ngày 20/10 thật vui vẻ nha!");
  createHearts();
  playMusic();
});

// Hiệu ứng trái tim rơi
function createHearts() {
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💗";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 2 + Math.random() * 3 + "s";
    heartRain.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
  }
}

// Nhạc nền (bạn có thể đổi file nhạc khác)
function playMusic() {
  const audio = new Audio("https://cdn.pixabay.com/download/audio/2023/02/28/audio_c5cbf3f38b.mp3?filename=love-song-14037.mp3");
  audio.play();
}