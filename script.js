// --- 1. Define the Keyword Arrays (The Core Engineering Content) ---
const mechanisms = [
    "Design and optimize a **compliant mechanism**",
    "Model a **five-axis robotic arm linkage**",
    "Develop a control system for a **pneumatic actuation system**",
    "Analyze the heat transfer within a **microchannel cooling block**",
    "Create a novel **vibration energy harvesting device**",
    "Simulate the performance of a **Continuously Variable Transmission (CVT)**"
];

const applications = [
    "for **high-altitude atmospheric sampling** equipment",
    "to improve safety in **underground mining ventilation**",
    "for a new generation of **wearable medical devices**",
    "to regulate flow in a **micro-fluidic pump array**",
    "for enhancing the efficiency of **tidal energy turbines**",
    "to assist in automated prosthetic limb power"
];

const constraints = [
    "that must withstand a **simulated 5-million cycle fatigue test**.",
    "using **additive manufacturing (3D printing)** as the sole production method.",
    "where the final design must exhibit **laminar flow** characteristics.",
    "and perform a **transient dynamic analysis (TDA)** on the key components.",
    "with a **maximum deflection limit** of 0.5 mm under load.",
    "and limit the total component count to **less than 10 COTS parts**."
];

// --- 2. Random Selection Function ---
function getRandomElement(arr) {
    // Generates a random integer index
    return arr[Math.floor(Math.random() * arr.length)];
}

// --- 3. Main Prompt Generation Function ---
function generatePrompt() {
    // Select random parts
    const partA = getRandomElement(mechanisms);
    const partB = getRandomElement(applications);
    const partC = getRandomElement(constraints);

    // Combine them smoothly
    const finalPrompt = partA + " " + partB + " " + partC;

    // Display the result
    document.getElementById('prompt-display').innerHTML = finalPrompt;
}

// --- 4. Initial Load Command ---
window.onload = generatePrompt;