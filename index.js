let filas = document.querySelectorAll('.fila');
let totalInstruments = filas[0].children.length + filas[1].children.length;





for (let i = 0; i < totalInstruments; i++) {
    for (let j = 0; j < filas.length; j++ ) {
        filas[j].children[i].addEventListener('click', function () {
            
            //console.log(this.textContent);
            
            switch(this.textContent) {
                case 'Q':
                    console.log('funciona');
                    let tom1 = new Audio('./sounds/tom-1.mp3');
                    tom1.play();
                    break
                case 'W':
                    let tom2 = new Audio('./sounds/tom-2.mp3');
                    tom2.play();
                    break
                case 'E':
                    let tom3 = new Audio('./sounds/tom-3.mp3');
                    tom3.play();
                    break
                case 'R':
                    let tom4 = new Audio('./sounds/tom-4.mp3');
                    tom4.play();
                    break
                case 'A':
                    let crash = new Audio('./sounds/crash.mp3');
                    crash.play();
                    break
                case 'S':
                    let kick = new Audio('./sounds/kick-bass.mp3');
                    kick.play();
                    break
                case 'D':
                    let snare = new Audio('./sounds/snare.mp3');
                    snare.play();
                    break
            }

        })
    }
}