import { addFavorite } from "./storage.js";
const apiStatus = document.getElementById("apiStatus");
const pagination = document.getElementById("holidayPagination");
const searchInput = document.getElementById("input-search");
const searchBtn = document.getElementById("searchBtn");
const dateFilter = document.getElementById("dateFilter");
const holiday = document.getElementById("holidayContainer");

let filteredHolidays = [];
let currentPage = 1;
const itemsPerPage = 4;
let allHolidays = [];

const Base_url = "https://date.nager.at/api/v3/PublicHolidays/2027/US";
export async function getData() {
    try {
        const res = await fetch(Base_url);
        if (!res.ok) {
            throw new Error("Failed to fetch holiday data");
        }
        return await res.json();
    } catch (e) {
        throw e;
    }
}

export async function displayHoliday() {
    try {
        apiStatus.textContent = "Loading holidays...";
        holiday.innerHTML = "";
        pagination.innerHTML = "";
        const display = await getData();
        allHolidays = display;
        filteredHolidays = allHolidays;
        currentPage = 1;
        apiStatus.textContent = "Holidays loaded successfully!";
        createHolidayCards(filteredHolidays);
    } catch (e) {
        apiStatus.textContent = "Unable to load holidays. Please check your internet connection and try again.";
        holiday.innerHTML = "";
        pagination.innerHTML = "";
        console.error("API Error:", e);
    }
}

function applyFilters() {
    const searchValue = searchInput.value.trim().toLowerCase();
    const selectedDate = dateFilter.value;
    filteredHolidays = allHolidays.filter(data => {
        const matchesName = data.name.toLowerCase().includes(searchValue);
        const matchesDate = selectedDate === "" || data.date === selectedDate;
        return matchesName && matchesDate;
    });
    currentPage = 1;
    createHolidayCards(filteredHolidays);
}
searchBtn.addEventListener("click", applyFilters);
searchInput.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        applyFilters();
    }
});
searchInput.addEventListener("input", applyFilters);
dateFilter.addEventListener("change", applyFilters);

function createHolidayCards(holidays) {
    holiday.innerHTML = "";
    pagination.innerHTML = "";
    if (holidays.length === 0) {
        holiday.textContent = "No holidays found. Try another search or date.";
        return;
    }
    const totalPages = Math.ceil(holidays.length / itemsPerPage);
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedHolidays = holidays.slice(start, end);
    paginatedHolidays.forEach(data => {
        const card = document.createElement("div");
        card.className = "holiday-card";
        const headingCard = document.createElement("div");
        headingCard.className = "holiday-heading";
        const dateCard = document.createElement("div");
        dateCard.className = "holiday-date";
        const h3 = document.createElement("h3");
        h3.textContent = data.name;
        const p1 = document.createElement("p");
        p1.textContent = data.date;
        const p2 = document.createElement("p");
        p2.textContent = `-${data.countryCode}`;
        const favBtn = document.createElement("button");
        favBtn.textContent = "❤︎";
        favBtn.className = "fav-btn";
        favBtn.type = "button";
        favBtn.addEventListener("click", () => {
            addFavorite(data);
            favBtn.classList.add("highlight");
        });
        headingCard.append(h3, p2);
        dateCard.append(p1, favBtn);
        card.append(headingCard, dateCard);
        holiday.appendChild(card);
    });
    if (totalPages > 1) {
        const prev = document.createElement("button");
        prev.textContent = "Previous";
        prev.type = "button";
        prev.disabled = currentPage === 1;
        prev.addEventListener("click", () => {
            currentPage--;
            createHolidayCards(holidays);
        });
        pagination.appendChild(prev);
        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement("button");
            btn.textContent = i;
            btn.type = "button";
            if (currentPage === i) {
                btn.classList.add("active");
            }
            btn.addEventListener("click", () => {
                currentPage = i;
                createHolidayCards(holidays);
            });
            pagination.appendChild(btn);
        }
        const next = document.createElement("button");
        next.textContent = "Next";
        next.type = "button";
        next.disabled = currentPage === totalPages;
        next.addEventListener("click", () => {
            currentPage++;
            createHolidayCards(holidays);
        });
        pagination.appendChild(next);
    }
}

displayHoliday();
