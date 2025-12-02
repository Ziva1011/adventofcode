const fs = require("fs");

const input = fs.readFileSync("input", "utf-8");

const rotations = input.split(/\r?\n/);


class Wheel {
  constructor(size = 100) {
    this.size = size;
    this.position = 50;
  }

  move(steps) {
    this.position = (this.position + steps + this.size) % this.size;
  }
}

const wheel = new Wheel(100);
code = 0

for (let i=0;i<rotations.length;i++){
    const currentPosition = wheel.position;

    const [_, direction, numberStr] = rotations[i].match(/^([A-Za-z])(\d+)$/);
    const number = Number(numberStr);
    
    //Full Rotations
    code += Math.floor(number/100);

    //Steps remaining after full rotations
    const steps = number%100;

    
    if(direction==="R"){
      if (currentPosition+steps>99){
        code++;
      }
      wheel.move(steps);
      
    }
    else{
      if (currentPosition-steps<1 && currentPosition!=0){
        code++;
      }
      wheel.move(-steps);
    }

    //PART I
    //direction=="R" ?  (wheel.move(steps)) : wheel.move(-steps);
/*     if (wheel.position==0)
    {
        code++;
    } */
}

console.log(code);