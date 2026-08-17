document.addEventListener(
    "DOMContentLoaded",
    function() {

        loadItems();

    }
);


async function loadItems() {

    const container =
        document.getElementById(
            "itemsContainer"
        );

    const loading =
        document.getElementById(
            "loading"
        );

    const errorBox =
        document.getElementById(
            "itemsError"
        );


    try {

        const items =
            await apiRequest(
                "/items/"
            );


        loading.classList.add(
            "hidden"
        );


        if (!items || items.length === 0) {

            container.innerHTML = `
                <div class="no-data">
                    No items available.
                </div>
            `;

            return;
        }


        container.innerHTML = "";


        items.forEach(
            function(item) {

                const card =
                    document.createElement(
                        "div"
                    );


                card.className =
                    "item-card";


                const isAvailable =
                    item.availability_status ===
                    "AVAILABLE";


                card.innerHTML = `

                    <div class="item-content">

                        <h3>
                            ${item.name}
                        </h3>

                        <p class="item-description">
                            ${item.description}
                        </p>

                        <div class="item-price">
                            ₹${item.price_per_day}
                            / day
                        </div>

                        <p>
                            Status:
                            ${
                                isAvailable
                                ? "Available"
                                : "Not Available"
                            }
                        </p>

                        ${
                            isAvailable
                            ?
                            `
                            <button
                                class="btn primary-btn"
                                onclick="bookItem(${item.id})"
                            >
                                Book Now
                            </button>
                            `
                            :
                            `
                            <button
                                class="btn"
                                disabled
                            >
                                Not Available
                            </button>
                            `
                        }

                    </div>

                `;


                container.appendChild(
                    card
                );

            }
        );

    }
    catch(error) {

        console.error(
            "Items error:",
            error
        );


        loading.classList.add(
            "hidden"
        );


        errorBox.textContent =
            "Unable to load items.";

        errorBox.classList.remove(
            "hidden"
        );
    }
}


function bookItem(itemId) {

    if (!isLoggedIn()) {

        alert(
            "Please login before booking."
        );

        window.location.href =
            "login.html";

        return;
    }


    localStorage.setItem(
        "selected_item",
        itemId
    );


    window.location.href =
        "booking.html";
}