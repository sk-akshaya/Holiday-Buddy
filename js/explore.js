import { addFavorite } from "./storage.js";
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
    const display=await getData();
    createHolidayCards(display);
}

displayHoliday();

const dateFilter = document.getElementById("dateFilter");

dateFilter.addEventListener("change", async () => {
    const selectedDate = dateFilter.value;
    const getDate = await getData();
    const filteredHolidays = getDate.filter(date => {
        return date.date === selectedDate;
    });
    createHolidayCards(filteredHolidays);
});
function createHolidayCards(holidays) {
    holiday.innerHTML = "";
    if (holidays.length === 0) {
        holiday.textContent = "No holidays found for this date.";
        return;
    }
    holidays.forEach(data=>{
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
        card.appendChild(favBtn);
    });
}

