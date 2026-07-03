document.getElementById("signupForm").addEventListener("submit",function(e){

e.preventDefault();

let student={

name:document.getElementById("name").value,

email:document.getElementById("email").value,

mobile:document.getElementById("mobile").value,

password:document.getElementById("password").value

};

localStorage.setItem("student",JSON.stringify(student));

alert("Signup Successful");

window.location="login.html";

});