// Button + message
const button = document.getElementById("actionBtn");
const message = document.getElementById("message");

button.addEventListener("click", function () {
  message.textContent = "Welcome to the Business Directory";
  document.body.style.backgroundColor = "lightblue";
});

// Step 4 (console practice)
const greet = () => {
  console.log("Hello");
};

greet();

const name = "User";
console.log(`Hello ${name}`);


// Step 5 + 6 (business data with images)
const businesses = [
  {
    name: "Green Cafe",
    category: "Cafe",
    image: "images/green-cafe.avif"
  },
  {
    name: "Pizza Palace",
    category: "Restaurant",
    image: "images/PizzaPalace.jpg"
  },
  {
    name: "Tech Hub",
    category: "IT Services",
    image: "images/Tech-Hub.webp"
  }
];


// Function to display businesses
function displayBusinesses(list) {
  const cards = list.map((business) => {
    return `
      <div class="card">
        <img src="${business.image}" alt="${business.name}">
        <h3>${business.name}</h3>
        <p>${business.category}</p>
      </div>
    `;
  });

  document.getElementById("directory").innerHTML = cards.join("");
}


// Show all businesses initially
displayBusinesses(businesses);


// Step 7 (Search functionality)
const searchBox = document.getElementById("searchBox");

searchBox.addEventListener("input", () => {
  const value = searchBox.value.toLowerCase();

  const filtered = businesses.filter((business) =>
    business.name.toLowerCase().includes(value)
  );

  displayBusinesses(filtered);
});