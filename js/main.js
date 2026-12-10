// Ai was used to fix some small problems in this code and understand some parts of javascript that I did not understand

const tourList = document.getElementById("tourList");
const itemCount = document.getElementById("itemCount");
const searchBox = document.getElementById("searchBox");
const filters = document.querySelectorAll(".filter-btn");
const savedCount = document.getElementById("savedCount");
const themeBtn = document.getElementById("themeBtn");

let selectedCategory = "All";
let savedItems = [];

// changes price into something that looks nicer
function getPrice(price) {
    return "$" + price.toFixed(2);
}

// makes the html for the menu card
function createCard(item) {
    const isSaved = savedItems.includes(item.id);

    return `
        <article class="menu-card">
            <img src="${item.image}" alt="${item.title}">
            <div class="card-content">
                <p>${item.category}</p>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <p><strong>${getPrice(item.price)}</strong></p>

                <div class="card-buttons">
                    <a class="btn-solid theme-primary" href="detail.html">Details</a>
                    <button class="save-btn" type="button" data-id="${item.id}">
                        ${isSaved ? "Saved" : "Save"}
                    </button>
                </div>
            </div>
        </article>
    `;
}

// shows the menu items and checks if they match the selected category and search text
function showItems() {
    if (!tourList || typeof items === "undefined") {
        return;
    }

    tourList.innerHTML = "";

    const searchText = searchBox ? searchBox.value.toLowerCase() : "";

    const filteredItems = items.filter(function(item) {
        const matchesCategory =
            selectedCategory === "All" || item.category === selectedCategory;

        const matchesSearch =
            item.title.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    for (let i = 0; i < filteredItems.length; i++) {
        tourList.innerHTML += createCard(filteredItems[i]);
    }

    if (itemCount) {
        itemCount.textContent = "Showing " + filteredItems.length + " items";
    }
}

// updates the saved items count in the header
function updateSavedCount() {
    if (savedCount) {
        savedCount.textContent = savedItems.length;
    }
}

filters.forEach(function(button) {
    button.addEventListener("click", function() {
        selectedCategory = button.dataset.category;

        filters.forEach(function(filter) {
            filter.classList.remove("active");
        });

        button.classList.add("active");
        showItems();
    });
});


if (searchBox) {
    searchBox.addEventListener("input", showItems);
}

if (tourList) {
    tourList.addEventListener("click", function(event) {
        if (event.target.classList.contains("save-btn")) {
            const itemId = Number(event.target.dataset.id);

            if (savedItems.includes(itemId)) {
                savedItems = savedItems.filter(function(id) {
                    return id !== itemId;
                });
            } else {
                savedItems.push(itemId);
            }

            updateSavedCount();
            showItems();
        }
    });
}

if (themeBtn) {
    themeBtn.addEventListener("click", function() {
        const page = document.documentElement;
        const isDark = page.getAttribute("data-bs-theme") === "dark";

        if (isDark) {
            page.setAttribute("data-bs-theme", "light");
            themeBtn.textContent = "Dark Mode";
            themeBtn.setAttribute("aria-pressed", "false");
        } else {
            page.setAttribute("data-bs-theme", "dark");
            themeBtn.textContent = "Light Mode";
            themeBtn.setAttribute("aria-pressed", "true");
        }
    });
}

const readMoreBtn = document.getElementById("readMoreBtn");
const moreText = document.getElementById("moreText");

if (readMoreBtn && moreText) {
    readMoreBtn.addEventListener("click", function() {
        const isHidden = moreText.hidden;

        moreText.hidden = !isHidden;

        if (isHidden) {
            readMoreBtn.textContent = "Show Less";
            readMoreBtn.setAttribute("aria-expanded", "true");
        } else {
            readMoreBtn.textContent = "Read More";
            readMoreBtn.setAttribute("aria-expanded", "false");
        }
    });
}

const messageBox = document.getElementById("message");
const characterCount = document.getElementById("characterCount");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (messageBox && characterCount) {
    messageBox.addEventListener("input", function() {
        characterCount.textContent =
            messageBox.value.length + " / 300 characters";
    });
}

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        formMessage.textContent =
            "Thanks! Your message is ready.";

        contactForm.reset();

        if (characterCount) {
            characterCount.textContent = "0 / 300 characters";
        }
    });
}

showItems();
updateSavedCount();