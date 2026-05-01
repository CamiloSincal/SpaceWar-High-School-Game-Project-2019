class enemy1{
  float[] x = new float[100];
  float[] y = new float[100];
  int size_enemy = 50;
  int speed_enemy = 7;
  int cant;
  enemy1(){
    cant = 10;
  }
  
  void CreatePositions(){
    for(int i = 0 ; i < cant ; i++){
      x[i] = random(0,w);
      y[i] = random(h*-1,-10);
    }
  }
  
  void show(PImage enemy){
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
  
  void destroy(){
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
  
  void kill(){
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
