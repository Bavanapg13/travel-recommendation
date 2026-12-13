// Load travel recommendations from JSON
async function loadRecommendations() {
    try {
        const response = await fetch(
            "./travel_recommendation_api.json"
        );

        if (!response.ok) {
            throw new Error("Unable to load travel data");
        }

        return await response.json();

    } catch (error) {
        console.error("Error:", error);
        return null;
    }
}

// Search travel recommendations
async function searchRecommendations() {

    const keyword = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    const results = document.getElementById("results");

    results.innerHTML = "";

    if (!keyword) {
        results.textContent = "Please enter a destination.";
        return;
    }

    results.textContent = "Loading recommendations...";

    const data = await loadRecommendations();

    results.innerHTML = "";

    if (!data) {
        results.textContent = "Unable to load recommendations.";
        return;
    }

    let recommendations = [];

    // Beach recommendations
    if (keyword.includes("beach")) {
        recommendations = data.beaches;
    }

    // Temple recommendations
    else if (keyword.includes("temple")) {
        recommendations = data.temples;
    }

    // Country recommendations
    else if (
        keyword.includes("country") ||
        keyword.includes("countries")
    ) {
        recommendations = data.countries;
    }

    // Search by destination name
    else {
        const allDestinations = [
            ...data.beaches,
            ...data.temples,
            ...data.countries
        ];

        recommendations = allDestinations.filter(destination =>
            destination.name.toLowerCase().includes(keyword)
        );
    }

    // Handle empty results
    if (recommendations.length === 0) {
        results.textContent =
            "No destinations found. Try beach, temple or country.";
        return;
    }

    // Display recommendation cards
    recommendations.forEach(destination => {

        const card = document.createElement("div");
        card.className = "card";

        const image = document.createElement("img");
        image.src = destination.imageUrl;
        image.alt = destination.name;

        const content = document.createElement("div");
        content.className = "card-content";

        const title = document.createElement("h2");
        title.textContent = destination.name;

        const description = document.createElement("p");
        description.textContent = destination.description;

        content.appendChild(title);
        content.appendChild(description);

        card.appendChild(image);
        card.appendChild(content);

        results.appendChild(card);
    });
}

// Clear search results
function clearRecommendations() {

    document.getElementById("searchInput").value = "";

    document.getElementById("results").innerHTML = "";

    document.getElementById("searchInput").focus();
}

// Connect Search button
document.getElementById("searchBtn")
    .addEventListener("click", searchRecommendations);

// Connect Clear button
document.getElementById("clearBtn")
    .addEventListener("click", clearRecommendations);

// Enable search using Enter key
document.getElementById("searchInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            event.preventDefault();
            searchRecommendations();
        }
    });
