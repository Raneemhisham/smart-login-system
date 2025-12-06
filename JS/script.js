var userNameInput = document.querySelector("#userName");
var userEmailInput = document.querySelector("#userEmail");
var userPasswordInput = document.querySelector("#userPassword");
var alertTrue = document.querySelector("#alertTrue")
var alertFalse = document.querySelector("#alertFalse")
var signUpBtn = document.querySelector("#signUpBtn");
var signItem = [];
var isLogin = false; 
if (localStorage.getItem("signItem") != null) {
    signItem = JSON.parse(localStorage.getItem("signItem"))
}




function submitData() {
    var list = {
        userName: userNameInput.value,
        userEmail: userEmailInput.value,
        userPassword: userPasswordInput.value
    }

 
    if (checkEmail(list)) {
        return;
    }

    signItem.push(list);
    updateLocalStorge(signItem);
    
    clearForm();

    alertTrue.textContent = "Account created successfully!";
    alertTrue.classList.replace("d-none", "d-flex");
    alertFalse.classList.replace("d-flex", "d-none");
      window.location.href = "login.html";
    
}

function checkEmail(list) {

    var users = JSON.parse(localStorage.getItem("signItem")) || [];
    var emailExists = false;

    for (var i = 0; i < users.length; i++) {
        if (users[i].userEmail === list.userEmail) {
            emailExists = true;
            break;
        }
    }

    if (emailExists) {
        alertFalse.textContent = "This email is already registered. Try another.";
        alertFalse.classList.replace("d-none", "d-flex");
        alertTrue.classList.replace("d-flex", "d-none");
        return true;  
    }

    return false;
}



function validateAllItem(element) {
    var regex = {
        userName: /^[a-z0-9_-]{3,15}$/,
        userEmail: /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/,
        userPassword: /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/

    }
    if (regex[element.id].test(element.value) == true) {
        element.classList.add("is-valid")
        element.classList.remove("is-invalid")
        alertTrue.classList.replace("d-none", "d-flex")
        alertFalse.classList.replace("d-flex", "d-none")

    } else {
        element.classList.add("is-invalid")
        element.classList.remove("is-valid")
        alertFalse.classList.replace("d-none", "d-flex")
        alertTrue.classList.replace("d-flex", "d-none")
    }
    checkAllValid();
}

function checkAllValid() {
    var nameValid = document.querySelector("#userName").classList.contains("is-valid");
    var emailValid = document.querySelector("#userEmail").classList.contains("is-valid");
    var passValid = document.querySelector("#userPassword").classList.contains("is-valid");

    if (nameValid && emailValid && passValid) {
        signUpBtn.removeAttribute("disabled");
    } else {
        signUpBtn.setAttribute("disabled", true);
    }
}

function clearForm() {
    userNameInput.value = "";
    userEmailInput.value = "";
    userPasswordInput.value = "";

    userNameInput.classList.remove("is-valid", "is-invalid");
    userEmailInput.classList.remove("is-valid", "is-invalid");
    userPasswordInput.classList.remove("is-valid", "is-invalid");

    alertFalse.classList.add("d-none");
    alertTrue.classList.add("d-none");

    signUpBtn.setAttribute("disabled", true);
}






function updateLocalStorge() {
    localStorage.setItem("signItem", JSON.stringify(signItem));
}





function switchForm(){
    window.location.href = "login.html";

}



