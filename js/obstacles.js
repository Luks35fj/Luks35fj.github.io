//用于生成负面造物的文件。


let obstacle;
let octopFrame;



function touchObstacle() {
    // 碰到障碍就掉血！
    posJiahao = jiahao.getBoundingClientRect();
    obstacle = document.querySelectorAll(".obstacle");

    for (let i = 0; i < obstacle.length; i++) {

        let posObstacle = obstacle[i].getBoundingClientRect();

        if (
            posJiahao.left < posObstacle.right &&
            posJiahao.right > posObstacle.left &&
            posJiahao.top < posObstacle.bottom &&
            posJiahao.bottom > posObstacle.top
        ) {
            cutHeart(obstacle[i]);
            obstacle[i].remove();
        }

    }
}




function getBlackHole(){

    let chance = Math.random();

    if (chance > 0.5 && score > 50) {
        createBlackHole();
    }

}

function getOctop(){

    let chance = Math.random();

    if (chance > 0.8 && score > 300) {
        createOctop();
    }

}

function getShadow(){

    let chance = Math.random();

    if (chance > 0.9 && score > 500) {
        createShadow();
    }

}





function createBlackHole() {
    chanceCreateItem = Math.random();

    let obstacle = document.createElement("img");

    obstacle.src = "sprites/黑洞.png";
    obstacle.classList.add("blackHole", "obstacle");
    obstacle.type = "blackhole";

    obstacle.style.left = `${Math.random() * window.innerWidth - 50}px`;
    obstacle.style.top = `${Math.random() * window.innerHeight - 50}px`;

    document.body.appendChild(obstacle);

    setTimeout(() => {obstacle.remove();}, 10000 + Math.random() * 10000);

}


function createOctop() {

    let octop = document.createElement("img");

    octop.src = "sprites/触手.gif";
    octop.classList.add("octop", "obstacle");
    octop.type = "octop";

    // 随机选择屏幕边缘作为出生点
    let side = Math.floor(Math.random() * 4);

    switch (side) {
        case 0:
            octop.style.left = `${Math.random() * window.innerWidth}px`;
            octop.style.top = "-60px";
            break;

        case 1:
            octop.style.left = `${Math.random() * window.innerWidth}px`;
            octop.style.top = `${window.innerHeight}px`;
            break;

        case 2:
            octop.style.left = "-60px";
            octop.style.top = `${Math.random() * window.innerHeight}px`;
            break;

        case 3:
            octop.style.left = `${window.innerWidth}px`;
            octop.style.top = `${Math.random() * window.innerHeight}px`;
            break;
    }

    document.body.appendChild(octop);
}


function createShadow() {

    



}


function starHitBlackHole() {
    let stars = document.querySelectorAll(".coin");
    let blackHoles = document.querySelectorAll(".blackHole");

    for (let i = 0; i < stars.length; i++) {
        let starRect = stars[i].getBoundingClientRect();

        for (let j = 0; j < blackHoles.length; j++) {
            let holeRect = blackHoles[j].getBoundingClientRect();

            if (
                starRect.left < holeRect.right &&
                starRect.right > holeRect.left &&
                starRect.top < holeRect.bottom &&
                starRect.bottom > holeRect.top
            ) {
                stars[i].remove();
                break;
            }
        }
    }
}


function disappear(item) {

    if (item.isDisappearing) return;

    item.isDisappearing = true;

    // 禁止继续参与碰撞和吸引
    item.classList.remove("obstacle", "blackHole");

    // 强制浏览器先完成当前样式计算
    item.offsetHeight;

    // 开始淡出
    item.style.transition = "opacity 0.8s ease";
    item.style.opacity = "0";

    setTimeout(() => {
        item.remove();
    }, 800);

}


function moveOctop() {

    if (gameEnded) return;

    let octops = document.querySelectorAll(".octop");
    let blackHoles = document.querySelectorAll(".blackHole");

    octops.forEach(octop => {

        if (octop.isDisappearing) return;

        let posOctop = octop.getBoundingClientRect();
        let posJiahao = jiahao.getBoundingClientRect();

        // 计算触手中心
        let octopX = posOctop.left + posOctop.width / 2;
        let octopY = posOctop.top + posOctop.height / 2;

        // 计算嘉豪中心
        let jiahaoX = posJiahao.left + posJiahao.width / 2;
        let jiahaoY = posJiahao.top + posJiahao.height / 2;

        let dx = jiahaoX - octopX;
        let dy = jiahaoY - octopY;

        let distanceJiahao = Math.sqrt(dx * dx + dy * dy);

        // 检查是否靠近黑洞
        blackHoles.forEach(hole => {

            let posHole = hole.getBoundingClientRect();

            let holeX = posHole.left + posHole.width / 2;
            let holeY = posHole.top + posHole.height / 2;

            let holeDX = holeX - octopX;
            let holeDY = holeY - octopY;

            let distanceHole = Math.sqrt(
                holeDX * holeDX + holeDY * holeDY
            );

            if (distanceHole < 100) {
                disappear(octop);
            }

        });

        if (octop.isDisappearing) return;

        // 始终追踪嘉豪
        let speed = 1;

        if (distanceJiahao > 0) {

            octop.style.left =
                `${octop.offsetLeft + dx / distanceJiahao * speed}px`;

            octop.style.top =
                `${octop.offsetTop + dy / distanceJiahao * speed}px`;

            if (dx > 0) {
                octop.style.transform = "scaleX(1)";
            }
            else if (dx < 0) {
                octop.style.transform = "scaleX(-1)";
            }

        }

    });

    octopFrame = requestAnimationFrame(moveOctop);

}