console.log('Rock Paper Scissors Game')

let humanScore = 0
let computerScore = 0

function getComputerChoice(){
    let randomIndex = Math.floor(Math.random() * 3)
    let randomChoice;

    if(randomIndex === 0){
        randomChoice = 'rock'
    }else if(randomIndex === 1){
        randomChoice = 'paper'
    }else{
        randomChoice = 'scissors'
    }

    return randomChoice
}

function gethumanChoice(){
    let promptValue = prompt('Enter rock, paper, or scissors')
    if(!promptValue)return
    return(promptValue)
}

function playRound(humanChoice, computerChoice){
    const human = humanChoice.toLowerCase()
    const computer = computerChoice.toLowerCase()

    if(human === computer){
        return "It's a tie!"
    } else if(
        (human === "rock" && computer === "scissors") ||
        (human === "paper" && computer === "rock") ||
        (human === "scissors" && computer === "paper")
    ){
        humanScore++
        return `You Win! ${human} beats ${computer}`
    }else{
        computerScore++
        return `You Lose! ${computer} beats ${human}`
    }

}

function playGame(){
    humanScore = 0
    computerScore = 0
    for (let i = 1; i <= 5; i++) {
        const humanSelection = gethumanChoice()
        const computerSelection = getComputerChoice()  
        
        const result = playRound(humanSelection, computerSelection)

        console.log(result)
        console.log(`Score: You ${humanScore} - computer ${computerScore}`)
    }

    if(humanScore > computerScore){
        console.log("You are the overall winner!")
    }else if(computerScore > humanScore){
        console.log("Computer wins the game!")
    }else {
        console.log("The game ends in a draw!")
    }
}




playGame()

