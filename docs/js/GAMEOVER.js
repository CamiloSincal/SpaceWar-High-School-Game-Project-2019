let lose = false;

class GAMEOVER {
  constructor() {

  }

  show() {
    background(0);
    textSize(w / 25);
    fill(255, 0, 0);
    text("GAMEOVER", (w / 2) - 200, h / 2);
    textSize(w / 50);
    fill(225);
    text("HIGHSCORE:" + pts, (w / 2) - 180, (h / 2) + 50);
  }
}
