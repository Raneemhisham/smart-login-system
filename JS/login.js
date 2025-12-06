var userEmailInput = document.querySelector("#userEmail");
var userPasswordInput = document.querySelector("#userPassword");

var signUpBtn = document.querySelector("#signUpBtn");
var signItem = [];
signItem = JSON.parse(localStorage.getItem('signItem')) || [];






signUpBtn.addEventListener("click", function () {
    if (userEmailInput.value == '' || userPasswordInput.value == '') {
        document.querySelector("#Message").innerHTML = `<small class = "text-center text-danger fs-5">All inputs is required</small>`
    } else {
        checkUser()
    }
})

function checkUser() {
    for (var i = 0; i < signItem.length; i++) {
        if (
            userEmailInput.value == signItem[i].userEmail &&
            userPasswordInput.value == signItem[i].userPassword
        ) {
            var y = signItem[i].userName;
            localStorage.setItem("userName", y);

            document.querySelector("#Message").innerHTML =
                `<small class="text-center text-success fs-5">Success</small>`;
            location.href = "home.html";
            return;
        }
    }

    document.querySelector("#Message").innerHTML =
        `<small class="text-center text-danger fs-5">Email or Password is not valid, Try again</small>`;
}





function switchForm() {
    window.location.href = "index.html";

}








