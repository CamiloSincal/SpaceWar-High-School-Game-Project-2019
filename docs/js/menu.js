let start = false;

class Menu {
  constructor() {
    this.x1 = 0;
    this.y1 = 0;
    this.x2 = 0;
    this.y2 = 0;
    this.xr = 0;
    this.yr = 0;
  }

  CreatePositions() {
    this.x1 = w / 2 - 50;
    this.y1 = h / 2 - 50;
    this.x2 = w / 2 - 50;
    this.y2 = h / 2 + 10;
    this.xr = this.x1 - 50;
    this.yr = this.y1 - 32;
  }

  show() {
    background(0);
    fill(225);
    textSize(60);
    text("SpaceWar", w / 2 - 150, h / 2 - 110);
    fill(225, 0, 0);
    textSize(60);
    text("SpaceWar", w / 2 - 149, h / 2 - 111);
    textSize(40);
    text("Jugar", this.x1, this.y1);
    fill(225);
    if (mouseX > this.x2 && mouseX < this.x2 + 120 && mouseY > this.y2 - 50 && mouseY < this.y2) {
      this.xr = this.x2 - 50;
      this.yr = this.y2 - 32;
    }
    if (mouseX > this.x1 && mouseX < this.x1 + 120 && mouseY > this.y1 - 50 && mouseY < this.y1) {
      if (mouseIsPressed) {
        start = true;
      }
      this.xr = this.x1 - 50;
      this.yr = this.y1 - 32;
    }
    rect(this.xr, this.yr, 30, 30);
    fill(225, 0, 0);
    textSize(40);
    text("Salir", this.x2, this.y2);
    fill(225);
  }
}
