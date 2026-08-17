const API_URL = "http://127.0.0.1:8000/api";


// ============================
// GET ACCESS TOKEN
// ============================

function getToken() {
    return localStorage.getItem("access_token");
}


// ============================
// CHECK LOGIN
// ============================

function isLoggedIn() {
    return !!getToken();
}


// ============================
// LOGOUT
// ============================

function logout() {

    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user_id");
    localStorage.removeItem("user_role");

    window.location.href = "login.html";
}


// ============================
// COMMON API FUNCTION
// ============================

async function apiRequest(endpoint, method = "GET", data = null) {

    const options = {
        method: method,
        headers: {}
    };


    // Add JWT token if available

    const token = getToken();

    if (token) {

        options.headers["Authorization"] =
            "Bearer " + token;
    }


    // Send JSON data

    if (data !== null) {

        options.headers["Content-Type"] =
            "application/json";

        options.body =
            JSON.stringify(data);
    }


    console.log("API URL:", API_URL + endpoint);
    console.log("METHOD:", method);
    console.log("DATA:", data);


    const response = await fetch(
        API_URL + endpoint,
        options
    );


    let result = {};

    try {

        result = await response.json();

    } catch (error) {

        result = {};
    }


    console.log("STATUS:", response.status);
    console.log("RESPONSE:", result);


    // Unauthorized

    if (response.status === 401) {

        localStorage.removeItem("access_token");

        throw {
            detail: "Authentication required."
        };
    }


    // Other errors

    if (!response.ok) {

        throw result;
    }


    return result;
}