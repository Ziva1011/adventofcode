const fs = require("fs");

const input = fs.readFileSync("input.txt", "utf-8");

const idList = input.split(",");

let sumInvalidId = 0;

for (const range of idList){
    const [_, firstId,lastId] = range.match(/^(\d+)-(\d+)$/);
    
    const start = Number(firstId);
    const end = Number(lastId);
    
    for (let currentId= start; currentId<=end; currentId++){
    
        const idStr = String(currentId);
        const half = idStr.length/2;


        if (idStr.slice(0, half) === idStr.slice(half)){
            sumInvalidId += currentId;
        }

    }
}

console.log(sumInvalidId)