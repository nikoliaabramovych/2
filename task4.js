const car = {
  model: "Toyota",
  speed: 90,
  run() {
    console.log(`${this.model} їде зі швидкістю ${this.speed}`);
  },
  stop() {
    console.log(`${this.model} зупинилася`);
  },
};

car.run();
car.stop();

