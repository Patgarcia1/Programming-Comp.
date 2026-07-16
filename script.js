// 1. DATA STORAGE
let stops = [];

// 2. MAIN EXECUTION
window.onload = async function() {
    console.log("System Initializing...");
    
// Define the corners of Guelph (The "Invisible Box")
    var southWest = L.latLng(43.4500, -80.3500);
    var northEast = L.latLng(43.6500, -80.1000);
    var bounds = L.latLngBounds(southWest, northEast);

    // Initialize the Map with restrictions
    var map = L.map('map', {
        center: [43.5448, -80.2482], // Start in Downtown Guelph
        zoom: 13,                    // Start at this zoom level
        minZoom: 12,                 // User cannot zoom out further than this
        maxBounds: bounds,           // User cannot pan outside Guelph
        maxBoundsViscosity: 1.0      // Makes the edges feel "solid" if you try to drag past them
    });

    // Add the "Tile Layer" (The background map image)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    // Load the Data
    await loadData(map);
};

// 3. DATA LOADING & VISUALIZATION
async function loadData(map) {
    try {
        // Fetch the stops.csv file
        const response = await fetch('stops.csv');
        const text = await response.text();
        
        // Parse the CSV
        stops = parseCSV(text);
        
        console.log("Loaded " + stops.length + " stops.");
        document.getElementById('output').innerText = "Success! Loaded " + stops.length + " stops.";

        // PLOT THE DOTS
        // We loop through every stop and add a marker to the map
        for (let i = 0; i < stops.length; i++) {
            let stop = stops[i];
            
            // Check if valid coordinates exist
            if (stop.stop_lat && stop.stop_lon) {
                // Create a marker
                let marker = L.marker([stop.stop_lat, stop.stop_lon]).addTo(map);
                
                // Add a popup so you can click it to see the Name
                marker.bindPopup("<b>" + stop.stop_name + "</b><br>ID: " + stop.stop_id);
            }
        }

    } catch (error) {
        console.error("Error loading data:", error);
        document.getElementById('output').innerText = "Error: Could not load stops.csv. Did you paste the file into the folder?";
    }
}

// 4. CSV PARSER (Helper Function)
function parseCSV(csvText) {
    const lines = csvText.split('\n');
    const headers = lines[0].split(',').map(h => h.trim()); // Clean headers
    const result = [];

    for (let i = 1; i < lines.length; i++) {
        if (!lines[i].trim()) continue;
        
        const currentLine = lines[i].split(',');
        let obj = {};
        
        for (let j = 0; j < headers.length; j++) {
            obj[headers[j]] = currentLine[j] ? currentLine[j].trim() : "";
        }
        result.push(obj);
    }
    return result;
}