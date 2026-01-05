const nameInp = document.querySelector("#name");
const emailInp = document.querySelector("#email");
const passwordInp = document.querySelector("#password");
const roleInp = document.querySelector("#role");
const form = document.querySelector("form");
const errorMsg = document.querySelector("#errorMsg");

const loginSection = document.querySelector("#login");
loginSection.style.display = "none";

const users = JSON.parse(localStorage.getItem("users")) || [];
let actions = [];

form.addEventListener("submit", (e) => {
  e.preventDefault();
  errorMsg.textContent = "";

  const name = nameInp.value.trim();
  const email = emailInp.value.trim();
  const password = passwordInp.value;
  const role = roleInp.value;

  if (!name || !email || !password || !role) {
    errorMsg.textContent = "All fields are required.";
    return;
  }

  const emailExists = users.some((user) => user.email === email);
  if (emailExists) {
    errorMsg.textContent = "This email is already registered.";
    return;
  }

  const user = {
    id: Date.now(),
    name,
    email,
    password,
    role,
  };

  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));

  form.reset();
  form.style.display = "none";
  loginSection.style.display = "block";
  alert("Registration successful!");
});

/* login */
const loginForm = document.querySelector("#login form");
const emailInputLogin = document.querySelector("#pemail");
const passwordInputLogin = document.querySelector("#ppassword");
const errorDivP = document.querySelector("#errorDiv p");

function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  errorDivP.textContent = "";

  const email = emailInputLogin.value.trim();
  const password = passwordInputLogin.value;

  if (!email || !password) {
    errorDivP.textContent = "All fields are required.";
    return;
  }

  const users = getUsers();

  const foundUser = users.find(
    (user) => user.email === email && user.password === password
  );

  if (!foundUser) {
    errorDivP.textContent = "Wrong email or password.";
    return;
  }

  localStorage.setItem("loggedInUser", JSON.stringify(foundUser));

  location.reload();
  loginSection.style.display = "none";

  alert(`Welcome ${foundUser.name}`);
  loginForm.reset();
});

/* appUi*/
const adminSection = document.querySelector("#adminUi");
const userSection = document.querySelector("#userUi");
const h2 = document.querySelector("#adminh2");
const userh2 = document.querySelector("#userh2");

adminSection.style.display = "none";
userSection.style.display = "none";

const LoggedInuser = JSON.parse(localStorage.getItem("loggedInUser"));
let activeUserSection = "";

if (LoggedInuser) {
  form.style.display = "none";
  loginSection.style.display = "none";

  if (LoggedInuser.role === "admin") {
    adminSection.style.display = "flex";

    const users = getUsers();
    let cnt = 0;
    for (let i of users) {
      if (i.role === "user") {
        cnt++;
      }
    }
    const actions = JSON.parse(localStorage.getItem("actions")) || [];

    adminSection.innerHTML = `
      <h2>Welcome ${LoggedInuser.name}</h2>
      <p>active users:${cnt}</p>
      <button class="bg-red-500 text-white rounded px-6 py-2 mt-3 hover:bg-red-600 transition w-full sm:w-auto" id="logout">Logout</button>
     
    `;
  } else {
    userSection.style.display = "flex";

    userSection.innerHTML = `
    
      <h2>Welcome ${LoggedInuser.name}</h2>
      <p>Email: ${LoggedInuser.email}</p>
      <p>Role: ${LoggedInuser.role}</p>
      <button class="border" id="logout">Logout</button>
      
    `;
  }

  // logout handler
  document.querySelector("#logout").addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    const actions = JSON.parse(localStorage.getItem("actions"));
    actions.action.push("logged out");
    localStorage.setItem("actions", JSON.stringify(actions));

    location.reload();
  });
}

/* track logs */
if (LoggedInuser) {
  const userRole = LoggedInuser.role === "admin";
  const actions = {
    userLogged: LoggedInuser.name,
    timeStamp: Date.now(),
    action: ["logged in"],
    admin: userRole,
  };
  localStorage.setItem("actions", JSON.stringify(actions));
}
