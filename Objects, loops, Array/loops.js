// for loop
for(let i = 0; i < 5; i++){
    console.log("welcome back");
    
}

// while loop 
let j = 0;
while( j < 5){
    console.log("hello dears");
    j++;
    
}

// do-while loop 
let x = 5;
do{
    console.log("hello");
    x++;
    
}while( x < 5);
// Array
let fruits = [ "mango", "banana", "strawberry", "graphs"];
console.log(fruits);

// find the length of array
console.log(fruits.length);

// insert the new value in the end of array
fruits.push("apple");
console.log(fruits);

// delete the value from the end of array
fruits.pop();
console.log(fruits);

// unshift method is used to add the value starting array
fruits.unshift("apple")
console.log(fruits);

// shift method is used to delete the item in the array from starting position
fruits.shift();
console.log(fruits);
// concat method is used to combine two or more arrays and make a new array

let cars = ["toyota","civic","honda","BMW"]
console.log(cars);
let foodItems = ["burger","bread","tomato","potato"]
console.log(foodItems);
let reuslt= cars.concat(foodItems);
console.log(reuslt);

// splice method is used to add, delete and replace the element from the
// entire position
let arr = [1,2,3,4,5,6,7,8,9];
console.log(arr);

// to add the element 
arr.splice(3, 0, 40)
console.log(arr);

// deleted the element from the entir position 
arr.splice(2, 1);
console.log(arr);

// replace the element withe the entir position
arr.splice(2, 1, 30);
console.log(arr);





// some parictices of the loop and array
let studentsName = ["umar", "anas", "ihsan", "anwar", "akbar"];
for( let i = 0; i < 5; i++){
    console.log(studentsName[i]);
 // now to find the spacific index  
//  console.log(studentsName[3]);  
} 



