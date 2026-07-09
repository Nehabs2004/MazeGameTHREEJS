
/*const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const startLabel = document.getElementById('startLabel');
const timerSpan = document.getElementById('timer');
const scoreSpan = document.getElementById('score');

let gameInterval, timerInterval;
let gameStarted = false;
let timer = 0;
let score = 0;

const rows = 10;
const cols = 10;
const cellSize = canvas.width / cols;

// Maze layout
// 0 = open path
// 1 = wall
// 2 = goal
// 3 = gate (wrong path)
const maze = [
    [1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,3,0,0,0,0,1],
    [1,3,1,0,3,1,3,1,0,1],
    [1,0,1,0,0,0,3,1,0,1],
    [1,0,1,1,1,0,0,1,0,1],
    [1,0,0,3,1,3,0,1,0,1],
    [1,1,1,0,1,0,0,1,0,1],
    [1,0,0,0,0,3,0,1,0,1],
    [1,0,3,3,0,1,0,0,2,1],
    [1,1,1,1,1,1,1,1,1,1],
];

let player = {x:1,y:1};

function drawMaze(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    for(let y=0;y<rows;y++){
        for(let x=0;x<cols;x++){
            switch(maze[y][x]){
                case 1: ctx.fillStyle='black'; break; // wall
                case 2: ctx.fillStyle='green'; break; // goal
                case 3: ctx.fillStyle='yellow'; break; // gate/wrong path
                case 0: ctx.fillStyle='white'; break; // open path
            }
            ctx.fillRect(x*cellSize, y*cellSize, cellSize, cellSize);
            ctx.strokeStyle = 'black';
            ctx.strokeRect(x*cellSize, y*cellSize, cellSize, cellSize);
        }
    }

    // Draw player
    ctx.fillStyle = 'red';
    ctx.fillRect(player.x*cellSize, player.y*cellSize, cellSize, cellSize);
}

function movePlayer(dx,dy){
    const newX = player.x + dx;
    const newY = player.y + dy;

    const cell = maze[newY][newX];

    if(cell === 1) return; // wall
    if(cell === 3){        // hit gate
        alert(`Hit a gate! Game Over. Final score: ${score}`);
        endGame();
        return;
    }

    player.x = newX;
    player.y = newY;
    score++;
    scoreSpan.textContent = score;

    if(cell === 2){
        alert(`You reached the goal! Final score: ${score}`);
        endGame();
    }
}

function gameLoop(){
    drawMaze();
}

// Timer
function startTimer(){
    timerInterval = setInterval(() => {
        timer++;
        timerSpan.textContent = timer;
        if(timer >= 15){
            clearInterval(timerInterval);
            if(maze[player.y][player.x]===2){
                alert(`You reached the goal! Final score: ${score}`);
            } else {
                alert(`Time's up! Game Over. Final score: ${score}`);
            }
            endGame();
        }
    },1000);
}

function stopTimer(){ clearInterval(timerInterval); }

function startGame(){
    if(!gameStarted){
        gameStarted = true;
        startLabel.style.display = 'none';
        score=0;
        timer=0;
        player={x:1,y:1};
        scoreSpan.textContent=score;
        timerSpan.textContent=timer;
        gameInterval=setInterval(gameLoop,100);
        startTimer();
    }
}

function endGame(){
    if(gameStarted){
        gameStarted=false;
        startLabel.style.display='block';
        clearInterval(gameInterval);
        stopTimer();
    }
}

// Controls
document.addEventListener('keydown', e=>{
    if(e.key.toLowerCase()==='s') startGame();
    if(e.key.toLowerCase()==='e') endGame();
    if(!gameStarted) return;

    switch(e.key){
        case 'ArrowUp': movePlayer(0,-1); break;
        case 'ArrowDown': movePlayer(0,1); break;
        case 'ArrowLeft': movePlayer(-1,0); break;
        case 'ArrowRight': movePlayer(1,0); break;
    }
});

// Initial draw
drawMaze();
*/
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const startLabel = document.getElementById('startLabel');
const timerSpan = document.getElementById('timer');
const scoreSpan = document.getElementById('score');

let gameInterval, timerInterval;
let gameStarted = false;
let timer = 0;
let score = 0;

const rows = 10;
const cols = 10;
const cellSize = canvas.width / cols;

// Maze layout
// 0 = open path
// 1 = wall
// 2 = goal
// 3 = gate (wrong path)
const maze = [
    [1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,3,0,0,0,0,1],
    [1,3,1,0,3,1,3,1,0,1],
    [1,0,1,0,0,0,3,1,0,1],
    [1,0,1,1,1,0,0,1,0,1],
    [1,0,0,3,1,3,0,1,0,1],
    [1,1,1,0,1,0,0,1,0,1],
    [1,0,0,0,0,3,0,1,0,1],
    [1,0,3,3,0,1,0,0,2,1],
    [1,1,1,1,1,1,1,1,1,1],
];

let player = {x:1, y:1};           // grid coordinates
let playerPos = {x:1*cellSize, y:1*cellSize}; // actual pixel position
const speed = 5; // pixels per frame

let targetPos = null; // where player is moving to

function drawMaze(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    for(let y=0;y<rows;y++){
        for(let x=0;x<cols;x++){
            switch(maze[y][x]){
                case 1: ctx.fillStyle='black'; break; // wall
                case 2: ctx.fillStyle='green'; break; // goal
                case 3: ctx.fillStyle='yellow'; break; // gate
                case 0: ctx.fillStyle='white'; break; // open path
            }
            ctx.fillRect(x*cellSize, y*cellSize, cellSize, cellSize);
            ctx.strokeStyle='black';
            ctx.strokeRect(x*cellSize, y*cellSize, cellSize, cellSize);
        }
    }

    // Draw player
    ctx.fillStyle='red';
    ctx.fillRect(playerPos.x+2, playerPos.y+2, cellSize-4, cellSize-4);
}

function movePlayer(dx, dy){
    if(targetPos) return; // ignore input while moving

    const newX = player.x+dx;
    const newY = player.y+dy;

    if(newX<0||newX>=cols||newY<0||newY>=rows) return;

    const cell = maze[newY][newX];

    if(cell===1) return; // wall
    if(cell===3){ alert(`Hit a gate! Game Over. Final score: ${score}`); endGame(); return; }

    player.x=newX;
    player.y=newY;
    score++;
    scoreSpan.textContent=score;

    // Goal
    if(cell===2){
        alert(`You reached the goal! Final score: ${score}`);
        endGame();
        return;
    }

    // Set target pixel position for smooth movement
    targetPos = {x: newX*cellSize, y: newY*cellSize};
}

// Smooth animation
function animatePlayer(){
    if(targetPos){
        const dx = targetPos.x - playerPos.x;
        const dy = targetPos.y - playerPos.y;

        if(Math.abs(dx)<=speed && Math.abs(dy)<=speed){
            playerPos.x = targetPos.x;
            playerPos.y = targetPos.y;
            targetPos = null;
        } else {
            playerPos.x += Math.sign(dx)*speed;
            playerPos.y += Math.sign(dy)*speed;
        }
    }
}

function gameLoop(){
    animatePlayer();
    drawMaze();
}

// Timer
function startTimer(){
    timerInterval=setInterval(()=>{
        timer++;
        timerSpan.textContent=timer;
        if(timer>=15){
            clearInterval(timerInterval);
            if(maze[player.y][player.x]===2){
                alert(`You reached the goal! Final score: ${score}`);
            } else {
                alert(`Time's up! Game Over. Final score: ${score}`);
            }
            endGame();
        }
    },1000);
}

function stopTimer(){ clearInterval(timerInterval); }

function startGame(){
    if(!gameStarted){
        gameStarted=true;
        startLabel.style.display='none';
        score=0;
        timer=0;
        player={x:1,y:1};
        playerPos={x:1*cellSize,y:1*cellSize};
        targetPos=null;
        scoreSpan.textContent=score;
        timerSpan.textContent=timer;
        gameInterval=requestAnimationFrame(loop);
        startTimer();
    }
}

function endGame(){
    if(gameStarted){
        gameStarted=false;
        startLabel.style.display='block';
        cancelAnimationFrame(gameInterval);
        stopTimer();
    }
}

// Keyboard controls
document.addEventListener('keydown', e=>{
    if(e.key.toLowerCase()==='s') startGame();
    if(e.key.toLowerCase()==='e') endGame();
    if(!gameStarted) return;

    switch(e.key){
        case 'ArrowUp': movePlayer(0,-1); break;
        case 'ArrowDown': movePlayer(0,1); break;
        case 'ArrowLeft': movePlayer(-1,0); break;
        case 'ArrowRight': movePlayer(1,0); break;
    }
});

// Animation loop
function loop(){
    gameLoop();
    if(gameStarted) requestAnimationFrame(loop);
}

// Initial draw
drawMaze();
