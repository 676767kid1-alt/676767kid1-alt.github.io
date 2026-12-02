function page() {
    window.location.href = "https://www.roblox.com/games/108294476184318/sword-fighting";
}

function show() {
    let text = document.getElementById("show");

    if (text.style.display === "none") {
        text.style.display = "block";
    } else {
        text.style.display = "none";
    }
}

const selectElement = document.getElementById("swordSelect");
selectElement.addEventListener("change", function() {
    document.qeurySelectorAll("table").forEach(table => {
        table.classList.add("hidden");
    });
    const selectedValue = this.value;
    if (selectedValue) {
        document.getElementById(selectedValue + "table").classList.remove("hidden");
    }
});
