const size = 8;
const cellsize = 32;

window.addEventListener('load', (e) =>{
    let grid = document.createElement("div");
    grid.className = "board";
    grid.style.gridTemplate= `repeat(${size}, 1fr)/repeat(${size}, 1fr)`;


    for(let ci = 0; ci < size*size; ci++){

        let cell = document.createElement('div');
        cell.classList.add('cell');

        let sor = ci / size;
        let oszlop = ci % 2;

        if ( oszlop % 2 == 0){
            cell.classList.add('black');
        }


        cell.style.width = cellsize + 'px';
        cell.style.height = cellsize + 'px';
        grid.appendChild(cell);



    }

    document.body.appendChild(grid);
});