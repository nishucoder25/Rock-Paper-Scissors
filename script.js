let userscore = 0
let computerscore = 0

let choices = document.querySelectorAll(".choices img")

const userScoreSpan = document.getElementById("userscore")
const compScoreSpan = document.getElementById("compscore")
const msg = document.getElementById("msg")
const compHand = document.getElementById("compChoice")

let opt = ["rock" , "paper" , "scissors"]
let emo = ['🪨','📃','✂️']

const generatecomputerchoice = () => {
    const randomidx = Math.floor(Math.random()*3)
    return [opt[randomidx], emo[randomidx]]
}


const draw = (compchoice, compEmo) => {
    msg.textContent = `It's a draw`
    msg.classList.add("draw")
    msg.classList.remove("win","lose")
    // Show computer choice
    compHand.innerHTML = `Computer Hand: ${compchoice}${compEmo}`
}

const showwinner = (userwin, compchoice, compEmo) => {
    if(userwin){
        userscore++
        userScoreSpan.textContent = userscore
        console.log("you win")
        msg.innerText = "Congratulation You Won..!"
        msg.classList.add("win")
        msg.classList.remove("lose","draw")
    }else{
        computerscore++
        compScoreSpan.textContent = computerscore
        console.log("you lose")
        msg.innerText = "You lose...!"
        msg.classList.add("lose")
        msg.classList.remove("win","draw")
    }
    // Show computer choice
    compHand.innerHTML = `Computer Hand: ${compchoice}${compEmo}`
}

const playgame = (userchoice) => {
    const compchoice = generatecomputerchoice()
    if (userchoice === compchoice[0]){
        draw(compchoice[0], compchoice[1])
    }else{
        let userwin = true
        if(userchoice === "rock"){
            userwin = compchoice[0] === "paper" ? false : true
        } else if (userchoice === "paper"){
            userwin = compchoice[0] === "scissors" ? false : true
        }else{
            userwin = compchoice[0] === "rock" ? false : true
        }
        showwinner(userwin, compchoice[0], compchoice[1])
    }
}



choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id")
        playgame(userchoice)
    })
})