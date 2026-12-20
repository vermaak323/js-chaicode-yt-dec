const myObject = {
    js: 'Javascript',
    cpp: 'c++',
    py: 'python',
    swift: 'swift by apple'
}
for (const key in myObject) {
    // console.log(key);//print all the keys
    // console.log(myObject[key]);//prints all the values 
    // console.log(`Key: ${key} => Value: ${myObject[key]}`);
}


const programming = ['js', 'py', 'cpp', 'rb', 'java']
//for in mein array ki keys aati hai jo 0 se hoti hai 
//for of mein values aati hai 
for (const key in programming) {
    console.log(key);
    console.log(programming[key]);
}

