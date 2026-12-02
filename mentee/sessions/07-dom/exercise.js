/* Misspell the id in your selector
<h1>My Song List</h1>
    <p id="list"></p>
    <ul id="song-list"></ul>
*/

/*  Delete the return from your component function

function createSongElement({ title, plays, isFavourite }) {
  const songElement = document.createElement("li");
  songElement.textContent = `${title} - ${plays} plays`;

  if (isFavourite) {
    songElement.classList.add("favourite");
  }


}


*/


const songs = [
  { title: "Blue", plays: 12, isFavourite: true },
  { title: "Rush", plays: 40, isFavourite: false },
  { title: "Home", plays: 3, isFavourite: false },
];


function getSummary(songs) {
  totalSongs = songs.length;
  totalFavorites = songs.filter((song) => song.isFavourite).length;
  return `${totalFavorites} favourites of ${totalSongs}`;
}



function appendSongElement(song, container) {
  container.append(song, container);
}



const summary = document.getElementById("summary");
const songContainer = document.getElementById("song-list");

function createSongElement({ title, plays, isFavourite }) {
  const songElement = document.createElement("li");
  songElement.textContent = `${title} - ${plays} plays`;

  if (isFavourite) {
    songElement.classList.add("favourite");
  }

  return songElement;
}

function renderSongs() {
  //songContainer.textContent = ""; // removing the clearing line 

  if (songs.length === 0) {
    summary.textContent = "Nothing here yet";
    return;
  }

  songs.forEach((song) => {
    songContainer.append(createSongElement(song));
  });

  const favourites = songs.filter((song) => song.isFavourite).length;

  summary.textContent = `${favourites} favourites of  ${songs.length}`;
}

renderSongs();

renderSongs();