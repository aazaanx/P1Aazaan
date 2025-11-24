// Defining variables + wordbank
let img;
let flame;
let shirts = [];
let currentIndex = 0; 
let lastUpdate = 0;
let interval = 1000 / 2.9; //

let comparison = "";
let facts = [
  "100–150 average adults",
  "2000 lbs",
  "an African elephant",
  "an adult male polar bear",
  "3 golf carts"
];
let lastFactChange = 0;
let factInterval = 2000; // Changes every 2 seconds 

function preload() {
  img = loadImage('WhiteTee.png');
  flame = loadImage('FlameArt.gif');
}

function setup() {
  createCanvas(600, 700);
  textAlign(CENTER, TOP);
  textSize(18);
  resetSketch();
}

function windowResized() {
  resizeCanvas(600, 700);
  resetSketch();
}

function resetSketch() {
  background(0);

  shirts = [];
  let cols = 10;
  let rows = 10;
  let topMargin = 50;
  let bottomMargin = 70;
  let gridHeight = height - (topMargin + bottomMargin);
  let cellW = width / cols;
  let cellH = gridHeight / rows;

  // Grid, row by row 
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      let x = i * cellW + cellW * 0.1;
      let y = j * cellH + topMargin + cellH * 0.1;
      let w = cellW * 0.8;
      let h = cellH * 0.8;
      shirts.push({ x, y, w, h, burned: false });
    }
  }

  // First random fact (used previous assignment)
  comparison = random(facts);
  lastFactChange = millis();

  currentIndex = 0;
  lastUpdate = millis();
}

function draw() {
  if (currentIndex < shirts.length) {
    let now = millis();

    // Burning next shirt ( GPT) 
    if (now - lastUpdate > interval) {
      shirts[currentIndex].burned = true;
      lastUpdate = now;
      currentIndex++;
    }

    // Changing the fact randomly (used GPT)
    if (now - lastFactChange > factInterval) {
      comparison = random(facts);
      lastFactChange = now;
    }

    background(0);

    // Text
fill(255);
textSize(18);
textStyle(NORMAL);
textAlign(CENTER, TOP);

let textBoxWidth = width * 0.9; 
let textX = (width - textBoxWidth) / 2;
let textY = 10;

text(
  "Every hour, approximately 10,500 tons of textile waste are generated globally — or roughly 3,000 tons every second",
  textX, textY, textBoxWidth, height
);


    // Making the shirts
    for (let i = 0; i < shirts.length; i++) {
      let s = shirts[i];
      if (!s.burned) {
        image(img, s.x, s.y, s.w, s.h);
      }
    }

    // Flame moving (using GPT)
    if (currentIndex < shirts.length) {
      let s = shirts[currentIndex];
      image(flame, s.x, s.y, s.w, s.h);
    }

    // Bottom Text 
    fill(255);
    textAlign(CENTER, BOTTOM);
    textSize(16);
    textStyle(BOLD);
    text("1 ton is roughly the weight of " + comparison, width / 2, height - 10);
    textStyle(NORMAL);
  } else {
    resetSketch(); // Restart
  }
}
