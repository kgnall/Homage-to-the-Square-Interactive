let colors = [];
let currentX = 0;
let currentY = 0;

function setup() {
  createCanvas(400, 400);
  noStroke();
  generateColors();
}

function draw() {
  background(255);

  // target movement
  let targetX = map(mouseX, 0, width, -40, 40);
  let targetY = map(mouseY, 0, height, -40, 40);

  // easing (lag)
  currentX += (targetX - currentX) * 0.05;
  currentY += (targetY - currentY) * 0.05;

  let numSquares = 8; // 👈 change this to add/remove squares
  let baseSize = 320;
  let step = baseSize / numSquares;

  for (let i = 0; i < numSquares; i++) {
    let size = baseSize - i * step;

    // center position
    let x = (width - size) / 2;
    let y = (height - size) / 2;

    // movement multiplier (inner squares move more)
    let factor = map(i, 0, numSquares, 1.2, 0.3);

    fill(colors[i % colors.length]);

    rect(
      x + currentX * factor,
      y + currentY * (factor * 1.3), // slightly more vertical shift
      size,
      size
    );
  }
}

// click = new palette
function mousePressed() {
  generateColors();
}

function generateColors() {
  colors = [];
  
  // create a palette of 5 colors
  for (let i = 0; i < 5; i++) {
    colors.push(
      color(
        random(180, 255),
        random(80, 200),
        random(40, 120)
      )
    );
  }
}