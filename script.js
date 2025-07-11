let press = false;
let leftG,rightG,upG,downG;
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
  createCanvas(1000, 600);
  background(220);
  
}

function draw() {
  if (screen==2){
    
    // Keys
    leftG = new Group();
    leftG.w = 20;
    leftG.h = 10;
    leftG.tile = '<';

    rightG = new Group();
    rightG.w = 20;
    rightG.h = 10;
    rightG.tile = '>';

    upG = new Group();
    upG.w = 20;
    upG.h = 10;
    upG.tile = '^';

    downG = new Group();
    downG.w = 20;
    downG.h = 10;
    downG.tile = 'v';

    keys = new Tiles(
      [
        '.^..',
        '...>',
        '.^..',
        '...>',

        '....',
        '...>',
        '.^..',
        '<...',
        '..v.',
        '...>',
        '..v.',
        '...>',
        '..v.',
        '...>',
        '..v.',
        '...>',
        '..v.',
        '...>',
        '..v.',
        '...>'
      ],
      width*(1/5), -2000,
      width*(1/5), leftG.h + 100
    );
    leftG.color = "yellow";
    leftG.vel.y = 6.73
    rightG.color = "red";
    rightG.vel.y = 6.73
    upG.color = "blue";
    upG.vel.y = 6.73
    downG.color = "green";
    downG.vel.y = 6.73
  }

  // Sprites draw automatically!
}
