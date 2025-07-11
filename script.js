let press = false;
let bricks;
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
      '=...',
      '=...',
      '=...',
      '=...',
      '=...',
      '=...',
      '....',
      '....',
      '=...',
      '=...'
    ],
    36, 40,
    brick.w + 4, brick.h + 4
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
    40, 40,
    bricks.w + 4, bricks.h + 4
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
    44, 40,
    bricks.w + 4, bricks.h + 4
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
    48, 40,
    bricks.w + 4, bricks.h + 4
  );
  
}

function draw() {
  bricks.color = "yellow";
  background(220);

  // Sprites draw automatically!
}
