import processing.core.*; 
import processing.data.*; 
import processing.event.*; 
import processing.opengl.*; 

import java.util.HashMap; 
import java.util.ArrayList; 
import java.io.File; 
import java.io.BufferedReader; 
import java.io.PrintWriter; 
import java.io.InputStream; 
import java.io.OutputStream; 
import java.io.IOException; 

public class Main extends PApplet {

//import processing.sound.*;
//static SoundFile shoot;
//static SoundFile shield;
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
public void setup(){
 //shoot = new SoundFile(this,"shoot.mp3");
 //shield = new SoundFile(this,"shield.mp3");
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
  
  h = height;
  w = width;
//------------------Instancias De Acciones-------------------//
mn.CreatePositions();
  s.CreatePositions();
  n.CreatePositions();
  e1.CreatePositions();
  e2.CreatePositions();
  
  
}

public void draw(){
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
public void keyPressed(){
  if(keyCode == RIGHT){
    keys[0]=true;
  }
  if(keyCode == LEFT){
    keys[1]=true;
  }
  if(keyCode == UP){
    keys[2]=true;
    //shoot.play();
    //shoot.amp(0.5);
    
  }
}

public void keyReleased(){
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
static boolean lose;
class GAMEOVER{
  GAMEOVER(){
  
  }
  
  public void show(){
    background(0);
    textSize(w/25);
    fill(255, 0, 0);
    text("GAMEOVER",(w/2)-200,h/2);
    textSize(w/50);
    fill(225);
    text("HIGHSCORE:"+pts,(w/2)-180,(h/2)+50);
  }
}
static boolean AutoS = false;
class PU{
  float x_autos = random(0,w-50);
  float y_autos = -100;
  PU(){
    
  }
  
  public void AutoShield(PImage PowerUp,int speed){
    fill(225);
    image(PowerUp,x_autos,y_autos,50,50);
    y_autos+=speed;
    if(y_autos > h){
      x_autos = random(0,w-50);
      y_autos = -100;
      pb_autoshield = 0;
      AutoS = false;
    }
    
    if(x_autos > x_nave-25 && x_autos < x_nave+50 && y_autos > y_nave){
      x_autos = random(50,1750);
      y_autos = -100;
      pb_autoshield = 0;
      AutoS = true;
      //shield.play();
  }
  }
}
class enemy1{
  float[] x = new float[100];
  float[] y = new float[100];
  int size_enemy = 50;
  int speed_enemy = 7;
  int cant;
  enemy1(){
    cant = 10;
  }
  
  public void CreatePositions(){
    for(int i = 0 ; i < cant ; i++){
      x[i] = random(0,w);
      y[i] = random(h*-1,-10);
    }
  }
  
  public void show(PImage enemy){
    for(int i = 0 ; i < cant; i++){
      image(enemy,x[i],y[i],size_enemy,size_enemy);
      y[i]+=speed_enemy;
      if(y[i] > h){
        y[i] = random(-100,-10);
        x[i] = random(0,w);
      }
      if(pts > 50000){
        speed_enemy=15;
      }
    }
  }
  
  public void destroy(){
    for(int i = 0; i < 10; i++){
      if(x_shoot > x[i]-3 && x_shoot < x[i]+60){
        if(y_shoot < y[i]+10){
          y[i] = random(-100,0);   
          x[i] = random(20,1770);
          y_shoot = y_nave+25;
          speed_shoot = 0;
          pts+=500;
          if(shield_charge < 100){
            shield_charge+=5;
          }
        }
      } 
    }
  }
  
  public void kill(){
    for(int i = 0 ; i < 10;i++){
      if(x_nave > x[i]-50 && x_nave < x[i]+50){
        if(shield_active == true && y[i] > h-100){
          y[i] = random(-100,0);   
          x[i] = random(20,1770);
          pts+=300;
          shield_charge=0;
        }
        if(y[i] > h-80){
        if(AutoS != true){
          speed_enemy = 0;
          lose = true;
        }
        if(AutoS == true){
          y[i] = random(-100,0);   
          x[i] = random(20,1770);
          AutoS = false;
        }
        }
        
        
      }
    }
  }
}
class enemy2{
  float[] x = new float[100];
  float[] y = new float[100];
  int[] speed_e2 = new int[100];
  int cant;
  enemy2(){
     cant = 10;
  }
  
  public void CreatePositions(){
    x[0] = 50;
    for(int i = 0 ; i < cant ; i++){
      x[i+1] = x[i] + 100;
      speed_e2[i] = 10;
      y[i] = -50;;
    }
  }
  
  public void show(PImage enem2){  
    for(int i = 0 ; i < cant; i++){
        image(enem2,x[i],y[i],50,50);
      x[i]+=speed_e2[i];
      if(x[i] > w-50){
        y[i]+=50;
        speed_e2[i]*=-1;
      }
      
      if(x[i] < 50){
        y[i]+=50;
        speed_e2[i]*=-1;
      }
    }
  }
  
  public void destroy(){
    for(int i = 0; i < 10; i++){
      if(x_shoot > x[i]-3 && x_shoot < x[i]+60){
        if(y_shoot < y[i]+10){
          y[i] = -100;   
          x[i] = random(20,1770);
          y_shoot = y_nave+25;
          speed_shoot = 0;
          pts+=700;
          speed_e2[i] = 10;
          if(shield_charge < 100){
            shield_charge+=5;
          }
        }
      } 
    }
  }
  
  public void kill(){
    for(int i = 0 ; i < 10;i++){
      if(x_nave > x[i]-50 && x_nave < x[i]+50){
        if(shield_active == true && y[i] > h-100){
          y[i] = random(-100,0);   
          x[i] = random(20,1770);
          pts+=200;
          shield_charge=0;
        }
        if(y[i] > h-80){
        if(AutoS != true){
          speed_e2[i] = 0;
          lose = true;
        }
        if(AutoS == true){
          AutoS = false;
        }
        }
        
        
      }
    }
  }
}
static boolean start = false;
class menu{
  int x1;
  int y1;
  int x2;
  int y2;
  int xr;
  int yr;
  menu(){
   
  }
  public void CreatePositions(){
    x1 = w/2-50;
    y1 = h/2-50;
    x2 = w/2-50;
    y2 = h/2+10;
    xr = x1-50;
    yr = y1-32;
  }
  public void show(){ 
    background(0);
    fill(225);
    textSize(60);
    text("SpaceWar",w/2-150,h/2-110);
    fill(225,0,0);
    textSize(60);
    text("SpaceWar",w/2-149,h/2-111);
    textSize(40);
    text("Jugar",x1,y1);
    fill(225);
    if(mouseX > x2 && mouseX < x2+120 && mouseY  > y2-50 && mouseY < y2){
       xr = x2-50;
       yr = y2-32;
    }
    if(mouseX > x1 && mouseX < x1+120 && mouseY  > y1-50 && mouseY < y1){
      if(mousePressed){
        start = true;  
      }
       xr = x1-50;
       yr = y1-32;
    }
    rect(xr,yr,30,30);
    fill(225,0,0);
    textSize(40);
    text("Salir",x2,y2);
    fill(225);
    
  }
}
static int x_nave ;
static int y_nave;
static int x_shoot;
static int y_shoot;
static boolean shield_active;
static int speed_shoot;
class nave{
  int size_nave;
  int speed_nave;
  
  
  nave(){
    size_nave = 50;
    speed_nave = 7;
    speed_shoot = 0;
  }
  
  public void CreatePositions(){
    x_nave = w/2;
    y_nave = h-(size_nave+20);
    x_shoot = x_nave+23;
    y_shoot = y_nave+25;
  }
    
  public void show(PImage nave,PImage shield){    
    image(nave,x_nave,y_nave,size_nave,size_nave);
    if(AutoS == true){
      image(shield,x_nave-15,y_nave-10,size_nave+30,size_nave+30);
    }
  } 
  
  public void ActivateShield(PImage s){
    if(keyPressed && keyCode == DOWN){
      if(shield_charge > 0){
        shield_active=true;
        image(s,x_nave-13,y_nave-15,75,45);
        shield_charge--;
      }
    }else{
      shield_active=false;
    }
  }
  public void move(boolean[] keys){
    if(keys[0]){
      if(x_nave < w-(size_nave+20)){
        x_nave+=speed_nave;
      }
    }
    
    if(keys[1]){
      if(x_nave > 20){
        x_nave-=speed_nave;
      }
    }
  }
  
  public void shoot(boolean[] keys){
    fill(19, 125, 227);
    rect(x_shoot-1,y_shoot-5,5,5);
    fill(225);
    rect(x_shoot,y_shoot,3,25);
    if(keys[0]){
      if(x_nave < w-(size_nave+20)){
        x_shoot+=speed_nave;
      }
    }
    
    if(keys[1]){
      if(x_nave > 20){
        x_shoot-=speed_nave;
      }
    }
    
    y_shoot-=speed_shoot;
    if(keys[2]){
      speed_shoot = 60;
      
      
    }
    
    if(y_shoot < 0){
      x_shoot = x_nave+25;
      y_shoot = y_nave+25;
      speed_shoot = 0;
    } 
  }
}
class stars{
  int cant = 45;
  float[] x = new float[100];
  float[] y = new float[100];  
  int speed = 3;
  stars(){
  
  }
  
  public void CreatePositions(){
    for(int i = 0; i < cant;i++){
      x[i] = random(0,w);
      y[i] = random(-100,h);
    }
  
  }
  
  public void show(){
    if(pts > 50000){
      speed = 30;
      cant = 30;
      
      
    }
    noStroke();
    float r = random(0,225);
    float g = random(0,225);
    float b = random(0,225);
    for(int i = 0; i <cant;i++){
      fill(r,g,b);
      rect(x[i],y[i],4,4);
      y[i]=y[i]+speed;
      if(y[i] > h){
        y[i] = random(-100,-50);
      }
    }
  }
}
  public void settings() {  fullScreen(); }
  static public void main(String[] passedArgs) {
    String[] appletArgs = new String[] { "--present", "--window-color=#66BC06", "--stop-color=#D10F0F", "Main" };
    if (passedArgs != null) {
      PApplet.main(concat(appletArgs, passedArgs));
    } else {
      PApplet.main(appletArgs);
    }
  }
}
