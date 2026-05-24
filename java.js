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

gridBox.addEventListener("mouseenter", ()=> {
  gridBox.style.backgroundColor = 'black';
});
gridContainer.appendChild(gridBox);}
}
resizebutton.addEventListener("click", () => {
  let userInput = prompt("Enter the number of grids per (Maximum 100):");
  let newSize = parseInt(userInput);
  if (isNaN(newSize) || newSize < 10 || newSize > 100){
    alert("please enter a valid number between 1 - 100");}
    else {
      createGrid(newSize);
    }
})






createGrid(32)
