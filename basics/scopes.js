//curly braces hi scope hai 
if (true) {
    let a = 10
    const b = 20
    var c = 30
}

// console.log(a); //error -> a not defined
// console.log(b); //error -> b not defined
// console.log(c); //does not follow block scope 


//the problem
let x = 12
var z = 34
if (true) {
    let x = 21
    var z = 23
}
// console.log(x);
// console.log(z);


//the problem also comes in for loop etc 
// browser console me ye scoping thoda alag kaam krta hai 

//nested 
function one() {
    const username = "Aaryan"

    function two() {
        const website = "Youtube"
        console.log(username);
    }
    // console.log(website); //ye error de dega
    // two() //ye kbhi execute hi nhi hua qki oopar hi error aagya tha 
}
one()
//chote log bade se ice cream maang skte hai lekin bade log nhi maang skte chote se 

if (true) {
    const username = "Aaryan"
    if (username === "Aaryan") {
        const website = " you tube"
        // console.log(username + website);

    }
    // console.log(website);
}
// console.log(username);

// ======================== interesting ======================

console.log(addOne(5)); //ye run ho jayega aur shi value de dega
function addOne(num) {
    return num + 1
}

addTwo(5) //isme error aayega "cannot acess before initialization"
const addTwo = function (num) {
    return num + 2
}