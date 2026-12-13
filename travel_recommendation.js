async function searchRecommendations() {
    const keyword = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    const results = document.getElementById("results");

    results.innerHTML = "";

    const data = await loadRecommendations();

    if (!data) {
        results.textContent = "Unable to load recommendations.";
        return;
    }

    let recommendations = [];

    if (keyword === "beach" || keyword === "beaches") {
        recommendations = data.beaches;
    } else if (keyword === "temple" || keyword === "temples") {
        recommendations = data.temples;
    } else if (keyword === "country" || keyword === "countries") {
        recommendations = data.countries;
    }

    // Display the recommendations as cards.
    // Each card should include an image, name and description.
}
document.getElementById("searchBtn")
    .addEventListener("click", searchRecommendations);

document.getElementById("clearBtn")
    .addEventListener("click", function () {
        document.getElementById("searchInput").value = "";
        document.getElementById("results").innerHTML = "";
    });
