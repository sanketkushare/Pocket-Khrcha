document.getElementById("email").focus();

document.getElementById("login").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const user = JSON.parse(localStorage.getItem(email));

    if (user && user.pass === password) {
        alert("login succesfully!!");
        localStorage.setItem("loginuser", email);
        window.location.href = "dashboard.html";
    }
    else {
        alert("Envalid email and password");
    }
});



