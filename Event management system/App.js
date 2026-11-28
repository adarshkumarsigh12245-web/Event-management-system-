
const events = [
    {
        name: "Music Festival",
        date: "2026-12-15",
        venue: "Jaipur",
        price: 500
    },
    {
        name: "Technology Conference",
        date: "2026-12-20",
        venue: "Delhi",
        price: 800
    },
    {
        name: "Wedding Exhibition",
        date: "2026-12-25",
        venue: "Mumbai",
        price: 300
    }
];

const eventList = document.getElementById("eventList");

events.forEach((event, index) => {
    eventList.innerHTML += `
        <div class="event-card">
            <h3>${event.name}</h3>
            <p>Date: ${event.date}</p>
            <p>Venue: ${event.venue}</p>
            <p>Price: ₹${event.price}</p>
            <button onclick="bookEvent(${index})">
                Book Now
            </button>
        </div>
    `;
});

function bookEvent(index) {
    const event = events[index];

    const name = prompt("Enter your name:");
    if (!name || !name.trim()) {
        alert("Please enter your name.");
        return;
    }

    const booking = {
        name: name.trim(),
        event: event.name,
        date: event.date,
        venue: event.venue
    };

    let bookings = JSON.parse(
        localStorage.getItem("bookings") || "[]"
    );

    bookings.push(booking);

    localStorage.setItem(
        "bookings",
        JSON.stringify(bookings)
    );

    alert("Event booked successfully!");
}
