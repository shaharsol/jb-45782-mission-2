"use strict";
(async () => {

    const getData = async (url) => {
        try {
            const response = await fetch(url);


            if (!response.ok) {
                throw new Error(" Failed to load data (Status: " + response.status + ")");
            }


            const data = await response.json();
            console.log(" Data loaded");
            return data;


        } catch (error) {
            console.error(" Error:", error.message);
            return null;
        }
    };      //זה פונקציה שעשיתי לעצמי
    const allCountry = await getData("https://restcountries.com/v3.1/all?fields=name,population,currencies,region")

    const getTotals = allCountry => {
        const totalCountries = allCountry.length;
        const totalPeople = allCountry.reduce((cumulative, { population }) => cumulative + population, 0)
        const average = totalPeople / totalCountries
        return { totalCountries, totalPeople, average }
    }
    const generateTotalStat = ({ totalCountries, totalPeople, average }) =>
        `
        <p>Total countries result:   ${totalCountries}</p>
        <p>Total Countries Population:    ${totalPeople}</p>
        <p>Average Population:   ${average}</p>
        `


    const regionsCount = allCountry => Object.entries(
        allCountry.reduce((acc, { region }) => {
            acc[region] = (acc[region] || 0) + 1;
            return acc;
        }, {})
    );

    const generateRegionTable = allRegion => {
        const region = allRegion.map(([region, count]) => `
        <tr>
            <td>${region}</td>
            <td>${count}</td>
        </tr>
    `).join('');

        return `
        <table class="table table-striped">
            <thead>
                <tr>
                    <th>Region:</th>
                    <th>Number of countries</th>
                </tr>
            </thead>
            <tbody>
                ${region}
            </tbody>
        </table>
    `;
    };

    const searchCountries = inputCountry => {
        const countries = inputCountry.map(({ name, population }) =>
            `
        <tr>
                <td>${name.official}</td>
                <td>${population} people</td>
        </tr>
        `).join('')
        return `
            <table class="table table-striped">
        <thead>
            <tr>
                <th>Country Name:</th>
                <th>Number of citizens:</th>
            </tr>
        </thead>
        <tbody>
            ${countries}
        </tbody>
         </table>
        `

    }

    const currenciesStats = allCountry => Object.entries(
        allCountry.reduce((cumulative, { currencies }) => {
            const current = currencies || {};
            for (const code in current) {
                if (!cumulative[code]) cumulative[code] = { name: current[code].name, count: 0 };
                cumulative[code].count += 1;
            }
            return cumulative;
        }, {})
        // .sort((a, b) => b[1].count - a[1].count)
    ).sort((a, b) => b[1].count - a[1].count)

    const generateCurrenciesTable = allCurrencies => {
        const currency = allCurrencies.map(([code, info]) => `
    <tr>
      <td>${code}</td>
      <td>${info.name}</td>
      <td>${info.count}</td>
    </tr>
  `).join('');

        return `
    <table class="table table-striped">
      <thead>
        <tr>
          <th>abbreviation:</th>
          <th>Currency:</th>
          <th>Number of countries</th>
        </tr>
      </thead>
      <tbody>
        ${currency}
      </tbody>
    </table>
  `;
    };


    document.getElementById('search').addEventListener('click', async (event) => {
        event.preventDefault()
        const country = document.getElementById("country").value
        const infoCountry = await getData(`https://restcountries.com/v3.1/name/${country}?fields=name,population,currencies,region`)
        const searchCountriesToDom = searchCountries(infoCountry)
        document.getElementById('CountrySearch').innerHTML = searchCountriesToDom
        const totalStat = getTotals(infoCountry);
        const totalStatHTML = generateTotalStat(totalStat)
        document.getElementById('totalInformaiton').innerHTML = totalStatHTML
        const allRegion = regionsCount(infoCountry);
        const html = generateRegionTable(allRegion);
        document.getElementById("AllRegionsStat").innerHTML = html
        const currencies = currenciesStats(infoCountry)
        const tableHTMLCurrencies = generateCurrenciesTable(currencies)
        document.getElementById("currencies").innerHTML = tableHTMLCurrencies

    })


    document.getElementById("all").addEventListener("click", (event) => {
        event.preventDefault()
        const allRegion = regionsCount(allCountry);
        const html = generateRegionTable(allRegion);
        const totalStat = getTotals(allCountry);
        const totalStatHTML = generateTotalStat(totalStat)
        document.getElementById('totalInformaiton').innerHTML = totalStatHTML
        document.getElementById("AllRegionsStat").innerHTML = html
         const currencies = currenciesStats(allCountry)
        const tableHTMLCurrencies = generateCurrenciesTable(currencies)
        document.getElementById("currencies").innerHTML = tableHTMLCurrencies
    });

})()


