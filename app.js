
const shops = [
    { name: "Fresh Mart", location: "Chennai", status: "OPEN", time: "9 AM - 9 PM", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600" },
    { name: "Sri Stores", location: "Tambaram", status: "CLOSED", time: "10 AM - 8 PM", image: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?w=600" },
    { name: "City Supermarket", location: "Velachery", status: "OPEN", time: "8 AM - 10 PM", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600" },
    { name: "Reliance Smart", location: "Chromepet", status: "OPEN", time: "9 AM - 10 PM", image: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?w=600" },
    { name: "More Supermarket", location: "Pallavaram", status: "CLOSED", time: "10 AM - 9 PM", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600" },
    { name: "Nilgiris", location: "Adyar", status: "OPEN", time: "8 AM - 9 PM", image: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?w=600" },
    { name: "DMart", location: "Porur", status: "OPEN", time: "8 AM - 10 PM", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600" },
    { name: "Amma Stores", location: "Guindy", status: "OPEN", time: "9 AM - 9 PM", image: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?w=600" },
    { name: "Daily Needs", location: "T Nagar", status: "CLOSED", time: "10 AM - 8 PM", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600" },
    { name: "Green Supermarket", location: "Anna Nagar", status: "OPEN", time: "8 AM - 10 PM", image: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?w=600" },
    { name: "Smart Bazaar", location: "Perungudi", status: "OPEN", time: "9 AM - 10 PM", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600" },
    { name: "Family Mart", location: "Mylapore", status: "CLOSED", time: "10 AM - 9 PM", image: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?w=600" },
    { name: "Fresh Basket", location: "Sholinganallur", status: "OPEN", time: "8 AM - 9 PM", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600" },
    { name: "Kumar Stores", location: "Madipakkam", status: "OPEN", time: "9 AM - 9 PM", image: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?w=600" },
    { name: "Grand Mart", location: "Thiruvanmiyur", status: "CLOSED", time: "10 AM - 10 PM", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600" },
    { name: "Super Daily", location: "Ambattur", status: "OPEN", time: "8 AM - 10 PM", image: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?w=600" },
    { name: "City Fresh", location: "Avadi", status: "OPEN", time: "9 AM - 9 PM", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600" },
    { name: "Happy Stores", location: "Porur", status: "CLOSED", time: "10 AM - 8 PM", image: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?w=600" },
    { name: "Quick Mart", location: "Nungambakkam", status: "OPEN", time: "8 AM - 10 PM", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600" },
    { name: "Best Supermarket", location: "Medavakkam", status: "OPEN", time: "9 AM - 9 PM", image: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?w=600" }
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
                <img src="${shop.image}" alt="${shop.name}"
                     onerror="this.style.display='none'">
                <h3>${shop.name}</h3>
                <p>📍 Location: ${shop.location}</p>
                <p>Status:
                    <span class="${shop.status.toLowerCase()}">
                        ${shop.status}
                    </span>
                </p>
                <p>🕒 Timing: ${shop.time}</p>
            </div>
        `;
    });
}

function searchShops() {
    const search = document.getElementById("searchBox")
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
