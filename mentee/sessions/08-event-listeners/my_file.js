// from predict file:

// Prediction:
// The goal is to allow a user to add a new task through a form, store it in an array of objects, and update the page dynamically.
// A user types **"Pay rent"**, picks **Urgent** (`value="1"`), presses Enter:

// const tasks = [];

// const form = document.querySelector("#task-form");

// const input = document.getElementById("task-input");

// const prioritySelect = document.getElementById("priority-select");

// const list = document.getElementById("task-list");

// function priority({ isDone, userPriority }) {
//   if (isDone) {
//     return "Done";
//   }

//   if (userPriority === 1) {
//     return "Urgent";
//   } else if (userPriority === 2) {
//     return "Medium";
//   } else if (userPriority === 3) {
//     return "Low";
//   }

//   return "To do";
// }

// function createTaskElement(task) {
//   const item = document.createElement("li");

//   item.textContent = `${task.userTitle} - ${priority(task)}`;

//   return item;
// }

// function render() {
//   list.textContent = "";

//   tasks.forEach((task) => {
//     list.append(createTaskElement(task));
//   });
// }

// form.addEventListener("submit", (event) => {
//   event.preventDefault();

//   const title = input.value.trim();
//   const priority = Number(prioritySelect.value);

//   tasks.push({
//     id: Date.now(),
//     userTitle: title,
//     isDone: false,
//     userPriority: priority,
//   });
//   render();
// });


// A   form.addEventListener("submit", (event) => {
// B   event.preventDefault();
// C   const title = input.value.trim();
// D   if (!title) return;
// E   addTask(title, Number(prioritySelect.value));
// F   input.value = "";
// G   });
// X   const title = input.value;
// Y   addTask(title, prioritySelect.value);



// Answer is ABCDEFG



// Parsons problem #2
// Goal: Create a function that receives a task ID, removes the corresponding task from the array, and updates the webpage to reflect the change.

// A   function deleteTask(id) {
// B   tasks = tasks.filter((task) => task.id !== id);
// C   render();
// D   }
// X   tasks.filter((task) => task.id !== id);
// Y   item.remove();

let tasks = [
  { id: 1, title: "Buy milk", isDone: false },
  { id: 2, title: "Call bank", isDone: false },
  { id: 3, title: "Pay rent", isDone: false }
];

const list = document.querySelector("#task-list");

function createTaskElement({ id, title }) {
  const item = document.createElement("li");
  item.textContent = title;

  const button = document.createElement("button");
  button.textContent = "Delete";

  button.addEventListener("click", () => {
    deleteTask(id);
  });

  item.append(button);

  return item;
}

function render() {
  list.textContent = "";

  tasks.forEach((task) => {
    list.append(createTaskElement(task));
  });
}

/// function deleteTask

function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    render();
}

render();



// function createTaskElement(task) {
//   const { id, title } = task;

//   const item = document.createElement("li");
//   item.textContent = title;

//   const deleteButton = document.createElement("button");
//   deleteButton.textContent = "Delete";
//   deleteButton.addEventListener("____", () => ____(id)); // click, deleteButton - wrong it was deleteTask for second answer

//   item.____(deleteButton); // filter - wrong it was append
//   return item;
// }
