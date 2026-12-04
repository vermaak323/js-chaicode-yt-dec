const tinderUesr = new Object()
// console.log(tinderUesr);
tinderUesr.id = "123abc"
tinderUesr.name = "Sam"
tinderUesr.isLoggedIn = false
// console.log(tinderUesr);

const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userfullname: {
            firstname: "Aaryan",
            lastname: "Verma"
        }
    }
}

console.log(regularUser.fullname);
console.log(regularUser.fullname.userfullname.firstname);
const obj1 = { 1: "a", 2: "b" }
const obj2 = { 4: "a", 3: "b" }
// const obj3 = { obj1, obj2 }
// const obj3 = Object.assign({}, obj1, obj2) //copy krta hai 
//{} this is the target and obj1 andd obj2 are sources

const obj3 = { ...obj1, ...obj2 } //spread krke copy krna
console.log(obj3);

// const users = [{
//     id: 1,
//     email: "a@gmail.com",
// },
// ]

// users[1].email
// console.log(tinderUesr);

// console.log(Object.keys(tinderUesr));
// console.log(Object.values(tinderUesr));
// console.log(Object.entries(tinderUesr));
// console.log(tinderUesr.hasOwnProperty('isLoggedIn'));
// console.log(tinderUesr.hasOwnProperty('isLogged'));

//destructoring 
const course = {
    coursename: "js-chaicode",
    price: "999",
    courseInstructor: "hitesh choudhary"
}

// course.courseInstructor
const { courseInstructor: sir } = course
// console.log(courseInstructor);
console.log(sir);


//this is about react where it is props and there we use this destructoring
const navbar = () => {

}
// navbar(company = "hitesh")

// **apna kaam kisi aur ke sar par dalna hai toh wo API kehlata hai 


//json 
// {
//     "name": "hitesh",
//         "coursename" : "js-chaicode",
//             "price" : "free"
// }

