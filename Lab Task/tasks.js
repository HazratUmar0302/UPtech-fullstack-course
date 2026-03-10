// take a three numbers and find the greater number
let num1 = 12;
let num2 = -12;
let num3 = 12;

if (num1 > num2 && num1 > num3) {
    console.log(num1, "is greater");

} else if (num2 > num1 && num2 > num3) {
    console.log(num2, "is greater");

} else if (num3 > num1 && num3 > num2) {
    console.log(num3, "is greater");

} else {
    console.log("all numbers is Equal or any number is negetive");

}

//  task2. check the number (positive, negitive, zero)

let num4 = 13;
if (num4 > 0) {
    console.log("your number is positive");

} else if (num4 < 0) {
    console.log("your number is negitive");

} else {
    console.log("your number is zero");

}
// task3. simple login system

let userAccountName = "Hazrat Umar";
let userPassword = 124;

if (userAccountName === "Hazrat Umar" && userPassword === 123) {
    console.log("Login successfully");

} else {
    console.log("invalid user");

}
// task4. Electricty Bill

function calculateBill(units) {
    let total = 0;

    if (units <= 100) {
        total = units * 10;
    }
    else if (units <= 200) {
        total = (100 * 10) + ((units - 100) * 15);
    }
    else {
        total = (100 * 10) + (100 * 15) + ((units - 200) * 20);
    }

    return total;
}
let unitsConsumed = 120;
let billAmount = calculateBill(unitsConsumed);
console.log("Total Bill:", billAmount);

// task5. Even number 

for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// Reverse Counting
console.log("Reverse counting");

for (let j = 20; j >= 0; j--) {
    console.log(j);
}

// ATM Machine
// let userAmount = 4000;
// let enterAmount = prompt("enter amount")
// if (enterAmount <= userAmount) {

//     console.log("deduct amount");

// } else {
//     console.log("insufficient Balance");

// }

// Sum of even numbers 1-10 
let sum = 0;
for (let k = 1; k <= 20; k++) {
    if (k % 2 === 0) {
        console.log(k);
        sum += k;
    }

}
console.log("Sum of all even numbers=", sum);
// task. FizzBuzz

let num = 15;
if (num % 3 === 0 && num % 5 === 0) {
    console.log("FizzBuzz");

} else if (num % 3 === 0) {
    console.log("Fizz");

} else if (num % 5 === 0) {
    console.log("Buzz");

} else {
    console.log("number are not divisible of 3 nor 5");

}
// Factorial Calculater

let Fnum = 5;
for (let i = 1; i <= Fnum; i++) {
    
    factorial = Fnum * i;
}
console.log(factorial);
