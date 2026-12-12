let url = "https://raw.githubusercontent.com/olhaTeacher/WebMiddle-Cyberween/refs/heads/main/task.json"
let head = document.querySelector('header')
let main = document.querySelector('.main')

fetch(url)
.then(async (response)=>{
    let data = await response.json()
    header(data)
    console.log(data)
    drawCharacter(data)
})

function header(jsonObj){
    let h1 = document.createElement("h1")
    h1.innerHTML = `${jsonObj['event']}`
    head.appendChild(h1)
}

function drawCharacter(jsonObj){
    main.innerHTML = ""
    let characters = jsonObj['guests']
    characters.forEach((character)=> {
        let article = `
            <article>
                <h2>${character.name}</h2>
                <p>About: ${character.about}</p>
                <img src="${character.photo_url}">
            </article>
        `
        main.innerHTML += article
    })
}