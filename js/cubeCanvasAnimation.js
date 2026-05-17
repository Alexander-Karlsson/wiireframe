// ─── Background rotating cube ───
    const bgCanvas = document.getElementById('hero-bg-cube');
    const bgCtx = bgCanvas.getContext('2d');
    const BW = bgCanvas.width;
    const BH = bgCanvas.height;
    const bcx = BW / 2;
    const bcy = BH / 2;

    const bgSize = 220;
    const bgVerts = [
      [-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],
      [-1,-1, 1],[1,-1, 1],[1,1, 1],[-1,1, 1]
    ].map(v => v.map(n => n * bgSize));

    const bgEdges = [
      [0,1],[1,2],[2,3],[3,0],
      [4,5],[5,6],[6,7],[7,4],
      [0,4],[1,5],[2,6],[3,7]
    ];

    let bgAngleX = 0.52;
    let bgAngleY = 0.72;

    function bgRotateX([x, y, z], a) {
      return [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
    }
    function bgRotateY([x, y, z], a) {
      return [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];
    }
    function bgProject([x, y, z]) {
      const fov = 900;
      const scale = fov / (fov + z + 200);
      return [bcx + x * scale, bcy + y * scale];
    }

    function drawBg() {
      bgCtx.clearRect(0, 0, BW, BH);

      const isLight = document.body.classList.contains('light');
      const strokeColor = isLight ? 'rgba(20, 20, 20, 0.12)' : 'rgba(240, 240, 238, 0.07)';

      const transformed = bgVerts.map(v => {
        let p = bgRotateX(v, bgAngleX);
        p = bgRotateY(p, bgAngleY);
        return p;
      });

      const projected = transformed.map(bgProject);

      bgEdges.forEach(([a, b]) => {
        bgCtx.save();
        bgCtx.strokeStyle = strokeColor;
        bgCtx.lineWidth = 1.5;
        bgCtx.lineCap = 'round';
        bgCtx.beginPath();
        bgCtx.moveTo(...projected[a]);
        bgCtx.lineTo(...projected[b]);
        bgCtx.stroke();
        bgCtx.restore();
      });

      bgAngleY += 0.0018;
      bgAngleX += 0.0007;
      requestAnimationFrame(drawBg);
    }

    drawBg();