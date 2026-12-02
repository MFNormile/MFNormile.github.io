function bigger() {
    document.getElementById("text").style.fontSize = "24pt";
}

function changeStyle() {
    alert("Style changed!");
}

function changeStyle() {
    if (document.getElementById("fancy").checked) {
        document.getElementById("text").style.fontWeight = "bold";
        document.getElementById("text").style.color = "blue";
        document.getElementById("text").style.textDecoration = "underline";
    } else {
        document.getElementById("text").style.fontWeight = "normal";
        document.getElementById("text").style.color = "black";
        document.getElementById("text").style.textDecoration = "none";
    }
}