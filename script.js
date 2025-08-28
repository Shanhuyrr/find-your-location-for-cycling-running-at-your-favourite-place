'use strict';

const form = document.querySelector('.form');
const inputType = document.querySelector('.form__input--type');
const inputDistance = document.querySelector('.form__input--distance');
const inputDuration = document.querySelector('.form__input--duration');
const inputCadence = document.querySelector('.form__input--cadence');
const inputElevation = document.querySelector('.form__input--elevation');

let map, mapEvent;

if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        function(position) {
            const { latitude, longitude } = position.coords;
            const coords = [latitude, longitude];

            map = L.map('map').setView(coords, 13);
            console.log('map');

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            }).addTo(map);

            map.on('click', function(mapE) {
                mapEvent = mapE;
                form.classList.remove('hidden');
                inputDistance.focus();
            });
        },
        function() {
            alert('Could not get your position');
        }
    );
}

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const type = inputType.value;
    const distance = +inputDistance.value;
    const duration = +inputDuration.value;
    const { lat, lng } = mapEvent.latlng;

    if (!Number.isFinite(distance) || !Number.isFinite(duration) || distance <= 0 || duration <= 0) {
        return alert('Inputs have to be positive numbers!');
    }

    // Estimate time by assumed speeds
    const speed = type === 'running' ? 10 : 20; // km/h
    const timeHours = distance / speed;
    const totalMinutes = Math.round(timeHours * 60);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    const timeStr = hours ? `${hours}h ${minutes}min` : `${minutes}min`;

    L.marker([lat, lng])
        .addTo(map)
        .bindPopup(
            L.popup({
                maxWidth: 250,
                minWidth: 100,
                autoClose: false,
                closeOnClick: false,
                className: `${type}-popup`,
            })
        )
        .setPopupContent(
            `${type === 'running' ? '🏃‍♂️' : '🚴‍♀️'} ${capitalize(type)} – ${distance} km in ${timeStr}`
        )
        .openPopup();

    inputDistance.value = inputDuration.value = inputCadence.value = inputElevation.value = '';
    form.classList.add('hidden');
});

inputType.addEventListener('change', function() {
    inputElevation.closest('.form__row').classList.toggle('hidden');
    inputCadence.closest('.form__row').classList.toggle('hidden');
});

function capitalize(str) {
    return str[0].toUpperCase() + str.slice(1);
}
console.log('FirstName');