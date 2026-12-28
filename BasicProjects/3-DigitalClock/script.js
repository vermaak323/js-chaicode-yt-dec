// Project 3: Digital Clock
// Select `#clock` and use `setInterval` with `new Date().toLocaleTimeString()`
// to update the displayed time every second.
const clock = document.getElementById('clock')


setInterval(function () {
    let date = new Date()
    // console.log(date.toLocaleTimeString());
    clock.innerHTML = date.toLocaleTimeString()
}, 1000)
