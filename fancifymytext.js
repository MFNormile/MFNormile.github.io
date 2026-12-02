function bigger() {
    document.getElementById("text").style.fontSize = "24pt";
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

function moo() {
    var text = document.getElementById("text");
    var str = text.value.toUpperCase();
    var parts = str.split(".");
    text.value = parts.join("-Moo.");
}