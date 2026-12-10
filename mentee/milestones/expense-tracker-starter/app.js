// Expense Tracker — your app for the whole course.
//
// Part 1 (session 6): data + functions, console only.
// Part 2 (session 9): a screen, and add / mark paid / delete.
// Part 3 (session 11): survives a refresh, and fetches live data.
//
// Start here, after session 4:
//
// Design check — answer these in a comment before writing any code.
//   1. What shape is an expense? Write one example.
//   2. What do you want to find out about your expenses?

// shape of an expense:
// {expenseName: "Rent", cost: 700, type:"Bill", isPaid: true}
//
// Example of the shape, from the brief:
//   { label: "Internet", amount: 45, category: "home", isPaid: false }

// ---------- data ----------
let expenses = [
    {id: 1, expenseName:"Meal", cost: 22, type: "Food", isPaid: false }, 
    {id: 2, expenseName: "Water Bill", cost: 100, type: "Bill", isPaid: false
    },
    {id: 3,expenseName: "Netflix", cost: 15, type:"Entertainment", isPaid: false},
    {id: 4,expenseName: "Car Note", cost: 200, type:"Bill", isPaid: true},
    {id: 5,expenseName: "Rent", cost: 700, type:"Bill", isPaid: true},
    {id: 6,expenseName: "Insurance", cost: 1000, type:"Bill", isPaid: false}

]

const list = document.getElementById("expenseList")
const summary = document.getElementById("summary")
const expenseForm = document.getElementById("expenseForm")
const createExpense = document.getElementById("createExpense")
const createCost = document.getElementById("createCost")
const createCategory = document.getElementById("createCategory")


// ---------- functions ----------

/*
function fixedExpense(theExpense) {
    if (theExpense.isNecessary == true) {
        return `The expense ${theExpense.expenseName}, was needed and already in the budget.`
    } else {
        return "The was not added in the budget."
    }
}

function cheapExpense(theExpense) {
    if (theExpense.cost < 50) {
        return `The ${theExpense.expenseName} wasnt costly.`
    } else {
        return `The ${theExpense.expenseName} was high.`
    }
}


//covers stage 2: 

function getTotal(expense) {
    let startAmount = 0;
    for (let i = 0; i < expense.length; i++) 
        { startAmount = startAmount + expense[i].cost;
    }
    return `The total amount of expenses is $${startAmount} dollars.`
}

function getUnpaidTotal(expenses) {
    let startAmount = 0;
    
    for (const expense of expenses) {
        const { cost, isPaid} = expense
        if (!isPaid) {
            startAmount += cost
        }
    }
    return `The total amount of unpaid expenses is $${startAmount} dollars.`
}

function listExpenses(expenses) {
    const allExpenses = []
    for (const expense of expenses) {
        const { cost, expenseName} = expense;
        allExpenses.push(`This is the expenese ${expenseName} and it cost $${cost} dollars.`) 
    }
    return allExpenses;
}


function getUnpaid(expenses) {
   
    const name = [];
    let total = 0;
    for (const expense of expenses) {
         const { expenseName, cost, isPaid} = expense
        if (isPaid === false){
            name.push(expenseName)
            total += cost}
   
} return `the expesnes are ${name} and the total comes out to $${total} dollars`
}



// Covers stage 1:


function describeExpense(expenses) {
    const { expenseName, type, cost, isPaid } = expenses

    return `${expenseName} - $${cost} (${type}, ${!isPaid ? "Not Paid": "Paid"})`
}


for (const expense of expenses){
    console.log(describeExpense(expense))
}

function getPriority(expense) {
    
    if (expense.isPaid === false && expense.cost > 100) {
        return "Pay First"
    } else if (expense.isPaid == false) {
        return "Unpaid"
    } else {
        return "Paid"
    }

    // I went about setting my conditionals by the most specific first. I do think there is some flexibility in how you handles the conditions, but since we are looking to if a bill is not paid I decided to go with those first 
}


// Covers Stage 3:

function getunPaidarr(expenses) {
    
    const unPaidExpenses = expenses.filter((expense) => !expense.isPaid);
    
    const namesofExpenses = unPaidExpenses.map((expense) => expense.expenseName)
  
    return namesofExpenses;
}

function getLabels(expenses) {
    const labels = expenses.map((expense) => expense.expenseName );
    
   return labels

}

function findExpense(expenses, value) {
    const specificExpense = expenses.find((expense) => 
        expense.expenseName === value)

    if (!specificExpense) {
        return "Not a value"
    }
    
    
    return specificExpense;
}


// remake of this function 

// function getTotal(expense) {
//     let startAmount = 0;
//     for (let i = 0; i < expense.length; i++) 
//         { startAmount = startAmount + expense[i].cost;
//     }
//     return `The total amount of expenses is $${startAmount} dollars.`
// }

function getTotalRemake(expense) {
    let startAmount = 0;
    
    expenses.forEach((expense) => startAmount += expense.cost)
    
    return startAmount;
}


// ---------- output ----------

//console.log(getLabels(expenses)) //Output: [ 'Meal', 'Water Bill', 'Netflix', 'Car Note', 'Rent', 'Insurance' ]

// console.log(findExpense(expenses, "Rent")) //Output: { expenseName: 'Rent', cost: 700, type: 'Bill', isPaid: true }


// console.log(findExpense(expenses, "Gas")) //Output: Not a value

// console.log(getTotalRemake(expenses)) //Output: 2037


// console.log(describeExpense(expenses[1])) // Output: Water Bill - $100 (Bill, Paid)

// console.log(describeExpense(expenses[3])) // Output: Car Note - $200 (Bill, Paid)
// console.log(describeExpense(expenses[5])) // Output: Insurance - $1000 (Bill, Not Paid)

// console.log(getPriority(expenses[1])) // Output: Paid
// console.log(getPriority(expenses[2])) // Output: Unpaid
// console.log(getPriority(expenses[5])) // Output: Pay First


// console.log(getUnpaidTotal(expenses)) // Output: The total amount of unpaid expenses is $1037 dollars.

// console.log(getUnpaid(expenses))

// console.log(variableExpenses(expenses));

// console.log(listExpenses(expenses));

// console.log(getTotal(expenses)); 

// console.log(fixedExpense(expenses[1]));

// console.log(cheapExpense(expenses[3]));

//console.log(getunPaidarr(expenses)) // output: [ 'Meal', 'Netflix', 'Insurance' ]

*/



// M2: 

// ---------- data changes ----------
// One function per thing the user can do.
// Each one changes the data, then calls render(). Nothing else.

function addExpense(label, amount, category) {
  // TODO: build a new expense object with a unique id

  const newExpense = {
    id: Date.now(),
    expenseName: label,
    cost: amount,
    type: category,
    isPaid: false,
  };
  // TODO: add it to expenses

  expenses.push(newExpense);
  // TODO: render()
  
  render()

  
}

function togglePaid(id) {
  
    // TODO: find the expense with this id
  const updateExpense = expenses.find((expense) => expense.isPaid === id); 
  
  // TODO: flip its isPaid
  // Note for me: I have to make sure that I access the key when I am trying to make the change.
    if (!updateExpense) return;
    
    updateExpense.isPaid = !updateExpense.isPaid;

  

  // TODO: render()
    render()
}
    


function deleteExpense(id) {
  // TODO: keep every expense EXCEPT the one with this id

  const newExpenses = expenses.filter((expense) => expense.id !== id )

  // TODO: render()
  render()
}

// ---------- drawing ----------
// These build the page from the data. They never change the data.

function createExpenseElement({id, expenseName, cost, isPaid}) {
  // TODO: destructure what you need from expense
//   const {id, expenseName, cost, isPaid} = expense // why didnt this work?
  // TODO: create an <li>, set its text
  const expenseElement = document.createElement("li");
  expenseElement.textContent = `Expense: ${expenseName} Cost: ${cost}`
  // TODO: add a class if it's paid
 
  if (isPaid) {
    expenseElement.classList.add("paid")
  }
  // TODO: create the two buttons, each with a click listener

  const toggleButton = document.createElement("button");
  toggleButton.textContent = isPaid ? "Not Paid" : "Paid";
  toggleButton.addEventListener("click", () => togglePaid(id));

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => deleteExpense(id));

  // TODO: append the buttons to the <li>

  expenseElement.append(toggleButton, deleteButton);

  // TODO: return the <li>
  return expenseElement;
}



function render() {
  // TODO: clear the list
  list.textContent=""

  // TODO: if there are no expenses, show an empty-state message and stop
  if (expenses.length < 0) {
    summary.textContent = "There are no expenses listed.";
    return  
    // TODO: loop the data, append one element per expense
  } else {
    expenses.forEach((expense) => list.append(createExpenseElement(expense)))
  }

  // TODO: update the summary line

  const paidExpense = expenses.filter((expense) => expense.isPaid).length

  summary.textContent =`There is ${paidExpense} paid expenses out of ${expenses.length}`


}

// ---------- listening ----------
// Connects what the user does to the data-change functions.

// TODO: listen for the form's "submit"
//       - stop the page reloading
//       - read the input values (remember: .value is always a string)
//       - ignore empty input
//       - call addExpense
//       - clear the inputs

expenseForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = createExpense.value.trim();
    const amount = Number(createCost.value);
    const category = createCategory.value.trim();

    if (!title || createExpense.value.trim() === "") return;
    if (!Number.isInteger(amount) || amount < 0) return;
    if (!category || createCategory.value.trim() === "") return;

    addExpense(title, amount, category);

    createExpense.value = "";
    createCost.value = "";
    createCategory.value = "";
});


render();
