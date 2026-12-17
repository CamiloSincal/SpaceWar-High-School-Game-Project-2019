let shoot;
let shield;
//---------------------------Variables-------------------------//
let h = 0;
let w = 0;
let pts = 0;
let shield_charge = 0;
let keys = [false, false, false];
//Fuente
let fuente;
//-------------------Probabilidades De PU---------------------//
let pb_autoshield = 0;
//---------------------Creacion De Objetos--------------------//
let s, n, e1, e2, PowerUP, mn, gameov;
//-------------------Variables De Imagenes--------------------//
let imgNave;
let enem1;
let enem2;
let enem3;
let mira;
let pro;
let shield_logo;
let PU_auto;
let p_shield;
let PUshield;

function preload() {
  shoot = loadSound("assets/shoot.mp3");
  shield = loadSound("assets/shield.mp3");
  //Cargando Fuente
  fuente = loadFont("assets/arcade.ttf");
  //--------------------Importar Imagen-------------------------//
  imgNave = loadImage("assets/nave.png");
  enem1 = loadImage("assets/enemy1.png");
  shield_logo = loadImage("assets/shieldlogo.png");
  PU_auto = loadImage("assets/PowerUP.png");
  p_shield = loadImage("assets/p_shield.png");
  enem2 = loadImage("assets/enemy2.png");
  PUshield = loadImage("assets/PUshield.png");
  enem3 = loadImage("assets/enemy3.png");
  mira = loadImage("assets/mira.png");
  pro = loadImage("assets/shoot2.png");
}

function setup() {
  s = new Stars();
  n = new Nave();
  e1 = new Enemy1();
  e2 = new Enemy2();
  PowerUP = new PU();
  mn = new Menu();
  gameov = new GAMEOVER();
  createCanvas(windowWidth, windowHeight);
  h = height;
  w = width;
//------------------Instancias De Acciones-------------------//
  mn.CreatePositions();
  s.CreatePositions();
  n.CreatePositions();
  e1.CreatePositions();
  e2.CreatePositions();
}

function draw() {
  textFont(fuente);
  mn.show();
  if (start === true) {
//-----------Generacion De Probabilidades De PU--------------//
    if (pb_autoshield !== 50 && AutoS !== true) {
      pb_autoshield = round(random(0, 1000));
    }
    background(0);
//------------------Instancias De Acciones-------------------//
    if (lose !== true) {
      s.show();
      n.move(keys);
      n.shoot(keys);
      n.show(imgNave, PUshield);
      n.ActivateShield(p_shield);
      e1.show(enem1);
      e1.destroy();
      e1.kill();
      if (pts > 20000) {
        e2.show(enem2);
        e2.destroy();
      }
      if (pb_autoshield === 50) {
        PowerUP.AutoShield(PU_auto, 3);
      }
    }
    if (lose === true) {
      gameov.show();
    }

//------------------------Interfaz---------------------------//
    if (lose !== true) {
      image(shield_logo, 20, h - 60, 50, 50);
      textFont(fuente);
      textSize(20);
      fill(225);
      text(pts, 30, 80);
      fill(255, 0, 0);
      text("HIGH SCORE", 30, 60);
      fill(225);
      text(shield_charge + "%", 70, h - 30);
    }
  }
}

//-------------------Deteccion De Teclas---------------------//
function keyPressed() {
  userStartAudio();
  if (keyCode === RIGHT_ARROW) {
    keys[0] = true;
  }
  if (keyCode === LEFT_ARROW) {
    keys[1] = true;
  }
  if (keyCode === UP_ARROW) {
    keys[2] = true;
    shoot.play();
    shoot.setVolume(0.5);
  }
}

function keyReleased() {
  if (keyCode === RIGHT_ARROW) {
    keys[0] = false;
  }
  if (keyCode === LEFT_ARROW) {
    keys[1] = false;
  }
  if (keyCode === UP_ARROW) {
    keys[2] = false;
  }
}
