const users = [
    {
        id: 1, name: "John", age: 25, email: "john@example.com", isActive: true, tags: ["developer",
            "javascript"]
    },
    {
        id: 2, name: "Jane", age: 32, email: "jane@example.com", isActive: false, tags: ["designer",
            "css"]
    },
    {
        id: 3, name: "Bob", age: 41, email: "bob@example.com", isActive: true, tags: ["developer",
            "python"]
    },
    {
        id: 4, name: "Mary", age: 28, email: "mary@example.com", isActive: true, tags: ["manager",
            "leadership"]
    },
    {
        id: 5, name: "Alex", age: 19, email: "alex@example.com", isActive: false, tags: ["intern",
            "student"]
    }
];

const products = [
    { id: 101, name: "Laptop", price: 999.99, category: "electronics", stock: 15 },
    { id: 102, name: "Smartphone", price: 699.99, category: "electronics", stock: 25 },
    { id: 103, name: "Book", price: 19.99, category: "books", stock: 50 },
    { id: 104, name: "Headphones", price: 149.99, category: "electronics", stock: 10 },
    { id: 105, name: "T-shirt", price: 29.99, category: "clothing", stock: 100 },
    { id: 106, name: "Shoes", price: 79.99, category: "clothing", stock: 30 }
];

const orders = [
    { id: 1001, userId: 1, products: [101, 104], totalAmount: 1149.98, date: "2023-01-15" },
    { id: 1002, userId: 3, products: [102], totalAmount: 699.99, date: "2023-01-18" },
    { id: 1003, userId: 2, products: [103, 105], totalAmount: 49.98, date: "2023-02-02" },
    { id: 1004, userId: 4, products: [101, 106], totalAmount: 1079.98, date: "2023-02-10" },
    { id: 1005, userId: 1, products: [105, 106], totalAmount: 109.98, date: "2023-02-15" }
];

// Exercies1. filter:
// write a fuction that returns all active users

function getActiveUser() {
    return users.filter(users => users.isActive);
} 



let comfilter = users.filter(getActiveUsersOlderThan)
function getActiveUsersOlderThan(value){
    return value.age > 25 && value.isActive === true

}
//Exercise 2: write a function that containing all users

function getUserName() {
    return users.map(users => users.name);
}

// Exercise 5: Reduce
// Write a function that calculates the average age of all users

function getAverageAge() {
    const totalAge = users.reduce((sum, user) => {
        return sum + user.age;
    }, 0);
    return totalAge / users.length;
}


console.log(getAverageAge());
// 

function areAllUserActive(activeUsr){
    return activeUsr.every(user => user.isActive);
}

console.log(areAllUserActive(users));