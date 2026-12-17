class Enemy2 {
  constructor() {
    this.x = new Array(100).fill(0);
    this.y = new Array(100).fill(0);
    this.speed_e2 = new Array(100).fill(0);
    this.cant = 10;
  }

  CreatePositions() {
    this.x[0] = 50;
    for (let i = 0; i < this.cant; i++) {
      this.x[i + 1] = this.x[i] + 100;
      this.speed_e2[i] = 10;
      this.y[i] = -50;
    }
  }

  show(enem2) {
    for (let i = 0; i < this.cant; i++) {
      image(enem2, this.x[i], this.y[i], 50, 50);
      this.x[i] += this.speed_e2[i];
      if (this.x[i] > w - 50) {
        this.y[i] += 50;
        this.speed_e2[i] *= -1;
      }

      if (this.x[i] < 50) {
        this.y[i] += 50;
        this.speed_e2[i] *= -1;
      }
    }
  }

  destroy() {
    for (let i = 0; i < 10; i++) {
      if (x_shoot > this.x[i] - 3 && x_shoot < this.x[i] + 60) {
        if (y_shoot < this.y[i] + 10) {
          this.y[i] = -100;
          this.x[i] = random(20, 1770);
          y_shoot = y_nave + 25;
          speed_shoot = 0;
          pts += 700;
          this.speed_e2[i] = 10;
          if (shield_charge < 100) {
            shield_charge += 5;
          }
        }
      }
    }
  }

  kill() {
    for (let i = 0; i < 10; i++) {
      if (x_nave > this.x[i] - 50 && x_nave < this.x[i] + 50) {
        if (shield_active === true && this.y[i] > h - 100) {
          this.y[i] = random(-100, 0);
          this.x[i] = random(20, 1770);
          pts += 200;
          shield_charge = 0;
        }
        if (this.y[i] > h - 80) {
          if (AutoS !== true) {
            this.speed_e2[i] = 0;
            lose = true;
          }
          if (AutoS === true) {
            AutoS = false;
          }
        }
      }
    }
  }
}
