import { getEvents, addEvent, deleteEvent } from "./storage.js";
const form = document.getElementById("eventForm");
const eventContainer = document.getElementById("eventContainer");
const message = document.getElementById("eventMessage");
form.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("eventName").value.trim();
    const date = document.getElementById("eventDate").value;
    const category = document.getElementById("eventCategory").value;
    const description = document.getElementById("eventDescription").value.trim();
    if (!name || !date || !category) {
        message.textContent = "Please fill all required fields!";
        return;
    }
    const event = {
        id: Date.now(),
        name: name,
        date: date,
        category: category,
        description: description
    };

    addEvent(event);
    message.textContent = "Event saved successfully! ";
    form.reset();
    displayEvents();
});
function displayEvents() {
    eventContainer.innerHTML = "";
    const events = getEvents();
    if (events.length === 0) {
        eventContainer.textContent = "No events added yet!";
        return;
    }
    events.forEach(data => {
        const card = document.createElement("div");
        const headingCard=document.createElement("div");
        card.className = "event-card";
        const descriptionCard=document.createElement("div");
        descriptionCard.className = "event-dd";
        headingCard.className="event-heading";
        const h3 = document.createElement("h3");
        h3.textContent = data.name;
        const p1 = document.createElement("p");
        p1.textContent = `${data.date}`;
        const p2 = document.createElement("p");
        p2.textContent = `- ${data.category}`;
        const p3 = document.createElement("p");
        p3.textContent = `Description: ${data.description || "N/A"}`;
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "✖";
        deleteBtn.addEventListener("click", () => {
            deleteEvent(data.id);
            displayEvents();
        });
        card.append(descriptionCard);
        headingCard.append(h3,p2,p1,deleteBtn);
        descriptionCard.append(headingCard,p3);
        eventContainer.appendChild(card);
        
    });
}

displayEvents();

