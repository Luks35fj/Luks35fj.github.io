let score = 0;
let heart = 2;
let maxHeart = 2;
let stamina = 0;
let maxStamina = 6;
let fakeHeart = 0;

let canTakeDamage = true;
let gameEnded = false;
let isHurt = false;

let nextSpecialScore = 100;
let lastSpecialScore = 0;





window.addEventListener("load", init);

function init(){
    //以下用来记录嘉豪的位置。
    jiahao = document.querySelector(".jiahao");
    jiahao.style.left = `${window.innerWidth / 2 - 32}px`;
    jiahao.style.top = `${window.innerHeight / 2 - 32}px`;

    document.addEventListener("keydown", jiahaoAnimation);
    document.addEventListener("keyup", jiahaoAnimation);

    runGame();

    document.querySelector(".restartButton").addEventListener("click", restartGame);



    //进入全屏
    document.addEventListener("keydown", function(event){
    if(event.key === "Control" && !event.repeat){
        if(!document.fullscreenElement){
            document.documentElement.requestFullscreen();
        }
        else{
            document.exitFullscreen();
        }
    }
});

}


let refreshTimer;
let meteorSpeedTimer;
let blackHoleTimer;
let octopTimer;
let shadowTimer;

function runGame(){

    //以下用来触发轮盘、随机刷新星星。吃星星的函数在轮盘函数里触发了。
    move();

    createBackground();
    healthValue();
    staminaValue()
    renderSkillSlots()

    moveMeteor();
    moveOctop();
    refreshTimer = setInterval(refreshStar, 500);
    meteorSpeedTimer = setInterval(randomMeteorSpeed, 2000);

    blackHoleTimer = setInterval(getBlackHole, 3000);
    octopTimer = setInterval(getOctop, 5000);
    shadowTimer = setInterval(getShadow, 6000);


}


function gameOver(){

    if (gameEnded) return;

    gameEnded = true;

    document.querySelector(".finalScore").textContent = score;
    document.querySelector(".gameOver").style.display = "block";


}

function restartGame(){

    cancelAnimationFrame(moveFrame);
    cancelAnimationFrame(meteorFrame);
    cancelAnimationFrame(octopFrame);

    clearInterval(refreshTimer);
    clearInterval(meteorSpeedTimer);

    clearInterval(blackHoleTimer);
    clearInterval(octopTimer);
    clearInterval(shadowTimer);

    // 清除场上的物品
    document.querySelectorAll(".coin, .obstacle, .backgroundStar").forEach(item => item.remove());

    // 重置游戏数据
    score = 0;
    heart = 2;
    maxHeart = 2;
    stamina = 0;
    canTakeDamage = true;

    nextSpecialScore = 50;
    lastSpecialScore = 0;

    touch = {};
    jiahao.style.left = `${window.innerWidth / 2 - 32}px`;
    jiahao.style.top = `${window.innerHeight / 2 - 32}px`;

    gameEnded = false;
    isHurt = false;
    jiahao.classList.remove("hurt");

    jiahao.src = "sprites/嘉豪待机.png";
    document.querySelector(".gameOver").style.display = "none";
    document.querySelector(".score").textContent = `${score}`;

    healthValue();
    runGame();

}



