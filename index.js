import Player from "./Player.js";
import Ground from "./Ground.js";
import CactiController from "./CactiController.js";
import Score from "./Score.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const GAME_SPEED_START = 0.75;
const GAME_SPEED_INCREMENT = 0.00001;

const GAME_HEIGHT = 200;
const GAME_WIDTH = 800;
const PLAYER_WIDTH = 58;
const PLAYER_HEIGHT = 62;
const MAX_JUMP_HEIGHT = GAME_HEIGHT;
const MIN_JUMP_HEIGHT = 150;
const GROUND_WIDTH = 2400;
const GROUND_HEIGHT = 24;
const GROUND_SPEED =0.5;
const CACTI_CONFIG = [
    { image: "images/cactus_1.png", width: 48/1.5, height: 100/1.5 },
    { image: "images/cactus_2.png", width: 98/1.5, height: 100/1.5 },
    { image: "images/cactus_3.png", width: 68/1.5, height: 70/1.5 },
]

let scaleRatio = null;
let previousTime = null;
let player = null;
let ground = null;
let cactiController = null;
let score = null;
let gameSpeed = GAME_SPEED_START;
let gameOver = false;
let hasRestart = false;
let waitingToStart = true;

function createSprites(){
    const playerWidthInGame = PLAYER_WIDTH * scaleRatio;
    const playerHeightInGame = PLAYER_HEIGHT * scaleRatio;
    const maxJumpHeightInGame = MAX_JUMP_HEIGHT * scaleRatio;
    const minJumpHeightInGame = MIN_JUMP_HEIGHT * scaleRatio;

    const groundWidthInGame = GROUND_WIDTH * scaleRatio;
    const groundHeightInGame = GROUND_HEIGHT * scaleRatio;

    player = new Player(ctx, playerWidthInGame, playerHeightInGame, minJumpHeightInGame, maxJumpHeightInGame, scaleRatio);
    ground = new Ground(ctx, groundWidthInGame, groundHeightInGame, GROUND_SPEED, scaleRatio);
    const cactiImages = CACTI_CONFIG.map(catus=>{
        const image = new Image();
        image.src = catus.image;
        return {
            image: image,
            width: catus.width * scaleRatio,
            height: catus.height * scaleRatio
        }
    })
    cactiController = new CactiController(ctx, cactiImages, scaleRatio, GROUND_SPEED);
    score = new Score(ctx, scaleRatio);
}

function setScreen(){
    scaleRatio = getScaleRatio();
    canvas.width =  GAME_WIDTH * scaleRatio;
    canvas.height = GAME_HEIGHT * scaleRatio;
    createSprites();
}
setScreen();
window.addEventListener("resize", setScreen);

function getScaleRatio(){
    const screenHeight = Math.min(
        window.innerHeight, 
        document.documentElement.clientHeight
    );
    const screenWidth = Math.min(
        window.innerWidth,
        document.documentElement.clientWidth
    );
    if(screenWidth/screenHeight<GAME_WIDTH/GAME_HEIGHT){
        return screenWidth/GAME_WIDTH;
    }
    return screenHeight/GAME_HEIGHT;
}

function reset(){
    cactiController.reset();
    ground.reset();
    score.reset();
    waitingToStart = false;
    hasRestart = false;
    gameOver = false;
    gameSpeed = GAME_SPEED_START;
}

function setupGameReset(){
    if(!hasRestart){
        hasRestart = true;
        setTimeout(()=>{
            window.addEventListener("keyup",reset,{once:true});
        },200);
    }
}

function ShowStart(){
    const fontSize = 40 * scaleRatio;
    ctx.font=`${fontSize}px by Verdana`;
    ctx.fillStyle = "grey";
    const x = canvas.width / 3;
    const y = canvas.height / 2;
    ctx.fillText("按空格键开始", x, y);
}

function ShowGameOver(){
    const fontSize = 70 * scaleRatio;
    ctx.font=`${fontSize}px by Verdana`;
    ctx.fillStyle = "grey";
    const x = canvas.width / 4.5;
    const y = canvas.height / 2;
    ctx.fillText("GAME OVER", x, y);
}

function updateGameSpeed(frameTimeDelta){
    gameSpeed += frameTimeDelta * GAME_SPEED_INCREMENT;
}

function clearScreen(){
    ctx.fillStyle = "white";
    ctx.fillRect(0,0,canvas.width,canvas.height);
}

function gameLoop(currentTime){
    // console.log(gameSpeed);
    if(previousTime === null){
        previousTime = currentTime;
        requestAnimationFrame(gameLoop);
        return;
    }
    const frameTimeDelta = currentTime - previousTime;
    previousTime = currentTime;
    // console.log(frameTimeDelta)
    clearScreen();

    if(!gameOver && !waitingToStart){
        ground.update(gameSpeed, frameTimeDelta);
        player.update(gameSpeed, frameTimeDelta);
        cactiController.update(gameSpeed, frameTimeDelta);
        score.update(frameTimeDelta);
        updateGameSpeed(frameTimeDelta);
    }
    if(!gameOver&&cactiController.collideWith(player)){
        gameOver = true;
        setupGameReset();
    }

    player.draw();
    ground.draw();
    cactiController.draw();
    score.draw();
    score.setHIghScore();

    if(gameOver){
        ShowGameOver();
    }
    if(waitingToStart){
        ShowStart();
    }

    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);

window.addEventListener("keyup",reset,{once:true});
