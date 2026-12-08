// 01_helloWorld

const helloWorld = function () {
  return "Hello, World!";
};

module.exports = helloWorld;

// 02_addNumbers

function addNumbers() {
	const a = 1;
	const b = 1;

	let result;

	result = a + b;

	return result;
}

module.exports = addNumbers;

// 03_numberChecker

function numberChecker(number) {
  if (number >= 10) {
    return true;
  } else {
    return false;
  }
}

module.exports = numberChecker;

// 04_mathEquations

const a = 1 - 1
const b = 1 + 8
const c = 22 * 3
const d = 5 % 4
const e = b - 17
const f = a + b + c + d + e

module.exports = {a, b, c, d, e, f}