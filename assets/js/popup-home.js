document.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("nyPopup");
  const exploreBtn = document.getElementById("nyExploreBtn");
  const canvas = document.getElementById("fireworksCanvas");

  if (!popup || !exploreBtn || !canvas) return;

  const ctx = canvas.getContext("2d");
  let animationId;
  let particles = [];
  let isPopupOpen = false;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  class Particle {
    constructor(x, y, color) {
      this.x = x;
      this.y = y;
      this.color = color;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 1.5;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.alpha = 1;
      this.decay = Math.random() * 0.015 + 0.01;
      this.size = Math.random() * 3 + 1.5;
    }

    update() {
      this.vy += 0.04;
      this.x += this.vx;
      this.y += this.vy;
      this.alpha -= this.decay;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(this.alpha, 0);
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  const colors = ["#FFD700", "#FF4E50", "#00F5D4", "#FF9F1C", "#C77DFF", "#FFFFFF"];

  function createFirework() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * (canvas.height * 0.65);
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 45; i++) {
      particles.push(new Particle(x, y, color));
    }
  }

  function animateFireworks() {
    if (!isPopupOpen) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (Math.random() < 0.06) {
      createFirework();
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      particles[i].update();
      particles[i].draw();
      if (particles[i].alpha <= 0) {
        particles.splice(i, 1);
      }
    }

    animationId = requestAnimationFrame(animateFireworks);
  }

  function openPopup() {
    isPopupOpen = true;
    popup.classList.add("active");
    document.body.style.overflow = "hidden";
    createFirework();
    createFirework();
    animateFireworks();
  }

  function closePopup() {
    isPopupOpen = false;
    popup.classList.remove("active");
    document.body.style.overflow = "";
    cancelAnimationFrame(animationId);
  }

  setTimeout(openPopup, 5000);

  exploreBtn.addEventListener("click", closePopup);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isPopupOpen) {
      closePopup();
    }
  });
});