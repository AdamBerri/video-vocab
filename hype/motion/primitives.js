// Local mesh lighting for the material and product scenes. A shared palette
// lookup keeps the per-face loop free of gradients and color parsing.
function paletteRamp(colors) {
  return cachedArt('ramp/' + colors.join(''), () => {
    const knots = colors.map((v) => [1, 3, 5].map((k) => parseInt(v.slice(k, k + 2), 16)));
    const ramp = Array.from({ length: 512 }, (_, i) => {
      const f = (i / 511) * (knots.length - 1),
        j = Math.min(Math.floor(f), knots.length - 2);
      return 'rgb(' + knots[j].map((v, k) => Math.round(v + (knots[j + 1][k] - v) * (f - j))).join(',') + ')';
    });
    return (v) => ramp[Math.round(clamp(v) * 511)];
  });
}
function surface(c, m, n, point, shade, thickness = 0.83) {
  const vertices = [],
    faces = [],
    d = 1000;
  const a = c.getTransform();
  const fringe = Math.min(4, thickness / Math.hypot(a.a, a.b));
  for (let i = 0; i <= m; i++)
    for (let j = 0; j <= n; j++) {
      const [x, y, z] = point(i / m, j / n),
        f = d / (d - z);
      vertices.push([x, y, z, x * f, y * f]);
      if (!i || !j) continue;
      const q = i * (n + 1) + j;
      const A = vertices[q - n - 2],
        B = vertices[q - 1],
        C = vertices[q],
        D = vertices[q - n - 1];
      const dx = C[0] - A[0],
        dy = C[1] - A[1],
        dz = C[2] - A[2],
        ex = D[0] - B[0],
        ey = D[1] - B[1],
        ez = D[2] - B[2];
      const nx = dy * ez - dz * ey,
        ny = dz * ex - dx * ez,
        nz = dx * ey - dy * ex;
      const k = (nz < 0 ? -1 : 1) / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1);
      const depth = (A[2] + B[2] + C[2] + D[2]) / 4;
      const color = shade(nx * k, ny * k, nz * k, (i - 0.5) / m, (j - 0.5) / n, depth, A);
      if (color) faces.push([depth, A, B, C, D, color]);
    }
  faces.sort((a, b) => a[0] - b[0]);
  c.lineJoin = 'round';
  c.lineWidth = fringe;
  for (const [, A, B, C, D, col] of faces) {
    c.fillStyle = c.strokeStyle = col;
    c.beginPath();
    c.moveTo(A[3], A[4]);
    c.lineTo(B[3], B[4]);
    c.lineTo(C[3], C[4]);
    c.lineTo(D[3], D[4]);
    c.closePath();
    c.fill();
    if (thickness) c.stroke();
  }
}
function clipShape(c, points, paint) {
  c.save();
  c.beginPath();
  for (const pt of points) c.lineTo(...pt);
  c.closePath();
  c.clip();
  paint();
  c.restore();
}
function local(c, x, y, turn, paint, w = 1, h = w) {
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  c.scale(w, h);
  paint();
  c.restore();
}
function clipBox(c, x, y, w, h, r, paint) {
  c.save();
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.clip();
  paint();
  c.restore();
}
function printPath(c, points, color, width) {
  c.beginPath();
  for (const v of points) c.lineTo(...v);
  c.lineWidth = width;
  c.strokeStyle = color;
  c.stroke();
}
function grainLayer(key, w, h, count, colors, size = 1.3) {
  return cachedArt('grain/' + key, () =>
    artboard(w, h, (g) => {
      for (let i = 1; i <= count; i++) {
        g.fillStyle = colors[i % colors.length];
        const k = (0.35 + rand(i * 13)) * size;
        g.fillRect(rand(i * 3) * w, rand(i * 7) * h, k, k);
      }
    }),
  );
}
