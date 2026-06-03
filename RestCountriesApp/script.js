let html = ``;
let container = document.getElementById('countries');

async function loadCountries() {
    const url = "https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region,area,languages,currencies,timezones";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const countries = await response.json();

        countries.forEach(country => {
            html += `
            <div class="country-card">
                <h2>${country.name.common}</h2>
            </div>
        `;
        })

        container.innerHTML = html;

        console.log(countries);
    } catch (error) {
        console.error(error.message);
    }
}

loadCountries();