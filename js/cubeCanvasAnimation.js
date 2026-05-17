// ─── Cube factory ───
function createCube(canvasId, { size, speed = { x: 0.001, y: 0.002 }, opacity = 0.07, lineWidth = 1.5 }) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const cx = W / 2;
  const cy = H / 2;

  const verts = [
    [-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],
    [-1,-1, 1],[1,-1, 1],[1,1, 1],[-1,1, 1]
  ].map(v => v.map(n => n * size));

  const edges = [
    [0,1],[1,2],[2,3],[3,0],
    [4,5],[5,6],[6,7],[7,4],
    [0,4],[1,5],[2,6],[3,7]
  ];

  let angleX = 0.52;
  let angleY = 0.72;

  function rotateX([x, y, z], a) {
    return [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
  }
  function rotateY([x, y, z], a) {
    return [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];
  }
  function project([x, y, z]) {
    const fov = W * 3;
    const scale = fov / (fov + z + W);
    return [cx + x * scale, cy + y * scale];
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    const isLight = document.body.classList.contains('light');
    const color = isLight
      ? `rgba(20, 20, 20, ${opacity})`
      : `rgba(240, 240, 238, ${opacity})`;

    const transformed = verts.map(v => {
      let p = rotateX(v, angleX);
      p = rotateY(p, angleY);
      return p;
    });

    const projected = transformed.map(project);

    edges.forEach(([a, b]) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(...projected[a]);
      ctx.lineTo(...projected[b]);
      ctx.stroke();
      ctx.restore();
    });

    angleY += speed.y;
    angleX += speed.x;
    requestAnimationFrame(draw);
  }

  draw();
}

// ─── Initiera kuber ───
createCube('hero-bg-cube', { size: 220, speed: { x: 0.0007, y: 0.0018 }, opacity: 0.07, lineWidth: 1.5 });
createCube('contact-cube', { size: 120, speed: { x: 0.003, y: 0.006 }, opacity: 0.7, lineWidth: 1.5 });