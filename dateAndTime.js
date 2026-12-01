let mydate = new Date()
console.log(mydate);
console.log(mydate.toString());
console.log(mydate.toDateString());
console.log(mydate.toISOString());
console.log(mydate.toLocaleString());
console.log((mydate.toLocaleDateString()));

console.log(typeof mydate);

let myCreatedDate = new Date(2023, 0, 23, 5, 3)
// console.log(myCreatedDate.toDateString());
console.log(myCreatedDate.toLocaleString());


let myNewDate = new Date("01-01-2023")
// console.log(myNewDate.toLocaleString());


let myTimeStamp = Date.now()
// console.log(myTimeStamp);
// this give miliseconds value 


console.log(myCreatedDate.getTime());

// console.log(Date.now() / 1000);
console.log(Math.floor(Date.now() / 1000));
let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth() + 1);//becuase it starts with 0
console.log(newDate.getDate())
newDate.toLocaleString('default', { weekday: "long" })