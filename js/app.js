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

const loadItems = async () => {
    try {
        const response = await fetch("data/items.json");
        if (!response.ok) {
            throw new Error("Could not load the menu");
        }
        const items = await response.json();
        showItems(items);
    } catch (error) {
        menuGrid.textContent = "Sorry, the menu could not be loaded.";
    }
};

if (menuGrid) {
    loadItems();
}