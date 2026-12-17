let x_nave = 0;
let y_nave = 0;
let x_shoot = 0;
let y_shoot = 0;
let shield_active = false;
let speed_shoot = 0;

class Nave {
  constructor() {
    this.size_nave = 50;
    this.speed_nave = 7;
    speed_shoot = 0;
  }

  CreatePositions() {
    x_nave = Math.floor(w / 2);
    y_nave = h - (this.size_nave + 20);
    x_shoot = x_nave + 23;
    y_shoot = y_nave + 25;
  }

  show(nave, shield) {
    image(nave, x_nave, y_nave, this.size_nave, this.size_nave);
    if (AutoS === true) {
      image(shield, x_nave - 15, y_nave - 10, this.size_nave + 30, this.size_nave + 30);
    }
  }

  ActivateShield(s) {
    if (keyIsPressed && keyCode === DOWN_ARROW) {
      if (shield_charge > 0) {
        shield_active = true;
        image(s, x_nave - 13, y_nave - 15, 75, 45);
        shield_charge--;
      }
    } else {
      shield_active = false;
    }
  }

  move(keys) {
    if (keys[0]) {
      if (x_nave < w - (this.size_nave + 20)) {
        x_nave += this.speed_nave;
      }
    }

    if (keys[1]) {
      if (x_nave > 20) {
        x_nave -= this.speed_nave;
      }
    }
  }

  shoot(keys) {
    fill(19, 125, 227);
    rect(x_shoot - 1, y_shoot - 5, 5, 5);
    fill(225);
    rect(x_shoot, y_shoot, 3, 25);
    if (keys[0]) {
      if (x_nave < w - (this.size_nave + 20)) {
        x_shoot += this.speed_nave;
      }
    }

    if (keys[1]) {
      if (x_nave > 20) {
        x_shoot -= this.speed_nave;
      }
    }

    y_shoot -= speed_shoot;
    if (keys[2]) {
      speed_shoot = 60;
    }

    if (y_shoot < 0) {
      x_shoot = x_nave + 25;
      y_shoot = y_nave + 25;
      speed_shoot = 0;
    }
  }
}
