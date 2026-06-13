const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        localStorage.setItem("theme", "dark");
        themeBtn.innerHTML = "☀️ Light";

    } else {

        localStorage.setItem("theme", "light");
        themeBtn.innerHTML = "🌙 Dark";
    }
});

window.addEventListener("load", () => {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark-mode");
        themeBtn.innerHTML = "☀️ Light";

    } else {

        themeBtn.innerHTML = "🌙 Dark";
    }
});