/**
 * E-Waste Collection & Recycling Service — Animations & Canvas Visuals
 * Brand: EcoTech Solutions
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveals();
  initCounters();
  initHero1EcosystemCanvas();
  initHero2OrbitCanvas();
  initMouseParallax();
});

/* --- Scroll Reveal Animations --- */
function initScrollReveals() {
  const revealElements = document.querySelectorAll('[data-reveal]');
  if (!revealElements.length) return;

  // Instantly reveal elements already visible in or above the viewport on initial load
  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= (window.innerHeight || document.documentElement.clientHeight)) {
      el.classList.add('revealed');
    }
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '50px 0px 0px 0px',
    threshold: 0.05
  });

  revealElements.forEach(el => {
    if (!el.classList.contains('revealed')) {
      observer.observe(el);
    }
  });

  // Safety fallback timeout to ensure content is never permanently hidden
  setTimeout(() => {
    revealElements.forEach(el => el.classList.add('revealed'));
  }, 1000);
}

/* --- Animated Number Counters --- */
function initCounters() {
  const counterElements = document.querySelectorAll('.counter-val');
  if (!counterElements.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  counterElements.forEach(el => observer.observe(el));

  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-target')) || 0;
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quartic
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const currentVal = (easeProgress * target).toLocaleString(undefined, {
        maximumFractionDigits: target % 1 === 0 ? 0 : 1
      });

      el.textContent = `${prefix}${currentVal}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
      }
    }

    requestAnimationFrame(update);
  }
}

/* --- Hero 1 Interactive Ecosystem Canvas --- */
function initHero1EcosystemCanvas() {
  const canvas = document.getElementById('heroEcosystemCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId;
  let width, height;
  let mouse = { x: null, y: null, radius: 140 };

  const particles = [];
  const particleCount = 45;
  const colors = ['#10E778', '#14B8A6', '#00F59B', 'rgba(255,255,255,0.4)'];

  function resize() {
    if (!canvas || !canvas.parentElement) return;
    width = canvas.width = Math.max(canvas.parentElement.offsetWidth || 300, 300);
    height = canvas.height = Math.max(canvas.parentElement.offsetHeight || 300, 300);
  }

  window.addEventListener('resize', resize);
  resize();

  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2.5 + 1;
      this.baseX = this.x;
      this.baseY = this.y;
      this.vx = (Math.random() - 0.5) * 0.8;
      this.vy = (Math.random() - 0.5) * 0.8;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.pulse = Math.random() * Math.PI;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#10E778';
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse interactivity
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          const directionX = dx / distance;
          const directionY = dy / distance;
          this.x -= directionX * force * 3;
          this.y -= directionY * force * 3;
        }
      }
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function connect() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 110) {
          const opacity = 1 - distance / 110;
          ctx.strokeStyle = `rgba(16, 231, 120, ${opacity * 0.25})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    connect();

    animationFrameId = requestAnimationFrame(animate);
  }

  animate();
}

/* --- Hero 2 Orbital Circular Economy Canvas --- */
function initHero2OrbitCanvas() {
  const canvas = document.getElementById('orbitSystemCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId;
  let width, height;
  let angle = 0;

  function resize() {
    if (!canvas || !canvas.parentElement) return;
    width = canvas.width = Math.max(canvas.parentElement.offsetWidth || 300, 300);
    height = canvas.height = Math.max(canvas.parentElement.offsetHeight || 300, 300);
  }

  window.addEventListener('resize', resize);
  resize();

  function animate() {
    ctx.clearRect(0, 0, width, height);
    const centerX = width / 2;
    const centerY = height / 2;

    const radius1 = Math.min(width, height) * 0.38;
    const radius2 = Math.min(width, height) * 0.26;

    // Outer dashed ring
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius1, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(16, 231, 120, 0.2)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([8, 12]);
    ctx.stroke();

    // Inner dashed ring
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius2, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(20, 184, 166, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 8]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Orbiting particles on Ring 1
    const nodeCount1 = 5;
    for (let i = 0; i < nodeCount1; i++) {
      const currentAngle = angle + (i * (Math.PI * 2) / nodeCount1);
      const px = centerX + Math.cos(currentAngle) * radius1;
      const py = centerY + Math.sin(currentAngle) * radius1;

      // Glow
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#10E778';
      ctx.shadowBlur = 14;
      ctx.shadowColor = '#10E778';
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    // Orbiting particles on Ring 2 (counter-rotation)
    const nodeCount2 = 4;
    for (let i = 0; i < nodeCount2; i++) {
      const currentAngle = -angle * 1.3 + (i * (Math.PI * 2) / nodeCount2);
      const px = centerX + Math.cos(currentAngle) * radius2;
      const py = centerY + Math.sin(currentAngle) * radius2;

      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#00F59B';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#00F59B';
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    angle += 0.008;
    animationFrameId = requestAnimationFrame(animate);
  }

  animate();
}

/* --- Mouse Parallax on Interactive Cards --- */
function initMouseParallax() {
  const parallaxContainers = document.querySelectorAll('.hero-1, .hero-2');
  if (!parallaxContainers.length) return;

  parallaxContainers.forEach(container => {
    const floatingElements = container.querySelectorAll('.hero-visual-overlay-badge, .orbit-step-pill');
    
    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      floatingElements.forEach((el, index) => {
        const factor = (index + 1) * 12;
        el.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
      });
    });

    container.addEventListener('mouseleave', () => {
      floatingElements.forEach(el => {
        el.style.transform = '';
      });
    });
  });
}
