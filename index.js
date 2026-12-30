let filas = document.querySelectorAll('.fila');
let totalInstruments = filas[0].children.length + filas[1].children.length;





for (let i = 0; i < totalInstruments; i++) {
    for (let j = 0; j < filas.length; j++ ) {
        filas[j].children[i].addEventListener('click', function () {
            console.log(this.textContent);
        })
    }
}