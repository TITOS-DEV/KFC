const mypassword = "password";

const myemail = "cdbt3980@gmail.com";

const button = document.getElementById("button");

button.addEventListener("click", function () {
    if (email.value === myemail && password.value === mypassword) {

        sessionStorage.setItem('session', 'yes');

        Swal.fire({
            title: "Iniciando sesión...",
            text: "Bienvenido",
            icon: "success",
            timer: 2000,
            showConfirmButton: false
        }).then(() => {
            window.location.href = "home.html";
        });
    }
});



function actualizarTheme() {
        const selectTheme = document.getElementById('select_theme');
        const theme = selectTheme.value;

        document.documentElement.setAttribute('data-bs-theme', theme);
        localStorage.setItem('theme', theme);
};


