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
function toggleFavourite(id) { 
  const song = songs.find((song) => song.id === id); // This looks through the songs array and at each object compares the id of that object to the id that is passed in by the parameter until it finds a match
  if (!song) return; // if it doesn't find the song with that id key then it just returns nothing

  song.isFavourite = !song.isFavourite; // this changes the song that was found key to the opposite of what it was

  render(); // calls the render function to show the new changes
}

// Delete Function
function deleteSong(id) {
  songs = songs.filter((song) => song.id !== id); // This looks through the array of songs and grabs everything that does not have the same id of the parameter.
  render(); // calls the render function to show the new changes
}

// Create Song Element
function createSongElem({ id, title, plays, isFavourite }) { // this is using destructuring to access the keys of object. This way as long as the key exists I can pull it directly
  
  const songItem = document.createElement("li"); // This uses a method of the dom class and creates a list element

  songItem.textContent = `${title} - ${plays} plays`; // this uses temporal literal strings to make a list item show the title and amount of plays for each song

  if (isFavourite) {
    songItem.classList.add("favourite"); // if the key of isFavourite is true then the css class of favourite will be added to the element 
  }

  const favouriteBtn = document.createElement("button"); // This creates a button element 
  favouriteBtn.textContent = isFavourite ? "Unfavourite" : "Favourite"; // this will look at the key of isFavourite. If the value is true then it shows the text Unfavourite if false it shows Favourite
  favouriteBtn.addEventListener("click", () => toggleFavourite(id)); // this will wait for a click event. Everytime there is a click event it will run the toggleFavourite function with id argument passed in 

  const deleteButton = document.createElement("button"); 
  deleteButton.textContent = "Del"; // This shows the text of Del
  deleteButton.addEventListener("click", () => deleteSong(id)); // this will wait for a click event. Everytime there is a click event it will run the deleteSong function with id argument passed in 

  songItem.append(favouriteBtn, deleteButton); // this uses the method of HTML class to add on the elements created earlier of favouriteBtn and deleteButton to the initially created list element

  return songItem; // shows the songitem element 
}

// Render
function render() {
  // Clear container
  songList.textContent = ""; //clears the song list on each run so no old data saves

  if (songs.length > 0) { // checks to see if the songs array is longer than 0 
    // Create and add each song element to the container
    songs.forEach((song) => { // takes each object from the songs array and does something to it.
      songList.append(createSongElem(song)); // within the ul element of songList it adds the function of createSongElem with that object that was pulled from the array
    });
  } else { 
    summary.textContent = "No Songs Yet, Add a Song."; // shows this text when the summary does not have any objects within the array of songs
    return;
  }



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

// session 8 Homework:

const allDeleteBtn = document.getElementById("allDelete")

function deleteAllSongs() {
  songs = songs.filter((song) => song.isFavourite === false); 

  render()
}


allDeleteBtn.addEventListener("click", () => deleteAllSongs())

render();
