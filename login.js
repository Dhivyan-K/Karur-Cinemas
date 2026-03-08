function signup(){

let username = document.getElementById("username").value;
let password = document.getElementById("password").value;

if(username === "" || password === ""){
document.getElementById("message").innerText = "Please fill all fields";
return;
}

localStorage.setItem("username", username);
localStorage.setItem("password", password);

document.getElementById("message").innerText = "Signup Successful";

}

function login(){

let username = document.getElementById("username").value;
let password = document.getElementById("password").value;

let storedUser = localStorage.getItem("username");
let storedPass = localStorage.getItem("password");

if(username === storedUser && password === storedPass){
document.getElementById("message").innerText = "Login Successful";
}
else{
document.getElementById("message").innerText = "Invalid Credentials";
}

}