
// Car Details
let cars = [
    ["Porsche 911", "₹2.00 Crore", "Sports Car", "379 HP",
    "https://imgd.aeplcdn.com/1280x720/n/cw/ec/178277/porsche-911-left-front-three-quarter1.jpeg?isig=0&wm=0"],

    ["BMW M5", "₹1.99 Crore", "Luxury Sedan", "717 HP",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTAaDOvs4U_fHeGc9iNTGpsreLCPiOijpfesv6P_14niR14gEl-PX3nLA&s=10"],

    ["Lamborghini", "Price not confirmed", "Supercar", "Not confirmed",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZD-azLqdye1hTn1XmUjMN6C_BuGbmlwC2oRdYAdIJ8Q&s=10"],

    ["Ford Mustang", "Price not confirmed", "Muscle Car", "Not confirmed",
    "https://www.assets.ford.com/adobe/assets/urn:aaid:aem:94ed670a-3479-4c11-88a6-391e17c9525e/as/26_FRD_MST_RTR_LAUNCH_VHP-Accordion3_v1.webp?max-quality=75&crop-names=1_3x4&width=768"],

    ["Range Rover", "₹2.31 Crore", "Luxury SUV", "Not confirmed",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1cz43FphxiiqA4GJYfPaVYTUOfEMtJA-lEeBdwRQKCg&s=10"],

    ["Chevrolet Corvette", "Price not confirmed", "Sports Car", "Not confirmed",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWKalg0tFFJ0TNIIt1BbVpH26VpIZA4wlhvretfw-KQt0DKUlh5x4tKEo&s=10"],

    ["Mercedes-Benz", "Price not confirmed", "Luxury Car", "Not confirmed",
    "https://www.mercedes-benz.co.in/content/dam/india/passengercars/campaigns/finance/opportuity-knocks/MB_November-tactical_Homepage-Banners_GLE_2200x2200.jpg/1793759548602.jpg?im=Crop,rect=(0,0,2200,2200);Resize=(800,800)"],

    ["Ferrari", "Price not confirmed", "Supercar", "Not confirmed",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0KF-sFzLLaqcY5yfeVsEDetjsgbr7hFtAXo5qeJjMUw&s"],

    ["Jeep Wrangler", "Price not confirmed", "Off-Road SUV", "Not confirmed",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2V3dyBhsL41k1CZMbQiP06--sINON_pJZyENZWXTzRA&s=10"],

    ["Toyota SUV", "Price not confirmed", "Family SUV", "Not confirmed",
    "https://cdn.dlron.us/static/dealer-10711/2026_Toyota_4Runner.jpeg?v=BPxgg1aa7WZqrYSZIXIxVA=="]
];

// Page Navigation
let pages = ["home", "cars", "compare", "booking", "about", "contact"];
let currentPage = 0;

function showPage(id) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    currentPage = pages.indexOf(id);
    window.scrollTo(0, 0);
}

function nextPage() {
    if (currentPage < pages.length - 1)
        showPage(pages[currentPage + 1]);
}

function previousPage() {
    if (currentPage > 0)
        showPage(pages[currentPage - 1]);
}

// Display Cars
let container = document.getElementById("carContainer");

cars.forEach((car, i) => {
    container.innerHTML += `
        <div class="car-card">
            <img src="${car[4]}" alt="${car[0]}">
            <h3>${car[0]}</h3>
            <p>${car[2]}</p>
            <h4>Price: ${car[1]}</h4>
            <p>Power: ${car[3]}</p>
            <div class="stars" id="stars${i}">
                ${[1,2,3,4,5].map(n =>
                    `<span onclick="rateCar(${i},${n})">☆</span>`
                ).join("")}
            </div>
            <p id="rating${i}">Give your rating</p>
            <button onclick="selectCar(${i})">Book This Car</button>
        </div>`;
});

// Rating System
function rateCar(i, rating) {
    document.querySelectorAll(`#stars${i} span`).forEach((s, j) => {
        s.innerHTML = j < rating ? "★" : "☆";
    });
    document.getElementById("rating" + i).innerText =
        "Your Rating: " + rating + "/5";
}

// Add Cars to Select Boxes
cars.forEach(car => {
    ["carOne", "carTwo", "bookingCar"].forEach(id => {
        document.getElementById(id).innerHTML +=
            `<option value="${car[0]}">${car[0]}</option>`;
    });
});

// Car Comparison
function compareCars() {
    let a = cars.find(c => c[0] === document.getElementById("carOne").value);
    let b = cars.find(c => c[0] === document.getElementById("carTwo").value);
    let result = document.getElementById("comparisonResult");

    if (!a || !b || a === b) {
        result.innerHTML = "<p>Please select two different cars.</p>";
        return;
    }

    result.innerHTML = `
        <div class="comparison">
            <div><h3>${a[0]}</h3><p>${a[2]}</p>
            <p>${a[1]}</p><p>${a[3]}</p></div>
            <div><h3>${b[0]}</h3><p>${b[2]}</p>
            <p>${b[1]}</p><p>${b[3]}</p></div>
        </div>`;
}

// Select Car for Booking
function selectCar(i) {
    document.getElementById("bookingCar").value = cars[i][0];
    showPage("booking");
}

// Booking Form
function bookCar(event) {
    event.preventDefault();

    let name = document.getElementById("customerName").value;
    let car = document.getElementById("bookingCar").value;
    let date = document.getElementById("bookingDate").value;

    document.getElementById("bookingMessage").innerHTML =
        "Thank you " + name + "!<br>" +
        "Your " + car + " test drive request is received.<br>" +
        "Date: " + date + "<br>Demo booking only.";

    event.target.reset();
}

// Contact Form
function sendMessage(event) {
    event.preventDefault();
    alert("Thank you! Your message has been received.");
    event.target.reset();
}

// Disable Previous Dates
document.getElementById("bookingDate").min =
    new Date().toISOString().split("T")[0];
