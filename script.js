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

document.addEventListener("DOMContentLoaded", function() {
    const selectElement = document.getElementById("swordSelect");
    const tables = document.querySelectorAll("table"); // all tables on page

    // Map dropdown values to table IDs (no "Sword" in keys)
    const tableMap = {
        norm: "normTable",
        carrot: "carrotTable",
        turkey: "turkeyTable",
        coil: "coilTable",
        katana: "katanaTable",
        obby: "obbyTable"
    };

    selectElement.addEventListener("change", function() {
        // Hide all tables
        tables.forEach(table => table.classList.add("hidden"));

        // Show only the mapped table
        const selectedValue = this.value;
        if (selectedValue && tableMap[selectedValue]) {
            const tableToShow = document.getElementById(tableMap[selectedValue]);
            if (tableToShow) {
                tableToShow.classList.remove("hidden");
            }
        }
    });
});
