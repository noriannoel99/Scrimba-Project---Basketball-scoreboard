let homeScoreBoard = document.getElementById("HomeScore")
let guestScoreBoard = document.getElementById("GuestScore")

function addScore(board, num) {
     board.innerText = Number(board.innerText) + num
}

function addOneHome() {
    addScore(homeScoreBoard,1)
}

function addTwoHome() {
    addScore(homeScoreBoard,2)
}

function addThreeHome() {
    addScore(homeScoreBoard,3)
}

function addOneGuest() {
    addScore(guestScoreBoard,1)
}

function addTwoGuest() {
    addScore(guestScoreBoard,2)
}

function addThreeGuest() {
    addScore(guestScoreBoard,3)
}