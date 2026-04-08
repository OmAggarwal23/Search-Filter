let users = [
  {
    name: "Amisha Rathore",
    pic: "https://images.unsplash.com/photo-1743549971863-79d7095067eb?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwfHx8ZW58MHx8fHx8",
    bio: "Guitar in hand",
  },
  {
    name: "Rohan Mehta",
    pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&auto=format&fit=crop&q=60",
    bio: "Code, coffee, repeat",
  },
  {
    name: "Sneha Kapoor",
    pic: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&auto=format&fit=crop&q=60",
    bio: "Lost in books",
  },
  {
    name: "Arjun Verma",
    pic: "https://images.unsplash.com/photo-1774413768903-057eb084133b?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Football is life",
  },
  {
    name: "Kavya Nair",
    pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&auto=format&fit=crop&q=60",
    bio: "Sketching my dreams",
  },
  {
    name: "Dev Sharma",
    pic: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=900&auto=format&fit=crop&q=60",
    bio: "Travel. Explore. Repeat.",
  },
];

// Cache DOM elements (VERY IMPORTANT)
const cardsContainer = document.querySelector(".cards");
const input = document.querySelector(".inp");

// Function to create a single card
function createCard(user) {
  const card = document.createElement("div");
  card.className = "card";

  const img = document.createElement("img");
  img.src = user.pic;
  img.className = "bg-img";

  const blurredLayer = document.createElement("div");
  blurredLayer.className = "blurred-layer";
  blurredLayer.style.backgroundImage = `url(${user.pic})`;

  const content = document.createElement("div");
  content.className = "content";

  const heading = document.createElement("h3");
  heading.textContent = user.name;

  const para = document.createElement("p");
  para.textContent = user.bio;

  content.append(heading, para);
  card.append(img, blurredLayer, content);

  return card;
}

// Render users efficiently
function showUsers(arr) {
  cardsContainer.innerHTML = ""; // clear once
  if (arr.length === 0) {
    const msg = document.createElement("h2");
    msg.textContent = "User does not exist";
    msg.className = "no-user-msg";

    cardsContainer.appendChild(msg);
    return;
  }
  const fragment = document.createDocumentFragment(); // performance boost

  arr.forEach((user) => {
    fragment.appendChild(createCard(user));
  });

  cardsContainer.appendChild(fragment);
}

// Initial render
showUsers(users);

// Debounce function (prevents too many calls)
function debounce(fn, delay) {
  let timeout;
  return function () {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn.apply(this, arguments), delay);
  };
}

// Search functionality (optimized)
input.addEventListener(
  "input",
  debounce(function () {
    const value = input.value.toLowerCase();

    const filteredUsers = users.filter(
      (user) => user.name.toLowerCase().includes(value), // better than startsWith
    );

    showUsers(filteredUsers);
  }, 300),
);
