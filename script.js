x = findMax(1, 123, 500, 115, 44, 88);

function findMax() {
  let max = -Infinity;
  for (let i = 0; i < arguments.length; i++) {
    if (arguments[i] > max) {
      max = arguments[i];
    }
  }
  return max;
}
console.log(x);

x = findMin(1, 123, 500, 115, 44, 88);
function findMin() {
    let min = Infinity;
    for (let i = 0; i < arguments.length; i++) {
      if (arguments[i] < min) {
        min = arguments[i];
      }
    }
    return min;
  } 
console.log(x);

x = sumAll(1,2,3,4,5);
function sumAll() {
    let sum = 0;
    for (let i = 0; i < arguments.length; i++) {
        sum += arguments[i];
    }
    return sum;
}
console.log(x);

function isPalindrome(str) {
  const clean = str.toLowerCase().replace(/\s+/g, ""); 
  const reversed = clean.split("").reverse().join("");

  return clean === reversed;
}

console.log(isPalindrome("madam")); 
console.log(isPalindrome("Hello")); 

