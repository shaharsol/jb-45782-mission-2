"use strict";

(async () => {
  const getData = async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch: ${response.status}`);
    return response.json();
  };

  const processAndRender = async (url) => {

      const data = await getData(url);

      const totalCountries = data.length;
      const totalPopulation = data.reduce((sum, c) => sum + (c.population || 0), 0);
      const avgPopulation = totalCountries > 0
        ? Math.round(totalPopulation / totalCountries)
        : 0;

      const table1Rows = data.map(c => `
        <tr>
          <td>${c.name?.common || "N/A"}</td>
          <td>${(c.population || 0).toLocaleString()}</td>
        </tr>
      `).join("");

      const countryTable = `
        <h3>Country Populations</h3>
        <table border="1" cellpadding="5">
          <thead><tr><th>Country</th><th>Population</th></tr></thead>
          <tbody>${table1Rows}</tbody>
        </table>
      `;

      const continentCount = {};
      data.forEach(c => {
        const regions = c.region ? [c.region] : ["Unknown"];
        regions.forEach(region => {
          continentCount[region] = (continentCount[region] || 0) + 1;
        });
      });

      const table2Rows = Object.entries(continentCount).map(([region, count]) => `
        <tr>
          <td>${region}</td>
          <td>${count}</td>
        </tr>
      `).join("");

      const continentTable = `
        <h3>Continents Overview</h3>
        <table border="1" cellpadding="5">
          <thead><tr><th>Continent</th><th>Country Count</th></tr></thead>
          <tbody>${table2Rows}</tbody>
        </table>
      `;


      const summary = `
        <div><strong>Total countries:</strong> ${totalCountries}</div>
        <div><strong>Total population:</strong> ${totalPopulation.toLocaleString()}</div>
        <div><strong>Average population:</strong> ${avgPopulation.toLocaleString()}</div>
      `;

      document.getElementById('info').innerHTML = `
        ${summary}
        ${countryTable}
        ${continentTable}
      `;
  };


  document.getElementById('search').addEventListener('click', () => {
    event.preventDefault()
    const query = document.getElementById('input').value.trim();
    if (!query) return document.getElementById('info').innerHTML = `<div>Please enter a search term.</div>`;
    processAndRender(`https://restcountries.com/v3.1/name/${query}`);
  });

  document.getElementById('loadAll').addEventListener('click', () => {
    event.preventDefault()
    processAndRender(`https://restcountries.com/v3.1/all?fields=name,population,region`);
  });

})();
