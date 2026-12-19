/* Menu cards */
const menuGrid = document.getElementById("menu-grid");

const createCard = (item) => {
    const card = document.createElement("article");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = `Photo of ${item.name}`;

    const title = document.createElement("h3");
    title.textContent = item.name;

    const desc = document.createElement("p");
    desc.textContent = item.description;

    const price = document.createElement("p");
    price.classList.add("price");
    price.textContent = `Rs. ${item.price}`;

    card.append(img, title, desc, price);
    return card;
};

const showItems = (items) => {
    menuGrid.textContent = "";
    items.forEach((item) => {
        menuGrid.append(createCard(item));
    });
};

/* Search and filter */
let allItems = [];
let currentCategory = "all";

const searchBox = document.getElementById("search");
const filterButtons = document.querySelectorAll("#filters button");

const applyFilters = () => {
    const text = searchBox.value.trim().toLowerCase();
    const filtered = allItems.filter((item) => {
        const matchesCategory = currentCategory === "all" || item.category === currentCategory;
        const matchesText = item.name.toLowerCase().includes(text);
        return matchesCategory && matchesText;
    });
    showItems(filtered);
    if (filtered.length === 0) {
        menuGrid.textContent = "No items match your search.";
    }
};

const loadItems = async () => {
    try {
        const response = await fetch("data/items.json");
        if (!response.ok) {
            throw new Error("Could not load the menu");
        }
        allItems = await response.json();
        showItems(allItems);
    } catch (error) {
        menuGrid.textContent = "Sorry, the menu could not be loaded.";
    }
};

if (menuGrid) {
    loadItems();
    searchBox.addEventListener("input", applyFilters);
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            currentCategory = button.dataset.category;
            applyFilters();
        });
    });
}