const assert = require("assert");
const { add } = require("./add");

assert.strictEqual(add(2, 3), 5);

console.log("Test passed");