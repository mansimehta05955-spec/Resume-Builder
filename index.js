let user = document.getElementById("user");
let pass = document.getElementById("pass");
let btn = document.getElementById("btn");
let result = document.getElementById("result");
let uname = document.getElementById("uname");

function passclick() {
    if (pass.value.length === 8) {
        result.innerText="login sucessfully";
    }
    else
    {
        result.innerText="password must be of 8 charcter";
        result.style.color="red";
        return;
    }

    let gmailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (!gmailPattern.test(user.value)) {
        result.innerText="Enter a valid Gmail address";
        result.style.color="red";
        return;
    }
    localStorage.setItem("username",uname.value);
    localStorage.setItem("email",user.value);
    localStorage.setItem("password",pass.value);
    window.location.href = "home.html";
}

btn.addEventListener("click", passclick);