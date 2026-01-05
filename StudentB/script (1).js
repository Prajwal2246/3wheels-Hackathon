

data = [
    {   id:1,
        name: "Pratik Mane",
        email: "manepratik3727@gmail.com",
        password: "psm@3727",
        role: "admin ",
        expense: 1800

    },
    {   id:2,
        name: "Neha A",
        email: "neha123@gmail.com",
        password: "psm@3727",
        role: "user ",
        expense: 1500

    },
    {    id:3,
        name: "Prajwal J",
        email: "prajwal123@gmail.com",
        password: "psm@3727",
        role: "user ",
        expense: 500

    },
    {   id:4,
        name: "Suraj Nimbalkar",
        email: "suraj123@gmail.com",
        password: "psm@3727",
        role: "user ",
        expense: 800

    },
    {   id:5,
        name: "Sargar Popat",
        email: "Sargar123@gmail.com",
        password: "psm@3727",
        role: "user ",
        expense: 900
    },
    {   id:6,
        name: "Shubham bodhe",
        email: "Shubham123@gmail.com",
        password: "psm@3727",
        role: "user ",
        expense: 1200

    },

]

let searchText = "";
let expenseAsc = true;

const list = document.getElementById("list");
const search = document.getElementById("search");
const sortExpense = document.getElementById("sortExpense");
const clear = document.getElementById("clear");
const descending=document.querySelector("#descending")
const ascending=document.querySelector("#ascending")


descending.addEventListener("click",()=>{

    // console.log("Ypu clicked desceding")
     
    expenseAsc = false;   
  applyLogic();
   ascending.style.display="none"
    descending.style.display="none"
     sortExpense.style.display="inline"
})

ascending.addEventListener("click",()=>{
     expenseAsc = true;   
  applyLogic();
   ascending.style.display="none"
    descending.style.display="none"
     sortExpense.style.display="inline"
   
})







function isSubsequence(query, text) {
  query = query.toLowerCase();
  text = text.toLowerCase();

  let i = 0;
  for (let ch of text) {
    if (ch === query[i]) {
        i++;
    }
  }
  return i === query.length;
}

function debounce(fn, delay) {
  let timer;
  return function (value) {
    clearTimeout(timer);
    timer = setTimeout(() => fn(value), delay);
  };
}

function render(items) {
  list.innerHTML = "";
  items.forEach(u => {
    const li = document.createElement("li");
    li.textContent = `${u.name} | ${u.email} | ${u.role} | ₹${u.expense} `;
    
    list.appendChild(li);
  });

  ascending.style.display="none"
    descending.style.display="none"
}

function applyLogic() {
  let result = data.filter(u =>
    isSubsequence(searchText, u.name) ||
    isSubsequence(searchText, u.email)
  );

  result.sort((a, b) =>
    expenseAsc ? a.expense - b.expense : b.expense - a.expense
  );

  render(result);
}

const debouncedSearch = debounce(value => {
  searchText = value;
  applyLogic();
}, 300);

search.addEventListener("input", e => {
  debouncedSearch(e.target.value);
});

sortExpense.addEventListener("click", () => {
    sortExpense.style.display="none"
    ascending.style.display="inline"
    descending.style.display="inline"
  
//   expenseAsc = !expenseAsc;
//   sortExpense.textContent = expenseAsc ? "Ascending" : "Descending";
  
  
});


clear.addEventListener("click", () => {
  searchText = "";
  expenseAsc = true;
  search.value = "";
  sortExpense.textContent = "Filter";
  render(data);
   ascending.style.display="none"
    descending.style.display="none"
     sortExpense.style.display="inline"
});

render(data);