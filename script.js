var blueGuy = document.getElementById("blueGuy");
var notesBox = document.getElementById("notes");

var symbols = ["♪", "♫", "♩", "♬"];
var colors = ["#ece6da", "#b5202b", "#4aa3e8", "#f2d34a"];

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function spawnNote() {
  var note = document.createElement("span");
  note.className = "note";
  note.textContent = symbols[Math.floor(Math.random() * symbols.length)];

  note.style.setProperty("--x", rand(20, 90) + "px");
  note.style.setProperty("--size", rand(20, 42) + "px");
  note.style.setProperty("--color", colors[Math.floor(Math.random() * colors.length)]);
  note.style.setProperty("--drift", rand(-60, 60) + "px");
  note.style.setProperty("--spin", rand(-40, 40) + "deg");

  note.addEventListener("animationend", function () {
    note.remove();
  });

  notesBox.appendChild(note);
}

blueGuy.addEventListener("click", function () {
  var count = Math.floor(rand(3, 6));
  for (var i = 0; i < count; i++) {
    setTimeout(spawnNote, i * 90);
  }
});