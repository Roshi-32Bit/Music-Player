const playlist =
  [{
    titulo: "DK1",
    artista: "DK",
    portada: "img/Portada1.png",
    archivo: "media/DK1.mp3"
  },
  {
    titulo: "DK2",
    artista: "DK",
    portada: "img/Portada2.png",
    archivo: "media/DK2.mp3"
  },
  {
    titulo: "DK3",
    artista: "DK",
    portada: "img/Portada3.png",
    archivo: "media/DK3.mp3"
  }];




let indiceActual = 0;

const audio = document.getElementById("songs");

const soundPlay = new Audio("media/PlayBtnSound.mp3");
const soundPause = new Audio("media/PauseBtnSound.mp3");
const soundClose = new Audio("media/tape_recorder_closing.wav");
const soundOpen = new Audio("media/tape_recorder_opening.wav");

audio.src = playlist[indiceActual].archivo;

//Cambia el boton de play a pausa
function playToPause(){
  const btnPlay = document.getElementById("btn-play");
  const btnPause = document.getElementById("btn-pause");
  const bumperPlay = document.getElementById("bumper-play");
  const bumperPause = document.getElementById("bumper-pause");

  btnPlay.style.display = "none";
  btnPlay.classList.remove("show");

  btnPause.style.display = "flex";
  btnPause.classList.add("show");

  bumperPlay.src = "img/BtnPress.png"
  bumperPause.src = "img/Btn.png"
}

//Cambia el boton de pausa a play
function pauseToPlay(){
  const btnPlay = document.getElementById("btn-play");
  const btnPause = document.getElementById("btn-pause");
  const bumperPlay = document.getElementById("bumper-play");
  const bumperPause = document.getElementById("bumper-pause");

  btnPause.style.display = "none";
  btnPause.classList.remove("show");

  btnPlay.style.display = "flex";
  btnPlay.classList.add("show");

  bumperPause.src = "img/BtnPress.png"
  setTimeout(()=>{
    bumperPlay.src = "img/Btn.png"
    setTimeout(()=>{
      bumperPause.src = "img/Btn.png"
    }, 400)
  }, 400)
}

//Cambia la nota musical a su otra version
function noteChange() {
  const btnNote = document.getElementById("music-note");

  if (btnNote.src.includes("img/MusicNote.png")) {
    btnNote.src = "img/MusicNote 2.png";
  }
  else {
    btnNote.src = "img/MusicNote.png";
  }
}

let isRepeatActive = false;

//Cambia el boton repeat a su otra version
function repeatChange() {
  const btnRepeat = document.getElementById("btn-repeat");

  if (btnRepeat.src.includes("img/Repeat.png")) {
    btnRepeat.src = "img/Repeat2.png";
    isRepeatActive = true;
  }
  else {
    btnRepeat.src = "img/Repeat.png";
    isRepeatActive = false;
  }
}


let isShuffleActive = false;

//Cambia el boton shuffle a su otra version y activa o desactiva el modo aleatorio
function shuffleChange(){
  const btnShuffle = document.getElementById("btn-shuffle");

  if (btnShuffle.src.includes("img/Shuffle.png")) {
    btnShuffle.src = "img/Shuffle2.png";
    isShuffleActive = true;
    console.log("Modo aleatorio activado");
  }
  else {
    btnShuffle.src = "img/Shuffle.png";
    isShuffleActive = false;
    console.log("Modo aleatorio desactivado");
  }
}

let songIsPlaying = false;

//Activa el modo aleatorio y cambia a una cancion aleatoria de la playlist


//Verifica que la cancion haya terminado, y si isRepeatActive es false devuelve la cancion al inicio y le da play, si es true pasa a la siguiente cancion
audio.addEventListener('ended', ()=>{
  if (isRepeatActive){
    audio.currentTime = 0;
    audio.play();
  }
  else{
    fowardSong();
  }
})

//Cambia el nombre de la cancion
function changeName(){
  const songTitle = document.getElementById("discman-title");

  songTitle.innerText = playlist[indiceActual].titulo;
  // [EDITADO] desplaza el título en el LCD si es largo
  songTitle.classList.toggle("largo", playlist[indiceActual].titulo.length > 16);
}
//Actualiza el nombre al iniciar el programa
changeName();

//Cambia la portada de la cancion
function changeCover(){
  const songCover = document.getElementById("cover");

  songCover.src = playlist[indiceActual].portada;
}

//Actualiza la portada al iniciar el programa
changeCover();

//Cambia el formato del tiempo a minutos:segundos
function changeFormatTime(seconds){
  if (isNaN(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const secondsRemaining = Math.floor(seconds % 60);

  let formattedSeconds = "";

  if (secondsRemaining < 10){
    formattedSeconds = `0${secondsRemaining}`;
  }
  else{
    formattedSeconds = secondsRemaining;
  }

  return `${minutes}:${formattedSeconds}`;
}

//Cambia el formato del tiempo actual a minutos:segundos
function changeCurrentTime(){
  const time = document.getElementById("current-time");

  time.innerText = changeFormatTime(audio.currentTime);
}

//Cambia el tiempo de duracion de la cancion actual
function changeFinalTime(){
  const time = document.getElementById("final-time");
  const songProgress = document.getElementById("song-slider");

  time.innerText = changeFormatTime(audio.duration);

  //El maximo que puede llegar el slider de la cancion
  songProgress.max = audio.duration;

  //El minimo del slider
  songProgress.value = 0;
}

//Ejecuta repetidamente las actualizaciones del tiempo actual y la barra de progreso de la cancion
audio.addEventListener('timeupdate', ()=>{
  updateBarProgress();
  updateCurrentTime();
});

//Permite que actualizar la barra de progreso al tiempo actual de la cancion
function updateBarProgress(){
  const songProgress = document.getElementById("song-slider");

  songProgress.value = audio.currentTime;
}

//Actualiza el innertext del tiempo actual en tiempo real
function updateCurrentTime(){
  changeCurrentTime();
}

//Permite adelantar o atrasar la cancion manualmente, se usa un oninput en el slider del HTML para poder hacerlo, sino, no se actualiza
function manualUpdateBar(){
  const songProgress = document.getElementById("song-slider");

  audio.currentTime = songProgress.value;
}

//Espera a que carguen todos los datos para recien mostrar el tiempo final
audio.addEventListener('loadeddata', changeFinalTime);

//Controlar volumen
const sliderVolume = document.getElementById("volume-slider");

//Va "escuchando" el input constantemente mientras se arrastra
sliderVolume.addEventListener("input", function() {
    audio.volume = sliderVolume.value;
  });

//Reanuda la cancion
function playSong() {
  const gear = document.querySelectorAll(".gear");
  playToPause();
  gear.forEach(i => i.classList.add("spin"));
  console.log("Reproduciendo: ", playlist[indiceActual].titulo);

  soundPlay.play();
  setTimeout(()=>{
    audio.play();
  }, 800)
}

//Pausa la cancion
function pauseSong() {
  const gear = document.querySelectorAll(".gear");
  pauseToPlay();
  gear.forEach(i => i.classList.remove("spin"));
  console.log("Pausando: ", playlist[indiceActual].titulo);

  soundPause.play();
  setTimeout(()=>{
    audio.pause();
  }, 800)
}

//Avanza la playlist
function fowardSong(){
  const discman = document.getElementById("discman-ui");
  soundOpen.play();
  discman.classList.add("slide-out");

setTimeout(() => {
    if (isShuffleActive) {
      indiceActual = Math.floor(Math.random() * playlist.length);
    } 
    else {
      indiceActual++;
      if (indiceActual >= playlist.length){
        console.log("Has terminado la playlist");
        indiceActual = 0;
      }
    }

    console.log("Avanzando a:", playlist[indiceActual].titulo);

    audio.src = playlist[indiceActual].archivo;
    changeName();
    changeCover();
    playToPause();

    discman.classList.remove("slide-out");
    soundClose.play();

    playSong();
  }, 500);
}

//Retrocede la playlist
function backwardSong(){
  const discman = document.getElementById("discman-ui");
  soundOpen.play();
  discman.classList.add("slide-out");

  setTimeout(() => {
      indiceActual--;

  if (indiceActual < 0){
    console.log("Sigues en la primer cancion");
    indiceActual = 0;
    audio.currentTime = 0;
  }

  console.log("Retrocediendo a:", playlist[indiceActual].titulo)

  //  audio.src = playlist[indiceActual].archivo; sirve para que inicie desde cero la cancion desde la ruta directamente
  audio.src = playlist[indiceActual].archivo;

  changeName();
  changeCover();
  playToPause();

  soundClose.play();
  audio.play();
  // [EDITADO] el CD también gira al retroceder
  document.querySelectorAll(".gear").forEach(i => i.classList.add("spin"));
  }, 500);
}

//Cierra el programa
document.addEventListener('DOMContentLoaded', ()=>{
  const bumperExit = document.getElementById("bumper-exit");

  bumperExit.addEventListener('click', ()=>{
    bumperExit.src = "img/BtnPress.png";

    soundPlay.play();
    setTimeout(()=>{
      window.close();
    }, 400)
  })
})