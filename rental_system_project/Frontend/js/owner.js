document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadOwnerBookings();

    }
);



// ============================
// LOAD BOOKINGS
// ============================

async function loadOwnerBookings() {

    const table =
        document.getElementById("bookingsTable");

    const loading =
        document.getElementById("ownerLoading");

    const noBookings =
        document.getElementById("noBookings");

    const errorBox =
        document.getElementById("ownerError");


    try {

        const bookings =
            await apiRequest("/bookings/");


        loading.classList.add("hidden");


        /*
            The backend returns bookings belonging
            to the logged-in user.

            For owner page, we display only
            pending bookings.
        */

        const pendingBookings =
            bookings.filter(
                booking =>
                    booking.status === "pending"
            );


        if (pendingBookings.length === 0) {

            noBookings.classList.remove(
                "hidden"
            );

            return;
        }


        noBookings.classList.add(
            "hidden"
        );


        table.innerHTML = "";


        pendingBookings.forEach(
            function (booking) {

                const row =
                    document.createElement("tr");


                row.innerHTML = `

                    <td>
                        Item #${booking.item}
                    </td>

                    <td>
                        Renter #${booking.renter}
                    </td>

                    <td>
                        ${booking.start_date}
                    </td>

                    <td>
                        ${booking.end_date}
                    </td>

                    <td>
                        ₹${booking.total_price}
                    </td>

                    <td>
                        <span>
                            ${booking.status}
                        </span>
                    </td>

                    <td>

                        <button
                            class="approve-btn"
                            onclick="approveBooking(
                                ${booking.id}
                            )"
                        >
                            Approve
                        </button>

                        <button
                            class="reject-btn"
                            onclick="rejectBooking(
                                ${booking.id}
                            )"
                        >
                            Reject
                        </button>

                    </td>
                `;


                table.appendChild(row);

            }
        );

    }
    catch (error) {

        console.log(error);

        loading.classList.add(
            "hidden"
        );


        errorBox.textContent =
            "Unable to load bookings.";

        errorBox.classList.remove(
            "hidden"
        );
    }
}



// ============================
// APPROVE BOOKING
// ============================

async function approveBooking(id) {

    const confirmed =
        confirm(
            "Are you sure you want to approve this booking?"
        );


    if (!confirmed) {
        return;
    }


    try {

        await apiRequest(
            `/bookings/${id}/approve/`,
            "PATCH"
        );


        showOwnerSuccess(
            "Booking approved successfully."
        );


        loadOwnerBookings();

    }
    catch (error) {

        console.log(error);

        showOwnerError(
            getErrorMessage(error)
        );
    }
}



// ============================
// REJECT BOOKING
// ============================

async function rejectBooking(id) {

    const confirmed =
        confirm(
            "Are you sure you want to reject this booking?"
        );


    if (!confirmed) {
        return;
    }


    try {

        await apiRequest(
            `/bookings/${id}/reject/`,
            "PATCH"
        );


        showOwnerSuccess(
            "Booking rejected successfully."
        );


        loadOwnerBookings();

    }
    catch (error) {

        console.log(error);

        showOwnerError(
            getErrorMessage(error)
        );
    }
}



// ============================
// SUCCESS
// ============================

function showOwnerSuccess(message) {

    const box =
        document.getElementById(
            "ownerSuccess"
        );


    box.textContent =
        "✓ " + message;


    box.classList.remove(
        "hidden"
    );


    setTimeout(function () {

        box.classList.add(
            "hidden"
        );

    }, 3000);
}



// ============================
// ERROR
// ============================

function showOwnerError(message) {

    const box =
        document.getElementById(
            "ownerError"
        );


    box.textContent =
        "❌ " + message;


    box.classList.remove(
        "hidden"
    );
}



// ============================
// GET ERROR MESSAGE
// ============================

function getErrorMessage(error) {

    if (error.detail) {
        return error.detail;
    }

    if (error.non_field_errors) {
        return error.non_field_errors.join(" ");
    }

    return "Something went wrong.";
}