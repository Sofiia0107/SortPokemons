let url = 'https://pokeapi.co/api/v2/pokemon/'
let resultElement = document.getElementById("result")
let searchElement = document.getElementById("search")
let submit = document.getElementById("submit")

document.body.addEventListener('keydown', (event)=>{
    if (event.key === 'Enter') {
        search(searchElement.value)
    }
})
submit.addEventListener('click', (event)=> {
    search(searchElement.value)
})

function search(pockemonName){
    fetch(url+pockemonName.toLowerCase())
    .then(async (responce)=> {
        let data = await responce.json()
        console.log(data)
        drawPokemon(data)
    })
}

function drawPokemon(pokemon) {
    resultElement.innerHTML = ""
    let pokemonElement = document.createElement("div")
    pokemonElement.classList.add("pokemon")
    pokemonElement.innerHTML = `
        <p>id: ${pokemon.id}</p>
        <hr>
        <h1>${pokemon.name}</h1>
        <img src="${pokemon.sprites.front_default}">
    `
    let typeList = document.createElement("ul")
    populateList(pokemon.types, typeList)
    pokemonElement.appendChild(typeList)
    resultElement.appendChild(pokemonElement)
}

function populateList(types, ul){
    types.forEach((type)=> {
        let typeItem = document.createElement('li')
        typeItem.innerText = type.type.name
        ul.appendChild(typeItem)
    })
}