function format(command) {
    document.execCommand(command, false, null);
}

function setColor(color) {
    document.execCommand("foreColor", false, color);
}

function setFontSize(size) {
    document.execCommand("fontSize", false, size);
}

function saveNote() {
    const content = document.getElementById("editor").innerHTML;
    localStorage.setItem("savedNote", content);
    alert("Note Saved Successfully!");
}

window.onload = function () {
    const saved = localStorage.getItem("savedNote");
    if (saved) {
        document.getElementById("editor").innerHTML = saved;
    }
};