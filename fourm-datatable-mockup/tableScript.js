var table = document.getElementById("foodTable");

var headingRow = document.createElement("tr");

var headings = ["Food", "Measure", "Grams", "Calories"];

for (var i = 0; i < headings.length; i++) {

    var th = document.createElement("th");
    th.innerHTML = headings[i];
    headingRow.appendChild(th);
}

table.appendChild(headingRow);


var data = [
    ["Cow’s milk, whole", "1 qt.", "976", "660"],
    ["Skim", "1 qt.", "984", "360"],
    ["Buttermilk, cultured", "1 cup", "246", "127"],
    ["Evaporated, undiluted", "1 cup", "252", "345"]
];

for (var i = 0; i < data.length; i++) {

    var row = document.createElement("tr");

    for (var j = 0; j < data[i].length; j++) {

        var td = document.createElement("td");
        td.innerHTML = data[i][j];
        row.appendChild(td);
    }

    table.appendChild(row);
}