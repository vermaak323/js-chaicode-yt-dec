const myArr = [1, 2, 3, 54, 7, 9, 45]
//js arrays are resizable 
const myHeros = ["shaktiman", "naagraj"]
const myArr2 = new Array(1, 2, 3, 4)
// console.log(myArr[0]);


//js arrays have shallow copies, share the same reference point means changes are done in original 

//array methods 
myArr.push(100)
myArr.push(200)
myArr.pop()
myArr.unshift(0) //starting me add hota hai, lekin bahot load padega 
myArr.shift()
// console.log(myArr)
// console.log(myArr.includes(9));
// console.log(myArr.indexOf(27));

const newArr = myArr.join()
// console.log(newArr);
// console.log(typeof newArr);

//slice and splice 
// console.log("A ", myArr);
const mna = myArr.slice(1, 3)
console.log(myArr);
console.log(mna);

const mna2 = myArr.splice(1, 3)
//splice manipulate kr deta hai original array ko 
console.log(myArr);
console.log(mna2);


