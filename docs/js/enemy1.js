class Enemy1 {
  constructor() {
    this.x = new Array(100).fill(0);
    this.y = new Array(100).fill(0);
    this.size_enemy = 50;
    this.speed_enemy = 7;
    this.cant = 10;
  }

  CreatePositions() {
    for (let i = 0; i < this.cant; i++) {
      this.x[i] = random(0, w);
      this.y[i] = random(h * -1, -10);
    }
  }

  show(enemy) {
    for (let i = 0; i < this.cant; i++) {
      image(enemy, this.x[i], this.y[i], this.size_enemy, this.size_enemy);
      this.y[i] += this.speed_enemy;
      if (this.y[i] > h) {
        this.y[i] = random(-100, -10);
        this.x[i] = random(0, w);
      }
      if (pts > 50000) {
        this.speed_enemy = 15;
      }
    }
  }

  destroy() {
    for (let i = 0; i < 10; i++) {
      if (x_shoot > this.x[i] - 3 && x_shoot < this.x[i] + 60) {
        if (y_shoot < this.y[i] + 10) {
          this.y[i] = random(-100, 0);
          this.x[i] = random(20, 1770);
          y_shoot = y_nave + 25;
          speed_shoot = 0;
          pts += 500;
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
          pts += 300;
          shield_charge = 0;
        }
        if (this.y[i] > h - 80) {
          if (AutoS !== true) {
            this.speed_enemy = 0;
            lose = true;
          }
          if (AutoS === true) {
            this.y[i] = random(-100, 0);
            this.x[i] = random(20, 1770);
            AutoS = false;
          }
        }
      }
    }
  }
}
