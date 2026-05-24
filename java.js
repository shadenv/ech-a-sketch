const gridContainer = document.querySelector("#gridContainer");

const resizebutton = document.getElementById("resizebutton");

function createGrid(size) {
gridContainer.innerHTML = '';

  const totalSquares = size * size;

  for (let i = 0; i < totalSquares; i++) {
const gridBox = document.createElement("div");
gridBox.classList.add("gridBox");

const gridsize = 512 / size;

gridBox.style.width = `${gridsize}px`;
gridBox.style.height = `${gridsize}px`;

gridBox.dataset.opacity = 0;
gridBox.style.opacity = 0;

gridBox.addEventListener("mouseenter", ()=> {

const randomR = Math.floor(Math.random() * 256);
const randomB = Math.floor(Math.random() * 256);
const randomG = Math.floor(Math.random() * 256);

gridBox.style.backgroundColor = `rgb(${randomR}, ${randomG}, ${randomB})`;

let currentOpacity =
parseFloat(gridBox.dataset.opacity);
if (currentOpacity < 1) {
  currentOpacity += 0.1;
  gridBox.dataset.opacity = currentOpacity;
  gridBox.style.opacity = currentOpacity;
}
});
gridContainer.appendChild(gridBox);}
}
resizebutton.addEventListener("click", () => {
  let userInput = prompt("Enter the number of grids per (Maximum 100):");
  let newSize = parseInt(userInput);
  if (isNaN(newSize) || newSize < 1 || newSize > 100){
    alert("please enter a valid number between 1 - 100");}
    else {
      createGrid(newSize);
    }
})






createGrid(32)
