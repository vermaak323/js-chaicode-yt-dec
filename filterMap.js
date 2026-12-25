// const coding = ['js', 'py', 'rb', 'java']

// const values = coding.forEach((item) => {
//     console.log(item);
//     return item;
// })
// console.log(values);
//for-each koi bhi value return nhi krta hai 

const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
//ye filter values ko return kr deta hai 
//each value me koi operation krna ho toh
const newNums = myNums.filter((num) => num > 4)
console.log(newNums);

//filter me agar curly braces daal dete hai toh hume return krna padega qki wo fir scope define ho jata hai 



