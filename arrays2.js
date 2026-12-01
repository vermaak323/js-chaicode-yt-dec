const marvelHeros = ["Thor", "Ironman", "Spiderman"]
const dcHeros = ["superman", "flash", "batman"]

// marvelHeros.push(dcHeros)
//merge nhi hota, usi array me ye array as a element ban jata hai 
//[ 'Thor', 'Ironman', 'Spiderman', [ 'superman', 'flash', 'batman' ] ]
// console.log(marvelHeros)
// console.log(marvelHeros[3][1]);

// const allHeros = marvelHeros.concat(dcHeros)
//concat returns a new array that is why we are saving in another variable
//yaha sirf ek hi value add kr skte hai 
// console.log(allHeros);

const allHeros = [...marvelHeros, ...dcHeros]
//isme bahot se add kr skte hai 
console.log(allHeros);

const anotherArray = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]
const realAnotherArray = anotherArray.flat(Infinity)
console.log(realAnotherArray);

console.log(Array.isArray("Aaryan"));
console.log(Array.from("Aaryan"));
// [ 'A', 'a', 'r', 'y', 'a', 'n' ]

console.log(Array.from({ name: "Aaryan" })); //interesting case 

let score1 = 100
let score2 = 200
let score3 = 300
console.log(Array.of(score1, score2, score3));









