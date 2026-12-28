// for of loop 
const arr = [1, 2, 3, 4, 5]

for (const element of arr) {
    // object means in which thing you need to loop 
    // console.log(element);
}

const greetings = "Hello World!"
for (const greet of greetings) {
    // console.log(greet);
}

//Maps -> key value pairs, unique, ordered
const map = new Map()
map.set('Jharkhand', 'Ranchi')
map.set('Madhya Pradesh', 'Bhopal')
map.set('Jharkhand', 'Ranchi')
// console.log(map);
for (const key of map) {
    console.log(key);//prints full array

}
for (const [key, value] of map) {
    console.log(key);//prints only the keys, they got destructured
}

const myObject = {
    'game1': 'NFS',
    'game2': 'Forza Horizon'
}
// for (const [key, value] of myObject) {
//     console.log(element);
// }//error, saying object is not iteratble
