const nums1 = [1, 2, 3]

// const myTotal = nums1.reduce(function (acc, curr) {
//     console.log(`Acc value: ${acc} and current value: ${curr}`);
//     return acc + curr

// }, 0)


const myTotal = nums1.reduce((acc, curr) => acc + curr, 0)
console.log(myTotal);


const shoppingCart = [
    {
        itemName: "js course",
        price: 2889
    },
    {
        itemName: "py course",
        price: 2839
    }, {
        itemName: "java course",
        price: 32889
    }, {
        itemName: "ds course",
        price: 28891
    }, {
        itemName: "swift course",
        price: 3000
    },
]

const totalAmount = shoppingCart.reduce((acc, item) => acc + item.price, 0)
console.log(totalAmount);
