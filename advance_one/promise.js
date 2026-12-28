//this is creation of promise 
const promiseOme = new Promise(function (resolve, reject) {

    setTimeout(function () {
        console.log("Async task is complete");
        resolve() //ab connect hogya hai 

    }, 1000)
})


//resolve aur then ko connect hi nhi kiya toh ye nhi hoga
promiseOme.then(function () {
    console.log("Promise consumed");
})

//create aur consume ek hi jagah hogya 
new Promise(function (resolve, reject) {
    setTimeout(function () {
        console.log("async task 2");
        resolve()
    }, 1000)
}).then(function () {
    console.log("Async 2 resolved");
})

const promiseThree = new Promise(function (resolve, reject) {
    setTimeout(() => {
        resolve({ username: "Chai", email: "chai@email.com" }) //ye direct then ko pass kr dega
    }, 1000);
})

promiseThree.then(function (user) {
    //ye resolve se jo aaya 
    console.log(user);
})

const promiseFour = new Promise(function (resolve, reject) {
    setTimeout(() => {
        let error = true
        if (!error) {
            resolve({ username: "Aaryan", password: "3424" })
        }
        else {
            reject("Error: something went wrong")
        }
    }, 2000);
})

promiseFour.then((user) => {
    console.log(user);
    return user.username
})
    .then((username) => {
        console.log(username);
    })
    .catch(function (error) {
        console.log(error);

    })
    .finally(() => console.log("the promise is either resolved or rejected"))


const promiseFive = new Promise(function (resolve, reject) {
    setTimeout(() => {
        let error = true
        if (!error) {
            resolve({ username: "Javascript", password: "7653" })
        }
        else {
            reject("Error: JS went wrong")
        }
    }, 2000);
})


//another way
async function consumePromiseFive() {
    try {
        const response = await promiseFive
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}

consumePromiseFive()


async function getAllUsers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.log("Error:", error);
    }
}
// getAllUsers();

//same above thing with .then .catch
fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) => {
        return response.json()
    })
    .then((data) => {
        console.log(data);
    })
    .catch((error) => console.log(error));
