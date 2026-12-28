const name = "Aaryan"
const repoCount = 50
console.log(name + repoCount + "Value");
//not recommended above syntax 

//string interpolation
console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const gameName = new String('Aaryanverma')
//this string is a object -> key value pairs and also gives length and other methods also
//go to documentation and learn more 

console.log(gameName[0]);
console.log(gameName.__proto__);
console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(1));
console.log(gameName.indexOf('n'));


const newString = gameName.substring(0, 4)
//excludes the last one
console.log(newString);

const anotherString = gameName.slice(-3, 4)
//negative values also because it will give reverse values
console.log(anotherString);

const newStringOne = "     aaryan  "
console.log(newStringOne);
console.log(newStringOne.trim());
//go to documentation and learn more 

const url = "https://aaryanverma.in/verma%20aaryan"
// this %20 is for space
console.log(url.replace('%20', "-"));
console.log(url.includes('verma'));

const newStringTwo = "aaryan-ver-ma"
console.log(newStringTwo.split("-"));















