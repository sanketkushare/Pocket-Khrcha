document.getElementById("name").focus();

document.getElementById("form").addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const contactperson = { name, email, message };
    localStorage.setItem("contactperson", JSON.stringify(contactperson));
    alert("Thank you for respose will you conatact you!!");
    window.location.href = "index.html";
})