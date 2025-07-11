let press = false;
let leftG,rightG,upG,downG;
let screen =1;
let screen1Options = ["PLAY","KEYBINDS"]
let screen2Talk = [
  "As the world starts to clear,",
  "Your voice burns",
  "You try to talk,",
  "but nothing comes out.",
  "What is your name?"]
let plants = ["Red Rose", "Corpse Flower", "Cactus"]

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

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
  let targetWidth = 1000;
  let targetHeight = 500;
  let aspectRatio = targetWidth / targetHeight;

  let canvasWidth = windowWidth;
  let canvasHeight = windowWidth / aspectRatio;

  // If height is too tall, scale based on height instead
  if (canvasHeight > windowHeight) {
    canvasHeight = windowHeight;
    canvasWidth = windowHeight * aspectRatio;
    }
  createCanvas(canvasWidth, canvasHeight-10);
  background(0);
  textFont('Bitcount Grid Double');
  textSize(aspectRatio*12);
  fill(255);
  text("You wake from a disaster,your ears\n ringing, and seeing a weird \ninterface right in front of you.",width/2,height/2-(height/5));
  if (screen==1){
    setTimeout(() => {
      background(0);
      text(screen2Talk[0],width/2,height/2);
    }, 5000);
    setTimeout(() => {
      background(0);
      text(screen2Talk[1],width/2,height/2);
      }, 5000);
    setTimeout(() => {
      background(0);
      text(screen2Talk[2],width/2,height/2);
      }, 5000);
    setTimeout(() => {
      background(0);
      text(screen2Talk[3],width/2,height/2);
      }, 5000);
    setTimeout(() => {
      background(0);
      text(screen2Talk[4],width/2,height/2);
      }, 5000);
  }
}

function draw() {
  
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
