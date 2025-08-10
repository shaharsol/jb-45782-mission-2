"use strict";

(() => {
    const myForm = document.getElementById(`myForm`)
    const myInput = document.getElementById(`myInput`)
    const showAllCountries = document.getElementById(`showAllCountries`)
    const clearPage = document.getElementById(`clearPage`)

    const totalCountries = document.getElementById(`totalCountries`)
    const totalPopulation = document.getElementById(`totalPopulation`)
    const avgPopulation = document.getElementById(`avgPopulation`)

    const tBodyCountry = document.getElementById(`tBodyCountry`)
    const tBodyRegion = document.getElementById(`tBodyRegion`)
    const tBodyCurrency = document.getElementById(`tBodyCurrency`)

    clearPage.addEventListener(`click`, () => {
            totalCountries.textContent  = "Total countries result:"
            totalPopulation.textContent = "Total Countries Population:"
            avgPopulation.textContent   = "Average Population:"
            tBodyCountry.innerHTML = ""
            tBodyRegion.innerHTML  = ""
            tBodyCurrency.innerHTML = ""
            myForm.reset()
    })

    myForm.addEventListener(`submit`, async (event) => {
        event.preventDefault()
        try{
            const country = myInput.value.trim()
            const callToCountry = await fetch(`https://restcountries.com/v3.1/name/${country}?fields=name,population,currencies,region`).then(res => res.json())
            myForm.reset()

            tBodyCountry.innerHTML = callToCountry.map(({ name:{ common }, population }) => `
                    <tr>
                        <td>${common}</td>
                        <td class="text-end">${population}</td>
                    </tr>
                `).join(``)

            const totalCount = callToCountry.length
            const totalPop = callToCountry.reduce((acc, {population}) => acc + population ,0)
            const avgPop = Math.round(totalPop / totalCount)

            totalCountries.innerHTML = `Total countries result: ${totalCount}`
            totalPopulation.innerHTML = `Total Countries Population: ${totalPop}`
            avgPopulation.innerHTML = `Average Population: ${avgPop}`

            tBodyRegion.innerHTML = Object.entries(callToCountry.reduce((acc, {region}) => {
                const cloneAcc = {...acc}
                if(cloneAcc[region]) cloneAcc[region]++
                else cloneAcc[region] = 1

                return cloneAcc
            } ,{})).map(([region, count]) => 
                `
                    <tr>
                        <td>${region}</td>
                        <td class="text-end">${count}</td>
                    </tr>
                `
            ).join(``)

            tBodyCurrency.innerHTML = Object.entries(callToCountry.reduce((acc, {currencies}) => {
                const cloneAcc = {...acc}

                if(currencies) {
                    Object.entries(currencies).forEach(([currencyCode, {name}]) => {
                        if(cloneAcc[name]) cloneAcc[name]++
                        else cloneAcc[name] = 1
                    })
                }
                return cloneAcc
            } ,{})).map(([currency, count]) => 
                `<tr><td>${currency}</td><td class="text-end">${count}</td></tr>`
            ).join(``)
            
        }catch(err){
            console.log(err)
            alert(`Country not found!`)
        }
    })

    showAllCountries.addEventListener(`click`, async () => {
        try {
            const callToAllCountry = await fetch(`https://restcountries.com/v3.1/all?fields=name,population,currencies,region`).then(res => res.json())
            tBodyCountry.innerHTML = callToAllCountry.map(({ name:{ common }, population }) => `
                    <tr>
                        <td>${common}</td>
                        <td class="text-end">${population}</td>
                    </tr>
                `).join(``)

            const totalCount = callToAllCountry.length
            const totalPop = callToAllCountry.reduce((acc, {population}) => acc + population ,0)
            const avgPop = Math.round(totalPop / totalCount)

            totalCountries.innerHTML = `Total countries result: ${totalCount}`
            totalPopulation.innerHTML = `Total Countries Population: ${totalPop}`
            avgPopulation.innerHTML = `Average Population: ${avgPop}`

            tBodyRegion.innerHTML = Object.entries(callToAllCountry.reduce((acc, {region}) => {
                const cloneAcc = {...acc}
                if(cloneAcc[region]) cloneAcc[region]++
                else cloneAcc[region] = 1

                return cloneAcc
            } ,{})).map(([region, count]) => 
                `
                    <tr>
                        <td>${region}</td>
                        <td class="text-end">${count}</td>
                    </tr>
                `
            ).join(``)

            tBodyCurrency.innerHTML = Object.entries(callToAllCountry.reduce((acc, {currencies}) => {
                const cloneAcc = {...acc}

                if(currencies) {
                    Object.entries(currencies).forEach(([currencyCode, {name}]) => {
                        if(cloneAcc[name]) cloneAcc[name]++
                        else cloneAcc[name] = 1
                    })
                }
                return cloneAcc
            } ,{})).map(([currency, count]) => 
                `<tr><td>${currency}</td><td class="text-end">${count}</td></tr>`
            ).join(``)

        }catch(err){
            console.log(err)
            alert(`Server currently down`)
        }
    })

})()