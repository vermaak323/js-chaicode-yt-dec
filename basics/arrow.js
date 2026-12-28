const user = {
    username: "Aaryan",
    price: 999,

    welcomeMessage: function () {
        console.log(`${this.username}, welcome to the website`); //this means current context
        console.log(this);

    }
}
// user.welcomeMessage()
// user.username = "Sam"
// user.welcomeMessage()
// console.log(this);

/*
function chai() {
    let usernane = "Aaryan"
    // console.log(this);
    console.log(this.username); //undefined
}
chai()
*/

// const chai = function () {
//     let usernane = "Aaryan"
//     console.log(this.username);
// }
// chai()

const chai = () => {
    let usernane = "Aaryan"
    console.log(this);
}
chai()

// const addTwo = (num1, num2) => {
//     return num1 + num2
// }
//curly braces use hua hai toh return krna hi padega aka explicit return

// const addTwo = (num1, num2) => num1 + num2
// const addTwo = (num1, num2) => (num1 + num2) //implicit return 
// const addTwo = (num1, num2) => { username: "Aaryan" }// aise object return nhi kr skte hai
const addTwo = (num1, num2) => ({ username: "Aaryan" })

console.log(addTwo(3, 4));

const myArray = [2, 5, 4, 7, 8]
// myArray.forEach() //discussed in depth in loops 