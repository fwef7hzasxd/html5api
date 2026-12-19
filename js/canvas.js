
(() => {
  const draw = document.getElementById('canvas-draw');
  const ctx = draw.getContext('2d');
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  let drawing = false;
  let lastX = 0;
  let lastY = 0;

  function point(event) {
    const rect = draw.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (draw.width / rect.width),
      y: (event.clientY - rect.top) * (draw.height / rect.height),
    };
  }

  draw.addEventListener('pointerdown', (event) => {
    drawing = true;
    ({ x: lastX, y: lastY } = point(event));
    draw.setPointerCapture(event.pointerId);
  });

  draw.addEventListener('pointermove', (event) => {
    if (!drawing) return;
    const { x, y } = point(event);
    ctx.strokeStyle = document.getElementById('draw-color').value;
    ctx.lineWidth = Number(document.getElementById('draw-size').value);
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(x, y);
    ctx.stroke();
    ({ x: lastX, y: lastY } = { x, y });
  });

  ['pointerup', 'pointercancel'].forEach((name) =>
    draw.addEventListener(name, () => {
      drawing = false;
    }),
  );

  document.getElementById('btn-clear-draw').addEventListener('click', () => {
    ctx.clearRect(0, 0, draw.width, draw.height);
    showToast('Холст очищен');
  });

  const anim = document.getElementById('canvas-anim');
  const actx = anim.getContext('2d');

  let balls = [];
  let running = false;
  let rafId = null;

  const COLORS = ['#1f9428', '#f7c948', '#4a90d9', '#c0392b', '#8e44ad', '#e67e22'];

  function spawnBalls(count) {
    balls = [];
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 14;
      balls.push({
        x: r + Math.random() * (anim.width - 2 * r),
        y: r + Math.random() * (anim.height - 2 * r),
        vx: (Math.random() * 2 - 1) * 4,
        vy: (Math.random() * 2 - 1) * 4,
        r,
        color: COLORS[i % COLORS.length],
      });
    }
  }

  function frame() {
    actx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    actx.fillRect(0, 0, anim.width, anim.height);

    for (const b of balls) {
      b.x += b.vx;
      b.y += b.vy;
      if (b.x - b.r < 0 || b.x + b.r > anim.width) {
        b.vx = -b.vx;
        b.x = Math.min(Math.max(b.x, b.r), anim.width - b.r);
      }
      if (b.y - b.r < 0 || b.y + b.r > anim.height) {
        b.vy = -b.vy;
        b.y = Math.min(Math.max(b.y, b.r), anim.height - b.r);
      }
      actx.beginPath();
      actx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      actx.fillStyle = b.color;
      actx.fill();
    }
    rafId = requestAnimationFrame(frame);
  }

  const toggle = document.getElementById('btn-anim-toggle');
  toggle.addEventListener('click', () => {
    if (running) {
      running = false;
      cancelAnimationFrame(rafId);
      toggle.textContent = 'Запустить анимацию';
      showToast('Анимация остановлена');
    } else {
      spawnBalls(Number(document.getElementById('ball-count').value) || 12);
      running = true;
      toggle.textContent = 'Остановить';
      rafId = requestAnimationFrame(frame);
      showToast('Анимация запущена');
    }
  });
})();