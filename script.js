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
    const selectElement = document.getElementById('categorySelect');
    const tables = document.querySelectorAll('table');

    selectElement.addEventListener('change', function() {
        tables.forEach(table => table.classList.add('hidden'));
        const selectedValue = this.value;
        if (selectedValue) {
            const tableToShow = document.getElementById(selectedValue + 'Table');
            if (tableToShow) {
                tableToShow.classList.remove('hidden');
            }
        }
    });
});
