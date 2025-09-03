"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.add = add;
exports.sub = sub;
exports.mul = mul;
exports.div = div;
exports.power = power;
exports.sum = sum;
exports.greet = greet;
function add(a, b) {
    return a + b;
}
function sub(a, b) {
    return a - b;
}
function mul(a, b) {
    return a * b;
}
function div(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}
function power(base, exponent) {
    var exp = exponent !== null && exponent !== void 0 ? exponent : 2;
    return Math.pow(base, exp);
}
function sum() {
    var numbers = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        numbers[_i] = arguments[_i];
    }
    return numbers.reduce(function (acc, curr) { return acc + curr; }, 0);
}
function greet(name) {
    if (name === void 0) { name = "Guest"; }
    return "Hello, ".concat(name, "!");
}
