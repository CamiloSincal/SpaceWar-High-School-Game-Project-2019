static boolean AutoS = false;
class PU{
  float x_autos = random(0,w-50);
  float y_autos = -100;
  PU(){
    
  }
  
  void AutoShield(PImage PowerUp,int speed){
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
