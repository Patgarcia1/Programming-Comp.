# Programming-Comp.
## About  
Transit Map is a web application that helps users view bus stops, routes, and plan trips in Guelph. It combines a **Spring Boot backend** (serving GTFS CSV data) with a **Leaflet.js frontend** (interactive map). The goal is to make public transit data easy to explore and practical for trip planning.

---

## Features  

🗺️ **Interactive Map**  
- Leaflet.js map centered on Guelph.  
- Zoom and pan restrictions keep the view inside city limits.  
- OpenStreetMap tiles provide the background.  

📍 **Bus Stops Visualization**  
- Loads `stops.csv` from the backend.  
- Displays each stop as a marker with a popup showing name + ID.  
- Helps users quickly identify nearby stops.  

🚏 **Route Shapes**  
- Loads `shapes.csv` from the backend.  
- Groups and sorts shape points by sequence.  
- Draws blue polylines to represent bus routes.  

🚌 **Trip Planner**  
- User inputs a **start stop** and **destination stop**.  
- Application finds both stops and highlights them on the map.  
- Draws a red line between start and destination (basic visualization).  
- Future upgrade: integrate actual route logic from `shapes.csv`.  

⚙️ **Spring Boot Backend**  
- Serves CSV files (`stops.csv`, `shapes.csv`) via REST endpoints.  
- Runs locally on `http://localhost:8080`.  
- Provides a foundation for future JSON APIs.  

📊 **Data Parsing & Visualization**  
- Custom CSV parser in JavaScript.  
- Converts raw CSV into structured objects.  
- Processes shapes into ordered polylines for accurate route display.  

---

## 🗂️ Data Storage  
- `src/main/resources/stops.csv` → Bus stops data.  
- `src/main/resources/shapes.csv` → Route shapes data.  
- Backend serves these files to the frontend via endpoints.  

---

## Why Transit Map?  
- Makes public transit data **visual and engaging**.  
- Encourages sustainable travel by making bus routes easy to understand.  
- Empowers users to plan trips without guesswork.  

---
## References
[1] Pivotal Software, Inc., “Spring Boot,” Spring.io. Accessed: Nov. 16, 2025. [Online]. Available: https://spring.io/projects/spring-boot

[2] Leaflet, “Leaflet: An open-source JavaScript library for mobile-friendly interactive maps,” Leafletjs.com. Accessed: Nov. 16, 2025. [Online]. Available: https://leafletjs.com/

[3] The Apache Software Foundation, “Apache Maven Project,” Maven.apache.org. Accessed: Nov. 16, 2025. [Online]. Available: https://maven.apache.org/

[4] MobilityData, “General Transit Feed Specification (GTFS),” GTFS.org. Accessed: Nov. 16, 2025. [Online]. Available: https://gtfs.org/

[5] Google Developers, “GTFS Static Overview,” Google Developers. Accessed: Nov. 16, 2025. [Online]. Available: https://developers.google.com/transit/gtfs

[6] GitHub, "GitHub Copilot, " computer software, 2025. [Online]. Available: https://copilot.github.com
