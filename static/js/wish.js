document.addEventListener("DOMContentLoaded", () => {

  const overlay = document.getElementById("musicOverlay");
  const music = document.getElementById("bgMusic");

  const wishText = document.getElementById("wishText");
  const cake = document.getElementById("cake");
  const knife = document.querySelector(".knife");
  const flame = document.querySelector(".flame");

  const heartsLayer = document.getElementById("hearts-layer");
  const canvas = document.getElementById("sparkles");

  /* MUSIC START */
  overlay.addEventListener("click", () => {
    music.play();
    overlay.classList.add("hidden");
  });

  /* HEARTS */
  function spawnHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = ["❤️","💖","💗","💕"][Math.floor(Math.random()*4)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 4 + Math.random()*3 + "s";
    heartsLayer.appendChild(heart);
    setTimeout(() => heart.remove(), 7000);
  }
  setInterval(spawnHeart, 300);

  /* SPARKLES */
  const ctx = canvas.getContext("2d");
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  const sparkles = [];

  function addSparkle() {
    sparkles.push({
      x: Math.random()*canvas.width,
      y: Math.random()*canvas.height,
      r: Math.random()*2+1,
      a: 1
    });
  }

  function animateSparkles() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    sparkles.forEach((s,i) => {
      s.a -= 0.01;
      ctx.fillStyle = `rgba(255,180,200,${s.a})`;
      ctx.beginPath();
      ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
      ctx.fill();
      if (s.a <= 0) sparkles.splice(i,1);
    });
    requestAnimationFrame(animateSparkles);
  }
  setInterval(addSparkle, 120);
  animateSparkles();

  /* SHOW CONTENT */
  setTimeout(() => {
    wishText.style.opacity = "1";
    wishText.style.transform = "translateY(0)";
  }, 600);

  setTimeout(() => {
    cake.style.opacity = "1";
    cake.style.transform = "translateY(0)";
  }, 1500);

  /* CAKE CUT */
  let cut = false;
  knife.addEventListener("click", () => {
    if (cut) return;
    cut = true;

    flame.style.opacity = "0";
    cake.style.transform = "scaleY(0.8)";

    setTimeout(() => {
      window.location.href = "/timeline/";
    }, 2200);
  });

});
