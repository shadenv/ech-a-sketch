const gridContainer = document.querySelector("#gridContainer");

function createGrid(size) {
  const totalSquares = size * size;
  for (let i = 0; i < totalSquares; i++) {
const gridBox = document.createElement("div");
gridBox.classList.add("gridBox");
gridBox.addEventListener("mouseenter", () => {
  gridBox.style.backgroundColor = 'black';
});
gridContainer.appendChild(gridBox);}
}
createGrid(32)
