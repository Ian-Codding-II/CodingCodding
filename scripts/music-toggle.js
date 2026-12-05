const playlist = [
    'backGM/call-of-the-sea-track-by-brolefilmer-12314.mp3',
    'backGM/chanson-dx27amour-faure-anneliese-von-koenig-mezzo-125025.mp3',
    'backGM/cherubino2-noce-di-figaro-mozart-anneliese-von-koenig-mezzo-127457.mp3',
    'backGM/habanera-carmen-george-bizet-176574.mp3',
    'backGM/la-mort-ophelia-saint-saens-anneliese-von-koenig-mezzo-125024.mp3',
    'backGM/les-berceux-faure-anneliese-von-koenig-mezzo-127461.mp3',
    'backGM/verona-soprano-classic-orchestra-amp-choir-1806.mp3',
    'backGM/voi-che-sapete-cherubino-figaro-mozart-anneliese-von-koenig-mezzo-127456.mp3'
];

const audio = document.getElementById('background-audio');
const logo = document.getElementById('logo-audio-toggle');
const STORAGE_KEY = 'cc-music'; // Added to access music through pages in this tab.

// let shuffled = [...playlist];
// let current = 0;
// let isPlaying = false;

// Shuffle helper
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
    }
}

// Read the saved spot (null if there is none or storage is blocked)
function loadState() {
    try {
    const state = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
    const valid = state && Array.isArray(state.order) &&
        state.order.length === playlist.length &&
        playlist.every(track => state.order.includes(track));
    return valid ? state : null;
    } catch (e) {
    return null;
    }
}

// // Shuffle and load first track
// shuffle(shuffled);
// audio.src = shuffled[current];

const saved = loadState();
let shuffled = saved ? saved.order : [...playlist];
if (!saved) shuffle(shuffled);
let current = saved ? saved.current : 0;
let wantsMusic = saved ? saved.playing : false;
let resumeAt = saved ? saved.time : 0; // not yet applied to the audio element

function saveState() {
    try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
        order: shuffled,
        current: current,
        time: resumeAt || audio.currentTime,
        playing: wantsMusic
    }));
    } catch (e) { /* storage blocked: music still works, spot is not kept */ }
}

function loadTrack() {
    audio.src = shuffled[current];
}

function play() {
    return audio.play().catch(err => console.warn('Playback blocked:', err));
}

// Jump to the saved time once the track's length is known
audio.addEventListener('loadedmetadata', () => {
    if (resumeAt) {
    audio.currentTime = resumeAt;
    resumeAt = 0;
    }
});

audio.addEventListener('play', () => logo.classList.add('playing'));
audio.addEventListener('pause', () => logo.classList.remove('playing'));
audio.addEventListener('timeupdate', saveState);
window.addEventListener('pagehide', saveState);

// When song ends, go to next and reshuffle if needed
audio.addEventListener('ended', () => {
    current = (current + 1) % shuffled.length;
    if (current === 0) shuffle(shuffled);
    // audio.src = shuffled[current];
    // audio.play();
    loadTrack();
    play();
});

// Click logo to play/pause
logo.addEventListener('click', () => {
    wantsMusic = audio.paused;
    if (wantsMusic) play();
    else audio.pause();
    saveState();
});

// If the browser blocks autoplay on the new page, resume on the first tap or key press
function resumeOnInteraction(e) {
    document.removeEventListener('click', resumeOnInteraction);
    document.removeEventListener('keydown', resumeOnInteraction);
    if (e.target !== logo && wantsMusic && audio.paused) play();
}

loadTrack();
if (wantsMusic) {
    audio.play().catch(() => {
    document.addEventListener('click', resumeOnInteraction);
    document.addEventListener('keydown', resumeOnInteraction);
    });
}