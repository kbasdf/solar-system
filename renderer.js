// renderer.js
const planets = require('./planets.json');
const { DateTime } = require('luxon');

let animationId;
let baseDays = 0;
let startTime = null;

function daysSinceEpoch(dateStr) {
  const epoch = DateTime.fromISO("2000-01-01");
  const target = DateTime.fromISO(dateStr);
  return target.diff(epoch, 'days').days;
}

function getPlanetPosition(planet, days) {
  const angle = (2 * Math.PI * days / planet.period) % (2 * Math.PI);
  const x = planet.radius * Math.cos(angle);
  const y = planet.radius * Math.sin(angle);
  return { x, y };
}

function drawSystem(ctx, days) {
  ctx.clearRect(0, 0, 800, 800);

  // Draw Sun
  ctx.fillStyle = "orange";
  ctx.beginPath();
  ctx.arc(400, 400, 20, 0, 2 * Math.PI);
  ctx.fill();

  // Draw planets
  planets.forEach(p => {
    const pos = getPlanetPosition(p, days);

    // Orbit path
    ctx.strokeStyle = "#444";
    ctx.beginPath();
    ctx.arc(400, 400, p.radius, 0, 2 * Math.PI);
    ctx.stroke();

    // Planet itself
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(400 + pos.x, 400 + pos.y, 10, 0, 2 * Math.PI);
    ctx.fill();

    // Label
    ctx.fillStyle = "white";
    ctx.font = "12px Arial";
    ctx.fillText(p.name, 400 + pos.x + 12, 400 + pos.y);
  });
}

function animate(ctx) {
  const now = Date.now();
  const elapsedSeconds = (now - startTime) / 1000;

  // Speed factor: 1 second = 1 day (adjust as needed)
  const days = baseDays + elapsedSeconds;

  drawSystem(ctx, days);
  animationId = requestAnimationFrame(() => animate(ctx));
}

function updateSystem() {
  const dateStr = document.getElementById('datePicker').value;
  baseDays = daysSinceEpoch(dateStr);
  startTime = Date.now();

  const canvas = document.getElementById('solarCanvas');
  const ctx = canvas.getContext('2d');

  if (animationId) cancelAnimationFrame(animationId);
  animate(ctx);
}

window.onload = () => {
  updateSystem();
};
