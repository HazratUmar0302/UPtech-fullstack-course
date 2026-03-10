// Task1. make a function to print numbers from 1 to 10 using while loop 
function numbers() {
    let i = 0
    while (i <= 10) {
        console.log(i);
        i++;
    }
}

console.log(numbers());

// Task1. make a function to print numbers from 10 to 1 using while loop 

function reverseNum() {
    let j = 10
    while (j >= 0) {
        console.log(j);
        j--;
    }
}

reverseNum();
// task
function weekDays(getNumber) {
    switch (getNumber) {
        case 1:
            console.log("Monday");
            break;
        case 2:
            console.log("Teusday");
            break;
        case 3:
            console.log("Wensday");
            break;
        case 4:
            console.log("Tursday");
            break;
        case 5:
            console.log("Friday");
            break;
        case 6:
            console.log("Sutarday");
            break;
        case 7:
            console.log("Sunday");
            break;

        default:
            console.log("invalid day number");
            
            break;
    }
}

weekDays(1);
// weekDays(2);
// weekDays(3);
// weekDays(4);
// weekDays(5);
// weekDays(6);
// weekDays(7);
// weekDays(8);

// task
let arryNumbers = [1, 2, 3, 4, 5];

// 1. Find the sum of all numbers in the array (reduce)
let sum = arryNumbers.reduce((total, num) => total + num, 0);
console.log("Sum:", sum);

// 2. Add a new number to the end of the array
arryNumbers.push(6);
console.log("After adding:", arryNumbers);

// 3. Remove the first number from the array
arryNumbers.shift();
console.log("After removing first:", arryNumbers);

// 4. Reverse the array
arryNumbers.reverse();
console.log("Reversed array:",arryNumbers);

// 5. Check if a specific number exists in the array
let exists = arryNumbers.includes(7);
console.log("Does 7 exist?", exists);

// 6. Create a new array with each number multiplied by 2 using map()
let doubled = arryNumbers.map(num => num * 2);
console.log("Doubled array:", doubled);

// 7. Use filter() to find all numbers greater than 3
let greaterThanThree =arryNumbers.filter(num => num > 3);
console.log("Numbers greater than 3:", greaterThanThree);

// 8. Use find() to get the first number that is divisible by 2
let firstEven = arryNumbers.find(num => num % 2 === 0);
console.log("First number divisible by 2:", firstEven);


// task4.
const users = [
{ name: "Alice", courses: ["Math", "Science", "English"] },
{ name: "Bob", courses: ["Math", "Art"] },
{ name: "Charlie", courses: ["Science", "Math", "History"] },
{ name: "David", courses: ["Math", "English"] },
{ name: "Eve", courses: ["Art", "Science"] }
];

// 1. Count how many users are enrolled in each course
let courseCount = {};

for (let i = 0; i < users.length; i++) {
    for (let j = 0; j < users[i].courses.length; j++) {
        let course = users[i].courses[j];

        if (courseCount[course]) {
            courseCount[course]++;
        } else {
            courseCount[course] = 1;
        }
    }
}

// 2. Display each course with the number of students enrolled
console.log("Course Enrollments:");
for (let course in courseCount) {
    console.log(course + ": " + courseCount[course] + " students");
}

// 3. Find and print the most popular course
let maxCount = 0;
let mostPopular = "";

for (let course in courseCount) {
    if (courseCount[course] > maxCount) {
        maxCount = courseCount[course];
        mostPopular = course;
    }
}

console.log("Most Popular Course:", mostPopular, "with", maxCount, "students");



