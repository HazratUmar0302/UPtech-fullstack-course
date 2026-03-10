// function define
function simple() {
    console.log("welcome to the college");
    console.log("Hi! dear students ");


}
// function calling
simple();

// make another function to pass perameters
function myFun(msg) {
    console.log(msg);

}
myFun("I love mohammad ");

// make another function to multiply two numbers

function multiply(a, b) {
    console.log("multiplication of", a, "", b, "is=", a * b);
}

multiply(32, 12);


// arrow function: it is the compact way to writing a function
const sum = (a, b, c) => {
    return a + b + c;
}

let val = sum(12, 43, 21);
console.log("Sum of the given numbers=", val);
// arrow function without passing perameters

const arrowfun = () => {
    console.log("hello world!");

}

arrowfun();

// parctice Q. create a string and show how many vowel in the string.
function vowelchar(str) {
     let count = 0;
    for (const char of str) {
        // console.log(char)

        if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u"){
            count++;
        }
    }
    console.log(count);
}

// for each method: foreach method is used for array.
let studentName = ["umar","khan","jan","sardar","rohan"];
studentName.forEach(function arrPrint(value){
    console.log(value);

}
)

// another example to show all array element in upper case

let studentName1 = ["umar","khan","jan","sardar","rohan"];
studentName.forEach(function arrPrint(value){
    console.log(value.toUpperCase());

}
)
