// API base URL
const API_URL = "https://http.cat/";

// Get HTML elements
const statusCodeInput = document.getElementById("statusCode");
const searchButton = document.getElementById("searchButton");
const message = document.getElementById("message");
const resultSection = document.getElementById("resultSection");
const resultTitle = document.getElementById("resultTitle");
const catImage = document.getElementById("catImage");

// Store the previous image URL
let previousImageURL = null;

// Fetch cat image from API
async function fetchCatImage() {

    // Get entered status code
    const statusCode = statusCodeInput.value.trim();

    // Validate input
    if (!statusCode) {
        message.textContent = "Please enter a status code.";
        resultSection.hidden = true;
        return;
    }

    // Check valid status code range
    const code = Number(statusCode);

    if (!Number.isInteger(code) || code < 100 || code > 599) {
        message.textContent = "Enter a valid HTTP status code (100-599).";
        resultSection.hidden = true;
        return;
    }

    try {

        // Show loading message
        message.textContent = "Loading cat image...";
        resultSection.hidden = true;
        searchButton.disabled = true;

        // Create API endpoint
        const apiEndpoint = `${API_URL}${code}`;

        // Fetch data from API
        const response = await fetch(apiEndpoint);

        // Check API response
        if (!response.ok) {
            throw new Error("Cat image not found for this status code.");
        }

        // Convert response into image data
        const imageBlob = await response.blob();

        // Create image URL
        const imageURL = URL.createObjectURL(imageBlob);

        // Remove previous image URL
        if (previousImageURL) {
            URL.revokeObjectURL(previousImageURL);
        }

        previousImageURL = imageURL;

        // Display image
        catImage.src = imageURL;
        catImage.alt = `HTTP status code ${code} cat`;

        // Display status code
        resultTitle.textContent = `HTTP Status Code: ${code}`;

        resultSection.hidden = false;
        message.textContent = "";

    } 

    catch (error) {

        // Handle API errors
        message.textContent = error.message;
        resultSection.hidden = true;

        console.error("API Error:", error);

    }
    
    finally {

        // Enable search button
        searchButton.disabled = false;
    }
}

// Add click event to search button
searchButton.addEventListener("click", fetchCatImage);

// Allow Enter key to search
statusCodeInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        fetchCatImage();
    }
});