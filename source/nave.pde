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
  
  void CreatePositions(){
    x_nave = w/2;
    y_nave = h-(size_nave+20);
    x_shoot = x_nave+23;
    y_shoot = y_nave+25;
  }
    
  void show(PImage nave,PImage shield){    
    image(nave,x_nave,y_nave,size_nave,size_nave);
    if(AutoS == true){
      image(shield,x_nave-15,y_nave-10,size_nave+30,size_nave+30);
    }
  } 
  
  void ActivateShield(PImage s){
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
  void move(boolean[] keys){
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
  
  void shoot(boolean[] keys){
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
