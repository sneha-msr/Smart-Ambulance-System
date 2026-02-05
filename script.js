let map, directionsService, directionsRenderer;

function initMap() {
    map = new google.maps.Map(document.getElementById("map"), {
        center: { lat: 11.0168, lng: 76.9558 }, // Example: Coimbatore
        zoom: 12,
    });

    directionsService = new google.maps.DirectionsService();
    directionsRenderer = new google.maps.DirectionsRenderer();
    directionsRenderer.setMap(map);
}

async function findRoute() {
    const location = document.getElementById("locationInput").value;

    const response = await fetch(`/best-hospital?location=${location}`);
    const data = await response.json();

    document.getElementById("info").innerHTML =
        `🏥 Hospital: ${data.hospital.name} <br>
         🚦 Condition: ${data.roadCondition}`;

    const request = {
        origin: location,
        destination: data.hospital.location,
        travelMode: 'DRIVING'
    };

    directionsService.route(request, function(result, status) {
        if (status === 'OK') {
            directionsRenderer.setDirections(result);
        }
    });
}