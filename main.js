const size = 8;
const cellsize = 32;

window.addEventListener('load', (e) =>{
    let grid = document.createElement("div");
    grid.className = "board";
    grid.style.gridTemplate= `repeat(${size}, 1fr), repeat(${size}, fr)`

    for(let ci = 0; ci < size*size; ci++){
        
    }
});