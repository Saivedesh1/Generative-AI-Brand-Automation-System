export function initFishBackground() {
  const canvas = document.createElement('canvas');
  canvas.id = 'fish-canvas';
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  let width, height;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', resize);
  resize();

  const fishes = [];
  const numFishes = 20;

  for (let i = 0; i < numFishes; i++) {
    fishes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 15 + 10,
      speed: Math.random() * 1.5 + 0.5,
      yOff: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.4 + 0.4,
      color: ['#FF2B73', '#1F9AFF', '#888888', '#FFB32B'][Math.floor(Math.random() * 4)]
    });
  }

  function drawFish(x, y, size, color, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = opacity;
    ctx.fillStyle = color;
    
    // Draw fish body (ellipse)
    ctx.beginPath();
    ctx.ellipse(0, 0, size, size / 3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Draw tail
    ctx.beginPath();
    ctx.moveTo(-size + 2, 0);
    ctx.lineTo(-size - size/1.2, -size/1.5);
    ctx.lineTo(-size - size/1.2, size/1.5);
    ctx.fill();
    
    // Top fin
    ctx.beginPath();
    ctx.ellipse(-size/4, -size/3, size/2.5, size/4, Math.PI/6, 0, Math.PI);
    ctx.fill();

    // Bottom fin
    ctx.beginPath();
    ctx.ellipse(-size/4, size/3, size/2.5, size/4, -Math.PI/6, 0, Math.PI);
    ctx.fill();

    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    
    fishes.forEach(fish => {
      fish.x += fish.speed;
      fish.yOff += 0.05;
      const y = fish.y + Math.sin(fish.yOff) * 20;

      if (fish.x > width + 50) {
        fish.x = -50;
        fish.y = Math.random() * height;
      }

      drawFish(fish.x, y, fish.size, fish.color, fish.opacity);
    });

    requestAnimationFrame(animate);
  }

  animate();
}
