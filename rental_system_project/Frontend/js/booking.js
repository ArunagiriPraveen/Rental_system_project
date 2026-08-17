let selectedItemId =
    localStorage.getItem(
        "selected_item"
    );


document.addEventListener(
    "DOMContentLoaded",
    async function() {

        if (!selectedItemId) {

            alert(
                "No item selected."
            );

            window.location.href =
                "items.html";

            return;
        }


        await loadSelectedItem();


        setMinimumDate();
    }
);


async function loadSelectedItem() {

    const itemDetails =
        document.getElementById(
            "itemDetails"
        );


    try {

        const item =
            await apiRequest(
                `/items/${selectedItemId}/`
            );


        itemDetails.innerHTML = `

            <h3>
                ${item.name}
            </h3>

            <p>
                ${item.description}
            </p>

            <strong>
                ₹${item.price_per_day}
                / day
            </strong>

        `;

    }
    catch(error) {

        console.error(error);

        itemDetails.textContent =
            "Unable to load item.";
    }
}


function setMinimumDate() {

    const today =
        new Date()
        .toISOString()
        .split("T")[0];


    document.getElementById(
        "startDate"
    ).min = today;


    document.getElementById(
        "endDate"
    ).min = today;
}


const bookingForm =
    document.getElementById(
        "bookingForm"
    );


if (bookingForm) {

    bookingForm.addEventListener(
        "submit",
        async function(event) {

            event.preventDefault();


            const startDate =
                document.getElementById(
                    "startDate"
                ).value;


            const endDate =
                document.getElementById(
                    "endDate"
                ).value;


            const errorBox =
                document.getElementById(
                    "bookingError"
                );


            const successBox =
                document.getElementById(
                    "bookingSuccess"
                );


            errorBox.classList.add(
                "hidden"
            );


            successBox.classList.add(
                "hidden"
            );


            if (endDate <= startDate) {

                errorBox.textContent =
                    "End date must be after start date.";

                errorBox.classList.remove(
                    "hidden"
                );

                return;
            }


            try {

                const result =
                    await apiRequest(
                        "/bookings/",
                        "POST",
                        {
                            item:
                                Number(
                                    selectedItemId
                                ),

                            start_date:
                                startDate,

                            end_date:
                                endDate
                        }
                    );


                console.log(
                    "Booking created:",
                    result
                );


                successBox.textContent =
                    "Booking created successfully!";

                successBox.classList.remove(
                    "hidden"
                );


                bookingForm.reset();

            }
            catch(error) {

                console.error(
                    "Booking error:",
                    error
                );


                let message =
                    "Unable to create booking.";


                if (error.detail) {

                    message =
                        error.detail;
                }

                else if (
                    error.non_field_errors
                ) {

                    message =
                        error.non_field_errors.join(
                            " "
                        );
                }


                errorBox.textContent =
                    message;


                errorBox.classList.remove(
                    "hidden"
                );
            }

        }
    );
}