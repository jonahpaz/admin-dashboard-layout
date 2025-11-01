const bodyC = document.querySelector("body");
const selectC = document.querySelector("#color-palette");
selectC.addEventListener("change", changeTheme);
function changeTheme (e) {
    let theme = e.target.value
    if (theme == "Greed") {
        console.log(theme);
        bodyC.classList.remove("kratos");
        bodyC.classList.remove("hades");
    } else if (theme == "Kratos") {
        bodyC.classList.remove("hades");
        bodyC.classList.add("kratos");
    } else if (theme == "Hades") {
        bodyC.classList.remove("kratos");
        bodyC.classList.add("hades");
    }
}
   