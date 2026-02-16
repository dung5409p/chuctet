document.addEventListener("DOMContentLoaded", function () {
  var envelopeScreen = document.getElementById("envelopeScreen");
  if (envelopeScreen) {
    envelopeScreen.addEventListener("click", function () {
      document.body.classList.add("envelope-opened");
    });
  }

  var lines = document.querySelectorAll(".line");
  var starsContainer = document.getElementById("stars");

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  var totalLines = lines.length;
  var slotHeight = 70 / totalLines;
  var horizontalGap = 2.2;
  lines.forEach(function (line, index) {
    var slotStart = 15 + index * slotHeight;
    line.style.top =
      slotStart + randomBetween(0, Math.min(5, slotHeight * 0.4)) + "%";
    line.style.animationDelay = index * horizontalGap + "s";
  });

  var starCount = 180;
  for (var i = 0; i < starCount; i++) {
    var star = document.createElement("div");
    star.className = "star";
    star.style.left = randomBetween(0, 100) + "%";
    star.style.top = randomBetween(0, 100) + "%";
    var size = randomBetween(0.8, 2.5);
    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.opacity = randomBetween(0.3, 1);
    star.style.animationDelay = randomBetween(0, 3) + "s";
    starsContainer.appendChild(star);
  }

  // --- Pháo hoa ---
  var canvas = document.getElementById("fireworks");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var fireworks = [];
  var particles = [];
  var fireworkColors = [
    "rgba(255, 80, 100, 0.9)",
    "rgba(100, 180, 255, 0.9)",
    "rgba(255, 200, 80, 0.9)",
    "rgba(220, 120, 255, 0.85)",
    "rgba(100, 255, 180, 0.85)",
  ];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createFirework() {
    var x = randomBetween(0.2 * canvas.width, 0.8 * canvas.width);
    var y = randomBetween(0.1 * canvas.height, 0.5 * canvas.height);
    var color =
      fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
    fireworks.push({
      x: randomBetween(0.2 * canvas.width, 0.8 * canvas.width),
      y: canvas.height + 10,
      targetX: x,
      targetY: y,
      color: color,
      vx: (x - canvas.width / 2) * 0.008,
      vy: -8 - Math.random() * 4,
      done: false,
    });
  }

  function explode(x, y, color) {
    var count = 70 + Math.floor(Math.random() * 40);
    for (var i = 0; i < count; i++) {
      var angle = (Math.PI * 2 * i) / count + Math.random();
      var speed = 2 + Math.random() * 3;
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.5,
        color: color,
        life: 1,
        decay: 0.008 + Math.random() * 0.006,
        size: 1.8 + Math.random() * 1.2,
      });
    }
  }

  function drawFireworks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    var i;
    for (i = fireworks.length - 1; i >= 0; i--) {
      var f = fireworks[i];
      f.x += f.vx;
      f.y += f.vy;
      f.vy += 0.08;
      ctx.beginPath();
      ctx.arc(f.x, f.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = f.color;
      ctx.fill();
      if (f.vy >= 0 && f.y <= f.targetY + 30) {
        explode(f.x, f.y, f.color);
        fireworks.splice(i, 1);
      }
    }

    for (i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.03;
      p.life -= p.decay;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      var alpha = (p.life * 0.92).toFixed(2);
      ctx.fillStyle = p.color.replace(/[\d.]+\)$/, alpha + ")");
      ctx.fill();
    }
  }

  function tick() {
    drawFireworks();
    requestAnimationFrame(tick);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  // Số lượng pháo mặc định
  var defaultFireworkInterval = 100;
  setInterval(createFirework, defaultFireworkInterval);
  setTimeout(function () {
    createFirework();
  }, 800);
  tick();

  // Click thì thêm pháo; không click thì chỉ còn pháo mặc định
  var mainContent = document.getElementById("mainContent");
  if (mainContent) {
    mainContent.addEventListener("click", function () {
      if (!document.body.classList.contains("envelope-opened")) return;
      createFirework();
      createFirework();
    });
  }
});
