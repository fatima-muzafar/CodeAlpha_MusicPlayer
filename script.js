const songs = [
  {
    title: "Midnight Vibes",
    artist: "Lo-Fi Studio",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    emoji: "🌙"
  },
  {
    title: "Ocean Drive",
    artist: "Chill Beats",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    emoji: "🌊"
  },
  {
    title: "City Lights",
    artist: "Urban Sound",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    emoji: "🌆"
  },
  {
    title: "Forest Walk",
    artist: "Nature Tones",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    emoji: "🌲"
  }
];

let currentIndex = 0;
let isPlaying = false;

const audio = document.getElementById("audio");
const playPauseBtn = document.getElementById("play-pause");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const titleEl = document.getElementById("song-title");
const artistEl = document.getElementById("song-artist");
const disc = document.getElementById("disc");
const playlistEl = document.getElementById("playlist");

// Load song
function loadSong(index) {
  const song = songs[index];
  titleEl.textContent = song.title;
  artistEl.textContent = song.artist;
  disc.textContent = song.emoji;
  audio.src = song.src;
  audio.volume = volume.value / 100;
  updatePlaylist();
}

// Play / Pause
function togglePlay() {
  if (isPlaying) {
    audio.pause();
    playPauseBtn.textContent = "▶";
    disc.classList.remove("spinning");
  } else {
    audio.play();
    playPauseBtn.textContent = "⏸";
    disc.classList.add("spinning");
  }
  isPlaying = !isPlaying;
}

// Next / Prev
function nextSong() {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
  if (isPlaying) audio.play();
}

function prevSong() {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
  if (isPlaying) audio.play();
}

// Format time
function formatTime(secs) {
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

// Progress bar update
audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
  }
});

// Seek
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

// Volume
volume.addEventListener("input", () => {
  audio.volume = volume.value / 100;
});

// Autoplay next song
audio.addEventListener("ended", () => {
  nextSong();
});

// Playlist UI
function updatePlaylist() {
  playlistEl.innerHTML = "";
  songs.forEach((song, i) => {
    const item = document.createElement("div");
    item.className = `playlist-item ${i === currentIndex ? "active" : ""}`;
    item.innerHTML = `<span>${song.emoji} ${song.title}</span><span>${song.artist}</span>`;
    item.addEventListener("click", () => {
      currentIndex = i;
      loadSong(i);
      if (!isPlaying) togglePlay();
      else audio.play();
    });
    playlistEl.appendChild(item);
  });
}

// Event listeners
playPauseBtn.addEventListener("click", togglePlay);
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Init
loadSong(currentIndex);