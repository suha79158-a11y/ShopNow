
const shops = [
    { name: "Fresh Mart", location: "Chennai", status: "OPEN", time: "9 AM - 9 PM" },
    { name: "Sri Stores", location: "Tambaram", status: "CLOSED", time: "10 AM - 8 PM" },
    { name: "City Supermarket", location: "Velachery", status: "OPEN", time: "8 AM - 10 PM" },
    { name: "Reliance Smart", location: "Chromepet", status: "OPEN", time: "9 AM - 10 PM" },
    { name: "More Supermarket", location: "Pallavaram", status: "CLOSED", time: "10 AM - 9 PM" },
    { name: "Nilgiris", location: "Adyar", status: "OPEN", time: "8 AM - 9 PM" },
    { name: "DMart", location: "Porur", status: "OPEN", time: "8 AM - 10 PM" },
    { name: "Amma Stores", location: "Guindy", status: "OPEN", time: "9 AM - 9 PM" },
    { name: "Daily Needs", location: "T Nagar", status: "CLOSED", time: "10 AM - 8 PM" },
    { name: "Green Supermarket", location: "Anna Nagar", status: "OPEN", time: "8 AM - 10 PM" },
    { name: "Smart Bazaar", location: "Perungudi", status: "OPEN", time: "9 AM - 10 PM" },
    { name: "Family Mart", location: "Mylapore", status: "CLOSED", time: "10 AM - 9 PM" },
    { name: "Fresh Basket", location: "Sholinganallur", status: "OPEN", time: "8 AM - 9 PM" },
    { name: "Kumar Stores", location: "Madipakkam", status: "OPEN", time: "9 AM - 9 PM" },
    { name: "Grand Mart", location: "Thiruvanmiyur", status: "CLOSED", time: "10 AM - 10 PM" },
    { name: "Super Daily", location: "Ambattur", status: "OPEN", time: "8 AM - 10 PM" },
    { name: "City Fresh", location: "Avadi", status: "OPEN", time: "9 AM - 9 PM" },
    { name: "Happy Stores", location: "Porur", status: "CLOSED", time: "10 AM - 8 PM" },
    { name: "Quick Mart", location: "Nungambakkam", status: "OPEN", time: "8 AM - 10 PM" },
    { name: "Best Supermarket", location: "Medavakkam", status: "OPEN", time: "9 AM - 9 PM" }
];

function displayShops(list = shops) {
    const shopList = document.getElementById("shopList");

    if (!shopList) return;

    shopList.innerHTML = "";

    if (list.length === 0) {
        shopList.innerHTML = "<p>No shops found!</p>";
        return;
    }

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
        .value.toLowerCase().trim();

    const filtered = shops.filter(shop =>
        shop.name.toLowerCase().includes(search) ||
        shop.location.toLowerCase().includes(search)
    );

    displayShops(filtered);
}

window.onload = function () {
    displayShops();
};
