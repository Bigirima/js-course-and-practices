const helloWorld = require('./helloWorld');

describe('Hello World', function () {
  test('says "Hello, World!"', function () {
    expect(helloWorld()).toEqual('Hello, World!');
  });
});

// 02_addNumbers

const addNumbers = require('./addNumbers')

describe('addNumbers', () => {
  test('adds the numbers together', () => {
    expect(addNumbers()).toEqual(2);
  });
});

// 03_numberChecker

const numberChecker = require('./numberChecker')

describe('numberChecker', () => {
  test('returns true when number is 1000', () => {
    expect(numberChecker(1000)).toEqual(true);
  });
  test('returns true when number is 10', () => {
    expect(numberChecker(10)).toEqual(true);
  });
  test('returns false when number is 9', () => {
    expect(numberChecker(9)).toEqual(false);
  });
  test('returns false when number is 6', () => {
    expect(numberChecker(6)).toEqual(false);
  });
});

// 04_mathEquations

const {a, b, c, d, e, f} = require('./mathEquations')

describe('math', () => {
  test('a is 0', () => {
    expect(a).toEqual(0);
  });
  test('b is 9', () => {
    expect(b).toEqual(9);
  });
  test('c is 66', () => {
    expect(c).toEqual(66);
  });
  test('d is 1', () => {
    expect(d).toEqual(1);
  });
  test('e is -8', () => {
    expect(e).toEqual(-8);
  });
  test('f is 68', () => {
    expect(f).toEqual(68);
  });
});