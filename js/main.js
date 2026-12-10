const tourList = document.getElementById("tourList");
const itemCount = document.getElementById("itemCount");

// Format the price of a menu item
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

    for (let i = 0; i < items.length; i++) {
        tourList.innerHTML += createCard(items[i]);
    }

    if (itemCount) {
        itemCount.textContent = "Showing " + items.length + " items";
    }
}

showItems();