const crypto = require("node:crypto");

console.log("Hello World");

var x = 107898;
var y = 20986;

// pbkdf2 – Password Based Key Derivation Function

// Synchronous Function – WILL BLOCK THE MAIN THREAD – DON'T USE IT
crypto.pbkdf2Sync("password", "salt", 500000, 50, "sha512");
console.log("First Key is Generated");


// Async Function – Better to use
crypto.pbkdf2("password", "salt", 500000, 50, "sha512", (err, key) => {
  console.log("Second Key is generated");
});
function multiplyFn(x, y) {
  const result = x * y;
  console.log(result);
}
multiplyFn(x,y);




// Source Code
//      ↓
//  Parsing → AST
//      ↓
// Ignition Interpreter
//      ↓
//    Bytecode → Execution
//         │
//         └─────→ Turbofan Compiler → Optimized Machine Code → Execution
//                       ↑
//                De-optimization