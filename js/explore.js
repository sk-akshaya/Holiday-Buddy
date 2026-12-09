import { addFavorite } from "./storage.js";
const pagination = document.getElementById("holidayPagination");
let currentPage = 1;
const itemsPerPage = 4;
let allHolidays = [];
const Base_url="https://date.nager.at/api/v3/PublicHolidays/2027/US";
export async function getData() {
    try{
        const res=await fetch(Base_url);
        if (!res.ok){
            throw new Error("Failed to fetch holiday data");  
        }else{   
            const result=await res.json();
            return result;
        }
    }catch(e){
        return e;
    }
}

const holiday=document.getElementById("holidayContainer");
export async function displayHoliday(){
    const display = await getData();
    allHolidays = display;
    currentPage = 1;
    createHolidayCards(allHolidays);
}

displayHoliday();

const dateFilter = document.getElementById("dateFilter");
dateFilter.addEventListener("change", async () => {
    const selectedDate = dateFilter.value;
    const getDate = await getData();
    const filteredHolidays = getDate.filter(date => {
        return date.date === selectedDate;
    });
    currentPage = 1;
    createHolidayCards(filteredHolidays);
});
function createHolidayCards(holidays) {
    holiday.innerHTML = "";
    pagination.innerHTML = "";
    if (holidays.length === 0) {
        holiday.textContent = "No holidays found for this date.";
        return;
    }
    const totalPages = Math.ceil(holidays.length / itemsPerPage);
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedHolidays = holidays.slice(start, end);
    paginatedHolidays.forEach(data => {
        const card=document.createElement("div")
        card.className=("holiday-card");
        holiday.appendChild(card);
        const h3=document.createElement("h3");
        h3.textContent=data.name;
        card.appendChild(h3);
        const p1=document.createElement("p");
        p1.textContent=`Date:${data.date}`;
        card.appendChild(p1);
        const p2=document.createElement("p");
        p2.textContent=`Country:${data.countryCode}`;
        card.appendChild(p2);
        const favBtn = document.createElement("button");
        favBtn.textContent = "❤︎⁠";
        favBtn.className = "fav-btn";
        favBtn.addEventListener("click", () => {
            addFavorite(data);
            favBtn.textContent = "❤︎";
    });
        card.appendChild(favBtn);
    });
    if (totalPages > 1) {
    const prev = document.createElement("button");
    prev.textContent = "Previous";
    prev.disabled = currentPage === 1;

    prev.addEventListener("click", () => {
        currentPage--;
        createHolidayCards(holidays);
    });

    pagination.appendChild(prev);

    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement("button");
        btn.textContent = i;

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
    next.disabled = currentPage === totalPages;

    next.addEventListener("click", () => {
        currentPage++;
        createHolidayCards(holidays);
    });

    pagination.appendChild(next);
}
}



