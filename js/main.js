const tourList = document.getElementById("tourList");
const itemCount = document.getElementById("itemCount");
const searchBox = document.getElementById("searchBox");
const filters = document.querySelectorAll(".filter-btn");

let selectedCategory = "All";

function getPrice(price) {
    return "$" + price.toFixed(2);
}

function createCard(item) {
    return `
        <article class="menu-card">
            <img src="${item.image}" alt="${item.title}">
            <div class="card-content">
                <p>${item.category}</p>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <p><strong>${getPrice(item.price)}</strong></p>
            </div>
        </article>
    `;
}

function showItems() {
    if (!tourList) {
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

showItems();