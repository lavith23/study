const socket = io();
const canvas = document.getElementById('board');
const context = canvas.getContext('2d');
let drawing = false;
let lastPoint = null;

function setCanvasSize() {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth * ratio;
  const height = canvas.clientHeight * ratio;
  canvas.width = width;
  canvas.height = height;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.lineCap = 'round';
  context.strokeStyle = '#2563eb';
  context.lineWidth = 4;
}

function getPointerPosition(event) {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left);
  const y = (event.clientY - rect.top);
  return { x, y };
}

function drawLine(pointA, pointB, color = '#2563eb') {
  context.strokeStyle = color;
  context.beginPath();
  context.moveTo(pointA.x, pointA.y);
  context.lineTo(pointB.x, pointB.y);
  context.stroke();
}

canvas.addEventListener('pointerdown', (event) => {
  drawing = true;
  lastPoint = getPointerPosition(event);
});

canvas.addEventListener('pointermove', (event) => {
  if (!drawing) return;
  const currentPoint = getPointerPosition(event);
  drawLine(lastPoint, currentPoint);
  socket.emit('board-draw', { from: lastPoint, to: currentPoint });
  lastPoint = currentPoint;
});

window.addEventListener('pointerup', () => {
  drawing = false;
  lastPoint = null;
});

window.addEventListener('resize', () => {
  setCanvasSize();
});

document.getElementById('clear-board').addEventListener('click', () => {
  context.clearRect(0, 0, canvas.width, canvas.height);
  socket.emit('board-clear');
});

socket.on('board-draw', (data) => {
  if (!data || !data.from || !data.to) return;
  drawLine(data.from, data.to, '#0f172a');
});

socket.on('board-clear', () => {
  context.clearRect(0, 0, canvas.width, canvas.height);
});

setCanvasSize();
