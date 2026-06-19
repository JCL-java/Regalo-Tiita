let myAudio = new Audio("js/musica.mp3.mp3"); // Create an Audio object with the file 'Ceylon.mp3'

window.onload = function() {
    myAudio.loop = true; 
    myAudio.volume = 1; // <--- AGREGA ESTA LÍNEA (0.3 es el 30% del volumen)
    
    setInterval(GameLoop, 1000 / 10);
    function GameLoop() {
        myAudio.play(); // Play the audio
    }
}      

