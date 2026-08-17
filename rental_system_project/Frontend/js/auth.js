const registerForm =
    document.getElementById("registerForm");


if (registerForm) {

    registerForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();


            // ============================
            // GET FORM VALUES
            // ============================

            const username =
                document.getElementById("username")
                .value
                .trim();


            const email =
                document.getElementById("email")
                .value
                .trim();


            const phone =
                document.getElementById("phone")
                .value
                .trim();


            const role =
                document.getElementById("role")
                .value;


            const password =
                document.getElementById("password")
                .value;


            const errorBox =
                document.getElementById("registerError");


            const successBox =
                document.getElementById("registerSuccess");


            errorBox.classList.add("hidden");

            successBox.classList.add("hidden");


            // ============================
            // VALIDATION
            // ============================

            if (!username) {

                errorBox.textContent =
                    "Username is required.";

                errorBox.classList.remove("hidden");

                return;
            }


            if (!email) {

                errorBox.textContent =
                    "Email is required.";

                errorBox.classList.remove("hidden");

                return;
            }


            if (!password) {

                errorBox.textContent =
                    "Password is required.";

                errorBox.classList.remove("hidden");

                return;
            }


            if (!role) {

                errorBox.textContent =
                    "Please select account type.";

                errorBox.classList.remove("hidden");

                return;
            }


            // ============================
            // SEND DATA TO DJANGO
            // ============================

            try {

                const response =
                    await apiRequest(
                        "/users/register/",
                        "POST",
                        {
                            username: username,
                            email: email,
                            password: password,
                            phone: phone,
                            role: role
                        }
                    );


                console.log(
                    "Registration response:",
                    response
                );


                // ============================
                // SUCCESS
                // ============================

                successBox.textContent =
                    "Registration successful!";

                successBox.classList.remove(
                    "hidden"
                );


                registerForm.reset();


                setTimeout(function () {

                    window.location.href =
                        "login.html";

                }, 1500);


            }
            catch (error) {

                console.log(
                    "Registration error:",
                    error
                );


                let message =
                    "Registration failed.";


                if (error.username) {

                    message =
                        error.username.join(" ");
                }

                else if (error.email) {

                    message =
                        error.email.join(" ");
                }

                else if (error.password) {

                    message =
                        error.password.join(" ");
                }

                else if (error.role) {

                    message =
                        error.role.join(" ");
                }

                else if (error.phone) {

                    message =
                        error.phone.join(" ");
                }

                else if (error.detail) {

                    message =
                        error.detail;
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