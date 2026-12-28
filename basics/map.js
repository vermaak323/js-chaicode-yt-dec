const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
//ab agar sb me 10 add krna ho toh 

//map me filter wagera kuch nhi hota, sb pr kaam kr jata hai 
const newNums = numbers.map((num) => num + 10)
console.log(newNums);

//chaining 
const newNums2 = numbers
    .map((num) => num * 10)
    .map((num) => num + 4)
    .filter((num) => num > 40)

console.log(newNums2);
