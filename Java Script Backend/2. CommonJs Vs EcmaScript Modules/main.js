
// const fs = require("fs");
// 1. require use to import libray to ues ther functions(library must be conmmon js type) . 
// 2. synchronously import module code.
// 3. package type must be commanjs 

// import http from "http";
// 1. import http from "http"; use to import libray to ues ther functions(library must be module type) .
// 2. asynchronously import module code.
// 3. package type must be module


// importing code as module

// import {a ,b ,c} from "./mymodule.js" // improting named export value

// console.log(a,b,c);

// import name from "./mymodule.js" // improting default export value
// console.log(name);


// importing code as commonjs

const t = require("./mymodule2.js")



// import and module is new standerd try to use it 
// commmonjs gives by default functionality of require ,module and more

// (function(exports, require, module,__filename, __dirname) {
    
// Module code actually lives here
console.log(t, __filename , __dirname);

// });



