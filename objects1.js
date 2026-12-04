//two type of declaration : 1. like literals 2. like constructor 

//singleton -> only when like constructor 

const mySym = Symbol("Key1")

//object literals
const jsUser = {
    name: "Aaryan", //system processes like "name":"Aaryan"
    "fullname": "Aaryan Kumar Verma", //this value cannot be accessed via "."
    age: 22,
    // mySym: "mykey1", this is like string 
    [mySym]: "mykey1", //this is the correct one 
    location: "Bhopal",
    email: "aaryan@vscode.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}


// console.log(jsUser.email); //this is not the right way
// console.log(jsUser["email"]);
// // console.log(jsUser."fullname"); ->not allowed 
// console.log(jsUser["fullname"]);
// console.log(jsUser.mySym);
// console.log(typeof jsUser.mySym);
// console.log(jsUser[mySym]);

jsUser.email = "aaryanverma@qwerty.com"
// Object.freeze(jsUser)
// console.log(jsUser["email"]);

jsUser.email = "aar@qwerty.com" //this value is not propagated because it is freezed 
// console.log(jsUser["email"]);

jsUser.greeting = function () {
    console.log("hello js user");

}

// console.log(jsUser.greeting);//undefined
// console.log(jsUser.greeting());//error->not a function because it was freezed above

jsUser.greetingTwo = function () {
    console.log(`Hello js user, ${this.name}`);
}
console.log(jsUser.greetingTwo());

//zyadatar "." se hi value access kreng, pr some cases wagera rhenge jisse humlog ko square notation use krna padega 