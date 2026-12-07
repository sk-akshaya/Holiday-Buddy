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
    message.textContent = "Event saved successfully! ❤️";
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
        card.className = "event-card";
        const h3 = document.createElement("h3");
        h3.textContent = data.name;
        const p1 = document.createElement("p");
        p1.textContent = `Date: ${data.date}`;
        const p2 = document.createElement("p");
        p2.textContent = `Category: ${data.category}`;
        const p3 = document.createElement("p");
        p3.textContent = `Description: ${data.description || "N/A"}`;
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Remove";
        deleteBtn.addEventListener("click", () => {
            deleteEvent(data.id);
            displayEvents();
        });
        card.append(h3, p1, p2, p3, deleteBtn);
        eventContainer.appendChild(card);
    });
}

displayEvents();

