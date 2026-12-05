export async function loadPlaces() {
    const response = await fetch("data/places.json");
    const data = await response.json();
    return data;
}