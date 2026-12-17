class Stars {
  constructor() {
    this.cant = 45;
    this.x = new Array(100).fill(0);
    this.y = new Array(100).fill(0);
    this.speed = 3;
  }

  CreatePositions() {
    for (let i = 0; i < this.cant; i++) {
      this.x[i] = random(0, w);
      this.y[i] = random(-100, h);
    }
  }

  show() {
    if (pts > 50000) {
      this.speed = 30;
      this.cant = 30;
    }
    noStroke();
    const r = random(0, 225);
    const g = random(0, 225);
    const b = random(0, 225);
    for (let i = 0; i < this.cant; i++) {
      fill(r, g, b);
      rect(this.x[i], this.y[i], 4, 4);
      this.y[i] = this.y[i] + this.speed;
      if (this.y[i] > h) {
        this.y[i] = random(-100, -50);
      }
    }
  }
}
