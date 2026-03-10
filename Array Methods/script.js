// Map Method: map() method create a new array by performming function on each array element.


let arr = [12, 13, 23, 43, 54, 43];

// let newarr = arr.map(sum);//in map method the callback function take 3 arguments(value,index,array)
// document.getElementById("mapm").innerHTML = JSON.stringify(newarr);

// function sum(value, indx, array) {//when callback function only used the value parameter the index and array
//                                    //parameters can be omitted.
//     return value * 3;
// }

// short method of map 

let newarr = arr.map(function sum(value) {
    return (value + 2) / 2;
})
document.getElementById("mapm").innerHTML = JSON.stringify(newarr);
// console.log(newarr);
// 

// Filter Method: The filter() method creates a new array with array elements that pass a test.

let unfilter = [34, 21, 12, 13, 14, 35, 36];
let filterArr = unfilter.filter(function (value) {
    return value > 18;
    // if(value > 18){
    //     return console.log("Adult"); 
    // }
})

console.log(filterArr);
