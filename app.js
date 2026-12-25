
const shops = [
    {
        name: "Fresh Mart",
        location: "Chennai",
        status: "OPEN",
        time: "9 AM - 9 PM"
    },
    {
        name: "Sri Stores",
        location: "Tambaram",
        status: "CLOSED",
        time: "10 AM - 8 PM"
    },
    {
        name: "City Supermarket",
        location: "Velachery",
        status: "OPEN",
        time: "8 AM - 10 PM"
    }
];

function displayShops(list = shops) {
    const shopList = document.getElementById("shopList");

    if (!shopList) return;

    shopList.innerHTML = "";

    list.forEach(shop => {
        shopList.innerHTML += `
            <div class="shop-card">
                <h3>${shop.name}</h3>
                <p>Location: ${shop.location}</p>
                <p>Status:
                    <span class="${shop.status.toLowerCase()}">
                        ${shop.status}
                    </span>
                </p>
                <p>Timing: ${shop.time}</p>
            </div>
        `;
    });
}

function searchShops() {
    const search = document
        .getElementById("searchBox")
        .value.toLowerCase();

    const filtered = shops.filter(shop =>
        shop.name.toLowerCase().includes(search) ||
        shop.location.toLowerCase().includes(search)
    );

    displayShops(filtered);
}

window.onload = function () {
    displayShops();
};
