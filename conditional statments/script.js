// conditional Statments
// if statment
// let age = 12;
// if ( age >= 18){
//     console.log("you are eligibal");
// }
// if ( age < 18){
//     console.log("you are not eligibal");
// }

// if-else statment
// let mode = "dark";
// let color;

// if ( mode === "dark" ){
//     color = "black";

// } else{
//     color = "white";
// }
// console.log(color);
// elseif statment
let mode = "silver";
let color;
if (mode === "dark") {
    color = "black";

} else if (mode === "pink") {
    color = "pink";
}
else if (mode === "blue") {
    color = "blue";
}
else {
    color = "white";
}
console.log(color);

// ternary operators 
let age = 13;
// age >= 18 ? console.log("adult") : console.log("not Adult");

// second method to print this 
let result = age >= 18 ? "adult" : "not Adult";
console.log(result);