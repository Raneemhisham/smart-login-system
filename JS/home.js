

function home() {
    var userName = localStorage.getItem("userName");
    if (!userName) {
        location.href = "login.html";
    }


    document.getElementById("welcomeText").textContent = "Welcome," + " " + userName;
}


document.getElementById('Logout').addEventListener("click", function () {
    localStorage.removeItem('signItem')
    location.href = "login.html";
})


function clearLoginInputs() {
    userEmailInput.value = "";
    userPasswordInput.value = "";

    document.querySelector("#Message").innerHTML = "";
}
