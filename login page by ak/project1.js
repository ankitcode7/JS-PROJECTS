let form = document.querySelector("form");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let confirm_pass = document.querySelector("#confirm_pass");
let password_warning = document.querySelector("#pass_warn");
let confirm_warn = document.querySelector("#co_pass");
let em = document.querySelector("#email_war")
let success = document.querySelector("#success")
form.addEventListener("submit",function(v){
    v.preventDefault();
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(.{8,})$/;
let emailans= emailRegex.test(email.value);
let passwordans = passwordRegex.test(password.value);
let confirmpas = password.value == confirm_pass.value;

if(!emailans){
    em.style.display="initial";
}
else{
    em.style.display="none";
}
if(!passwordRegex.test(password.value)){
    password_warning.style.display = "initial";
}
else{
    password_warning.style.display ="none"
}
if(password.value!==confirm_pass.value){
    confirm_warn.style.display="initial"
}
else{
    confirm_warn.style.display="none"
}
if (emailans && passwordans && confirmpas){
    success.style.display = "initial"
} else{
    success.style.display = "none";
}

})
