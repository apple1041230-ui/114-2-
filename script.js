let slideIndex = 0;
showSlides(slideIndex);


setInterval(() => moveSlide(1), 5000);

function moveSlide(n) {
    showSlides(slideIndex += n);
}

function showSlides(n) {
    let slides = document.getElementsByClassName("carousel-slide");
    if (slides.length === 0) return; 
    
    if (n >= slides.length) { slideIndex = 0 }
    if (n < 0) { slideIndex = slides.length - 1 }
    
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
    }
    slides[slideIndex].classList.add("active");
}



function addMessage() {
    const nameInput = document.getElementById("visitor-name");
    const msgInput = document.getElementById("visitor-msg");
    const msgList = document.getElementById("message-list");

    if (nameInput.value.trim() === "" || msgInput.value.trim() === "") {
        alert("請填寫名字與訊息內容內容喔！");
        return;
    }

    
    const noMsgText = document.querySelector(".no-msg");
    if (noMsgText) noMsgText.remove();

    
    const msgItem = document.createElement("div");
    msgItem.classList.add("msg-item");
    
    
    const now = new Date().toLocaleString();

    msgItem.innerHTML = `
        <strong>${nameInput.value}</strong> 
        <small style="color:#aaa; float:right;">${now}</small>
        <br>
        <p style="margin:5px 0 0 0;">${msgInput.value}</p>
    `;
    
    
    msgList.insertBefore(msgItem, msgList.childNodes[2].nextSibling);

    
    nameInput.value = "";
    msgInput.value = "";
}



const canvas = document.getElementById("game-canvas");
const ball = document.getElementById("falling-ball");
const paddle = document.getElementById("game-paddle");
const scoreDisplay = document.getElementById("game-score");
const highScoreDisplay = document.getElementById("high-score");
const startBtn = document.getElementById("start-game-btn");

let score = 0;
let highScore = 0;
let ballY = -40;
let ballX = 180;
let ballSpeed = 4;
let paddleX = 160;
let gameLoopInterval;
let isPlaying = false;


const sportsBalls = ["🏸", "🎾", "🏀", "⚽", "🏐", "⚾"];


if (canvas) {
    canvas.addEventListener("mousemove", (e) => {
        if (!isPlaying) return;
        
        const rect = canvas.getBoundingClientRect();
        paddleX = e.clientX - rect.left - 40; 
        
        
        if (paddleX < 0) paddleX = 0;
        if (paddleX > rect.width - 80) paddleX = rect.width - 80;
        
        paddle.style.left = paddleX + "px";
    });

   
    canvas.addEventListener("touchmove", (e) => {
        if (!isPlaying) return;
        
        const rect = canvas.getBoundingClientRect();
        const touch = e.touches[0];
        paddleX = touch.clientX - rect.left - 40;
        
        if (paddleX < 0) paddleX = 0;
        if (paddleX > rect.width - 80) paddleX = rect.width - 80;
        
        paddle.style.left = paddleX + "px";
        e.preventDefault(); 
    });
}

function startGame() {
    if (isPlaying) return;
    
    isPlaying = true;
    score = 0;
    ballSpeed = 4;
    scoreDisplay.innerText = score;
    startBtn.style.display = "none";
    resetBall();

    
    gameLoopInterval = setInterval(updateGame, 16);
}

function resetBall() {
    ballY = -40;
    const rect = canvas.getBoundingClientRect();
    
   
    ballX = Math.floor(Math.random() * (rect.width - 40));
    ball.style.left = ballX + "px";
    
     const randomBall = sportsBalls[Math.floor(Math.random() * sportsBalls.length)];
    ball.innerText = randomBall;
}

function updateGame() {
    ballY += ballSpeed;
    ball.style.top = ballY + "px";

    const canvasHeight = canvas.clientHeight;

   
    if (ballY >= canvasHeight - 45 && ballY <= canvasHeight - 25) {
        if (ballX + 32 >= paddleX && ballX <= paddleX + 80) {
            score++;
            scoreDisplay.innerText = score;
            
           
            if (score % 3 === 0) {
                ballSpeed += 1;
            }
            resetBall();
        }
    }

    
    if (ballY > canvasHeight) {
        gameOver();
    }
}

function gameOver() {
    isPlaying = false;
    clearInterval(gameLoopInterval);
    
    alert(`🏀 遊戲結束！您總共接到了 ${score} 個球！`);
    
   
    if (score > highScore) {
        highScore = score;
        highScoreDisplay.innerText = highScore;
    }
    
   
    startBtn.style.display = "inline-block";
    startBtn.innerText = "再玩一次";
}