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

    // Mapping dropdown values to table IDs
    const tableMap = {
        norm: "normTable",
        carrot: "carrotTable",
        turkey: "turkeyTable",
        coil: "coilTable",
        katana: "katanaTable",
        obby: "obbyTable"
    };

    selectElement.addEventListener("change", function() {
        console.clear(); // clear console for fresh logs
        console.log("🔍 Dropdown changed");

        // Hide all tables
        tables.forEach(table => {
            table.classList.add("hidden");
            console.log(`Hiding table: ${table.id}`);
        });

        const selectedValue = this.value;
        console.log("Selected value:", selectedValue);

        if (!selectedValue) {
            console.log("⚠ No selection made");
            return;
        }

        const mappedId = tableMap[selectedValue];
        console.log("Mapped ID:", mappedId);

        if (!mappedId) {
            console.log(`❌ No mapping found for "${selectedValue}"`);
            return;
        }

        const tableToShow = document.getElementById(mappedId);
        if (!tableToShow) {
            console.log(`❌ Table with ID "${mappedId}" not found in HTML`);
            return;
        }

        tableToShow.classList.remove("hidden");
        console.log(`✅ Showing table: ${mappedId}`);
    });
});
