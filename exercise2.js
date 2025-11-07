// 1️⃣ Function: sum
function sum(n) {
  // Check if parameter is an integer (without using Number.isInteger)
  if (typeof n !== "number" || n % 1 !== 0) {
    return "The value passed is not a number";
  }

  let total = 0;
  for (let i = 0; i <= n; i++) {
    total += i;
  }
  return total;
}

// Testing sum function
console.log("Sum test:", sum(5)); // 0 + 1 + 2 + 3 + 4 + 5 = 15
console.log("Sum test:", sum("hello")); // The value passed is not a number



// 2️⃣ Function: factorial
function factorial(num) {
  let result = 1;
  for (let i = num; i > 0; i--) {
    result *= i;
  }
  return result;
}

// Testing factorial
console.log("Factorial test:", factorial(4)); // 24



// 3️⃣ Function: funkyMath
function funkyMath(a, b, c, d) {
  if (arguments.length === 2) {
    return b - a; // subtract first from second
  } else if (arguments.length === 3) {
    return a + b + c; // add all 3
  } else if (arguments.length === 4) {
    let firstSum = a + b;
    let secondSum = c + d;
    return firstSum / secondSum; // divide accordingly
  } else {
    return "Invalid number of arguments";
  }
}

// Testing funkyMath
console.log("funkyMath(8,2):", funkyMath(8,2));        // 2 - 8 = -6
console.log("funkyMath(2,3,4):", funkyMath(2,3,4));    // 2 + 3 + 4 = 9
console.log("funkyMath(8,2,3,5):", funkyMath(8,2,3,5)); // (8+2)/(3+5) = 10/8 = 1.25



// 4️⃣ Loop: remove odd numbers and store them in a new array
let numbers = [1, 2, 33, 45, 6, 44];
let oddNumbers = [];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 !== 0) {
    oddNumbers.push(numbers[i]);
  }
}

// Bonus: sort them from smallest to biggest
for (let i = 0; i < oddNumbers.length - 1; i++) {
  for (let j = i + 1; j < oddNumbers.length; j++) {
    if (oddNumbers[i] > oddNumbers[j]) {
      let temp = oddNumbers[i];
      oddNumbers[i] = oddNumbers[j];
      oddNumbers[j] = temp;
    }
  }
}

console.log("Odd numbers (sorted):", oddNumbers); // [1, 33, 45]



// 5️⃣ Object: me
let me = {
  firstName: "Yondela",
  lastName: "Mkwetha",
  age: 23,
  favouriteColour: "Black",
  dreamCar: "Mercedes-Benz"
};

// Add a new property
me.favouriteFood = "Pizza";

// Delete the age property
delete me.age;

console.log("My object:", me);
