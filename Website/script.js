document.addEventListener('DOMContentLoaded', () => {
    const music = document.getElementById('bg-music');
    const playButton = document.getElementById('piano-icon');

    if (music) {
        music.volume = 0.8; 
    }

    if (playButton && music) {
        playButton.style.cursor = 'pointer';
        
        playButton.addEventListener('click', () => {
            if (music.paused) {
                music.play()
                    .then(() => console.log("Music started playing at lower volume!"))
                    .catch(err => console.error("Playback failed: ", err));
            } else {
                music.pause();
            }
        });
    }
});