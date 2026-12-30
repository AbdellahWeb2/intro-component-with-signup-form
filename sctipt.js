 
 const firstName = document.querySelector(".first-name");

 const lastName = document.querySelector(".last-name");

 const emailAddress = document.querySelector(".email-address");

 const password = document.querySelector(".password");

 const submitBtn = document.querySelector(".submit-btn");

 const signupForm = document.querySelector(".signup-form");

 signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (firstName.value === "") {
        firstName.nextElementSibling.style.display = "block";
        firstName.nextElementSibling.nextElementSibling.style.display = "block";
        firstName.style.border = "2px solid hsl(0, 100%, 74%";
        firstName.placeholder = "";
    } else {
        firstName.nextElementSibling.style.display = "none";
        firstName.nextElementSibling.nextElementSibling.style.display = "none";
        firstName.style.border = "1px solid #ddd";
        firstName.placeholder = "First Name"

    }

    if (lastName.value === "") {
        lastName.nextElementSibling.style.display = "block";
        lastName.nextElementSibling.nextElementSibling.style.display = "block";
        lastName.style.border = "2px solid hsl(0, 100%, 74%";
        lastName.placeholder = "";

    } else {
        lastName.nextElementSibling.style.display = "none";
        lastName.nextElementSibling.nextElementSibling.style.display = "none";
        lastName.style.border = "1px solid #ddd";
        lastName.placeholder = "Last Name"

    }

    if (emailAddress.checkValidity() === false) {
        emailAddress.nextElementSibling.style.display = "block";
        emailAddress.nextElementSibling.nextElementSibling.style.display = "block";
        emailAddress.style.border = "2px solid hsl(0, 100%, 74%";
        emailAddress.placeholder = "";

    } else {
         emailAddress.nextElementSibling.style.display = "none";
         emailAddress.nextElementSibling.nextElementSibling.style.display = "none";
        emailAddress.style.border = "1px solid #ddd";
        emailAddress.placeholder = "Email Address"
    }

    if (password.value === "") {
        password.nextElementSibling.style.display = "block";
        password.nextElementSibling.nextElementSibling.style.display = "block";
        password.style.border = "2px solid hsl(0, 100%, 74%";
        password.placeholder = "";

    } else {
        password.nextElementSibling.style.display = "none";
        password.nextElementSibling.nextElementSibling.style.display = "none";
        password.style.border = "1px solid #ddd";
        password.placeholder = "Password";

    }


    if (
        firstName.value !== "" &&
        lastName.value !== "" &&
        emailAddress.checkValidity() &&
        password.value !== ""
    ) {
        signupForm.reset();
    }
 });


firstName.addEventListener("input", function () {
     firstName.nextElementSibling.style.display = "none";
    firstName.nextElementSibling.nextElementSibling.style.display = "none";
});

lastName.addEventListener("input", function () {
     lastName.nextElementSibling.style.display = "none";
    lastName.nextElementSibling.nextElementSibling.style.display = "none";
});

emailAddress.addEventListener("input", function () {
     emailAddress.nextElementSibling.style.display = "none";
    emailAddress.nextElementSibling.nextElementSibling.style.display = "none";
});

password.addEventListener("input", function () {
    password.nextElementSibling.style.display = "none";
    password.nextElementSibling.nextElementSibling.style.display = "none";
});



