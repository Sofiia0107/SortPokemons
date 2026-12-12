let url = "https://mdn.github.io/learning-area/javascript/oojs/json/superheroes.json"
let head = document.querySelector('header')
let main = document.querySelector('main')
fetch(url)
.then(async (response)=>{
    let data = await response.json()
    header(data)
    console.log(data)
    drawHero(data)
})
//  .catch(error, ()=> {
//     console.log(error)
// }) 

function header(jsonObj){
    let h1 = document.createElement("h1")
    h1.innerHTML = `${jsonObj['squadName']}`
    head.appendChild(h1)
}
function drawHero(jsonObj){
    main.innerHTML = ""
    let heroes = jsonObj['members']
    heroes.forEach((hero)=> {
        let article = `
            <article>
                <h2>${hero.name}</h2>
                <p>Secret identity: ${hero.secretIdentity}</p>
            </article>
        `
        main.innerHTML += article
    })
}