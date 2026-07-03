document.getElementById("loginForm").addEventListener("submit",function(e){

e.preventDefault();

let email=document.getElementById("email").value;

let password=document.getElementById("password").value;

let student=JSON.parse(localStorage.getItem("student"));

if(student && email===student.email && password===student.password){

alert("Login Successful");

window.location="dashboard.html";

}
else{

alert("Invalid Email or Password");

}

});