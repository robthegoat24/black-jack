let cards = []
let sum = 0
let blackjack = false
let isalive = false
let message = ""
let messageEl = document.getElementById("message-el")
let sumEl = document.getElementById ("sum-el")
let cardEl = document.getElementById("card-el")

let player = {
    name: "rambo",
    chips: 153
}
    let playerEl = document.getElementById("player-El")
    playerEl.textContent = player.name + ": $" + player.chips

function roll(){
    let randomnumber = Math.floor(Math.random() * 11) + 1
    if (randomnumber > 10) {
        return 10}

      else if (randomnumber === 1) {
          return 11
     }
     else 
        return randomnumber
    }        


function startgame() {
    isalive = true
    let firstcard = roll()
    let secondcard = roll()  
    cards = [firstcard, secondcard]
    sum = firstcard + secondcard
    rendergame()
    
 
}

function rendergame() {
    cardEl.textContent = "Cards: " 
    for (let i = 0; i < cards.length; i++){
    cardEl.textContent += cards[i] + " "
}
    
    sumEl.textContent = "Sum:" + sum

  
    if (sum <= 20) {
    message = "Do you want to draw another card?"
    hasblackjack = false
}

 
else if(sum === 21) {
    message = "You've won the game"
    hasblackjack = true
}


else {
    message = "Youre out of the game"
    isalive = false
    hasblackjack = false
}

messageEl.textContent = message

console.log(message)
}



function newcard() {
    if (isalive === true && hasblackjack === false){
    let thirdcard = roll()
    sum = sum + thirdcard  
    sumEl.textContent = "sum:" + sum
    cards.push(thirdcard)
    rendergame()
    }
} 