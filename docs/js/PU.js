let AutoS = false;

class PU {
  constructor() {
    this.x_autos = random(0, w - 50);
    this.y_autos = -100;
  }

  AutoShield(PowerUp, speed) {
    fill(225);
    image(PowerUp, this.x_autos, this.y_autos, 50, 50);
    this.y_autos += speed;
    if (this.y_autos > h) {
      this.x_autos = random(0, w - 50);
      this.y_autos = -100;
      pb_autoshield = 0;
      AutoS = false;
    }

    if (this.x_autos > x_nave - 25 && this.x_autos < x_nave + 50 && this.y_autos > y_nave) {
      this.x_autos = random(50, 1750);
      this.y_autos = -100;
      pb_autoshield = 0;
      AutoS = true;
      //shield.play();
    }
  }
}
