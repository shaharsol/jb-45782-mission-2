"use strict";
(async()=>{
    try{
       
         const getData = url => fetch(url).then(response => response.json())

    const fetchCountries = async () => {
        const countries = await getData('https://restcountries.com/v3.1/all?fields=name,population,currencies,region')
        return countries
    }

    const fetchSingleCountry= async (name) => {
        const countries = await getData(`https://restcountries.com/v3.1/name/${name}`)
        return countries
    }

    const getNumOfCountries= countries=> countries.length;

    const getNumOfPopulation= countries=> countries.reduce((cumulative , {population})=>cumulative+=population, 0)
    
    const getPopulationAverage= (numOfCountries, numOfPopulation)=> numOfPopulation/numOfCountries;
    
    const generatePopulationHTML= countries=>
        countries.filter(country => country.name?.official && country.population)
        .map(({ name: { official }, population })=>`<tr>
        <td>${official}</td>
        <td>${population}</td>
        </tr>`).join("");
    
    const generateRegionHTML= countries=>
         countries.reduce((cumulative, {region})=>{
            const current= cumulative;
            const currentRegion = current.find(({ thisRegion }) => thisRegion === region)
           
            if (!currentRegion){
                
                current.push({
                thisRegion: region,
                count: 1
            })
            } 
            else currentRegion.count += 1
            return current
        }, [])
         .map(({thisRegion, count})=>`<tr>
         <td>${thisRegion}</td>
         <td>${count}</td>
         </tr>
         `)
         .join("");
    


    const generateCurrencies= countries=>  countries.reduce((cumulative, {currencies})=>{
            const current= cumulative;
            
            for (const key in currencies) {

                console.log(key)
                 const currentCurrency = current.find(({ thisCurrency }) => thisCurrency === key)
           
            if (!currentCurrency){
                
                current.push({
                thisCurrency: key,
                count: 1
            })
            } 
            else currentCurrency.count += 1
            }
           
            return current
        }, [])
         .map(({thisCurrency, count})=>`<tr>
         <td>${thisCurrency}</td>
         
         <td>${count}</td>
         </tr>
         `)
         .join("");
    


    const renderToHTML= (html, target )=>{
        document.getElementById(target).innerHTML= html;
    }

    const calcStats= countries=>{ const numOfCountries= getNumOfCountries(countries);
        renderToHTML(numOfCountries, "countries-num")
         const numOfPopulation= getNumOfPopulation(countries);
         renderToHTML(numOfPopulation, "population-num")
        const populationAverage= getPopulationAverage(numOfCountries, numOfPopulation);
        renderToHTML(populationAverage, "population-average")
        const populationTableHTML= generatePopulationHTML(countries);  
        renderToHTML(populationTableHTML, "population-table");
        const regionTableHTML= generateRegionHTML(countries);
        renderToHTML(regionTableHTML, "region-table")
        const currenciesTableHTML= generateCurrencies(countries);
        renderToHTML(currenciesTableHTML, "currencies-table")
}
    const showAllCountries= async e=> {
        e.preventDefault();
        const countries= await fetchCountries();
       calcStats(countries);

    }

    const showCountryData = async e=>{
        e.preventDefault();

        const countries=await fetchSingleCountry(document.getElementById("name-input").value)    
        document.getElementById("name-input").value="";
        calcStats(countries)
    }

    document.getElementById("all-countries").addEventListener(('click'), showAllCountries);
    document.getElementById("search-country").addEventListener(('click'), showCountryData);
        
    }
    catch(err){

        console.log(`there was an error ${err}`)
    }
})()