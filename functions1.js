
function sayMyName() {
    console.log("A");
    console.log("a");
    console.log("r");
    console.log("y");
    console.log("a");
    console.log("n");
}

// sayMyName

// function addTwoNumbers(number1, number2) {
//     console.log(number1 + number2);
// }

function addTwoNumbers(number1, number2) {
    // let result = number1+number2
    // return result
    return number1 + number2
}
const result = addTwoNumbers(3, 5)
// console.log("result value: ", result);

function loginUserMessage(username = "sam") { //this = "sam" is the default value if no value is given then it will be used 
    if (username === undefined) {
        // if(!username)
        console.log("Please enter a username.");
        return
    }
    return `${username} just loggedin`
}
// console.log(loginUserMessage()); //isme undefined aa jata hai output
// console.log(loginUserMessage("Aaryan"));


//normal zindagi 
function calculateCartPrice(num1) {
    return num1
}

console.log(calculateCartPrice(2));


//mentos zindagi 
//jb ek se zyada ya unknown qty then rest and spread operator 
function calculateCartPrice(...num) { //... -> rest operator
    return num
}

console.log(calculateCartPrice(2, 324, 67, 234, 87));

//interesting case 
function calculateCartPrice(val1, val2, ...num) {
    return num
}

console.log(calculateCartPrice(2, 324, 67, 234, 87));

const user = {
    username: "Aaryan",
    price: 199
}
function handleObjec(anyObject) {
    console.log(`Username is ${anyObject.username} and price is ${anyObject.price}`);
}
// handleObjec(user)
handleObjec({
    username: "sam",
    price: 390
})
const myNewArray = [200, 24, 654, 234, 876]
function returnSecondValue(getArray) {
    return getArray[1]
}
console.log(returnSecondValue(myNewArray));
console.log(returnSecondValue([423, 765, 234, 78,]));
