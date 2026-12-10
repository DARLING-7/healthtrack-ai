
// =====================================
// 1. GET HTML ELEMENTS
// =====================================

const symptomSearch = document.getElementById("symptom-search");
const symptomList = document.getElementById("symptom-list");
const symptomCount = document.getElementById("symptom-count");

const clearButton = document.getElementById("clear-button");
const predictButton = document.getElementById("predict-button");

const resultsContainer = document.getElementById("results-container");


// =====================================
// 2. GET SELECTED SYMPTOMS
// =====================================

function getSelectedSymptoms() {

    const selectedCheckboxes = document.querySelectorAll(
        ".symptom-checkbox:checked"
    );

    return Array.from(selectedCheckboxes).map(
        checkbox => checkbox.value
    );
}


// =====================================
// 3. UPDATE SYMPTOM COUNTER
// =====================================

function updateSymptomCount() {

    const selectedSymptoms = getSelectedSymptoms();

    symptomCount.textContent = selectedSymptoms.length;
}


// =====================================
// 4. SEARCH SYMPTOMS
// =====================================

symptomSearch.addEventListener("input", function () {

    const searchValue = this.value.toLowerCase();

    const symptomItems = document.querySelectorAll(".symptom-item");

    symptomItems.forEach(item => {

        const symptomName = item.querySelector("span")
            .textContent.toLowerCase();

        if (symptomName.includes(searchValue)) {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }

    });

});


// =====================================
// 5. SYMPTOM SELECTION
// =====================================

symptomList.addEventListener("change", function (event) {

    if (event.target.classList.contains("symptom-checkbox")) {

        updateSymptomCount();

    }

});


// =====================================
// 6. CLEAR SELECTED SYMPTOMS
// =====================================

clearButton.addEventListener("click", function () {

    const checkboxes = document.querySelectorAll(
        ".symptom-checkbox"
    );

    checkboxes.forEach(checkbox => {
        checkbox.checked = false;
    });

    symptomSearch.value = "";

    document.querySelectorAll(".symptom-item").forEach(item => {
        item.style.display = "flex";
    });

    updateSymptomCount();

    resultsContainer.innerHTML = `
        <div class="empty-result">
            <div class="result-icon">✚</div>
            <h3>Your results will appear here</h3>
            <p>Select symptoms and analyze them to begin.</p>
        </div>
    `;

});


// =====================================
// 7. DISPLAY ERROR MESSAGE
// =====================================

function showError(message) {

    resultsContainer.innerHTML = `
        <div class="empty-result">
            <h3>Unable to complete analysis</h3>
            <p>${message}</p>
        </div>
    `;

    document.getElementById("results-section")
        .scrollIntoView({ behavior: "smooth" });
}


// =====================================
// 8. DISPLAY PREDICTION RESULTS
// =====================================

function displayResults(data) {

    let html = "";

    data.predictions.forEach((prediction, index) => {

        html += `
            <div class="prediction-card">

                <h3>
                    ${index + 1}. ${prediction.disease.replaceAll("_", " ")}
                </h3>

                <p>
                    Model probability:
                    <strong>${prediction.confidence.toFixed(2)}%</strong>
                </p>

                <div class="confidence-bar">

                    <div
                        class="confidence-fill"
                        style="width: ${Math.min(
                            100,
                            Math.max(0, prediction.confidence)
                        )}%"
                    ></div>

                </div>

            </div>
        `;

    });

    html += `
        <div class="disclaimer">
            <strong>Important:</strong>
            ${data.disclaimer}
        </div>
    `;

    resultsContainer.innerHTML = html;

    document.getElementById("results-section")
        .scrollIntoView({ behavior: "smooth" });

}


// =====================================
// 9. SEND SYMPTOMS TO FLASK
// =====================================

predictButton.addEventListener("click", async function () {

    const selectedSymptoms = getSelectedSymptoms();

    // Check empty selection
    if (selectedSymptoms.length === 0) {

        showError("Please enter at least one symptom");

        return;
    }

    // Disable button during prediction
    predictButton.disabled = true;
    predictButton.textContent = "Analyzing...";

    resultsContainer.innerHTML = `
        <div class="empty-result">
            <h3>Analyzing your selected symptoms...</h3>
            <p>Please wait while the model processes the input.</p>
        </div>
    `;

    try {

        const response = await fetch("/predict", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                symptoms: selectedSymptoms
            })

        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(
                data.error || "Unable to predict conditions at this time"
            );

        }

        displayResults(data);

    } catch (error) {

        showError(error.message);

    } finally {

        predictButton.disabled = false;
        predictButton.textContent = "Analyze Symptoms →";

    }

});


// =====================================
// 10. INITIALIZE PAGE
// =====================================

updateSymptomCount();

console.log("HealthTrack AI JavaScript loaded successfully!");
