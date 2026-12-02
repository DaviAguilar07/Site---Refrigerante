let list = document.querySelectorAll(".item")
let next = document.getElementById("next")
let prev = document.getElementById("prev")

//count = 3
//0, 1, 2
let count = list.length
let active = 0

next.onclick = () => {
    let activeold = document.querySelector(".active")
    activeold.classList.remove("active")

    active = active >= count - 1 ? 0 : active + 1 //O count é 3. E a contagem (active) vai de 0 a 2. 
    list[active].classList.add("active") //Vai atualizar a lista para tal posição do active.
}

prev.onclick = () => {
    let activeold = document.querySelector(".active")
    activeold.classList.remove('active')

    active = active <= 0 ? count - 1 : active - 1 
    list[active].classList.add("active")
}
