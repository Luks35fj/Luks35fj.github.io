//玩家的移动系统。


let jiahao;
let touch = {};
let speed;
let moveFrame;
let posJiahao;



function move(event){

    if (gameEnded) return;
    if (isHurt) {
        moveFrame = requestAnimationFrame(move);
        return;
    }

    if (isAstralActive) {
        speed = 4;
    } else {
        speed = 2;
    }

    if (touch["a"]||touch["ArrowLeft"]||touch["A"]) {
        jiahao.style.left = `${parseInt(jiahao.style.left) - speed}px`;
        jiahao.style.transform = "scaleX(1)";
    }
    if (touch["w"]||touch["ArrowUp"]||touch["W"]) {
        jiahao.style.top = `${parseInt(jiahao.style.top) - speed}px`;
    }
    if (touch["s"]||touch["ArrowDown"]||touch["S"]) {
        jiahao.style.top = `${parseInt(jiahao.style.top) + speed}px`;
    }
    if (touch["d"]||touch["ArrowRight"]||touch["D"]) {
        jiahao.style.left = `${parseInt(jiahao.style.left) + speed}px`;
        jiahao.style.transform = "scaleX(-1)";
    }

    starCollect();
    touchObstacle();
    checkBoundary();
    moveFrame = requestAnimationFrame(move);

}


function jiahaoAnimation(event){

    if (gameEnded) return;

    touch[event.key] = event.type == "keydown";

    if(
        touch["a"] || touch["A"] ||
        touch["d"] || touch["D"] ||
        touch["w"] || touch["W"] ||
        touch["s"] || touch["S"] ||
        touch["ArrowLeft"] || touch["ArrowRight"] ||
        touch["ArrowUp"] || touch["ArrowDown"]
    ){

        if(jiahao.getAttribute("src") != "sprites/嘉豪-行走.gif"){
            jiahao.src = "sprites/嘉豪-行走.gif";
        }

    }
    else{

        if(jiahao.src != "sprites/嘉豪待机.png"){
            jiahao.src = "sprites/嘉豪待机.png";
        }

    }

}


function checkBoundary() {

    let maxX = window.innerWidth - jiahao.offsetWidth;
    let maxY = window.innerHeight - jiahao.offsetHeight;

    let x = parseFloat(jiahao.style.left);
    let y = parseFloat(jiahao.style.top);

    if (x < 0) {
        x = 0;
    }
    if (x > maxX) {
        x = maxX;
    }

    if (y < 0) {
        y = 0;
    }
    if (y > maxY) {
        y = maxY;
    }

    jiahao.style.left = `${x}px`;
    jiahao.style.top = `${y}px`;
}
