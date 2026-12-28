// Immediately invoked function expression (IIFE)
// function chai() {
//     console.log(`DB connected`);
// }
// chai()

(function chai() {
    //named iife
    console.log(`DB connected`);
})();

// syntax-> ()() first one is for function definition, second one is calling
//global scope me kuch kuch

((name) => {
    qqqq
    console.log(`DB connected two`, name);

})('Aaryan') //ye error dega, qki usko nhi pta ki context end kha krna hai toh ; lagega

