const fs = require("fs");

const input = fs.readFileSync("input", "utf-8");

const rotations = input.split(/\r?\n/);


class Wheel {
  constructor(size = 100) {
    this.size = size;
    this.position = 50;
  }

  move(steps) {
    this.position = (this.position + steps) % this.size;
    if (this.position < 0) this.position += this.size;
    return this.position;
  }
}

const wheel = new Wheel(100);
code = 0

for (let i=0;i<rotations.length;i++){
    const [_, direction, number] = rotations[i].match(/^([A-Za-z])(\d+)$/);

    direction=="R" ?  wheel.move(Number(number)) : wheel.move(- Number(number));

    if (wheel.position==0)
    {
        code++;
    }
}

console.log(code);