import processing.sound.*;
static SoundFile shoot;
static SoundFile shield;
//---------------------------Variables-------------------------//
static int h;
static int w;
static int pts;
static int shield_charge = 0;
boolean[] keys = {false,false,false};
//Fuente
PFont fuente;
//-------------------Probabilidades De PU---------------------//
static int pb_autoshield;
//---------------------Creacion De Objetos--------------------//
stars s = new stars();
nave n = new nave();
enemy1 e1 = new enemy1();
enemy2 e2 = new enemy2();
PU PowerUP =  new PU();
menu mn = new menu();
GAMEOVER gameov = new GAMEOVER();
//-------------------Variables De Imagenes--------------------//
PImage nave;
PImage enem1;
PImage enem2;
PImage enem3;
PImage mira;
PImage pro;
PImage shield_logo;
PImage PU_auto;
static PImage p_shield;
PImage PUshield;
void setup(){
shoot = new SoundFile(this,"shoot.mp3");
shield = new SoundFile(this,"shield.mp3");
//Cargando Fuente
  fuente = loadFont("arcade.vlw");
//--------------------Importar Imagen-------------------------//
  nave = loadImage("nave.png");
  enem1 = loadImage("enemy1.png");
  shield_logo = loadImage("shieldlogo.png");
  PU_auto = loadImage("PowerUP.png");
  p_shield = loadImage("p_shield.png");
  enem2 = loadImage("enemy2.png");
  PUshield = loadImage("PUshield.png");
  enem3 = loadImage("enemy3.png");
  mira = loadImage("mira.png");
  pro = loadImage("shoot2.png");
  fullScreen();
  h = height;
  w = width;
//------------------Instancias De Acciones-------------------//
mn.CreatePositions();
  s.CreatePositions();
  n.CreatePositions();
  e1.CreatePositions();
  e2.CreatePositions();
  
  
}

void draw(){
textFont(fuente);
  mn.show();
if(start == true){
//-----------Generacion De Probabilidades De PU--------------//
  if(pb_autoshield != 50 && AutoS != true){
    pb_autoshield = round(random(0,1000));
  }
  background(0);
//------------------Instancias De Acciones-------------------//
  if(lose != true){
    s.show();
    n.move(keys);
    n.shoot(keys);
    n.show(nave,PUshield);
    n.ActivateShield(p_shield);
    e1.show(enem1);
    e1.destroy();
    e1.kill();
  if(pts > 20000){
    e2.show(enem2);
    e2.destroy();
  }
  if(pb_autoshield == 50){
    PowerUP.AutoShield(PU_auto,3);
  }    
  }
  if(lose == true){
    gameov.show();
  }
  
  
//------------------------Interfaz---------------------------//
if(lose != true){ 
  image(shield_logo,20,h-60,50,50);
  textFont(fuente);
  textSize(20);
  fill(225);
  text(pts,30,80);
  fill(255, 0, 0);
  text("HIGH SCORE",30,60);
  fill(225);
  text(shield_charge+"%",70,h-30);
}
}

}
//-------------------Deteccion De Teclas---------------------//
void keyPressed(){
  if(keyCode == RIGHT){
    keys[0]=true;
  }
  if(keyCode == LEFT){
    keys[1]=true;
  }
  if(keyCode == UP){
    keys[2]=true;
    shoot.play();
    shoot.amp(0.5);
    
  }
}

void keyReleased(){
  if(keyCode == RIGHT){
    keys[0]=false;
  }
  if(keyCode == LEFT){
    keys[1]=false;
  }
  if(keyCode == UP){
    keys[2]=false;
  }
}
