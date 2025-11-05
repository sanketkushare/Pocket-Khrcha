document.getElementById("name").focus();

document.getElementById("signup")
    .addEventListener("submit", (e) => {
        e.preventDefault();

        const username = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const mobile = document.getElementById("number").value;
        const pass = document.getElementById("password").value;
        const confirmpass = document.getElementById("confirm").value;

        if (pass != confirmpass) {
            alert("password does not match");
            return;
        }

        const user = { username, email, mobile, pass, confirmpass };
        localStorage.setItem(email, JSON.stringify(user));

        alert("Registation succesfully!!");
        window.location.href = "login.html";
    });