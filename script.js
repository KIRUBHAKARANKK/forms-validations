document.getElementById("form-validate").addEventListener('submit',function(event){
   event.preventDefault();
    let username=document.getElementById("username").value.trim()
let email=document.getElementById("email").value.trim()
let password=document.getElementById("password").value.trim()
let confirmpassword=document.getElementById("confirmpassword").value.trim()

let unameerror=document.getElementById("uname-error")
let emailerror=document.getElementById("email-error")
let passerror=document.getElementById("password-error")
let cpasserror=document.getElementById("confirm-password-error")

let isValid=true;



//using regular expression for validating forms 
let unamePattern=/^[A-Za-z]+ [A-Za-z]+$/
let emailPattern=/^[a-z0-9]+@[a-z]{4,}\.[a-z]{2,}$/
if(username === ""){
    unameerror.innerText= "*name is required"
    isValid=false
}
else if(!unamePattern.test(username)){
    unameerror.innerText="enter your full name"
     isValid=false
}
else if(unamePattern.test(username)){
    unameerror.innerText= ""
    isValid=true
}
if(email === ""){
    emailerror.innerText = "*email is required"
    isValid=false
}
else if(!emailPattern.test(email)){
      emailerror.innerText="enter a valid email"
      isValid=false
}
else if(emailPattern.test(email)){
      emailerror.innerText=" "
      isValid=true
}

if(password === ""){
    passerror.innerText = "*password is required"
    isValid=false
}
else if(password.length <3 || password.length >10){
    passerror.innerText="enter a password char bettween 3 and 10"
    isValid=false
}
else if(password.length >3 || password.length <10){
    passerror.innerText=""
    isValid=true
}

if(confirmpassword === "")
{
    cpasserror.innerText="*confirm password is required"
    isValid=false
}
else if(confirmpassword!== password){
   cpasserror.innerText="password not match"
   isValid=false
}
else if(confirmpassword === password){
   cpasserror.innerText=""
   isValid=true
}
 
if(isValid){
    alert(`Hi ${username},welcome to our website`)
    console.log(username,email,password,confirmpassword);
}


})