let press = false;
let brick;
let screen =1;

//upload images
function preload() {
  //leftArrow=loadImage("room.jpeg");
  //rightArrow =loadImage("backpack.jpeg");
  //upArrow = loadImage("LeftOrRight.jpeg")
  //downArrow = loadImage("window.jpeg")
  //background = loadImage("bathroom.jpeg")
}

function setup() {
  createCanvas(400, 400);
  background(220);
  // Create a simple sprite
  brick = new Group();
  brick.w = 20;
  brick.h = 10;
  brick.tile = '=';

  leftGroup = new Tiles(
    [
      '=',
      '=',
      '=',
      '=',
      '=',
      '=',
      '.',
      '.',
      '=',
      '='
    ],
    40, 40,
    brick.w + 4, brick.h + 20
  );

  rightGroup = new Tiles(
    [
      '=',
      '=',
      '=',
      '=',
      '=',
      '=',
      '.',
      '.',
      '=',
      '='
    ],
    80, 40,
    brick.w + 4, brick.h + 20
  );
  upGroup = new Tiles(
    [
      '=',
      '=',
      '=',
      '=',
      '=',
      '=',
      '.',
      '.',
      '=',
      '='
    ],
    120, 40,
    brick.w + 4, brick.h + 20
  );
  downGroup = new Tiles(
    [
      '=',
      '=',
      '=',
      '=',
      '=',
      '=',
      '.',
      '.',
      '=',
      '='
    ],
    160, 40,
    brick.w + 4, brick.h + 20
  );
}

function draw() {
  brick.color = "yellow";
  brick.vel.y = 5
  background(220);

  // Sprites draw automatically!
}
