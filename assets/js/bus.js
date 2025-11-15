// --- NAVBAR TOGGLE ---
const menuIcon = document.getElementById('menu-line');
const closeIcon = document.getElementById('close-line');
const navbar = document.querySelector('.navbar');

if (menuIcon && closeIcon && navbar) {
  menuIcon.addEventListener('click', () => {
    navbar.classList.add('active');
    menuIcon.style.display = 'none';
    closeIcon.style.display = 'inline';
  });

  closeIcon.addEventListener('click', () => {
    navbar.classList.remove('active');
    menuIcon.style.display = 'inline';
    closeIcon.style.display = 'none';
  });
}

// --- CAROUSEL SECTION ---
const slidesData = [
  { src: "./assets/images/chewjetty.jpg", caption: "Exploring the scenic at Chew Jetty, Penang." },
  { src: "./assets/images/AStower.jpg", caption: "Sky-high views at Menara Alor Setar, Kedah." },
  { src: "./assets/images/legoland.jpg", caption: "Ultimate LEGO adventure at Legoland Malaysia, Johor." },
  { src: "./assets/images/sunwaylagoon.jpg", caption: "Thrills in Sunway Lagoon, Kuala Lumpur." },
  { src: "./assets/images/kellie.jpg", caption: "Colonial dreams at Kellie's Castle, Perak." },
  { src: "./assets/images/escape.jpg", caption: "Longest slide at Escape Penang!" },
];

let currentSlide = 0;
const track = document.getElementById('slides-track');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const captionDisplay = document.getElementById('slide-caption');
const carouselContainer = document.getElementById('carousel-container');

function renderSlides() {
  if (!track) return;
  track.innerHTML = '';
  slidesData.forEach((slide, index) => {
    const slideElement = document.createElement('div');
    slideElement.className = 'slide-item';
    slideElement.setAttribute('data-index', index);
    slideElement.innerHTML = `<img src="${slide.src}" alt="Activity ${index + 1}" onerror="this.onerror=null;this.src='https://placehold.co/800x600/475569/ffffff?text=Image+Not+Found'">`;
    track.appendChild(slideElement);
  });
}

function updateCarousel() {
  if (!carouselContainer || !track) return;
  const slideWidth = carouselContainer.offsetWidth;
  const offset = -currentSlide * slideWidth;
  track.style.transform = `translateX(${offset}px)`;
  if (captionDisplay) captionDisplay.textContent = slidesData[currentSlide].caption;
}

if (prevBtn && nextBtn) {
  prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slidesData.length) % slidesData.length;
    updateCarousel();
  });

  nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slidesData.length;
    updateCarousel();
  });
}

window.addEventListener('resize', updateCarousel);


// --- SIGNUP / LOGIN HANDLING ---
const userBtn = document.getElementById("user-btn");
const adminBtn = document.getElementById("admin-btn");

if (userBtn) {
  userBtn.addEventListener("click", () => {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    if (!email || !password) { alert("Please enter email and password."); return; }
    localStorage.setItem("role", "user");
    localStorage.setItem("email", email);
    alert("Hi! Welcome to Waubus");
    window.location.href = "user.html";
  });
}

if (adminBtn) {
  adminBtn.addEventListener("click", () => {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const key = document.getElementById("adminKey").value.trim();
    const ADMIN_KEY = "SuperSecretAdminKey123!";
    if (!email || !password) { alert("Please enter email and password."); return; }
    if (key !== ADMIN_KEY) { alert("Incorrect Admin Verification Code."); return; }
    localStorage.setItem("role", "admin");
    localStorage.setItem("email", email);
    alert("Welcome Admin!");
    window.location.href = "admin.html";
  });
}

// --- BOOKING FORM SUBMISSION ---
const bookingForm = document.querySelector("section.booking form");
if (bookingForm) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const departure = bookingForm.querySelector("select[name='departure']").value;
    const destination = bookingForm.querySelector("select[name='arrival']").value;
    const date = bookingForm.querySelector("input[type='date']").value;
    const seats = parseInt(bookingForm.querySelector("input[type='number']").value);
    const name = bookingForm.querySelector("input[placeholder='Full Name']").value.trim();
    localStorage.setItem("passengerName", name);
    const email = bookingForm.querySelector("input[placeholder='Email Address']").value.trim();

    if (!departure || !destination || !date || !seats || !name || !email) {
      alert("Please fill in all required fields."); return;
    }

    const booking = { departure, destination, date, seats, name, email, status:"Pending" };
    let bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    bookings.push(booking);
    localStorage.setItem("bookings", JSON.stringify(bookings));
    alert("Booking successful! Please proceed to payment and bus number will be emailed. Thank you for choosing us!");
    bookingForm.reset();
    renderRoutesCards();
  });
}


// --- POPULATE DEPARTURE / ARRIVAL DROPDOWNS ---
function populateSchedules() {
  const schedules = JSON.parse(localStorage.getItem("schedules") || "[]");
  const departureSelect = document.querySelector('#booking select[name="departure"]');
  const arrivalSelect = document.querySelector('#booking select[name="arrival"]');
  if (!departureSelect || !arrivalSelect) return;

  departureSelect.querySelectorAll('option:not([disabled])').forEach(o => o.remove());
  arrivalSelect.querySelectorAll('option:not([disabled])').forEach(o => o.remove());

  const cities = [...new Set(schedules.flatMap(s => s.route.split('-').map(c => c.trim())))];
  cities.forEach(city => {
    const depOption = document.createElement('option');
    depOption.value = city.toLowerCase(); depOption.textContent = city;
    departureSelect.appendChild(depOption);
    const arrOption = document.createElement('option');
    arrOption.value = city.toLowerCase(); arrOption.textContent = city;
    arrivalSelect.appendChild(arrOption);
  });
}


// --- PROFILE PICTURE UPLOAD ---
const profilePicInput = document.getElementById('profile-pic-input');
const profilePic = document.getElementById('profile-pic');
const uploadBtn = document.getElementById('uploadBtn');

if(profilePicInput) profilePicInput.addEventListener('change', function() {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = e => profilePic.src = e.target.result;
    reader.readAsDataURL(file);
  }
});

if(uploadBtn) uploadBtn.addEventListener('click', () => {
  if(!profilePicInput.files[0]) return alert('Please select an image first!');
  alert('Preview updated! Implement server upload to save permanently.');
});


// --- USER DASHBOARD ROUTES DISPLAY ---
function renderRoutesCards() {
  const routesContainer = document.getElementById("routes-container");
  if (!routesContainer) return;
  routesContainer.innerHTML = "";
  const schedules = JSON.parse(localStorage.getItem("schedules") || "[]");

  schedules.forEach(s => {
    const card = document.createElement("div");
    card.classList.add("profile-card","route-card");
    card.dataset.scheduleId = s.id || Date.now();
    card.innerHTML = `
      <h3>${s.route}</h3>
      <p><strong>Date:</strong> ${s.date || "Not set"}</p>
      <p><strong>Time:</strong> ${s.time}</p>
      <p><strong>Available Seats:</strong> ${s.seats}</p>
      <button class="book-btn">Book Now</button>
    `;
    routesContainer.appendChild(card);
  });

  const role = localStorage.getItem("role");
  routesContainer.querySelectorAll(".book-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (role !== "user") {
        alert("You need to sign up as a user first!");
        window.location.href = "index.html#signup";
        return;
      }
      if (!document.body.classList.contains("user-dashboard")){
        window.location.href = "user.html";
        return;
      }
    });
  });
}


// --- SEAT SELECTION MODAL ---
let tempSelectedSeats = {};

function setupSeatSelection() {
  const seatModal = document.getElementById("seat-modal");
  const seatGrid = document.getElementById("seat-grid");
  const modalRouteName = document.getElementById("modal-route-name");
  const closeSeatModal = document.getElementById("close-seat-modal");
  const confirmSeatsBtn = document.getElementById("confirm-seats-btn");
  const routesContainer = document.getElementById("routes-container");

  if (!routesContainer) return;

  // Event delegation for dynamically created buttons
  routesContainer.addEventListener("click", (e) => {
    if (!e.target.classList.contains("book-btn")) return;

    // Check user role
    const role = localStorage.getItem("role");
    if (role !== "user") {
      alert("You need to sign up as a user first!");
      window.location.href = "index.html#signup";
      return;
    }

    // Get selected schedule
    const card = e.target.closest(".route-card");
    const scheduleId = card.dataset.scheduleId;
    const schedules = JSON.parse(localStorage.getItem("schedules") || "[]");
    const schedule = schedules.find(s => s.id == scheduleId);
    if (!schedule) return alert("Schedule not found!");

    modalRouteName.textContent = `${schedule.route} on ${schedule.date || "Not set"} at ${schedule.time}`;
    seatGrid.innerHTML = "";
    let selectedSeats = [];

    // Extract departure and destination
    const [departure, destination] = schedule.route.split(" - ").map(s => s.trim());

    // Get already booked seats
    const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    const bookedSeats = bookings
      .filter(b => b.departure === departure && b.destination === destination && b.date === schedule.date && b.time === schedule.time)
      .flatMap(b => b.seatNumbers ? b.seatNumbers.split(", ").map(Number) : []);

    // Render seat grid
    let seatNumber = 1;
    const seatsPerRow = 2; // left and right
    for (let row = 0; row < Math.ceil(schedule.seats / 4); row++) {
      for (let side = 0; side < seatsPerRow; side++) {
        if (seatNumber > schedule.seats) break;
        const seatNum = seatNumber;
        const seatEl = document.createElement("div");
        seatEl.classList.add("seat");
        seatEl.textContent = seatNum;
        if (bookedSeats.includes(seatNum)) seatEl.classList.add("occupied");
        else seatEl.addEventListener("click", () => {
          seatEl.classList.toggle("selected");
          if (selectedSeats.includes(seatNum)) selectedSeats = selectedSeats.filter(s => s !== seatNum);
          else selectedSeats.push(seatNum);
        });
        seatGrid.appendChild(seatEl);
        seatNumber++;
      }

      // Add aisle
      const aisle = document.createElement("div");
      aisle.classList.add("seat", "aisle");
      seatGrid.appendChild(aisle);

      for (let side = 0; side < seatsPerRow; side++) {
        if (seatNumber > schedule.seats) break;
        const seatNum = seatNumber;
        const seatEl = document.createElement("div");
        seatEl.classList.add("seat");
        seatEl.textContent = seatNum;
        if (bookedSeats.includes(seatNum)) seatEl.classList.add("occupied");
        else seatEl.addEventListener("click", () => {
          seatEl.classList.toggle("selected");
          if (selectedSeats.includes(seatNum)) selectedSeats = selectedSeats.filter(s => s !== seatNum);
          else selectedSeats.push(seatNum);
        });
        seatGrid.appendChild(seatEl);
        seatNumber++;
      }
    }

    seatModal.classList.remove("hidden-view");

    // Confirm booking
    confirmSeatsBtn.onclick = () => {
      if (selectedSeats.length === 0) return alert("Select at least one seat!");

      // Get passenger name and email from booking form
      const nameInput = bookingForm.querySelector("input[placeholder='Full Name']");
      const emailInput = bookingForm.querySelector("input[placeholder='Email Address']");
      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";

      if (!name || !email) {
        return alert("Please fill in your name and email in the booking form.");
      }

      // Update schedule seats
      const schedules = JSON.parse(localStorage.getItem("schedules") || "[]");
      const scheduleIndex = schedules.findIndex(s => s.id == schedule.id);
      if (scheduleIndex > -1) {
        if (schedules[scheduleIndex].seats < selectedSeats.length) {
          return alert("Error: Not enough seats available!");
        }
        schedules[scheduleIndex].seats -= selectedSeats.length;
        localStorage.setItem("schedules", JSON.stringify(schedules));
      }

      // Save booking
      const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
      bookings.push({
        departure,
        destination,
        date: schedule.date,
        time: schedule.time,
        seats: selectedSeats.length,
        scheduleId: schedule.id,
        seatNumbers: selectedSeats.join(", "),
        name,
        email,
        status: "Pending"
      });
      localStorage.setItem("bookings", JSON.stringify(bookings));

      // Prefill booking form
      const bookingFormSeatBox = document.querySelector("#booking textarea#notes");
      const depSelect = document.querySelector("#booking select[name='departure']");
      const arrSelect = document.querySelector("#booking select[name='arrival']");
      const dateInput = document.querySelector("#booking input[type='date']");
      const seatCountInput = document.querySelector("#booking input[type='number']");

      if (bookingFormSeatBox) bookingFormSeatBox.value = selectedSeats.join(", ");
      if (depSelect) depSelect.value = departure.toLowerCase();
      if (arrSelect) arrSelect.value = destination.toLowerCase();
      if (dateInput) dateInput.value = schedule.date;
      if (seatCountInput) seatCountInput.value = selectedSeats.length;

      alert(`You booked seat(s): ${selectedSeats.join(", ")} for ${modalRouteName.textContent}`);
      seatModal.classList.add("hidden-view");

      renderRoutesCards();
      if (document.body.classList.contains("admin-dashboard")) renderAdminBookings();
      window.dispatchEvent(new Event('storage'));
    };
  });

  if (closeSeatModal) {
    closeSeatModal.addEventListener("click", () => seatModal.classList.add("hidden-view"));
  }
}



// --- ADMIN CREATE SCHEDULE ---
const scheduleForm = document.getElementById("schedule-form");
if (scheduleForm) {
  scheduleForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const route = document.getElementById("route").value.trim();
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const seats = parseInt(document.getElementById("seats").value);

    if (!route || !date || !time || !seats) return alert("Please fill in all fields!");

    const schedules = JSON.parse(localStorage.getItem("schedules") || "[]");
    const newSchedule = { id: Date.now(), route, date, time, seats };
    schedules.push(newSchedule);
    localStorage.setItem("schedules", JSON.stringify(schedules));

    alert("Schedule created!");
    scheduleForm.reset();
    renderRoutesCards();
    populateSchedules();
  });
}

// --- INDEX PAGE BOOK NOW BUTTON ---
function setupIndexBookNow() {
  const indexBtns = document.querySelectorAll(".index-book-btn");
  if (!indexBtns.length) return;

  indexBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const role = localStorage.getItem("role");
      if (role !== "user") {
        alert("You need to sign up as a user first!");
        window.location.href = "index.html#signup";
        return;
      }
      window.location.href = "user.html";
    });
  });
}



// --- ADMIN DASHBOARD BOOKING DISPLAY ---
function renderAdminBookings() {
  const adminBookingContainer = document.getElementById("admin-bookings-by-route"); 
  if (!adminBookingContainer) return;

  adminBookingContainer.innerHTML = '';
  const schedules = JSON.parse(localStorage.getItem("schedules") || "[]");
  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");

  schedules.forEach(schedule => {
    const routeBookings = bookings.filter(b => b.scheduleId == schedule.id);
    const totalBookedSeats = routeBookings.reduce((sum, b) => sum + b.seats, 0);
    const originalCapacity = schedule.seats + totalBookedSeats;

    let bookingDetailsHTML = routeBookings.length === 0 
      ? '<p class="no-bookings-msg">No bookings for this route yet.</p>'
      : `
        <table class="admin-bookings-table">
          <thead>
            <tr>
              <th>Passenger Name</th>
              <th>Email</th>
              <th>Seats Qty.</th>
              <th>Seat Numbers</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${routeBookings.map(b => `
              <tr>
                <td>${b.name}</td>
                <td>${b.email}</td>
                <td>${b.seats}</td>
                <td>${b.seatNumbers || 'N/A'}</td>
                <td><span class="status-${b.status.toLowerCase()}">${b.status}</span></td>
              </tr>`).join('')}
          </tbody>
        </table>
      `;

    const routeCard = document.createElement("div");
    routeCard.classList.add("admin-route-summary");
    routeCard.innerHTML = `
      <div class="route-header">
        <h3>${schedule.route} (${schedule.time}) - ${schedule.date}</h3>
        <p><strong>Available Seats Left:</strong> 
        <span class="seat-count ${schedule.seats <= 5 ? 'low-seats' : ''}">
          ${schedule.seats}
        </span> / Total Capacity: ${originalCapacity}</p>
      </div>
      <div class="booking-details-list">
        <h4>Passenger List (${routeBookings.length} booking(s))</h4>
        ${bookingDetailsHTML}
      </div>
      <hr>
    `;
    adminBookingContainer.appendChild(routeCard);
  });
}

// END NEW FUNCTION


// --- BOOKING CHARTS ---
function renderBookingCharts() {
  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
  const schedules = JSON.parse(localStorage.getItem("schedules") || "[]");

  const routes = [...new Set(schedules.map(s => s.route))];
  const ticketsPerRoute = routes.map(route => 
    bookings.filter(b => b.departure + ' - ' + b.destination === route).reduce((sum, b) => sum + b.seats, 0)
  );

  const times = [...new Set(schedules.map(s => s.time))];
  const ticketsPerTime = times.map(time =>
    bookings.filter(b => b.time === time).reduce((sum, b) => sum + b.seats, 0)
  );

  const routeCtx = document.getElementById('routeChart');
  if(routeCtx) {
    new Chart(routeCtx, {
      type: 'bar',
      data: { labels: routes, datasets: [{ label: 'Tickets Booked', data: ticketsPerRoute, backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0'] }] },
      options: { responsive: true, scales: { y: { beginAtZero: true } }, plugins: { tooltip: { enabled: true } } }
    });
  }

  const timeCtx = document.getElementById('timeChart');
  if(timeCtx) {
    new Chart(timeCtx, {
      type: 'bar',
      data: { 
        labels: times, 
        datasets: [{
          label: 'Tickets Booked',
          data: ticketsPerTime,
          backgroundColor: ticketsPerTime.map(t => t === Math.max(...ticketsPerTime) ? '#36A2EB' : '#FFCE56')
        }]
      },
      options: { responsive: true, scales: { y: { beginAtZero: true } }, plugins: { tooltip: { enabled: true } } }
    });
  }
}

// --- WINDOW ONLOAD ---
window.onload = () => {
  renderSlides();
  updateCarousel();
  populateSchedules();
  renderRoutesCards();
  renderBookingCharts();

  if (document.body.classList.contains("user-dashboard")) {
    setupSeatSelection();
  }

  if (document.body.classList.contains("admin-dashboard")) {
    renderAdminBookings();
  }

  const email = localStorage.getItem("email");
  const emailDisplay = document.getElementById("user-email");
  if(emailDisplay && email) emailDisplay.textContent = email;
};

// Update admin dashboard if bookings change
window.addEventListener('storage', (event) => {
  if (event.key === 'bookings' && document.body.classList.contains("admin-dashboard")) {
    renderAdminBookings();
  }
});


