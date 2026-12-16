function validationData() {
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var confirm = document.getElementById("confirm").value;
    var result = document.getElementById("result");
    result.setAttribute("class","alert theme-danger d-block text-center");

if (user=="" && email=="" && password=="" && confirm=="")
    
{
    result.innerHTML = "Enter Data";
    return false;

}
else if (user.length < 5 || user.length > 15){
    result.innerHTML = "Username must be between 5 and 15 characters";
    return false;
}

else if (email.indexOf("@") == -1 || !email.includes(".com") ){
    result.innerHTML = "Enter a valid email address";
    return false;

}
else if (password.length < 8 || password.length > 20){
    result.innerHTML = "Password must be between 8 and 20 characters";
    return false;
}
else if (password != confirm){
    result.innerHTML = "Passwords do not match";
    return false;
}
else {
    window.location.href = "success.html";
    return false;
}
}
