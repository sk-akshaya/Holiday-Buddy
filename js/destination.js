const API_URL = "https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=tourist%20attractions%20India&gsrlimit=20&prop=pageimages%7Cextracts&piprop=thumbnail&pithumbsize=600&exintro=1&explaintext=1&format=json&origin=*";
const apiStatus = document.getElementById("apiStatus");
const destinationContainer = document.getElementById("destinationContainer");
const pagination = document.getElementById("DestinationPagination");
const searchInput = document.getElementById("input-destination");
const searchBtn = document.getElementById("searchDest");
let allDestinations = [];
let filteredDestinations = [];
let currentPage = 1;
const itemsPerPage = 4;

async function getDestinations() {
    try {
        apiStatus.textContent = "Loading destinations...";
        destinationContainer.innerHTML = "";
        pagination.innerHTML = "";
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        const result = await response.json();
        const pages = result.query?.pages;
        if (!pages) {
            throw new Error("No destination data found.");
        }
        allDestinations = Object.values(pages).map(place => ({
            title: place.title,
            description: place.extract || "No description available.",
            image: place.thumbnail?.source || "",
            link: `https://en.wikipedia.org/?curid=${place.pageid}`
        }));
        filteredDestinations = allDestinations;
        currentPage = 1;
        if (allDestinations.length === 0) {
            apiStatus.textContent = "No destinations available.";
            return;
        }
        createDestinationCards(filteredDestinations);
    } catch (error) {
        console.error("API Error:", error);
        apiStatus.textContent ="Unable to load destinations. Please try again later.";
        destinationContainer.innerHTML = "";
        pagination.innerHTML = "";
    }
}

function searchDestinations() {
    const searchValue = searchInput.value.trim().toLowerCase();
    filteredDestinations = allDestinations.filter(place => {
        return (
            place.title.toLowerCase().includes(searchValue) ||
            place.description.toLowerCase().includes(searchValue)
        );
    });
    currentPage = 1;
    createDestinationCards(filteredDestinations);
}
searchBtn.addEventListener("click", searchDestinations);
searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        searchDestinations();
    }
});
function createDestinationCards(destinations) {
    destinationContainer.innerHTML = "";
    pagination.innerHTML = "";
    if (destinations.length === 0) {
        destinationContainer.textContent = "No destinations found.";
        return;
    }

    const totalPages = Math.ceil(destinations.length / itemsPerPage);
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedDestinations = destinations.slice(start, end);
    paginatedDestinations.forEach(place => {
        const card = document.createElement("div");
        card.className = "destination-card";
        const img = document.createElement("img");
        img.className = "destination-image";
        img.alt = place.title;
        const imageURL =`https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=filetype:bitmap ${encodeURIComponent(place.title)}&gsrnamespace=6&gsrlimit=1&prop=imageinfo&iiprop=url&iiurlwidth=600&format=json&origin=*`;
        fetch(imageURL)
            .then(response => response.json())
            .then(data => {
                const pages = data.query?.pages;
                if (pages) {
                    const image = Object.values(pages)[0].imageinfo?.[0]?.thumburl;
                    if (image) {
                        img.src = image;
                        card.prepend(img);
                    }
                }
            })
            .catch(error => {
                console.error("Image error:", error);
            });
        const title = document.createElement("h3");
        title.textContent = place.title;
        const description = document.createElement("p");
        const fullDescription = place.description || "No description available.";
        const shortDescription =
            fullDescription.length > 120
                ? fullDescription.substring(0, 120) + "..."
                : fullDescription;
        description.textContent = shortDescription;
        const link = document.createElement("a");
        link.href = place.link;
        link.textContent = "Read More";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        card.append(title, description, link);
        destinationContainer.appendChild(card);
    });
    if (totalPages > 1) {
        const prev = document.createElement("button");
        prev.textContent = "Previous";
        prev.className = "page-btn";
        prev.disabled = currentPage === 1;
        prev.addEventListener("click", () => {
            currentPage--;
            createDestinationCards(destinations);
        });
        pagination.appendChild(prev);
        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement("button");
            btn.textContent = i;
            btn.className = "page-btn";
            if (currentPage === i) {
                btn.classList.add("active");
            }
            btn.addEventListener("click", () => {
                currentPage = i;
                createDestinationCards(destinations);
            });
            pagination.appendChild(btn);
        }
        const next = document.createElement("button");
        next.textContent = "Next";
        next.className = "page-btn";
        next.disabled = currentPage === totalPages;
        next.addEventListener("click", () => {
            currentPage++;
            createDestinationCards(destinations);
        });
        pagination.appendChild(next);
    }
}
getDestinations();
