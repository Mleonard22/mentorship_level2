// Session 08 — what you build in class, and the exercise.

console.log("make.js running");

// the existing list of songs we had
let songs = [
  { id: 1, title: "Blue", plays: 12, isFavourite: true },
  { id: 2, title: "Rush", plays: 40, isFavourite: false },
  { id: 3, title: "Home", plays: 3, isFavourite: false },
];


const songList = document.getElementById("song-list"); // gets the element by the id song-list which is a ul

const summary = document.querySelector("#summary"); // gets the element by the id summary which is a p

const songTitle = document.getElementById("song-title"); // gets the element by the id song-title which is a input field

const playsInput = document.getElementById("song-plays"); // gets the element by the id song-plays which is a input field

const songform = document.getElementById("song-form"); // gets the element by the id song-form which is a form element 




function addSong(title, plays) {
  const newSong = {
    // this makes it so that when I do add another id, its that specific moment in time. Important to note the id wont look like the above, but I don't need it to. 
    id: Date.now(),
    //the values for these keys are getting added in from user input
    title,
    plays,
    isFavourite: false,
  };

  songs.push(newSong); // adds the new object created in variable newSong and adds it to the array called songs
  render(); // shows the updated list on the front end
}

// Toggle Favorite
function toggleFavourite(id) { //
  const song = songs.find((song) => song.id === id);
  if (!song) return;

  song.isFavourite = !song.isFavourite;

  render();
}

// Delete Function
function deleteSong(id) {
  songs = songs.filter((song) => song.id !== id);
  render();
}

// Create Song Element
function createSongElem({ id, title, plays, isFavourite }) {
  const songItem = document.createElement("li");

  songItem.textContent = `${title} - ${plays} plays`;

  if (isFavourite) {
    songItem.classList.add("favourite");
  }

  const favouriteBtn = document.createElement("button");
  favouriteBtn.textContent = isFavourite ? "Unfavourite" : "Favourite";
  favouriteBtn.addEventListener("click", () => toggleFavourite(id));

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Del";
  deleteButton.addEventListener("click", () => deleteSong(id));

  songItem.append(favouriteBtn, deleteButton);

  return songItem;
}

// Render
function render() {
  // Clear container
  songList.textContent = "";

  if (songs.length > 0) {
    // Create and add each song element to the container
    songs.forEach((song) => {
      songList.append(createSongElem(song));
    });
  } else {
    summary.textContent = "No Songs Yet, Add a Song.";
    return;
  }
append()


  const fav = songs.filter((song) => song.isFavourite).length;

  summary.textContent = `${fav} favourites of ${songs.length}`;
}

songform.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = songTitle.value.trim();
  const plays = Number(playsInput.value);

  if (!title || playsInput.value.trim() === "") return;

  if (!Number.isInteger(plays) || plays < 0) return;

  addSong(title, plays);

  songTitle.value = "";
  playsInput.value = "";
});

render();
