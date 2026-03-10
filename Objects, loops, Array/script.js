//  objects 
let employee =[ {
    E_name : "fahad",
    age : 30,
    position : "developer",
    salary : 120033,
    skills : {
      skill1 : "Html",
      skill2 : "css",
      skill3 : "javascript"
    }
},
    {
    E_name : "zain",
    age : 31,
    position : "developer",
    salary : 12034423,
    skills : {
      skill1 : "Html",
      skill2 : "css",
      skill3 : "javascript",
      skill4 : ".net"
    }
  },
    {
    E_name : "khan",
    age : 34,
    position : "developer",
    salary : 120033,
    skills : {
      skill1 : "Html",
      skill2 : "css",
      skill3 : "javascript",
      skill4 : "react"
    }
  },
    {
    E_name : "umar",
    age : 32,
    position : "developer",
    salary : 123223,
    skills : {
      skill1 : "digital marketing",
      skill2 : "graphic design",
      skill3 : "web dev"
    }
}]

console.log(employee);
for( let j = 0; j < employee.length; j++){
  console.log(employee[j].skills);
  

}
// combine array and objects
let students = [
  {
   name : "umar",
   age : 23,
   class : 12,
   course : "javascript full stack"
  },
{
   name : "anwar khan",
   age : 24,
   class : 6,
   course : "python"
  },   
  {
   name : "akbar khan",
   age : 21,
   class : 10     ,
   course : "python"
  } 

]
for( i = 0; i < 3; i++){
console.log(students[i].name);
}
// console.log(students);
// to print the single properties of the given objects


