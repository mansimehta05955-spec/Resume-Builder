let username = localStorage.getItem("username");
let email = localStorage.getItem("email");
let password = localStorage.getItem("password");

if (!username) {
  window.location.href = "resume.html";
}

document.getElementById("welcomeUser").innerText =
  "Hello! " + username;

function Profile() {
  let menu = document.getElementById("profileMenu");

  if (menu.style.display === "block") 
    {
    menu.style.display = "none";
  } 
  else 
    {
    document.getElementById("pName").innerText = username;
    document.getElementById("pEmail").innerText = email;
    document.getElementById("pPass").innerText = "****";
    menu.style.display = "block";
  }
}

function logout() {
  localStorage.clear();
  window.location.href="index.html";
}
function scrollToTemplates() {
  document.getElementById("templatesSection").scrollIntoView({
    behavior: "smooth"
});
}

function scrollToAboutus(){
  document.getElementById("about").scrollIntoView({
    behavior: "smooth"
  })
}
function selectTemplate(num){

  if(num == 1){
    window.location.href = "template1.html";
  }
  else if(num == 2){
    window.location.href = "template2.html";
  }
  else if(num == 3){
    window.location.href = "template3.html";
  }

}