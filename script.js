// Define city to area mapping
const areaOptions = {
  "Nairobi": ["Westlands", "Kilimani", "Kasarani", "Lang'ata"],
  "Mombasa": ["Nyali", "Likoni", "Kisauni", "Changamwe"],
  "Kisumu": ["Milimani", "Nyalenda", "Mamboleo", "Migosi"]
};

const citySelect = document.getElementById("city");
const areaSelect = document.getElementById("area");

// Populate cities
window.onload = function () {
  Object.keys(areaOptions).forEach(city => {
    const option = document.createElement("option");
    option.value = city;
    option.textContent = city;
    citySelect.appendChild(option);
  });
};

// Populate neighbourhoods when a city is selected
citySelect.addEventListener("change", function () {
  const selectedCity = this.value;
  areaSelect.innerHTML = ""; // clear existing

  if (areaOptions[selectedCity]) {
    areaOptions[selectedCity].forEach(area => {
      const option = document.createElement("option");
      option.value = area;
      option.textContent = area;
      areaSelect.appendChild(option);
    });
  } else {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "Select Neighbourhood First";
    areaSelect.appendChild(option);
  }
});

// Form submission
document.getElementById("searchForm").addEventListener("submit", function (e) {
    e.preventDefault();
  
    const city = citySelect.value;
    const area = areaSelect.value;
    const size = this.size.value;
    const type = this.type.value;
  
    fetch(`search.php?city=${city}&area=${area}&size=${size}&type=${type}`)
      .then(response => response.json())
      .then(data => {
        const resultsDiv = document.getElementById("results");
        resultsDiv.innerHTML = "";
  
        if (data.length === 0) {
          resultsDiv.innerHTML = "<p>No matching properties found.</p>";
          return;
        }
  
        data.forEach(house => {
          const houseCard = `
            <div class="house-card">
              <img src="uploads/${house.image}" alt="House Image">
              <h3>${house.size} in ${house.area}, ${house.city} - ${house.purpose}</h3>
              <p><strong>Cost:</strong> KES ${house.cost}</p>
              <p>${house.description}</p>
              <p><strong>Contact:</strong> ${house.contact_name} (${house.contact_phone}, ${house.contact_email})</p>
            </div>
          `;
          resultsDiv.innerHTML += houseCard;
        });
      })
      .catch(error => {
        document.getElementById("results").innerHTML = "<p>Error fetching results.</p>";
        console.error("Error:", error);
      });
  });
  