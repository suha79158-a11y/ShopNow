
// ShopNow - Location Based Shop Search

async function loadOpeningHoursLibrary() {
    if (window.opening_hours) return;

    if (window.openingHoursLoading) {
        return window.openingHoursLoading;
    }

    window.openingHoursLoading = new Promise((resolve, reject) => {
        const script = document.createElement("script");

        script.src = "https://openingh.openstreetmap.de/build/opening_hours+deps.min.js";

        script.onload = resolve;
        script.onerror = reject;

        document.head.appendChild(script);
    });

    return window.openingHoursLoading;
}


// Search by entered location
async function searchShops() {
    const location = document.getElementById("searchBox").value.trim();

    if (!location) {
        document.getElementById("message").textContent =
            "Please enter a location!";
        return;
    }

    const message = document.getElementById("message");
    message.textContent = "Searching location...";

    try {
        const url =
            "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=" +
            encodeURIComponent(location);

        const response = await fetch(url);
        const data = await response.json();

        if (!data.length) {
            message.textContent = "Location not found!";
            return;
        }

        await findNearbyShops(
            Number(data[0].lat),
            Number(data[0].lon),
            data[0].display_name
        );

    } catch (error) {
        message.textContent =
            "Unable to search. Please try again.";
    }
}


// Use current location
function getCurrentLocation() {
    const message = document.getElementById("message");

    if (!navigator.geolocation) {
        message.textContent = "Location is not supported!";
        return;
    }

    message.textContent = "Getting your location...";

    navigator.geolocation.getCurrentPosition(
        position => {
            findNearbyShops(
                position.coords.latitude,
                position.coords.longitude,
                "Your Current Location"
            );
        },
        () => {
            message.textContent =
                "Please allow location permission!";
        }
    );
}


// Find nearby shops using OpenStreetMap
async function findNearbyShops(lat, lon, placeName) {
    const message = document.getElementById("message");
    const shopList = document.getElementById("shopList");

    message.textContent = "Finding nearby shops...";
    shopList.innerHTML = "";

    const query = `
        [out:json][timeout:25];
        (
          node["shop"](around:5000,${lat},${lon});
          way["shop"](around:5000,${lat},${lon});
          relation["shop"](around:5000,${lat},${lon});
        );
        out center tags;
    `;

    try {
        const response = await fetch(
            "https://overpass-api.de/api/interpreter",
            {
                method: "POST",
                body: new URLSearchParams({ data: query })
            }
        );

        if (!response.ok) {
            throw new Error("Shop search failed");
        }

        const data = await response.json();

        await loadOpeningHoursLibrary();

        const shops = data.elements;

        if (shops.length === 0) {
            message.textContent = "No shops found nearby.";
            return;
        }

        message.textContent =
            "Shops near: " + placeName;

        shops.forEach(shop => {
            const tags = shop.tags || {};

            const name = tags.name || "Unnamed Shop";
            const type = tags.shop || "Shop";

            const address = [
                tags["addr:housenumber"],
                tags["addr:street"],
                tags["addr:suburb"],
                tags["addr:city"]
            ].filter(Boolean).join(", ");

            const hours = tags.opening_hours || "";

            let status = "Hours unavailable";
            let statusClass = "unknown";

            if (hours && window.opening_hours) {
                try {
                    const opening = new window.opening_hours(
                        hours,
                        {
                            lat: lat,
                            lon: lon,
                            address: { country_code: "in" }
                        }
                    );

                    if (opening.getUnknown()) {
                        status = "Status unknown";
                    } else if (opening.getState()) {
                        status = "OPEN";
                        statusClass = "open";
                    } else {
                        status = "CLOSED";
                        statusClass = "closed";
                    }

                } catch (error) {
                    status = "Hours unavailable";
                }
            }

            const card = document.createElement("div");
            card.className = "shop-card";

            const title = document.createElement("h3");
            title.textContent = name;

            const locationText = document.createElement("p");
            locationText.textContent =
                "Location: " + (address || "Address unavailable");

            const typeText = document.createElement("p");
            typeText.textContent = "Shop Type: " + type;

            const statusText = document.createElement("p");
            statusText.textContent = "Status: " + status;
            statusText.className = statusClass;

            const hoursText = document.createElement("p");
            hoursText.textContent =
                "Opening Hours: " + (hours || "Not available");

            card.append(
                title,
                locationText,
                typeText,
                statusText,
                hoursText
            );

            shopList.appendChild(card);
        });

    } catch (error) {
        message.textContent =
            "Unable to load shops. Please try again later.";
    }
}
