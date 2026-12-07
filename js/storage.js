const STORAGE_KEY = "favorites";
export function getFavorites() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

export function addFavorite(holiday) {
    const favorites = getFavorites();
    const exists = favorites.some(item => item.date === holiday.date && item.name === holiday.name);
    if (!exists) {
        favorites.push(holiday);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    }
}


export function removeFavorite(name, date) {
    const favorites = getFavorites().filter(
        item => !(item.name === name && item.date === date)
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}




const EVENT_KEY = "myEvents";
export function getEvents() {
    return JSON.parse(localStorage.getItem(EVENT_KEY)) || [];
}

export function addEvent(event) {
    const events = getEvents();
    events.push(event);
    localStorage.setItem(EVENT_KEY, JSON.stringify(events));
}

export function deleteEvent(id) {
    const events = getEvents().filter(event => event.id !== id);
    localStorage.setItem(EVENT_KEY, JSON.stringify(events));
}