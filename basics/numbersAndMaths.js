const score = 400
const balance = new Number(400)
// console.log(balance);
// console.log(typeof balance);


// console.log(balance.toString());
// console.log(typeof balance.toString());
// console.log(balance.toFixed(2));
//decimal ke baad kitni values 

const otherNumber = 23.8966
// console.log(otherNumber.toPrecision(2));
//kitni values pr focus krna hai 
//this returns a string 

const hundreds = 10000000
// console.log(hundreds.toLocaleString());
//10,000,000
// console.log(hundreds.toLocaleString('en-IN'));
//1,00,00,000


// ****************************  MATHS   ************************************
// console.log(Math);
// console.log(Math.abs(-92752589));
// console.log(Math.round(4.3));
// console.log(Math.ceil(4.2));
// console.log(Math.floor(4.2));
// console.log(Math.min(4, 5, 3, 6, 2, 1, 6, 0));
// console.log(Math.max(23, 56, 32, 6, 3, 65, 87, 3, 2));
console.log(Math.random());
//always b/w 0 and 1
console.log((Math.random() * 10) + 1);

// trick:
const min = 10
const max = 20
console.log(Math.floor(Math.random() * (max - min + 1)) + min);









