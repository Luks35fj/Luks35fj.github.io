//用于刷新星星和计算星星的文件。


let star;
let coin;
let meteorFrame;
let chanceCreateItem;



function createStar(amount){
    // 生成不同类型的星星

    for (let i = 0; i < amount; i++) {
        
        chanceCreateItem = Math.random();
        star = document.createElement("img");

        if(chanceCreateItem > 0.95){
            star.src = "sprites/体力星星.png";
            star.classList.add("starStamina");
            star.type = "stamina";

        }
        else if(chanceCreateItem > 0.85){
            star.src = "sprites/高级星星.png";
            star.classList.add("starMedium");
            star.type = "medium";

        }
        else if(chanceCreateItem > 0.7){
            star.src = "sprites/移动的星星.png";
            star.classList.add("starMeteor");
            star.type = "meteor";

        }
        else if(chanceCreateItem > 0){
            star.src = "sprites/基础星星.png";
            star.classList.add("starNormal");
            star.type = "normal";

        }

        star.style.left = `${Math.random() * window.innerWidth - 20}px`;
        star.style.top = `${Math.random() * window.innerHeight - 20}px`;

        star.classList.add("coin");
        document.body.appendChild(star);

    }
    
}


function refreshStar(){

    let coin = document.querySelectorAll(".coin");

    if(coin.length < 75){
        createStar(1);
        starHitBlackHole();
    }
}


function deleteStar(){

    let meteor = document.querySelectorAll(".starMeteor");

    for (let i = 0; i < meteor.length; i++) {
        if(
            parseFloat(meteor[i].style.left) > window.innerWidth - 20 ||
            parseFloat(meteor[i].style.top) > window.innerHeight - 20 ||
            parseFloat(meteor[i].style.left) < 0 ||
            parseFloat(meteor[i].style.top) < 0
        ){
            meteor[i].remove();
        }
    }

}


function moveMeteor(){

    if (gameEnded) return;

    let meteor = document.querySelectorAll(".starMeteor");

    for (let i = 0; i < meteor.length; i++) {

        if(meteor[i].speedX == undefined){
            meteor[i].speedX = Math.random() * 1 - 0.5;
            meteor[i].speedY = Math.random() * 1 - 0.5;
        }

        meteor[i].style.left = `${parseFloat(meteor[i].style.left) + meteor[i].speedX}px`;
        meteor[i].style.top = `${parseFloat(meteor[i].style.top) + meteor[i].speedY}px`;

    }

    deleteStar();
    starHitBlackHole();
    meteorFrame = requestAnimationFrame(moveMeteor);
}


function randomMeteorSpeed(){

    let meteor = document.querySelectorAll(".starMeteor");

    for(let i = 0; i < meteor.length; i++){

        meteor[i].speedX = Math.random() * 1 - 0.5;
        meteor[i].speedY = Math.random() * 1 - 0.5;

    }

}


function starCollect(){

    posJiahao = jiahao.getBoundingClientRect();
    coin = document.querySelectorAll(".coin");

    for (let i = 0; i < coin.length; i++) {

        let posStar = coin[i].getBoundingClientRect();

        if(
            posJiahao.left < posStar.right &&
            posJiahao.right > posStar.left &&
            posJiahao.top < posStar.bottom &&
            posJiahao.bottom > posStar.top
        ){
             addScore(coin[i]);
             coin[i].remove();
        }
        
    }

}


function addScore(x){

    switch (x.type) {
        case "normal":
            score += 1;
            break;
            
        case "medium":
            score += 5;
            break;

        case "stamina":
            score += 2;
            if(stamina < maxStamina){
                stamina += 1;
            }
            staminaValue();
            break;

        case "meteor":
            score += 3;
            break;

        case "special":
            score += 8;
            if (maxHeart < 5) {
                maxHeart += 1;
            }
            if (heart < maxHeart) {
                heart += 1;
            }
            healthValue();
            break;

    }

    document.querySelector(".score").textContent = `${score}`;
    checkSpecialStar();

}


function checkSpecialStar() {

    if (score >= nextSpecialScore) {
        createSpecialStar();

        lastSpecialScore = nextSpecialScore;

        if (score < 1000) {
            nextSpecialScore = lastSpecialScore + 150;
        }
        else if (score < 2000) {
            nextSpecialScore = lastSpecialScore + 200;
        }
        else if (score < 4000) {
            nextSpecialScore = lastSpecialScore + 300;
        }
        else {
            nextSpecialScore = lastSpecialScore + 300;
        }
    }

}


function createSpecialStar(){

    let specialStar = document.createElement("img");

    specialStar.src = "sprites/动态大星星.gif";
    specialStar.classList.add("starSpecial");
    specialStar.classList.add("coin");
    specialStar.type = "special";

    specialStar.style.left = `${Math.random() * window.innerWidth - 20}px`;
    specialStar.style.top = `${Math.random() * window.innerHeight - 20}px`;

    document.body.appendChild(specialStar);

}
