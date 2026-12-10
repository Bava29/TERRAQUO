
/* =========================================
   AUTH PAGE - DARK MODE & RTL
========================================= */

const authThemeToggle = document.getElementById("tqAuthThemeToggle");
const authRtlToggle = document.getElementById("tqAuthRtlToggle");


/* LOAD SAVED SETTINGS */

if (localStorage.getItem("terraquo-theme") === "dark") {
    document.documentElement.classList.add("dark-mode");
}

if (localStorage.getItem("terraquo-direction") === "rtl") {
    document.documentElement.dir = "rtl";
} else {
    document.documentElement.dir = "ltr";
}

if (window.lucide) {
    lucide.createIcons();
}


/* DARK MODE TOGGLE */

authThemeToggle?.addEventListener("click", function () {

    document.documentElement.classList.toggle("dark-mode");

    const isDark =
        document.documentElement.classList.contains("dark-mode");

    localStorage.setItem("terraquo-theme", isDark ? "dark" : "light");

});


/* RTL TOGGLE */

authRtlToggle?.addEventListener("click", function () {

    const isRtl = document.documentElement.dir !== "rtl";

    document.documentElement.dir = isRtl ? "rtl" : "ltr";

    localStorage.setItem(
        "terraquo-direction",
        isRtl ? "rtl" : "ltr"
    );

});


/* PASSWORD SHOW / HIDE */

document.querySelectorAll(".tq-password-eye").forEach(function (button) {

    button.addEventListener("click", function () {

        const target = document.getElementById(
            button.dataset.target
        );

        if (!target) return;

        const isPassword = target.type === "password";

        target.type = isPassword ? "text" : "password";

        button.innerHTML = isPassword
            ? '<i class="fa-regular fa-eye-slash"></i>'
            : '<i class="fa-regular fa-eye"></i>';

        button.setAttribute(
            "aria-label",
            isPassword ? "Hide password" : "Show password"
        );

    });

});


/* REGISTER PASSWORD MATCH */

const registerForm = document.getElementById("tqRegisterForm");

registerForm?.addEventListener("submit", function (event) {

    event.preventDefault();

    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        document.getElementById("confirmPassword").setCustomValidity(
            "Passwords do not match."
        );

        document.getElementById("confirmPassword").reportValidity();
        return;
    }

    document.getElementById("confirmPassword").setCustomValidity("");

});


/* LOGIN FORM DEMO */

document.getElementById("tqLoginForm")?.addEventListener("submit", function (event) {
    event.preventDefault();
});
