function generatePassword() {
  alert("Password generation loading...");

  let loader = document.getElementById("loader");
  loader.style.display = "block";

  setTimeout(function () {
    let lowercase = "abcdefghijklmnopqrstuvwxyz";
    let uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let numbers = "0123456789";
    let symbols = "!@#$%^&*()_+";

    let characters = lowercase;

    if (document.getElementById("uppercase").checked) {
      characters += uppercase;
    }

    if (document.getElementById("numbers").checked) {
      characters += numbers;
    }

    if (document.getElementById("symbols").checked) {
      characters += symbols;
    }

    let passwordLength = 12;
    let password = "";

    for (let i = 0; i < passwordLength; i++) {
      let randomIndex = Math.floor(Math.random() * characters.length);
      password += characters[randomIndex];
    }

    document.getElementById("password").value = password;

    loader.style.display = "none";

    alert("Password generation completed!");
  }, 4000);
}
