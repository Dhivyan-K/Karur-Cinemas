// ================= CONFIG =================
const SEAT_PRICE = 150;
const RAZORPAY_KEY = "rzp_test_us_SKBkU09NV3efAl"; // ⭐ Replace with your Razorpay Test Key

const seats = document.querySelectorAll(".seat:not(.seat1):not(.seat2)");

let selectedSeats = [];


// ================= SEAT CLICK =================
seats.forEach(seat => {
    seat.addEventListener("click", () => {

        if (seat.classList.contains("booked")) return;

        const seatNumber = seat.id;

        if (seat.classList.toggle("selected")) {
            selectedSeats.push(seatNumber);
            seat.style.background = "skyblue";
        } else {
            selectedSeats = selectedSeats.filter(s => s !== seatNumber);
            seat.style.background = "";
        }

        updateUI();
    });
});


// ================= UPDATE UI =================
function updateUI() {

    const count = selectedSeats.length;
    const amount = count * SEAT_PRICE;

    let priceBox = document.getElementById("priceBox");

    if (!priceBox) {

        priceBox = document.createElement("div");
        priceBox.id = "priceBox";

        priceBox.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #612269;
            color: white;
            padding: 10px 20px;
            border-radius: 10px;
            font-size: 18px;
            box-shadow: 0 0 10px rgba(0,0,0,0.5);
            z-index: 999;
        `;

        document.body.appendChild(priceBox);
    }

    if (count === 0) {
        priceBox.innerHTML = "Select seats to continue";
        return;
    }

    priceBox.innerHTML = `
        Seats: <b>${selectedSeats.join(", ")}</b> 
        | Total: <b>₹${amount}</b>

        <button id="payBtn" style="
        background:#e12cc7;
        color:white;
        margin-left:10px;
        padding:5px 12px;
        border:0;
        border-radius:5px;
        cursor:pointer;">
        Pay Now
        </button>
    `;

    document.getElementById("payBtn").onclick = startPayment;
}


// ================= RAZORPAY PAYMENT =================
function startPayment() {

    const total = selectedSeats.length * SEAT_PRICE;

    const options = {

        key: RAZORPAY_KEY,

        amount: total * 100, // paisa

        currency: "INR",

        name: "Karur-Cinemas",

        description: "Seat Booking Payment",

        handler: function (response) {

            alert("Payment Successful!\nPayment ID: " + response.razorpay_payment_id);

            confirmBooking();
        },

        prefill: {
            name: "",
            email: "user@email.com",
            contact: ""
        },

        theme: {
            color: "#612269"
        }

    };

    const rzp = new Razorpay(options);

    rzp.open();
}


// ================= CONFIRM BOOKING =================
function confirmBooking() {

    selectedSeats.forEach(seatId => {

        const seat = document.getElementById(seatId);

        if (seat) {

            seat.classList.remove("selected");

            seat.classList.add("booked");

            seat.style.background = "red";

            seat.style.cursor = "not-allowed";
        }
    });

    selectedSeats = [];

    updateUI();
}