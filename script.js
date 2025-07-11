let press = false;
let leftG,rightG,upG,downG;
let screen =1;
let screen1Options = ["PLAY","KEYBINDS"];
let screen2Talk = [
  "As the world starts to clear,",
  "Your voice burns",
  "You try to talk,",
  "but nothing comes out.",
  "What is your name?"
];
let plants = ["Red Rose", "Corpse Flower", "Cactus"];

let targetWidth = 1000;
let targetHeight = 500;
let aspectRatio = targetWidth / targetHeight;
let pos1 = 0;

//upload images
function preload() {
  //leftArrow=loadImage("room.jpeg");
  //rightArrow =loadImage("backpack.jpeg");
  //upArrow = loadImage("LeftOrRight.jpeg")
  //downArrow = loadImage("window.jpeg")
  //background = loadImage("bathroom.jpeg")
}

function setup() {
  textAlign(CENTER,CENTER);

  let canvasWidth = windowWidth;
  let canvasHeight = windowWidth / aspectRatio;

  // If height is too tall, scale based on height instead
  if (canvasHeight > windowHeight) {
    canvasHeight = windowHeight;
    canvasWidth = windowHeight * aspectRatio;
    }
  createCanvas(canvasWidth, canvasHeight-10);
  background(0);
  
}

function draw() {
    if (screen==1){
      background(0);
      textFont('Bitcount Grid Double');
      textSize(aspectRatio*12);
      fill(255);
      text("You wake from a disaster,your ears\n ringing, and seeing a weird \ninterface right in front of you.",width/2,(height/2)-(height/5));
      if (kb.pressing('down')) {
        pos1+=1;
      }else if (kb.pressing('up')) {
        pos1-=1;
      }
    if (pos1 >=screen1Options.length-1) {
      pos1=screen1Options.length}
    else if (pos1<0) {pos1=0}
    if (pos1==0) {fill("yellow")} else {fill("white")}
  text(screen1Options[0],width/8,height/2+50);
    if (pos1==1) {fill("yellow")} else {fill("white")}
  text(screen1Options[1],width/8,height/2+100);
  }
  
  if (screen==100){
    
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
