let press = false;
let key;
let wall;
let walls
let screen =1;
let player;
let lastPressedKey;
let guitarSize=0;
let gameTime=0;
let key1 = 150;

let sMult=1;
let fxMult=1;

let combo3=0;
let score3=0;
let hCombo3=0;

let combo2=0;
let score2=0;
let hCombo2=0;

let combo1=0;
let score1=0;
let hCombo1=0;

let oldX=0;
let oldY=0;

let dissapear5 =0;
let dissapear6 =0;
let flagg1=false;
let flagg2=false;
let flagg3=false;
let flag99=true;
let flag100=true;
let flag101=true;
let flag102=true;
let flag1=true;
let flag5=false;
let flag6=false;
let flag6_1 = false;
let flag7 = true;
let flag8_1 = false;
let flag9= true;
let flag11 = false;
let flag12 =true;
let flag13_1 = true;
let flag13_2 = true;
let flag14 = true;
let flag15 = true;
let flag15_1 = false;
let flag16 = true;
let flag17 = true;
let flag_1 = true;
let flag_2 = true;


let screen1Options = ["PLAY","KEYBINDS","CREDITS"];
let gameTimer = 0;
let screen2Talk = [
  "",
  "As you awake in the world, you try to\nget up but your head spins. You try to\nmake sense of what you see, \nbut everything is dark.",
  "All you hear is a ringing in your ear \nthat is somehow being deciphered \ninto text in your dazen state.",
  "You try to speak, but nothing comes \nout. You feel heavy, and yet you get up \nanyways. You stumble, but recover.",
  "Hero, What is your name?",
  "\n\nYou: ...................",
  "Ah, that's right. You can't talk. \nYou probably don't even remember \nanything do you?",
  "Lets start from the beginning. Hero, your \nname was SHAY. You weren't the best \nperson. Selfish, crude, pessimistic.",
  "To cut the story short, you were in an\n accident. Speeding actually. Died in an \naccident as uneventful as your life.",
  "So, as a final barrier to death, grant \n me your life. Return to the planet \nto be reborn."
];

let screenEscapeTalk = [
  "","","",""
];
let screenGiveUpTalk = [
  "","","",""
];

let pos1 = 0;
let pos2 = 0;
let pos3 = 0;
let pos12 = 0;

function rMove(){
  if (player.x>=875){player.x=875}
  else if (player.x<=75){player.x=75}
  if (player.y>=525){player.y=525}
  else if (player.y<=0){player.y=0}
}


//upload images
function preload() {
  //SOUNDS
  fallenDownSound=loadSound("sound/FallenDown.mp3");
  fallenDownSound.setVolume(0.2*sMult);
  spiderDanceSound =loadSound("sound/SpiderDance.mp3");
  spiderDanceSound.setVolume(0.05*sMult);
  FinaleSound =loadSound("sound/Finale.mp3");
  FinaleSound.setVolume(0.2*sMult);
  ReunitedSound =loadSound("sound/Reunited.mp3");
  ReunitedSound.setVolume(0.2*sMult);
  switchSound =loadSound("sound/switch.mp3");
  switchSound.setVolume(0.05*sMult);
  BoneTrouselSound =loadSound("sound/Bonetrousle.mp3");
  BoneTrouselSound.setVolume(0.2*fxMult);

  //GRAVES
  ripBassImage = loadImage("rip/ripBass.png");
  ripBirbImage = loadImage("rip/ripBirb.png");
  ripBusterImage = loadImage("rip/ripBuster.png");
  ripCabbageImage = loadImage("rip/ripCabbage.png");
  ripElectricGuitarImage = loadImage("rip/ripElectricGuitar.png");
  ripFMNImage = loadImage("rip/ripFMN.png");
  ripGraveMakerImage = loadImage("rip/ripGraveMaker.png");
  ripLavanderImage = loadImage("rip/ripLavander.png");
  ripRoseImage = loadImage("rip/ripRose.png");
  ripWhiteFlowerImage = loadImage("rip/ripWhiteFlowers.png");
  
  //SHAYS AND DECOR
  coolShayImage = loadImage("shay/coolShay.png");
  bumShayImage = loadImage("shay/bumShay.png");
  philosophicalShayImage = loadImage("shay/philisophicalShay.png");
  rudeShayImage = loadImage("shay/rudeShay.png");
  apothecaryShayImage = loadImage("shay/apothecaryShay.png");

  rudeRugImage = loadImage("decor/rudeRug.png");
  bumRugImage = loadImage("decor/bumRug.png");
  coolRugImage = loadImage("decor/coolRug.png");
  philosophicalRugImage = loadImage("decor/philosophicalRug.png");
  apothecaryRugImage =  loadImage("decor/apothecaryRug.png");

  rudeBedImage = loadImage("decor/rudeBed.png");
  bumBedImage = loadImage("decor/bumBed.png");
  coolBedImage = loadImage("decor/coolBed.png");
  philosophicalBedImage = loadImage("decor/philosophicalBed.png");
  apothecaryBedImage =  loadImage("decor/apothecaryBed.png");

  //Anxiety Shay
  anxietyShayImage = loadImage("shay/anxietyShay.png");
  anxiety2Image = loadImage("decor/anxiety2.png");
  anxiety1Image = loadImage("decor/anxiety1.png");
  
  //BG's
  background1 = loadImage("background/background1.jpeg");
  background2 = loadImage("background/background2.jpeg");
  background3 = loadImage("background/background3.jpeg");
  background4 = loadImage("background/background4.jpeg");
  background5 = loadImage("background/background5.jpeg");
  background6 = loadImage("background/background6.jpeg");
  background7 = loadImage("background/background7.jpeg");
  background8 = loadImage("background/background8.jpeg");
  background9 = loadImage("background/background9.jpeg");
  
  MCfrontImage = loadImage("player/MCfront.png");
  MCbackImage = loadImage("player/MCback.png");
  MCleftImage = loadImage("player/MCleft.png");
  MCrightImage = loadImage("player/MCright.png");
  
  //CHAR ANIMATIONS
  MCrightwalk = loadAnimation("player/MCrightwalk1.png","player/MCrightwalk2.png","player/MCrightwalk3.png","player/MCrightwalk4.png","player/MCrightwalk5.png","player/MCrightwalk6.png");
  MCfrontwalk = loadAnimation("player/MCfrontwalk1.png","player/MCfrontwalk2.png","player/MCfrontwalk3.png","player/MCfrontwalk4.png","player/MCfrontwalk5.png","player/MCfrontwalk6.png");
  MCbackwalk = loadAnimation("player/MCbackwalk1.png","player/MCbackwalk2.png","player/MCbackwalk3.png","player/MCbackwalk4.png","player/MCbackwalk5.png","player/MCbackwalk6.png");
  MCleftwalk = loadAnimation("player/MCleftwalk1.png","player/MCleftwalk2.png","player/MCleftwalk3.png","player/MCleftwalk4.png","player/MCleftwalk5.png","player/MCleftwalk6.png");
  notesAni = loadAnimation("notes1.png","notes2.png","notes3.png","notes4.png");
  
  //RAND IMAGES
  guitarImage = loadImage("guitar.png");
  electricGuitarImage = loadImage("electricGuitar.png");
  bassImage = loadImage("bass.png");
  shadowImage = loadImage("shadow.png");
  redGlitchImage = loadImage("redGlitch.png");
  greenGlitchImage = loadImage("greenGlitch.png");
  blueGlitchImage = loadImage("blueGlitch.png");
  littleHollowImage = loadImage("LittleHollow.png");
  blueImage = loadImage("blue.png");
  dirtImage = loadImage("dirt.png");
  pickAxeImage = loadImage("pickAxe.png");
  brokenWallImage = loadImage("brokenWall.png");
  SHAYImage = loadImage("SHAY.png");
  
}

function setup() {
  backgrounds = [background1, background2, background3, background4, background5, background6, background7, background8, background9]
  //CHARACTER RESIZE
  MCfrontImage.resize(128,128);
  MCbackImage.resize(128,128);
  MCleftImage.resize(128,128);
  MCrightImage.resize(128,128);
  guitarImage.resize(640,640);

  wall = new Group();
  wall.w = 50;
  wall.h = 50;
  wall.tile = 'x';
  wall.collider = "s";
  wall.color = "white";
  wall.layer=10;

  keys = new Group();
  keys.w = 5;
  keys.h = 5;
  keys.tile = '=';
  keys.physicsType = "k";
  keys.collider = "k";
  
  noCursor();
  
  textAlign(CENTER,CENTER);
  createCanvas(950, 650);
  
  player = new Sprite(width/2,height/2,50,50);
  player.addImage(MCfrontImage);
  player.collider = "k";
  player.vel.x=0;
  player.vel.y=0;
  player.visible = false;

  //ANIMATIONS
  player.addAnimation("right",MCrightwalk);
  player.animations.right.frameDelay = 8;
  for(let frame of MCrightwalk) {
    frame.resize(128, 128);
  }
  player.addAnimation("front",MCfrontwalk);
  player.animations.front.frameDelay = 8;
  for(let frame of MCfrontwalk) {
    frame.resize(128, 128);
  }
  player.addAnimation("back",MCbackwalk);
  player.animations.back.frameDelay = 8;
  for(let frame of MCbackwalk) {
    frame.resize(128, 128);
  }
  player.addAnimation("left",MCleftwalk);
  player.animations.left.frameDelay = 8;
  for(let frame of MCleftwalk) {
    frame.resize(128, 128);
  }
  
  electric = new Sprite(width/2,height/2,50,50);
  electric.collider = "s";
  electric.addImage(electricGuitarImage);
  electric.visible = false;

  bass = new Sprite(200,300,50,50);
  bass.collider = "s";
  bass.color = "orange";
  bass.visible = false;

  guitar = new Sprite(width/2,height/2,50,50);
  guitar.collider = "s";
  guitar.addImage(guitarImage);
  guitar.visible = false;

  guitar.layer = 100;
}
function draw() {
  //TITLE SCREEN
  if (screen==1||screen==-1||screen==-2){
    if (screen==1){
      background(0);
      image(backgrounds[5],0,0,950,650);
      image(littleHollowImage,0,0,950,375);
      textFont('Bitcount Grid Double');
      textSize(36);
      fill(255);
      text("You wake from a disaster,\nyour ears ringing, and \nseeing a weird interface \n right in front of you.",width*(2/3),height*(2/3));
      //MENU OPTIONS
      if (kb.presses('down')) {
        pos1+=1;
        switchSound.play();
        if (flag1==true){
          fallenDownSound.loop();
          flag1=false;
        }
      }else if (kb.presses('up')) {
        pos1-=1;
        switchSound.play();
      }
    if (pos1 >=screen1Options.length-1) {
      pos1=screen1Options.length-1}
    else if (pos1<0) {pos1=0}
    if (pos1==0) {fill("yellow")} else {fill("white")}
  text(screen1Options[0],width/8,height/2+50);
    if (pos1==1) {fill("yellow")} else {fill("white")}
  text(screen1Options[1],width/8,height/2+100);
    if (pos1==2) {fill("yellow")} else {fill("white")}
  text(screen1Options[2],width/8,height/2+150);
      if (kb.presses('enter') && pos1==0){screen=2}
      else if (kb.presses('enter') && pos1==1){screen=-1}
      else if (kb.presses('enter') && pos1==2){screen=-2}
    }
    //KEYBINDS
    if (screen==-1){
      background(0);
      image(background1,0,0,950,650);
      fill(255);
      text("String 1: [w]\n Sring 2: [e]\nString 3: [r]\n String 4: [u]\n String 5: [i]\n String 6: [o]\n",width/4,height/3);
      text("Left: [a]\nRight: [d]\nUp: [w]\nDown: [s]",width/4*3,height/3);
      text("Choose options: Arrow keys\n Exit: [x]\n Enter / Next: [enter]\n Interact: [e]\n settings: [q]",width/2,height/3*2);
      
      if (kb.presses("x")) {screen=1}
    }
    //CREDITS
    if (screen==-2){
      background(0);
      image(background2,0,0,950,650);
      fill(255);
      text("Credits:\nToby Fox is the creator of all \nmusic, covered by guitarists.\n\n Fallen Down: Toby Fox\nSpider Dance: LennyChaRz\nBone Trousel + Nyeh Heh Heh!: Johan Sous\n Finale: TabManEasy\n\nGame Creator: Ayushka Talele",width/2,height/2);
      if (kb.presses("x")) {screen=1}
    }
  }
  //YAP YAP YAP
  if (screen==2){
    let bgID = pos2%backgrounds.length;
    image(backgrounds[bgID],0,0,950,650);
    text(screen2Talk[pos2],width/2,height/2);
    if (pos2>=screen2Talk.length){screen=3}
    if (kb.presses('enter')){pos2+=1}
  }
  //SELL YOUR SOUL
  if (screen==3){
    if (kb.presses('right')) {
      pos3+=1;
      switchSound.play();
    }else if (kb.presses('left')) {
      pos3-=1;
      switchSound.play();
    }
    if (pos3 >=1) {pos3=1}
    else if (pos3<0) {pos3=0}
    if (pos3==0) {fill("yellow")} else {fill("white")}
    text("Okay.",width/4,height/2+50);
    if (pos3==1) {fill("yellow")} else {fill("white")}
    text("Nah.",width*(3/4),height/2+50);

    if (kb.presses("enter") && pos3==0){screen=-4}
    if (kb.presses("enter") && pos3==1){screen=4}
  }
  //NAH???
  if (screen==4){
    background(0);
    image(backgrounds[0],0,0,950,650);
    fill(255);
    gameTime+=1;
    text("No? No??? You can't just say no to dea-",width/2,height/2);
    if (gameTime/60>=.5){
      if (kb.presses("enter")){screen=5;flag5=true;gameTime=0}
    }
  }
  //PLAYER MOVEMENT IN THESE ROOMS
  if (screen>=5&&screen<=17){
    camera.zoom =1;
    oldX=player.x;
    oldY=player.y;
      background(0);
      image(backgrounds[1],0,0,950,650);
      player.visible = true;
      player.vel.x=0;
      player.vel.y=0;
    
    if (flag6_1==false){
      if (kb.pressing('up')){
        player.changeAnimation('back');
      lastPressedKey="up";
      player.vel.y=-4;
    } else if (lastPressedKey=="up"){
      player.addImage(MCbackImage);
    }
      if (kb.pressing('left')){
        player.changeAnimation('left');
      lastPressedKey="left";
      player.vel.x=-4; 
    } else if (lastPressedKey=="left"){
      player.addImage(MCleftImage);
    }
      if (kb.pressing('down')){
      player.changeAnimation('front');
      lastPressedKey="down";
      player.vel.y=4;
    } else if (lastPressedKey=="down"){
        player.addImage(MCfrontImage);
    }
      if (kb.pressing('right')){
      player.changeAnimation('right');
      lastPressedKey="right";
      player.vel.x=4;
    } else if (lastPressedKey=="right"){
      player.addImage(MCrightImage);
    }
    if (kb.pressing("up")&&kb.pressing("left") || kb.pressing("left")&&kb.pressing("down") || kb.pressing("down")&&kb.pressing("right")||kb.pressing("right") && kb.pressing("up")){
      player.vel.x/=1.4;
      player.vel.y/=1.4;
    }
    }
    //FIRST ROOM
    if (screen==5){
      if (kb.presses("x")){
        screen=7;
      }
      dissapear5-=1
      if (dissapear5<=0){dissapear5=0}
      rectMode(TOP,LEFT);
      fill(240);
      noStroke();
      rect(0,0,950,50);
      rect(0,50,50,600);
      rect(50,600,900-dissapear5*3,50);
      rect(900,50,50,600-dissapear5*3);
      if (true){
        if(dissapear5>25){
          if (player.x>925||player.y>625){
            screen=6;
            flag6=true;
          }
        } else {
          rMove();
        }
      }
      if ((player.x+player.y)/2>675){
        dissapear5+=2;
        if (dissapear5>=50){dissapear5=50}
        fill("blue");
        text("...is that a secret wall?",width/2,height*(3/4));
      }
      fill("blue");
      text("...What is this place?",width/2,200);
    }
    //GUITAR ROOM
    if (screen==6){
      if (flag6==true){
        gameTime=0;
        player.x=100;
        player.y=100;
        flag6=false;
      }
      background(0);
      imageMode(CORNER);
      image(backgrounds[2],0,0,950,650);
      fill(240);
      rect(0,0,950,50);
      rect(0,50,50,600);
      rect(50,600,900,50);
      rect(900,50,50,550);
      imageMode(CENTER);
      electric.visible=true;
      electric.scale = (550-guitarSize)/640;
      rMove();
      imageMode(CORNER);
      if (guitarSize>=422){
        guitarSize=422;
        fill("blue");
        if (flag6_1==false){
        text("..huh.",width/2,100);
        }
      } else if (guitarSize<250){
        fill("blue");
        text("wow that's\na huge guitar.",width/2,100);
      }
      guitarSize+=2;
      player.layer = 50;

      if (width/2-25<player.x&&width/2+25>player.x&&height/2+25>player.y&&height/2-25<player.y&&kb.presses("e")){
        flag6_1=true;
      }
      if (flag6_1==true){
        gameTime+=1;
        if (Math.floor(gameTime/60)>=0){
          fill("white");
          textAlign(CENTER, TOP);
          text("Ah. I forgot to\nclean up around\n here. Stay still\n and let me just\nput this back.",width*(3/4),100);
        }
        if (Math.floor(gameTime/60)>=3){
          fill("blue");
          text("...Nah",width*(1/4),250);
        }
        if (Math.floor(gameTime/60)>=5){
          fill("white");
          text("Don't you dare",width*(3/4),400);
      }
        if (Math.floor(gameTime/60)>=7){
            fill("blue");
            text(">:D",width*(1/4),450);
        }
        if (Math.floor(gameTime/60)>=9){
          screen=102;
        }
      }
    }
    if (screen==7){
      if (flag7==true){
        flag7=false;
        flag6_1=false;
        gameTime=0;
      }
      gameTime++;
      background(0);
      imageMode(CORNER);
      image(background3,0,0,950,650);
      guitar.visible = false;

      fill(240);
      rect(0,0,400,50);
      rect(550,0,400,50);
      rect(0,50,50,600);
      rect(50,600,900,50);
      rect(900,50,50,600);
      if (gameTime%60==0){
      image(redGlitchImage,300+Math.random()*50, 400+Math.random()*50, 200+Math.random()*50, 100+Math.random()*50);
      image(blueGlitchImage,600+Math.random()*50 ,100+Math.random()*50 ,300+Math.random()*50, 100+Math.random()*50);
        image(greenGlitchImage,400+Math.random()*50, 300+Math.random()*50, 300+Math.random()*50, 50+Math.random()*50);
      }
      textSize(24);
      textAlign(CORNER);
      fill("blue");
      if (gameTime/60>1){
        text("Wow that felt good",400,100);
      }
      if (gameTime/60>2){
        text("...Where'd the white voice go?",400,200);
      }
      if (gameTime/60>3){
        text("And what's up with these glitches?",400,300);
      }
      if (gameTime/60>6){
        text("...Oh. My guitar broke.",400,350);
      }
      
      if (player.x>400&&player.x<550&&player.y<100){}
      else {
        rMove();
      }

      if (player.y<10&&player.x>400&&player.x<550){
        player.y=600;
        screen=8;
      }
    }
    if (screen==8){
      textAlign(CENTER);
      imageMode(CORNER);
      image(background3,0,0,950,650);
      fill(240);
      rect(0,0,400,50);
      rect(550,0,400,50);
      rect(0,50,50,200);
      rect(0,400,50,650);
      rect(50,600,350,50);
      rect(550,600,400,50);
      rect(900,50,50,600);

      imageMode(CENTER);
      image(dirtImage,width/2,height/2+50,512,256);
      imageMode(CORNER);
      image(ripBusterImage,width/2-100,height/2-50,64,128);
      image(ripBirbImage,width/2-25,height/2-50,64,128);
      image(ripGraveMakerImage,50,50,64,128);
      textSize(24);
      fill("blue");
      text("...Were these my pets?\n I remember...\n I think I was happy when\n Birb died",width/2+150,height/2+150);
      fill("white");
      
      if(player.x>400&&player.x<550||player.x<100&&player.y>200&&player.y<350){}
      else{
        rMove();
      }
      if (player.y>height-10&&player.x<550&&player.x>400){
        player.y=10;
        screen=7;
      }
      if (player.y<10&&player.x<550&&player.x>400){
        player.y=height-10;
        screen=9;
      }
      if (player.x<10&&player.y>250&&player.y<400){
        player.x=width-10;
        screen=10;
      }

      if (kb.pressed("e")&&player.x<100&&player.y<300){
        flag8_1=true;
      }
      if (flag8_1==true){
        image(ripElectricGuitarImage,width/2+50,height/2-50,64,128);
      }
      
    }
    if (screen==9){
      flag14=true;
      flag15=true;
      flag16=true;
      background(0);
      image(backgrounds[3],0,0,950,650);
      if (flag9==true){
        flag9=false;
        
      walls = new Tiles(
        [
          'xxxxxxxx...xxxxxxxx',
          'x..................',
          'xxx.x.xxxxxxxx...xx',
          '....x..x.....x...xx',
          'x.xxx..xxxxx.x.x.xx',
          'x.x........x.x.x..x',
          'x.x.x......x.x.xx.x',
          '..x.x......x.x..x.x',
          'xxx.xxxxxxxx.xx.x.x',
          '....x.........x.x.x',
          'xxxxx..x...xx.xxx.x',
          '.......x...x......x',
          'xxxxxxxx...xxxxxxxx'
        ],
        25,25,50,50
        );
      }
      wall.layer=1;
      player.layer=100;
      wall.visible=true;
      
      if (player.overlapping(wall)){
          player.x=oldX;
          player.y=oldY;
      }
      
      if (player.y>height-10&&player.x<550&&player.x>400){
        player.y=10;
        wall.visible=false;
        screen=8;
      }
      if (player.x<10&&player.y<150&&player.y>100){
        player.x=width-10;
        wall.visible=false;
        screen=14;
      }
      if (player.x<10&&player.y<350&&player.y>300){
        player.x=width-10;
        wall.visible=false;
        screen=15;
      }
      if (player.x<10&&player.y>400&&player.y<450){
        player.x=width-10;
        wall.visible=false;
        screen=16;
      }
      if (player.x<10&&player.y<550&&player.y>500){
        player.x=width-10;
        wall.visible=false;
        screen=17;
      }
      if (player.y<10&&player.x<550&&player.x>400){
        player.y=height-10;
        wall.visible=false;
        screen=13;
      }
    }
    if (screen==10){
      rect(0,0,400,50);
      rect(550-key1,0,400+key1,50);
      rect(0,50,50,200);
      rect(0,400,50,650);
      rect(50,600,900,50);
      
      rect(900,50,50,200);
      rect(900,400,50,400);
      gameTime++;
      if (flagg1==true){
        if (gameTime%60==0){
          image(redGlitchImage,300+Math.random()*50, 200+Math.random()*50, 200+Math.random()*50, Math.random()*50);
          image(blueGlitchImage,600+Math.random()*50 ,100+Math.random()*50 ,300+Math.random()*50, 120+Math.random()*50);
            image(greenGlitchImage,400+Math.random()*50, 350+Math.random()*50, 300+Math.random()*50, 50+Math.random()*50);
          if (flagg2==true){
            image(redGlitchImage,100+Math.random()*75, 100+Math.random()*75, 400+Math.random()*80, Math.random()*100);
            image(blueGlitchImage,100+Math.random()*50 ,200+Math.random()*50 ,500+Math.random()*50, 10+Math.random()*50);
              image(greenGlitchImage,600+Math.random()*50, 450+Math.random()*100, 500+Math.random()*50, 100+Math.random()*50);
            
          }
        }
      }

      if (player.y>200&&player.y<350||player.x>400&&player.x<550){}
      else{rMove()}

      if (player.x>width-10){
        player.x=10;
        screen=8;
        }
      if (player.x<10){
        player.x=width-10;
        screen=11;
      }
      if (player.y<10&&player.x>400&&player.x<550&&key1==0){
        player.y=height-10;
        screen=12;
      }

      if (!(flag11==true||player.y>190)){
        if (player.y<190){
          player.y=190;
        }
      }
      if (player.y>180&&flag11==false){
        imageMode(CORNER);
        image(brokenWallImage,50,200,850,50);
        imageMode(CENTER);
        }
      else{
        fill("blue");
        text("Did just picking up the pickaxe break the wall?",width/2,height-100);
        fill("white");
      }
    }
    if (screen==11){
      flag11=true;
      rect(0,0,950,50);
      rect(0,50,50,600);
      rect(50,600,900,50);
      rect(900,50,50,200);
      rect(900,400,50,250);

      imageMode(CENTER);
      image(blueImage,width/2,height/2,512,512);
      image(pickAxeImage,width/2,height/2,256,256);
      imageMode(CORNER);
      
      gameTime++;
      if (flagg1==true){
        if (gameTime%60==0){
          image(redGlitchImage,300+Math.random()*50, 400+Math.random()*50, 200+Math.random()*50, 100+Math.random()*50);
          image(blueGlitchImage,600+Math.random()*50 ,100+Math.random()*50 ,300+Math.random()*50, 100+Math.random()*50);
            image(greenGlitchImage,400+Math.random()*50, 300+Math.random()*50, 300+Math.random()*50, 50+Math.random()*50);
          if (flagg2==true){
            image(redGlitchImage,100+Math.random()*75, 100+Math.random()*75, 400+Math.random()*80, Math.random()*100);
            image(blueGlitchImage,100+Math.random()*50 ,200+Math.random()*50 ,500+Math.random()*50, 10+Math.random()*50);
              image(greenGlitchImage,600+Math.random()*50, 450+Math.random()*100, 500+Math.random()*50, 100+Math.random()*50);

          }
        }
      }
      
      if (player.y>200&&player.y<400){}
      else{rMove()}

      if (player.x>width-10){
        player.x=10;
        screen=10;
      }
    }

    if (screen==12){
      rect(0,0,950,50);
      rect(0,50,50,600);
      rect(50,600,350,50);
      rect(550,600,400,50);
      rect(900,50,50,600);

      imageMode(CENTER);
      image(anxiety1Image,250,300,512,512);
      image(anxiety2Image,650,300,512,512);
      imageMode(CORNER);
      image(anxietyShayImage,50,300,128,128);
      if (kb.presses("e")){
        screen=-12;
      }
      
      gameTime++;
      if (flagg1==true){
        if (gameTime%60==0){
          image(redGlitchImage,300+Math.random()*50, 400+Math.random()*50, 200+Math.random()*50, 100+Math.random()*50);
          image(blueGlitchImage,600+Math.random()*50 ,100+Math.random()*50 ,300+Math.random()*50, 100+Math.random()*50);
            image(greenGlitchImage,400+Math.random()*50, 300+Math.random()*50, 300+Math.random()*50, 50+Math.random()*50);
          if (flagg2==true){
            image(redGlitchImage,100+Math.random()*75, 100+Math.random()*75, 400+Math.random()*80, Math.random()*100);
            image(blueGlitchImage,100+Math.random()*50 ,200+Math.random()*50 ,500+Math.random()*50, 10+Math.random()*50);
              image(greenGlitchImage,600+Math.random()*50, 450+Math.random()*100, 500+Math.random()*50, 100+Math.random()*50);

          }
        }
      }

      if (player.y>200&&player.y<400||player.x>400&&player.x<550){}
      else{rMove()}

      if (player.y>height-10){
        player.y=10;
        screen=10;
      }
    }
    
    if (screen==13){
      player.visible=true;
      image(coolRugImage,-200,-200,800,800);
      image(rudeRugImage,400,-200,800,800);
      image(coolBedImage,20,50,200,200);
      image(rudeBedImage,700,50,200,200);
      image(coolShayImage,width/2-80,height/2-50,128,128);
      image(rudeShayImage,width/2,height/2-50,128,128);
      gameTime++;
      if (flagg1==true){
        if (gameTime%60==0){
          image(redGlitchImage,300+Math.random()*50, 400+Math.random()*50, 200+Math.random()*50, 100+Math.random()*50);
          image(blueGlitchImage,600+Math.random()*50 ,100+Math.random()*50 ,300+Math.random()*50, 100+Math.random()*50);
            image(greenGlitchImage,400+Math.random()*50, 300+Math.random()*50, 300+Math.random()*50, 50+Math.random()*50);
          if (flagg2==true){
            image(redGlitchImage,100+Math.random()*75, 100+Math.random()*75, 400+Math.random()*80, Math.random()*100);
            image(blueGlitchImage,100+Math.random()*50 ,200+Math.random()*50 ,500+Math.random()*50, 10+Math.random()*50);
              image(greenGlitchImage,600+Math.random()*50, 450+Math.random()*100, 500+Math.random()*50, 100+Math.random()*50);

          }
        }
      }
      
      rect(0,0,950,50);
      rect(0,50,50,600);
      rect(50,600,350,50);
      rect(550,600,400,50);
      rect(900,50,50,600);

      if (player.y>200&&player.y<350||player.x>400&&player.x<550){}
      else{rMove()}

      if (player.y>height-10){
        player.y=10;
        screen=9;
        }
      if (kb.presses("e")){
        screen=-13;
      }
    }

      }
      if (screen==17){
        rect(0,0,950,50);
        rect(0,50,50,600);
        rect(50,600,900,50);
        rect(900,50,50,500);
        imageMode(CORNER);
        image(SHAYImage,0,0,950,650);
        if (player.y>500&&player.y<550){}
        else{rMove()}

        fill("blue");
        text("Wow. Creepy. Is this my room?",width/2,height-100);
        fill("white");

        if (player.x>width-10){
          player.x=10;
          screen=9;
          }
      }
      if (screen==15){
        image(apothecaryRugImage,-200,-200,1000,1000);
        image(apothecaryBedImage,100,100,400,400);
        image(apothecaryShayImage,500,200,128,128);
        
        rect(0,0,950,50);
        rect(0,50,50,600);
        rect(50,600,900,50);
        rect(900,50,50,300);
        rect(900,400,50,500);
        
        if (player.y>300&&player.y<350){}
        else{rMove()}

        if (player.x>width-10){
          player.x=10;
          screen=9;
        }

        if (kb.presses("e")){
          key1=0;
          screen=-15;
        }

      }
      if (screen==16){
        image(bumRugImage,-200,-200,1000,1000);
        image(bumBedImage,100,100,400,400);
        image(bumShayImage,500,200,128,128);
        
        rect(0,0,950,50);
        rect(0,50,50,600);
        rect(50,600,900,50);
        rect(900,50,50,400);
        rect(900,500,50,250);

        if (kb.presses("e")){
          screen=-16;
        }
        
        if (player.y>400&&player.y<450){}
        else{rMove()}

        if (player.x>width-10){
          player.x=10;
          screen=9;
        }
        if (flagg1==true){
          if (gameTime%60==0){
            image(redGlitchImage,300+Math.random()*50, 400+Math.random()*50, 200+Math.random()*50, 100+Math.random()*50);
            image(blueGlitchImage,600+Math.random()*50 ,100+Math.random()*50 ,300+Math.random()*50, 100+Math.random()*50);
              image(greenGlitchImage,400+Math.random()*50, 300+Math.random()*50, 300+Math.random()*50, 50+Math.random()*50);
            if (flagg2==true){
              image(redGlitchImage,100+Math.random()*75, 100+Math.random()*75, 400+Math.random()*80, Math.random()*100);
              image(blueGlitchImage,100+Math.random()*50 ,200+Math.random()*50 ,500+Math.random()*50, 10+Math.random()*50);
                image(greenGlitchImage,600+Math.random()*50, 450+Math.random()*100, 500+Math.random()*50, 100+Math.random()*50);

            }
          }
        }
      }
      if (screen==14){
        image(philosophicalRugImage,-200,-200,1000,1000);
        image(philosophicalBedImage,100,100,400,400);
        image(philosophicalShayImage,500,200,128,128);
        gameTime++;
        if (flagg1==true){
          if (gameTime%60==0){
            image(redGlitchImage,300+Math.random()*50, 400+Math.random()*50, 200+Math.random()*50, 100+Math.random()*50);
            image(blueGlitchImage,600+Math.random()*50 ,100+Math.random()*50 ,300+Math.random()*50, 100+Math.random()*50);
              image(greenGlitchImage,400+Math.random()*50, 300+Math.random()*50, 300+Math.random()*50, 50+Math.random()*50);
            if (flagg2==true){
              image(redGlitchImage,100+Math.random()*75, 100+Math.random()*75, 400+Math.random()*80, Math.random()*100);
              image(blueGlitchImage,100+Math.random()*50 ,200+Math.random()*50 ,500+Math.random()*50, 10+Math.random()*50);
                image(greenGlitchImage,600+Math.random()*50, 450+Math.random()*100, 500+Math.random()*50, 100+Math.random()*50);

            }
          }
        }
        
        rect(0,0,950,50);
        rect(0,50,50,600);
        rect(50,600,900,50);
        rect(900,50,50,100);
        rect(900,200,50,450);

        if (player.y>100&&player.y<150){}
        else{rMove()}
        if (player.x>width-10){
          player.x=10;
          screen=9;
        }
        if (kb.presses("e")){
          screen=-14;
        }
      }



  if (screen==-12){
    if (flag12==true){
      gameTime=0;
      flag12=false;
      
    }
    
    if (kb.presses("enter")){
      gameTime=0;
      pos12+=1;
    }

    gameTime++;

    if (gameTime%60==0){
      console.log(gameTime/60);
      console.log(pos12);
    }
    
    player.visible=false;
    background(0);
    image(anxietyShayImage,50,300,128,128);
    image(MCleftImage,player.x-64,player.y-64,128,128);
    textAlign(LEFT);
    textSize(24);

    if(gameTime/60>1){
      fill("blue");
      text("...You're white one.",475,50);
    }
    if (gameTime/60>3){
      fill("white");
      text("So you found me.",50,50);
    }
    if(gameTime/60>5){
      fill("blue");
      text("Yeah. please stop breaking \n my instruments. I like them.",475,100);
    }
    if (gameTime/60>8){
      fill("white");
      text("Nope.",50,100);
    }
    if(gameTime/60>9){
      fill("blue");
      text("...Why???",475,150);
    }
    if (gameTime/60>10){
      fill("white");
      text("The mind is MY domain. \nI get to choose what to do.",50,150);
    }
    if(gameTime/60>12){
      fill("blue");
      text("So that's why you're \nalso not letting me wake up?",475,200);
    }
    if (gameTime/60>14){
      fill("white");
      text("...",50,200);
    }
    if(gameTime/60>15){
      fill("blue");
      text("I've learned a few things\n about me. I didn't like my pet \nBirb,loved buster, and play \noverly complex pieces to try \nto impress people.",475,275);
    }
    if(gameTime/60>19){//
      fill("blue");
      text("This place is my mind, and\nI compartmentalize a lot. And up\nuntil recently, I had\nmy anxiety locked up.",475,425);
    }
    if(gameTime/60>23){
      fill("blue");
      text("Thanks to you, I also know I'm \nnot dead yet. In a coma from\ndoing one of the things I love.",475,550);
    }
    if(gameTime/60>3&&pos12==1){
      background(0);
      image(anxietyShayImage,50,300,128,128);
      image(MCleftImage,player.x-64,player.y-64,128,128);
      fill("blue");
      text("I didn't regret it, and I know\n you don't. So what's stopping\n you from waking up.",475,50);
    }
    if (gameTime/60>6&&pos12==1){
      fill("white");
      text("What if doing one thing we\n loved destroys our ability \nto do the other?",50,50);
    }
    if(gameTime/60>8&&pos12==1){
      fill("white");
      text("What if we can't PLAY anymore",50,150);
    }
  if(gameTime/60>10&&pos12==1){
    fill("blue");//
    text("We don't get to choose what we \ncan do. We can only hope things\n get better. And when that \nbecomes too much, find a new path.\n We can always try. Always hope,\n but you don't know what's going to \nhappen if you don't try.",475,200);
  }
    if(gameTime/60>15&&pos12==1){
      fill("white");
      text("...I'm still scared.",50,200);
    }
    if(gameTime/60>17&&pos12==1){
      fill("blue");
      text("Play a song with me.",475,400);
    }
    if(gameTime/60>19&&pos12==1){
      fill("white");
      text("no.",50,225);
    }
    if(gameTime/60>20&&pos12==1){
      fill("blue");
      text("yes.",475,425);
    }
    if(gameTime/60>21&&pos12==1){
      fill("white");
      text("no.",50,250);
    }
    if(gameTime/60>22&&pos12==1){
      fill("blue");
      text("yes.",475,450);
    }
    if(gameTime/60>23&&pos12==1){
      fill("white");
      text("NO. The mind is supposed \nto be MY domain. MY world.\n MY rules.",50,450);
    }
    if(gameTime/60>25&&pos12==1){
      fill("blue");
      text("Well, I'm here now. So Im \ngoing to play whether you are \nor aren't joining.",475,500);
    }
    if(gameTime/60>27&&pos12==1){
      fill("white");
      text("Suit yourself.",50,550);
    }
    if(gameTime/29>55&&pos12==2){
      screen=101;
    }
}
  
  if (screen==-13){
    if (flag13_1==true){
      gameTime=0;
      flag13_1=false;
    }
    gameTime++;
    player.visible=false;
    background(0);
    image(coolShayImage,width/2-80,height/2-50,128,128);
    image(rudeShayImage,width/2,height/2-50,128,128);
    image(MCbackImage,player.x-64,player.y-64,128,128);
    textAlign(LEFT);
    textSize(24);

    if (gameTime/60>1){
      fill("red");
      text("Yo. Whatcha Lookin at?",50,50);
    }
    if (gameTime/60>3){
      fill("orange");
      text("Chill out, COOLSHAY.\n Hey normal Shay.",50,100);
    }
    if (gameTime/60>5){
      fill("blue");
      text("...What's happening?\n Who are you??",600,100);
    }
    if (gameTime/60>7){
      fill("red");
      text("Sup. I'm RUDESHAY. That's COOLSHAY",50,200);
    }
    if (gameTime/60>9){
      fill("blue");
      text("..Alright. So question-",600,200);
    }
    if (gameTime/60>11){
      fill("orange");
      text("Yeah yeah yeah, \nyou want our help right?",50,250);
    }
    if (gameTime/60>13){
      fill("blue");
      text("Nope. I just \nwanted to know-",600,250);
    }
    if (gameTime/60>15){
      fill("red");
      text("So you DO need our help.",50,350);
    }
    if (gameTime/60>17){
      fill("blue");
      text("No I really don't.",600,350);
    }
    if (gameTime/60>19){
      fill("orange");
      text("Beat us in a guitar battle\n and we'll help!",50,400);
    }
    if (gameTime/60>21){
      fill("blue");
      text("I'm good-",600,400);
    }
    if (gameTime/60>22){
      screen=100;
    }
  }
  if (screen==-13.1){
    if (flag13_2==true){
      gameTime=0;
      flag13_2=false;
    }
    background(0);
    image(coolShayImage,width/2-80,height/2-50,128,128);
    image(rudeShayImage,width/2,height/2-50,128,128);
    image(MCbackImage,player.x-64,player.y-64,128,128);
    textAlign(LEFT);
    textSize(24);
    gameTime++;
    if (gameTime/60>1){
      fill("red");
      text("You kinda suck",50,50);
    }
    if (gameTime/60>2){
      fill("blue");
      text("ouch",600,50);
      fill("orange");
      text("You did better than\n I thought, though.",50,100);
    }
    if (gameTime/60>3){
      fill("blue");
      text("...thanks?",600,100);
    }
    if (gameTime/60>4){
      fill("red");
      text("Anyways, What did you\n want to ask us?",50,150);
    }
    if (gameTime/60>6){
      fill("blue");
      text("...what are the \nrugs so big??",600,200);
  }
    if (gameTime/60>8){
      fill("orange");
      text("Cause Rugs are the best.",50,250);
  }
    if (gameTime/60>10){
      fill("blue");
      text("..But why rugs??",600,300);
  }
    if (gameTime/60>12){
        fill("red");
        text("cause...",50,300);
    }
    if (gameTime/60>14){
        fill("orange");
        text("ANYWAYS, we do have advice.",50,350);
    }
    if (gameTime/60>16){
        fill("red");
        text("You know I'm red \nand he's orange...",50,400);
    }
    if (gameTime/60>18){
        fill("orange");
        text("But beware white.",50,450);
    }
    if (gameTime/60>20){
      fill("red");
      text("Adios!",50,500);
      fill("white");
    }
    if (gameTime/60>21&&kb.presses("enter")){
     screen=13;
  }
}
  if (screen==-14){
    if (flag14==true){
      gameTime=0;
      flag14=false;
    }
    gameTime++;
  if (gameTime/60>2){
    textAlign(LEFT);
    fill("grey");
    text("hey. I'm PHILOSOPHICAL-SHAY.\nNot Emo. Philosophical.",200,100);
  }
  if (gameTime/60>4){
    fill("blue");
    text("..Alright.",700,100);
    fill("white");
  }
    if (gameTime/60>6){
      textAlign(LEFT);
      fill("grey");
      text("If you want my advice,\n always keep HOPE.\n I know a guy who didn't,\n and he's not in a very good\nplace right now.",200,250);
      fill("white");
    }
    if (gameTime/60>10&&kb.presses("enter")){
      screen=14;
    }
  }
  
  if (screen==-15){
    if (flag15==true){
      gameTime=0;
      player.visible=false;
      background(0)
      image(apothecaryShayImage,500,200,128,128);
      image(MCleftImage,player.x-64,player.y-64,128,128);
      flag15=false;
    }
    gameTime++;
    if (gameTime/60>1){
      textAlign(LEFT);
      fill("blue");
      text("...You're white one?",600,100);
    }
    if (gameTime/60>4){
      textAlign(LEFT);
      fill("purple");
      text("No, I'm purple. Light purple.\n I even have dark purple accents.",100,50);
    }
    if (gameTime/60>7){
      textAlign(LEFT);
      fill("blue");
      text("...",600,200);
    }
    if (gameTime/60>10){
      textAlign(LEFT);
      fill("purple");
      text("Fine. Take this old key.\n it's got a picture of \n me, COOLSHAY, and RUDESHAY\n hanging out at the campfire.\n I don't need the key anymore.",100,150);
    }
    if (gameTime/60>15){
      textAlign(LEFT);
      fill("blue");
      text("What's the key for?",600,250);
    }
    if (gameTime/60>17){
      textAlign(LEFT);
      fill("purple");
      text("It's the key to ANXIETYSHAY,\n the door to the left then top.\n He used to bother us all.\n Break us down. \n But he let up on us.",100,300);
    }
    if (gameTime/60>23){
      textAlign(LEFT);
      fill("blue");
      text("...Why?",600,350);
    }
    if (gameTime/60>24){
      textAlign(LEFT);
      fill("purple");
      text(".....Because he's got a new target.\n Take the key, you need it \nmore than me anyways.\n",100,450);
    }
    if (gameTime/60>27){
      textAlign(LEFT);
      fill("purple");
      text("Oh, and if you were wondering,\n He's the white one.",100,550);
      fill("white");
    }
    if (gameTime/60>30&&kb.presses("enter")){
      screen=15;
    }
  }

    
  if (screen==-16){
    if (flag16==true){
      gameTime=0;
      flag16=false;
    }
    gameTime++;
    if (gameTime/60>1){
      textAlign(LEFT);
      fill("blue");
      text("Your pants...",600,100);
    }
    if (gameTime/60>3){
      fill("blue");
      text("You like my pants?",100,100);
    }
    if (gameTime/60>5){
      fill("blue");
      text("No...",600,150);
    }
    if (gameTime/60>7){
      fill("blue");
      text("What's wrong with my pants?...",100,150);
    }
    if (gameTime/60>9){
      fill("blue");
      text("Nevermind... Why do you\n have the same color\n as me?",600,225);
    }
    if (gameTime/60>11){
      fill("blue");
      text("I dunno. I'm BumSHAY.\n Are you a bum?",150,250);
      fill("white");
    }
    if(gameTime/60>14&&kb.presses("enter")){
      screen=16;
    }
  }

  if (screen==102){
    background(0);
    player.visible=false;
    electric.visible=false;
    if (flag102==true){
      flag102=false;
      fallenDownSound.stop();
      gameTime =0;
      setTimeout(() => {
        BoneTrouselSound.play();
      }, 2000);
      camera.zoom = 16;
      
      BoneTrousle = new Tiles(
        [ '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '..=...',
          '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '..=...',
          '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '..=...',
          '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '..=...',
          '......',
         '......',
            '......',
            '...=..',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '...=..',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '..=...',
            '.=....',
            '..=...',
            '......',
            '.=....',
            '......',
            '..=...',
            '...=..',
            '....=.',
            '......',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '..=...', 
            '.=....',
            '......',
            '......',
            '......',
            '.=....',
            '..=...',
            '.=....',
            '......',
            '.=....',
            '..=...',
            '...=..',
            '......',
            '....=.',
            '......',
            '...=..',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '....=.',
            '......',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '.=....',
            '..=...',
            '.=....',
            '..=...',
            '...=..',
            '....=.',
            '.....=',
            '....=.',
            '......',
            '...=..',
            '......',
            '..=...',
            '......',
            '..=...',
            '.=....',
            '=.....',
            '......',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '....=.',
            '......',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '......',
            '......',
            '.=....',
            '..=...',
            '.=....',
            '......',
            '.=....',
            '..=...',
            '...=..',
            '......',
            '....=.',
            '......',
            '...=..',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '....=.',
            '......',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '......',
            '......',
            '..=...',
            '......',
            '.=....',
            '=.....',
            '.=....',
            '......',
            '..=...',
            '...=..',
            '....=.',
            '.....=',
            //'......',
            '..=...',
            '.=....',
            '=.....',
            //'......',
            '.=....',
            '..=...',
            '...=..',
            '....=.',
            '......',
            '.....=',
            '....=.',
            '...=..',
            '......',
            '....=.',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '=.....',
            '......',
            '......',
            '......',
            '..=...',
            '......',
            '.=....',
            '=.....',
            '.=....',
            '......',
            '..=...',
            '...=..',
            '....=.',
            '.....=',
            //'......',
            '..=...',
            '.=....',
            '=.....',
            //'......',
            '.=....',
            '..=...',
            '...=..',
            '....=.',
            '......',
            '.....=',
            '......',
            '...=..',
            '......',
            '....=.',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '=.....',
            '......',
            '......',
            '......',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '....=.',
            '......',
            '..=...',
            '...=..',
            '....=.',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '..=...',
            '...=..',
            '....=.',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '....=.',
            '......',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '.=....',
            '=.....',
            '......',
            '......',
            '......',
            '...=..',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '.=....',
            '..=...',
            '...=..',
            '....=.',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '..=...',
            '...=..',
            '....=.',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '....=.',
            '......',
            '.....=',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '......',
            '..=...',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '......',
            '..=...',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '......',
            '..=...',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '......',
            '..=...',
            '......',
            '......',
            '......',
            '..=...',
            '.=....',
            '..=...',
            '...=..',
            '....=.',
            '.....=',
            '....=.',
            '......',
            '....=.',
            '......',
            '...=..',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '=.....',
            '......',
            '......',
            '......',
            '...=..',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '...=..',
            '....=.',
            '......',
            '.....=',
            '......',
            '....=.',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '=.....',
            '......',
            '......',
            '......',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '....=.',
            '......',
            '..=...',
            '...=..',
            '....=.',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '..=...',
            '...=..',
            '....=.',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '....=.',
            '......',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '.=....',
            '=.....',
            '......',
            '......',
            '......',
            '...=..',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '.=....',
            '..=...',
            '...=..',
            '....=.',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '..=...',
            '...=..',
            '....=.',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '....=.',
            '......',
            '.....=',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '......',
            '..=...',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '......',
            '..=...',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '......',
            '..=...',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '......',
            '..=...',
            ],450, -2070,
            keys.w + 1.25, keys.h
          );

          for (let sprite of allSprites) {
            if (sprite.tile == '=') {
              sprite.shape = 'circle';
              sprite.vel.y = 0.41667;
              let green = Math.floor(Math.random()*255);
              sprite.color = color(0,255,green);
            }
            keys.cull(5000, 0, 100, 100);
          }
        }
      fill(250);
      rect(60,0,10,650);
      rect(160,0,10,650);
      rect(260,0,10,650);
      rect(360,0,10,650);
      rect(460,0,10,650);
      rect(560,0,10,650);
      fill("yellow");
      rect(0,height-100,1000,100);

      gameTime++;

      fill("white");
      textSize(48);
      for (let sprite of allSprites) {
        if (sprite.y>330&&sprite.y<360&&sprite.tile == '=') {
          if (sprite.y>330&&sprite.x>449&&sprite.x<451){
            if (kb.pressing("e")){
              sprite.remove();
              score3++;
              combo3++;
            }
          }
          if (kb.presses("r")){
            if (sprite.y>330&&sprite.x>455&&sprite.x<457){
              sprite.remove();
              score3++;
              combo3++;
            }
          }
          if (kb.presses("t")){
            if (sprite.y>330&&sprite.x>461&&sprite.x<463){
              sprite.remove();
              score3++;
              combo3++;
            }
          }
          if (kb.presses("y")){
            if (sprite.y>330&&sprite.x>468&&sprite.x<470){
              sprite.remove();
              score3++;
              combo3++;
            }
          }
          if (kb.presses("u")){
            if (sprite.y>330&&sprite.x>474&&sprite.x<476){
              sprite.remove();
              score3++;
              combo3++;
            }
          }
          if (kb.presses("i")){
            if (sprite.y>330&&sprite.x>480&&sprite.x<482){
              sprite.remove();
              score3++;
              combo3++;
            }
          }
        }
        if (sprite.y>370&&sprite.y<372){combo3=0}
      }
      if (combo3>hCombo3){hCombo3=combo3}
      text("Score: "+score3+"\nCombo: "+combo3+"\nHighest \nCombo: "+ hCombo3,750,200);
      if (gameTime/60>100){
        fallenDownSound.loop();
        gameTime=0;
        flagg1=true;
        screen=7;
      }
    }
  
  if (screen==101){
    background(0);
    player.visible=0;
    guitar.visible=0;
    if (flag101==true){
      flag101=false;
      fallenDownSound.stop();
      gameTime =0;
      setTimeout(() => {
        FinaleSound.play();
      }, 2000);
      camera.zoom = 16;
      Finale = new Tiles(
        [
            '....=.',
            '..=...',
            '....=.',
            '..=...',
            '....=.',
            '.=....',
            '...=..',
            '.=....',
            '...=..',
            '..=...',
            '...=..',
            '....=.',
            '.....=',
            '....=.',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '=.....',
            '......',
            '.=....',
            '..=...',
            '.=....',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '...=..',
            '......',
            '=.....',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '....=.',
            '...=..',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '.=....',
            '..=...',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '.....=',
            '....=.',
            '...=..',
            '....=.',
            '..=...',
            '...=..',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '.=....',
            '..=...',
            '......',
            '....=.',
            '..=...',
            '....=.',
            '..=...',
            '....=.',
            '.=....',
            '...=..',
            '.=....',
            '...=..',
            '..=...',
            '...=..',
            '....=.',
            '.....=',
            '....=.',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '=.....',
            '......',
            '.=....',
            '..=...',
            '.=....',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '...=..',
            '......',
            '=.....',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '....=.',
            '...=..',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '.=....',
            '..=...',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '.....=',
            '....=.',
            '...=..',
            '....=.',
            '..=...',
            '...=..',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '.=....',
            '..=...',
            '......',
          '....=.',
            '..=...',
            '....=.',
            '..=...',
            '....=.',
            '.=....',
            '...=..',
            '.=....',
            '...=..',
            '..=...',
            '...=..',
            '....=.',
            '.....=',
            '....=.',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '=.....',
            '......',
            '.=....',
            '..=...',
            '.=....',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '...=..',
            '......',
            '=.....',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '....=.',
            '...=..',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '.=....',
            '..=...',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '.....=',
            '....=.',
            '...=..',
            '....=.',
            '..=...',
            '...=..',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '.=....',
            '..=...',
            '......',
            '....=.',
            '..=...',
            '....=.',
            '..=...',
            '....=.',
            '.=....',
            '...=..',
            '.=....',
            '...=..',
            '..=...',
            '...=..',
            '....=.',
            '.....=',
            '....=.',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '=.....',
            '......',
            '.=....',
            '..=...',
            '.=....',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '...=..',
            '......',
            '=.....',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '....=.',
            '...=..',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '.=....',
            '..=...',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '.....=',
            '....=.',
            '...=..',
            '....=.',
            '..=...',
            '...=..',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '.=....',
            '..=...',
            '......',
            '......',
            '......',
          //run
          '.....=',
          '......',
          '......',
          '......',
          '....=.',
          '......',
          '.=...',
          '......',
          '...=..',
          '....=.',
          '...=..',
          '......',
          '...=..',
          '......',
          '.=....',
          '......',
          '...=..',
          '....=.',
          '...=..',
          '......',
          '...=..',
          '......',
          '...=..',
          '......',
          '.....=',
          '...=..',
          '..=...',
          '......',
          '..=...',
          '......',
          '=.....',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '....=.',
          '.....=',
          '....=.',
          '......',
          '....=.',
          '...=..',
          '..=...',
          '......',
          '..=...',
          '......',
          '......',
          '=.....',
          '......',
          '......',
          '..=...',
          '....=.',
          '...=..',
          '......',
          '...=..',
          '......',
          '..=...',
          '......',
          '....=.',
          '...=..',
          '..=...',
          '......',
          '..=...',
          '......',
          '......',
          '......',
          '.....=',
          '......',
          '......',
          '......',
          '....=.',
          '......',
          '.=....',
          '......',
            '...=..',
            '....=.',
            '...=..',
            '......',
            '...=..',
            '......',
            '.=....',
            '......',
            '...=..',
            '....=.',
            '...=..',
            '......',
            '...=..',
            '......',
            '...=..',
            '......',
            '.....=',
            '...=..',
            '..=...',
            '......',
            '..=...',
            '......',
            '......',
            '=.....',
            '......',
            '......',
            '..=...',
            '......',
            '...=..',
            '......',
            '....=.',
            '.....=',
            '....=.',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '..=...',
            '......',
            '......',
            '=.....',
            '......',
            '......',
            '..=...',
            '....=.',
            '...=..',
            '......',
            '...=..',
            '......',
            '..=...',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '..=...',
            '......',
          //
            '..=...',
            '..=...',
            '..=...',
            '..=...',
            '......',
            '......',
            '......',
            '...=..',
            '......',
            '....=.',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '.=....',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '==....',
            '......',
            '......',
            '......',
            '......',
            '..=...',
            '......',
            '......',
            '......',
            '...=..',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '....==',
            '......',
            '......',
            '......',
            '....=.',
            '......',
            '......',
            '......',
            '...=..',
            '......',
            '......',
            '......',
            '..=...',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '.=....',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '==....',
            '......',
            '......',
            '......',
            '......',
            '=.....',
            '......',
            '......',
            '......',
            '.=....',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '.==...',
            '......',
            '......',
            '......',
            '......',
            '...=..',
            '......',
            '......',
            '......',
            '......',
            '..=...',
            '......',
            '......',
            '......',
            '.=....',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
            '......',
          
            //
            '....=.',
            '......',
            '.....=',
            '......',
            '...=..',
            '......',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '..=...',
            '......',
            '=.....',
            '......',
            '..=...',
            '...=..',
            '..=...',
            '......',
            '..=...',
            '......',
            '.=....',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '.=....',
            '......',
            '......',
            '=.....',
            '......',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '......',
            '....=.',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '.=....',
            '......',
            '=.....',
            '......',
            '..=...',
            '...=..',
            '..=...',
            '......',
            '..=...',
            '......',
            '.=....',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '.=....',
            '......',
            '......',
            '......',
            '......',
            //
            '....=.',
            '......',
            '.....=',
            '......',
            '...=..',
            '......',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '..=...',
            '......',
            '=.....',
            '......',
            '..=...',
            '...=..',
            '..=...',
            '......',
            '..=...',
            '......',
            '.=....',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '.=....',
            '......',
            '......',
            '=.....',
            '......',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '......',
            '....=.',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '.=....',
            '......',
            '=.....',
            '......',
            '..=...',
            '...=..',
            '..=...',
            '......',
            '..=...',
            '......',
            '.=....',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '.=....',
            '......',
            '......',
            '......',
            '......',
            //
            '....=.',
            '......',
            '.....=',
            '......',
            '.=....',
          '  ......',
            '...=..',
            '......',
            '.....=',
            '......',
            '....=.',
            '...=..',
            '..=...',
            '......',
            '..=...',
            '......',
            '=.....',
            '......',
            '..=...',
            '...=..',
            '..=...',
            '......',
            '..=...',
            '......',
            '.=....',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '.=....',
            '......',
            '......',
            '=.....',
            '......',
            '......',
            '.=....',
            '......',
            '..=...',
            '......',
            '...=..',
            '......',
            '....=.',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '.=....',
            '......',
            '=.....',
            '......',
            '..=...',
            '...=..',
            '..=...',
            '......',
            '..=...',
            '......',
            '.=....',
            '......',
            '...=..',
            '..=...',
            '.=....',
            '......',
            '.=....',
          '......',
          '......',
          '......',
          //
          '....=.',
          '......',
          '.....=',
          '......',
          '...=..',
          '......',
          '.....=',
          '......',
          '....=.',
          '...=..',
          '..=...',
          '......',
          '..=...',
          '......',
          '=.....',
          '......',
          '..=...',
          '...=..',
          '..=...',
          '......',
          '..=...',
          '......',
          '.=....',
          '......',
          '...=..',
          '..=...',
          '.=....',
          '......',
          '.=....',
          '......',
          '......',
          '=.....',
          '......',
          '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '....=.',
          '......',
          '...=..',
          '..=...',
          '.=....',
          '......',
          '.=....',
          '......',
          '=.....',
          '......',
          '..=...',
          '...=..',
          '..=...',
          '......',
          '..=...',
          '......',
          '.=....',
          '......',
          '...=..',
          '..=...',
          '.=....',
          '......',
          '.=....',
          ],450, -3750,
          keys.w + 1.25, keys.h
        );

        for (let sprite of allSprites) {
          if (sprite.tile == '=') {
            sprite.shape = 'circle';
            sprite.vel.y = 0.52778;
            let red = Math.floor(Math.random()*255);
            sprite.color = color(255,red,0);
          }
          keys.cull(10000, 0, 100, 100);
        }
      }
    fill(250);
    rect(60,0,10,650);
    rect(160,0,10,650);
    rect(260,0,10,650);
    rect(360,0,10,650);
    rect(460,0,10,650);
    rect(560,0,10,650);
    fill("yellow");
    rect(0,height-100,1000,100);

    gameTime++;
    
    fill("white");
    textSize(48);
    for (let sprite of allSprites) {
      if (sprite.y>330&&sprite.y<360&&sprite.tile == '=') {
        if (sprite.y>330&&sprite.x>449&&sprite.x<451){
          if (kb.pressing("e")){
            sprite.remove();
            score1++;
            combo1++;
          }
        }
        if (kb.presses("r")){
          if (sprite.y>330&&sprite.x>455&&sprite.x<457){
            sprite.remove();
            score1++;
            combo1++;
          }
        }
        if (kb.presses("t")){
          if (sprite.y>330&&sprite.x>461&&sprite.x<463){
            sprite.remove();
            score1++;
            combo1++;
          }
        }
        if (kb.presses("y")){
          if (sprite.y>330&&sprite.x>468&&sprite.x<470){
            sprite.remove();
            score1++;
            combo1++;
          }
        }
        if (kb.presses("u")){
          if (sprite.y>330&&sprite.x>474&&sprite.x<476){
            sprite.remove();
            score1++;
            combo1++;
          }
        }
        if (kb.presses("i")){
          if (sprite.y>330&&sprite.x>480&&sprite.x<482){
            sprite.remove();
            score1++;
            combo1++;
          }
        }
      }
      if (sprite.y>370&&sprite.y<372){combo1=0}
    }
    if (combo1>hCombo1){hCombo1=combo1}
    textAlign(CENTER);
    text("Score: "+score1+"\nCombo: "+combo1+"\nHighest \nCombo: "+ hCombo1,750,200);
    if (gameTime/60>135){
      fallenDownSound.loop();
      gameTime=0;
      flagg3=true;
      screen=-3;
    }
  }
  if (screen==100){
    background(0);
    if (flag100==true){
      gameTime=0;
      flag100=false;
      fallenDownSound.stop();
      spiderDanceSound.play();
      camera.zoom = 16;
      Spider_Dance = new Tiles(
        [
          '......',
          '......',
          '......',
          '....=.',
          '......',
          '...=..',
          '......',
          '..=...',
          '......',
          '=.....',
          '......',
          '.=....',
          '......',
          '..=...',
          '...=..',
          '....=.',
          '...=..',
          '..=...',
          '......',
          '......',
          '...=..',
          '......',
          '..=...',
          '...=..',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '.....=',
          '......',
          '....=.',
          '....=.',
          '...=..',
          '....=.',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '......',
          '......',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '......',
          '......',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '....=.',
          '....=.',
          '...=..',
          '....=.',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '......',
          '......',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '......',
          '......',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '....=.',
          '....=.',
          '...=..',
          '....=.',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '......',
          '......',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '......',
          '......',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '....=.',
          '......',
          '......',
          '......',
          //ba da da ba da da ba da da
          '.....=',
          '......',
          '....=.',
          '......',
          '.....=',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '=.....',
          '......',
          '......',
          '.=....',
          '......',
          '......',
          '=.....',
          '..=...',
          '...=..',
          '......',
          '.....=',
          '......',
          '=.....',
          '.=....',
          '..=...',
          '.=....',
          '=.....',
          '...=..',
          '..=...',
          '.=....',
          '..=...',
          '...=..',
          '......',
          '.=....',
          '=.....',
          '..=...',
          '...=..',
          '......',
          '..=...',
          '...=..',
          '......',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '....=.',
          '......',
          '.....=',
          '......',
          '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '....=.',
          '......',
          '...=..',
          '......',
          '....=.',
          '......',
          '.....=',
          '......',
          '.....=',
          '....=.',
          '.....=',
          '...===',
          '.....=',
          '....=.',
          '.....=',
          '..===.',
          '.....=',
          '....=.',
          '.....=',
          '.===..',
          '.....=',
          '....=.',
          '.....=',
          '===...',
          '.....=',
          '....=.',
          '.....=',
          '....=.',
          '.....=',
          '....=.',
          '.....=',
          '...=..',
          '.....=',
          '....=.',
          '.....=',
          '..=...',
          '.....=',
          '....=.',
          '.....=',
          '..=...',
          '....=.',
          '...=..',
          '.....=',
          '=.....',
          '.....=',
          '....=.',
          '.....=',
          '.=....',
          '.....=',
          '....=.',
          '.....=',
          '..=...',
          '.....=',
          '....=.',
          '.....=',
          '..=...',
          '......',
          //crazy
          '....=.',
          '......',
          '.....=',
          '......',
          '....=.',
          '......',
          '.....=',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '=.....',
          '......',
          '......',
          '.=....',
          '......',
          '......',
          '=.....',
          '..=...',
          '...=..',
          '......',
          '.....=',
          '......',
          '=.....',
          '.=....',
          '..=...',
          '.=....',
          '=.....',
          '...=..',
          '..=...',
          '.=....',
          '..=...',
          '...=..',
          '......',
          '.=....',
          '=.....',
          '..=...',
          '...=..',
          '......',
          '..=...',
          '...=..',
          '......',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '....=.',
          '......',
          '.....=',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          //
          '....==',
          '......',
          '....=.',
          '.....=',
          '......',
          '....=.',
          '......',
          '....=.',
          '......',
          '....=.',
          '.....=',
          '......',
          '....=.',
          '.....=',
          '......',
          '......',
          '......',
          '....=.',
          '.....=',
          '......',
          '....=.',
          '.....=',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '...=..',
          '..=...',
          '......',
          '...=..',
          '......',
          '...=..',
          '....=.',
          '.....=',
          '....=.',
          '......',
          '....=.',
          '.....=',
          '......',
          '....=.',
          '.....=',
          '......',
          '......',
          '......',
          '....=.',
          '.....=',
          '......',
          '....=.',
          '.....=',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '..=...',
          '...=..',
          '......',
          '.....=',
          '....=.',
          '......',
          '.....=',
          '......',
          '....=.',
          '......',
          '....=.',
          '.....=',
          '......',
          '....=.',
          '.....=',
          '......',
          '......',
          '......',
          '....=.',
          '.....=',
          '......',
          '....=.',
          '.....=',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '...=..',
          '..=...',
          '......',
          '...=..',
          '......',
          '...=..',
          '....=.',
          '.....=',
          '....=.',
          '......',
          '....=.',
          '.....=',
          '......',
          '....=.',
          '.....=',
          '......',
          '......',
          '......',
          '....=.',
          '.....=',
          '......',
          '....=.',
          '.....=',
          //pt2
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '..=...',
          '...=..',
          '......',
          '.....=',
          '....=.',
          '......',
          '.....=',
          '......',
          '....=.',
          '......',
          '...==.',
          '.....=',
          '..=...',
          '....=.',
          '...=.=',
          '......',
          '......',
          '......',
          '....=.',
          '.....=',
          '......',
          '....=.',
          '..=..=',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '...=..',
          '..=...',
          '......',
          '...=..',
          '......',
          '...=..',
          '....=.',
          '.....=',
          '....=.',
          '......',
          '....=.',
          '=....=',
          '=.....',
          '.=..=.',
          '..=..=',
          '......',
          '......',
          '......',
          '....=.',
          '.....=',
          '......',
          '....=.',
          '..=..=',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '.....=',
          '....=.',
          '......',
          '.....=',
          '......',
          '....=.',
          '......',
          '....=.',
          '.....=',
          '......',
          '....=.',
          '.....=',
          '......',
          '......',
          '......',
          '....=.',
          '.....=',
          '......',
          '....=.',
          '.....=',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          '...=..',
          '..=...',
          '......',
          '...=..',
          '......',
          '...=..',
          '....=.',
          '.....=',
          '....=.',
          '......',
          '....=.',
          '.....=',
          '......',
          '....=.',
          '.....=',
          '......',
          '......',
          '......',
          '....=.',
          '.....=',
          '......',
          '....=.',
          '.....=',
          '......',
          '......',
          '......',
          '......',
          '......',
          '......',
          //pt1
          '....=.',
          '......',
          '...=..',
          '......',
          '..=...',
          '......',
          '=.....',
          '......',
          '.=....',
          '......',
          '..=...',
          '...=..',
          '....=.',
          '...=..',
          '..=...',
          '......',
          '......',
          '...=..',
          '......',
          '..=...',
          '...=..',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '.....=',
          '......',
          '....=.',
          '....=.',
          '...=..',
          '....=.',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '......',
          '......',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '......',
          '......',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '....=.',
          //
          '......',
          '......',
          '......',
          '.....=',
          '....=.',
          '...=..',
          '....=.',
          '...=..',
          '......',
          '.....=',
          '....=.',
          '.....=',
          '....=.',
          '......',
          '.....=',
          '......',
          '.=....',
          '=.....',
          '.=....',
          '..=...',
          '.=....',
          '..=...',
          '...=..',
          '....=.',
          '...=..',
          '..=...',
          '...=..',
          '....=.',
          '...=..',
          '..=...',
          '......',
          '...=..',
          '..=...',
          '.=....',
          '....=.',
          '......',
          '..=...',
          '......',
          '...=..',
          '..=...',
          '...=..',
          '..=...',
          '...=..',
          '..=...',
          '......',
          '...=..',
          '.....',
          '..=...',
          '...=..',
          '..=...',
          '...=..',
          '..=...',
          '......',
          '...=..',
          '......',
          '....=.',
          '....=.',
          '...=..',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '.....=',
          //
          '......',
          '......',
          '......',
          '....=.',
          '......',
          '...=..',
          '......',
          '..=...',
          '......',
          '=.....',
          '......',
          '.=....',
          '......',
          '..=...',
          '...=..',
          '....=.',
          '...=..',
          '..=...',
          '......',
          '......',
          '...=..',
          '......',
          '..=...',
          '...=..',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '.....=',
          '......',
          '....=.',
          '....=.',
          '...=..',
          '....=.',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '......',
          '......',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '......',
          '......',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '....=.',
          '....=.',
          '...=..',
          '....=.',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '......',
          '......',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '......',
          '......',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '....=.',
          '....=.',
          '...=..',
          '....=.',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '......',
          '......',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '......',
          '......',
          '......',
          '....=.',
          '...=..',
          '......',
          '....=.',
          '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '....=.',
          //
          '......',
          '......',
          '......',
          '.....=',
          '......',
          '....=.',
          '......',
          '.....=',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '=.....',
          '......',
          '......',
          '.=....',
          '......',
          '......',
          '=.....',
          '..=...',
          '...=..',
          '......',
          '.....=',
          '......',
          '=.....',
          '.=....',
          '..=...',
          '.=....',
          '=.....',
          '...=..',
          '..=...',
          '.=....',
          '..=...',
          '...=..',
          '......',
          '.=....',
          '=.....',
          '..=...',
          '...=..',
          '......',
          '..=...',
          '...=..',
          '......',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '....=.',
          '......',
          '.....=',
          '......',
          '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '....=.',
          '......',
          '...=..',
          '......',
          '....=.',
          '......',
          '.....=',
          '......',
          '.....=',
          '....=.',
          '.....=',
          '...===',
          '.....=',
          '....=.',
          '.....=',
          '..===.',
          '.....=',
          '....=.',
          '.....=',
          '.===..',
          '.....=',
          '....=.',
          '.....=',
          '===...',
          '.....=',
          '....=.',
          '.....=',
          '....=.',
          '.....=',
          '....=.',
          '.....=',
          '...=..',
          '.....=',
          '....=.',
          '.....=',
          '..=...',
          '.....=',
          '....=.',
          '.....=',
          '..=...',
          '....=.',
          '...=..',
          '.....=',
          '=.....',
          '.....=',
          '....=.',
          '.....=',
          '.=....',
          '.....=',
          '....=.',
          '.....=',
          '..=...',
          '.....=',
          '....=.',
          '.....=',
          '..=...',
          //crazy
          '......',
          '......',
          '......',
          '..=...',
          '......',
          '....=.',
          '......',
          '.....=',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '=.....',
          '......',
          '......',
          '.=....',
          '......',
          '......',
          '=.....',
          '..=...',
          '...=..',
          '......',
          '.....=',
          '=.....',
          '.=....',
          '..=...',
          '.=....',
          '=.....',
          '...=..',
          '..=...',
          '.=....',
          '..=...',
          '...=..',
          '......',
          '.=....',
          '=.....',
          '..=...',
          '...=..',
          '......',
          '..=...',
          '...=..',
          '......',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '....=.',
          '......',
          '.....=',
          '......',
          '......',
          '....=.',
          '......',
          '.....=',
          '......',
          '....=.',
          '......',
          '.....=',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '.=....',
          '......',
          '..=...',
          '......',
          '=.....',
          '......',
          '......',
          '.=....',
          '......',
          '......',
          '=.....',
          '..=...',
          '...=..',
          '......',
          '.....=',
          '......',
          '=.....',
          '.=....',
          '..=...',
          '.=....',
          '=.....',
          '...=..',
          '..=...',
          '.=....',
          '..=...',
          '...=..',
          '......',
          '.=....',
          '=.....',
          '..=...',
          '...=..',
          '......',
          '..=...',
          '...=..',
          '......',
          '......',
          '..=...',
          '......',
          '...=..',
          '......',
          '....=.',
          '......',
          '.....='
        ],
        450, -5160,
        keys.w + 1.25, keys.h
      );

      for (let sprite of allSprites) {
        if (sprite.tile == '=') {
          sprite.shape = 'circle';
          sprite.vel.y = 0.63888;
          let purp = 50+Math.floor(Math.random()*150);
          sprite.color = color(purp,0,255);
        }
        keys.cull(10000, 100, 100, 100);
      }
    }
    fill(250);
    rect(60,0,10,650);
    rect(160,0,10,650);
    rect(260,0,10,650);
    rect(360,0,10,650);
    rect(460,0,10,650);
    rect(560,0,10,650);
    fill("yellow");
    rect(0,height-100,1000,100);

    gameTime++;

    fill("white");
    textSize(48);

    for (let sprite of allSprites) {
      if (sprite.y>330&&sprite.y<360&&sprite.tile == '=') {
        if (sprite.y>330&&sprite.x>449&&sprite.x<451){
          if (kb.pressing("e")){
            sprite.remove();
            score2++;
            combo2++;
          }
        }
        if (kb.presses("r")){
          if (sprite.y>330&&sprite.x>455&&sprite.x<457){
            sprite.remove();
            score2++;
            combo2++;
          }
        }
        if (kb.presses("t")){
          if (sprite.y>330&&sprite.x>461&&sprite.x<463){
            sprite.remove();
            score2++;
            combo2++;
          }
        }
        if (kb.presses("y")){
          if (sprite.y>330&&sprite.x>468&&sprite.x<470){
            sprite.remove();
            score2++;
            combo2++;
          }
        }
        if (kb.presses("u")){
          if (sprite.y>330&&sprite.x>474&&sprite.x<476){
            sprite.remove();
            score2++;
            combo2++;
          }
        }
        if (kb.presses("i")){
          if (sprite.y>330&&sprite.x>480&&sprite.x<482){
            sprite.remove();
            score2++;
            combo2++;
          }
        }
      }
      if (sprite.y>370&&sprite.y<372){combo2=0}
    }
    console.log(gameTime);
    if (combo2>hCombo2){hCombo2=combo2}
    text("Score: "+score2+"\nCombo: "+combo2+"\nHighest \nCombo: "+hCombo2,650,200);

    if (gameTime/60>154){
      fallenDownSound.loop();
      gameTime=0;
      flagg2=true
      screen=-13.1;
    }
  }

  if (screen==-3){
    if (flag_1==true){
      gameTime=0;
      fallenDownSound.play();
      flag_1=false;
      textSize(48);
      textAlign(CENTER);
      print(gameTime);
    }
    gameTime++;
    if (gameTime/60>1){
      background(0);
      fill("white");
      text("you know, I head you play \nyour first two songs.",width/2,height/2);
    }
    if (gameTime/60>3){
      background(0);
      fill("white");
      text("The second one kind of sucked.",width/2,height/2);
    }
    if (gameTime/60>5){
      background(0);
      fill("blue");
      text("hey-",width/2,height/2);
    }
    if (gameTime/60>6){
      background(0);
      fill("white");
      text("But you got better this time. chose a more\n simple song. played it better.",width/2,height/2);
    }
    if (gameTime/60>9){
      background(0);
      fill("white");
      text("We can still play.",width/2,height/2);
    }
    if (gameTime/60>11){
      background(0);
      fill("blue");
      text("does this mean you're \nready to wake up now?",width/2,height/2);
    }
    if (gameTime/60>13){
      background(0);
      fill("white");
      text("No. Far from ready.",width/2,height/2);
    }
    if (gameTime/60>15){
      background(0);
      fill("white");
      text("But I'm willing to try.",width/2,height/2);
    }
    if (gameTime/60>20){
      background(0);
      fill("white")
      text("Song1: Bonetrousle. \nHighest Combo: "+hCombo3+" \nScore: "+score3+"\n Song2: Spider Dance. \nHighest Combo: "+hCombo2+" \nScore: "+score2+"\n Song3: Finale. \nHighest Combo:"+hCombo1+"\n Score: "+score1,width/2,50);
    }
    
  }
  if (screen==-4){
    if (flag_2==true){
      gameTime=0;
      flag_2=false;
    }
    gameTime++;
    if (gameTime/60>1){
      background(0);
      fill("white");
      text("Lost in the in between\n of life and death...",width/2,height/2);
    }
    if (gameTime/60>3){
      background(0);
      fill("white");
      text("Lost in your thoughts...",width/2,height/2);
    }
    if (gameTime/60>5){
      background(0);
      fill("white");
      text("You start to drift into an eternal slumber.",width/2,height/2);
    }
    if (gameTime/60>7){
      background(0);
      fill("white");
      text("As you feel your eyes squeeze shut, \nyou have one thought. ",width/2,height/2);
    }
    if (gameTime/60>9){
    background(0);
    fill("white");
    text("...I don't want to go... ",width/2,height/2);
    }
  }
  
}