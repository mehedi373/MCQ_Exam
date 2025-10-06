//section B
//ans no:21
let name = "mehedi"

//ans no:22 object holo key valu jakhana object ar man rakha jay
let parson = {
    name: "mehedi" ,
    age: 22
}
//ans no:23 arry holo akhadik man akstha rakhar list type data structure.

let numbers = [20,25,30];
console.log(numbers[1]);

//ans no: 24 function holo punubabhohar jokgo code block, ja proyojon moto call kora jay
function greet(name){
    return "hello"+ name;
}
console.log(greet("mehedi"));

//ans no:25 java script loop babhohar kora hoy shorto puron na howa pojonto akti code bar bar chalanor jon no
for (let i= 1; i<= 5; i++) {
    console.log("number: " + i);
} 
//26 no ans:
let x=5;
let y='5';
console.log(x==y, x===y);

output: true false

//ans no:27
let arr= [1,2,3];
arr.pop();
arr.push(4);
console.log(arr);

output: [1, 2, 4]

//ans no: 28
let obj= {name:'mehedi', age: 22};
console.log(obj.name);

output: mehedi

//ans no: 29
let numbers=[2,4,6,8];
console.log(numbers[2]);

output: 6

//ans no: 30
let text='javascript';
console.log(text.slice(4,10));

output: script
//section D
//ans no:31
let num= 4;
function isEven(num) {
    if (num % 2===0){
        return true;
    }else {
        return false;
    }
}
console.log(isEven(num));

output: true