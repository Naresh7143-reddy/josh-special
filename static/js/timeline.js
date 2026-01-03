document.addEventListener("DOMContentLoaded", () => {

  const scene = document.getElementById("tapArea");
  const photo = document.getElementById("photo");
  const caption = document.getElementById("caption");
  const nextBtn = document.getElementById("nextBtn");
  const tapHint = document.getElementById("tapHint");

  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");

  canvas.width = innerWidth;
  canvas.height = innerHeight;

  /* 🎆 FIREWORKS */
  const particles = [];

  function explode(x, y) {
    for (let i = 0; i < 60; i++) {
      particles.push({
        x, y,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        life: 60,
        color: `hsl(${Math.random()*360},100%,60%)`
      });
    }
  }

  function animateFireworks() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, 3, 3);
      if (p.life <= 0) particles.splice(i,1);
    }
    requestAnimationFrame(animateFireworks);
  }
  animateFireworks();

  setInterval(() => {
    explode(
      Math.random() * canvas.width,
      Math.random() * canvas.height * 0.5
    );
  }, 900);

  /* 📸 TIMELINE DATA (11 JPEGs) */
  const memories = [
    { img: "1.jpeg", text: "The first moment 🌙" },
    { img: "2.jpeg", text: "That smile ✨" },
    { img: "3.jpeg", text: "Late night talks 💬" },
    { img: "4.jpeg", text: "Laughs we can’t forget 🌟" },
    { img: "5.jpeg", text: "Distance didn’t stop us 🌍" },
    { img: "6.jpeg", text: "Every little memory 💖" },
    { img: "7.jpeg", text: "You became my peace 🌌" },
    { img: "8.jpeg", text: "Still choosing you 🌙" },
    { img: "9.jpeg", text: "Together in every universe ✨" },
    { img: "10.jpeg", text: "This story is ours 📖" },
  ];

  let index = 0;
  let locked = false;

  function showMemory(i) {
    locked = true;
    scene.classList.remove("show");

    setTimeout(() => {
      photo.src = `/static/images/${memories[i].img}`;
      caption.textContent = memories[i].text;
      scene.classList.add("show");
      locked = false;
    }, 300);
  }

  // First photo
  showMemory(index);

  // TAP
  scene.addEventListener("click", () => {
    if (locked) return;

    index++;

    if (index >= memories.length) {
      tapHint.style.display = "none";
      nextBtn.style.display = "inline-block";
      caption.textContent = "Ready for the next surprise 💖";
      return;
    }

    showMemory(index);
  });

});
