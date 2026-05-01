class enemy2{
  float[] x = new float[100];
  float[] y = new float[100];
  int[] speed_e2 = new int[100];
  int cant;
  enemy2(){
     cant = 10;
  }
  
  void CreatePositions(){
    x[0] = 50;
    for(int i = 0 ; i < cant ; i++){
      x[i+1] = x[i] + 100;
      speed_e2[i] = 10;
      y[i] = -50;;
    }
  }
  
  void show(PImage enem2){  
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
  
  void destroy(){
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
  
  void kill(){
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
