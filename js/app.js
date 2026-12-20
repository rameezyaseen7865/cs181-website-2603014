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

/* Contact form validation */
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    const formMessage = document.getElementById("form-message");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const reason = document.getElementById("reason").value;
        const message = document.getElementById("message").value.trim();

        formMessage.classList.remove("success");
        formMessage.classList.add("error");

        if (name === "" || email === "" || reason === "" || message === "") {
            formMessage.textContent = "Please fill in the name, email, reason and message fields.";
        } else if (!emailPattern.test(email)) {
            formMessage.textContent = "Please enter a valid email address.";
        } else {
            formMessage.classList.remove("error");
            formMessage.classList.add("success");
            formMessage.textContent = `Thank you, ${name}! We have received your message.`;
            contactForm.reset();
        }
    });
}

/* Mobile menu */
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.querySelector("nav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        mainNav.classList.toggle("open");
    });
}

/* Dark mode */
const darkToggle = document.getElementById("dark-toggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

if (darkToggle) {
    darkToggle.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark");
        localStorage.setItem("theme", isDark ? "dark" : "light");
    });
}

/* Footer year and back to top */
const yearSpan = document.getElementById("year");

if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

const topButton = document.createElement("button");
topButton.id = "back-to-top";
topButton.type = "button";
topButton.textContent = "Back to top";
document.body.append(topButton);

window.addEventListener("scroll", () => {
    topButton.classList.toggle("show", window.scrollY > 300);
});

topButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* Home page: greeting and chai of the day */
const greeting = document.getElementById("greeting");

if (greeting) {
    const hour = new Date().getHours();
    let timeOfDay = "evening";
    if (hour < 12) {
        timeOfDay = "morning";
    } else if (hour < 18) {
        timeOfDay = "afternoon";
    }
    greeting.textContent = `Good ${timeOfDay}! Ready for a cup of chai?`;
}

const pickButton = document.getElementById("chai-pick");
const pickResult = document.getElementById("pick-result");

if (pickButton && pickResult) {
    pickButton.addEventListener("click", async () => {
        try {
            const response = await fetch("data/items.json");
            if (!response.ok) {
                throw new Error("Could not load the menu");
            }
            const items = await response.json();
            const chaiItems = items.filter((item) => item.category === "chai");
            const pick = chaiItems[Math.floor(Math.random() * chaiItems.length)];
            pickResult.textContent = "";
            pickResult.append(createCard(pick));
        } catch (error) {
            pickResult.textContent = "Sorry, please try again.";
        }
    });
}

/* About page: fun facts */
const factButton = document.getElementById("fact-button");
const factText = document.getElementById("fact-text");

if (factButton && factText) {
    const facts = [
        "The word chai comes from the Chinese word for tea, cha.",
        "Masala chai simply means spiced tea.",
        "Cardamom is often called the queen of spices.",
        "Kashmiri chai gets its pink colour from slow brewing with a pinch of baking soda.",
        "Tea is the second most popular drink in the world after water."
    ];
    let factNumber = 0;

    factButton.addEventListener("click", () => {
        factText.textContent = facts[factNumber];
        factNumber = (factNumber + 1) % facts.length;
    });
}

/* Open now badge */
const openStatus = document.getElementById("open-status");

if (openStatus) {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();
    const isWeekend = day === 0 || day === 6;
    const opens = isWeekend ? 10 : 8;
    const closes = isWeekend ? 24 : 23;
    const isOpen = hour >= opens && hour < closes;
    openStatus.textContent = isOpen ? "We are open now!" : "We are closed right now.";
    openStatus.classList.add(isOpen ? "success" : "error");
}