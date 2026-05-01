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
  void CreatePositions(){
    x1 = w/2-50;
    y1 = h/2-50;
    x2 = w/2-50;
    y2 = h/2+10;
    xr = x1-50;
    yr = y1-32;
  }
  void show(){ 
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
