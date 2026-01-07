// Global elements
var audio = document.getElementById("audio");
var currentSongText = document.getElementById("currentSong");
var nowPlaying = document.getElementById("nowPlaying");
var miniPlayer = document.getElementById("miniPlayer");
var miniSongName = document.getElementById("miniSongName");
var miniPlayPause = document.getElementById("miniPlayPause");

// Play song from playlist
function playSong(name, file) {
    // Update audio
    audio.src = file;
    audio.play().catch(() => console.log("Autoplay blocked"));

    // Update Now Playing card
    currentSongText.innerText = name;
    nowPlaying.style.display = "block";

    // Highlight mini player
    miniPlayer.style.display = "flex";
    miniSongName.innerText = name;
    miniPlayPause.innerText = "⏸️";
}

// Hide Now Playing card (Back)
function hideNowPlaying() {
    nowPlaying.style.display = "none";
}

// Mini play/pause toggle
function toggleMiniPlay() {
    if (audio.paused) {
        audio.play();
        miniPlayPause.innerText = "⏸️";
    } else {
        audio.pause();
        miniPlayPause.innerText = "▶️";
    }
}

// Search functionality
function searchSong() {
    var input = document.getElementById("search").value.toLowerCase();
    var songs = document.getElementsByClassName("song-btn");

    for (var i = 0; i < songs.length; i++) {
        var text = songs[i].innerText.toLowerCase();
        songs[i].style.display = text.includes(input) ? "block" : "none";
    }
}
