class stars{
  int cant = 45;
  float[] x = new float[100];
  float[] y = new float[100];  
  int speed = 3;
  stars(){
  
  }
  
  void CreatePositions(){
    for(int i = 0; i < cant;i++){
      x[i] = random(0,w);
      y[i] = random(-100,h);
    }
  
  }
  
  void show(){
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
