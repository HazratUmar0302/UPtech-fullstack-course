const API_URL = "https://dummyjson.com/users";

document.addEventListener("DOMContentLoaded", loadUsers);

function loadUsers() {

fetch(API_URL)

.then(response => response.json())

.then(data => {

const users = data.users;

const table = document.getElementById("userTable");

table.innerHTML = "";

users.forEach(user => {

table.innerHTML += `
<tr class="text-center border">

<td class="p-2">${user.id}</td>

<td class="p-2">${user.firstName}</td>

<td class="p-2">${user.lastName}</td>

<td class="p-2">${user.email}</td>

<td class="p-2">${user.phone}</td>

<td class="p-2">

<button
onclick="editUser(${user.id})"
class="bg-yellow-400 px-3 py-1 rounded mr-2">
Edit
</button>

<button
onclick="deleteUser(${user.id})"
class="bg-red-500 text-white px-3 py-1 rounded">
Delete
</button>

</td>

</tr>
`;

});

})

.catch(error => console.error("Error fetching users:", error));

}

// Form: to add new user(Create)
const form = document.getElementById("userForm");

form.addEventListener("submit", addUser);

function addUser(e){

e.preventDefault();

const firstName = document.getElementById("firstName").value;
const lastName = document.getElementById("lastName").value;
const email = document.getElementById("email").value;
const phone = document.getElementById("phone").value;

fetch("https://dummyjson.com/users/add", {

method: "POST",

headers: {
"Content-Type": "application/json"
},

body: JSON.stringify({
firstName: firstName,
lastName: lastName,
email: email,
phone: phone
})

})

.then(res => res.json())

.then(user => {

document.getElementById("message").innerText = "User added successfully!";

addUserToTable(user);

form.reset();

})

.catch(error => console.error("Error:", error));

}

function openEditModal(id, firstName, lastName, email, phone){

document.getElementById("editModal").classList.remove("hidden");

document.getElementById("editId").value = id;
document.getElementById("editFirstName").value = firstName;
document.getElementById("editLastName").value = lastName;
document.getElementById("editEmail").value = email;
document.getElementById("editPhone").value = phone;

}

function updateUser(){

const id = document.getElementById("editId").value;

const firstName = document.getElementById("editFirstName").value;
const lastName = document.getElementById("editLastName").value;
const email = document.getElementById("editEmail").value;
const phone = document.getElementById("editPhone").value;

fetch(`https://dummyjson.com/users/${id}`,{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({
firstName,
lastName,
email,
phone
})

})

.then(res => res.json())

.then(data => {

alert("User Updated Successfully");

closeModal();

loadUsers();   // refresh table

})

.catch(error => console.error("Error:", error));

}

