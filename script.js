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
    const tables = document.querySelectorAll("#tablesContainer table");

    // Map dropdown values to table IDs
    const tableMap = {
        norm: "normTable",        // dropdown value "sword" → table id "normTable"
        carrot: "carrotSwordTable",
        turkey: "turkeyTable",
        coil: "coilTable",
        katana: "katanaTable",
        obby: "obbyTable"
    };

    selectElement.addEventListener("change", function() {
        tables.forEach(table => table.classList.add("hidden"));
        const selectedValue = this.value;
        if (selectedValue && tableMap[selectedValue]) {
            const tableToShow = document.getElementById(tableMap[selectedValue]);
            if (tableToShow) {
                tableToShow.classList.remove("hidden");
            }
        }
    });
});
