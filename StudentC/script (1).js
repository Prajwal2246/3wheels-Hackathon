//13
const thenBtn = document.getElementById("thenBtn");
const thenLoading = document.getElementById("thenLoading");
const thenError = document.getElementById("thenError");
const thenData = document.getElementById("thenData");

thenBtn.addEventListener("click", () => {
  thenLoading.textContent = "Fetching data...";
  thenError.textContent = "";
  thenData.textContent = "";

  fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then(res => {
      if (!res.ok) throw new Error("Request failed");
      return res.json();
    })
    .then(data => {

      thenData.textContent = JSON.stringify(data);
    })
    .catch(err => {
      thenError.textContent = err.message;
    })
    .finally(() => {
      thenLoading.textContent = "";
    });
});


//14
const asyncBtn = document.getElementById("asyncBtn");
const asyncLoading = document.getElementById("asyncLoading");
const asyncError = document.getElementById("asyncError");
const asyncData = document.getElementById("asyncData");

asyncBtn.addEventListener("click", async () => {
  asyncLoading.textContent = "Loading...";
  asyncError.textContent = "";
  asyncData.textContent = "";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    if (!response.ok) throw new Error("Request failed");

    const data = await response.json();
    asyncData.textContent = JSON.stringify(data);
  } catch (err) {
    asyncError.textContent = err.message;
  } finally {
    asyncLoading.textContent = "";
  }
});


//15
const parallelBtn = document.getElementById("parallelBtn");
const parallelLoading = document.getElementById("parallelLoading");
const parallelError = document.getElementById("parallelError");
const parallelData = document.getElementById("parallelData");

parallelBtn.addEventListener("click", () => {
  parallelLoading.textContent = "Loading...";
  parallelError.textContent = "";
  parallelData.innerHTML = "";

  Promise.all([
    fetch("https://jsonplaceholder.typicode.com/users").then(r => r.json()),
    fetch("https://jsonplaceholder.typicode.com/posts").then(r => r.json())
  ])
    .then(([users, posts]) => {
      const combinedData = [
        ...users.slice(0, 5),
        ...posts.slice(0, 5)
      ];

      combinedData.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.name || item.title;
        parallelData.appendChild(li);
      });
    })
    .catch(() => {
      parallelError.textContent = "Failed to load data";
    })
    .finally(() => {
      parallelLoading.textContent = "";
    });
});


//16
const input = document.getElementById("smartInput");
const button = document.getElementById("smartBtn");

input.addEventListener("input", () => {
  const value = input.value.trim();
  const numberValue = Number(value);

  if (
    value !== "" &&
    !isNaN(numberValue) &&
    numberValue >= 1 &&
    numberValue <= 100000
  ) {
    button.textContent = "Pay";
  } else {
    button.textContent = "Send Message";
  }
});


//17
const list = document.getElementById("list");

fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json())
  .then(users => {
    users.slice(0, 5).forEach(user => {
      const li = document.createElement("li");
      li.textContent = user.name;
      li.classList.add("item");
      list.appendChild(li);
    });
  });

list.addEventListener("click", (event) => {
  const clickedElement = event.target;

  if (clickedElement.classList.contains("item")) {

    document.querySelectorAll(".item").forEach(item =>
      item.classList.remove("active")
    );
    clickedElement.classList.add("active");
  }
});


//18
const refBtn = document.querySelector("#refBtn");
const cacheStatus = document.querySelector("#cacheStaus")