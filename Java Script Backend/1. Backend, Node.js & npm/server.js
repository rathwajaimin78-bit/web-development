console.log("Hello world!");
var Time = require('time-js');

console.log(Time.isValid('8:00'));
// true
console.log(Time.isValid('12:60'));
// false
console.log(Time.isValid('13:23'));
// false

// more about Node.js : https://nodejs.org/learn/getting-started/introduction-to-nodejs