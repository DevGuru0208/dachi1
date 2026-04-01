const heightInput = document.getElementById("height");
const widthInput = document.getElementById("width");
const colorInput = document.getElementById("colorPicker");
const createBtn = document.getElementById("createBtn");
const clearBtn = document.getElementById("clearBtn");
const grid = document.getElementById("grid");

function createGrid() {
  let rows = Number(heightInput.value);
  let cols = Number(widthInput.value);

  if (rows<1 || cols<1) {
    return;
  }

  grid.innerHTML = "";
  grid.style.display = "grid";
  grid.style.gridTemplateColumns = `repeat(${cols}, 32px)`;
  grid.style.gridTemplateRows = `repeat(${rows}, 32px)`;

  for (let i=0; i<rows*cols; i++) {
    const cell = document.createElement("div");
    cell.className = "cell";

    cell.addEventListener("click", function () {
      if (cell.classList.contains("active")) {
        cell.style.setProperty("--color", colorInput.value);
      } else {
        cell.classList.add("active");
        cell.style.setProperty("--color", colorInput.value);
      }
    });

    grid.appendChild(cell);
  }
}

function clearGrid() {
  const cells = document.querySelectorAll(".cell");

  for (let i=0; i<cells.length; i++) {
    cells[i].classList.remove("active");
    cells[i].style.removeProperty("--color");
  }
}

createBtn.addEventListener("click", createGrid);
clearBtn.addEventListener("click", clearGrid);

createGrid();
