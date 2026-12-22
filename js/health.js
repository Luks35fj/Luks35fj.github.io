//用于生命系统。


let getHeart;
let healthBox;




function cutHeart(x){

    switch (x.type) {
        case "blackhole":
            heart -= 1;
            isHurt = true;
            setTimeout(() => {isHurt = false;}, 100);
            hurtAnimation();
            break;

        case "octop":
            heart -= 1;
            isHurt = true;
            setTimeout(() => {isHurt = false;}, 100);
            hurtAnimation();
            break;
    }

    if (heart <= 0) {
        heart = 0;
        healthValue();
        gameOver();
    }

    healthValue();

}


function hurtAnimation(){

    jiahao.classList.add("hurt");

    setTimeout(() => {
        jiahao.classList.remove("hurt");
    }, 100);

}


function healthValue(){

    healthBox = document.querySelector(".health");
    healthBox.innerHTML = "";

    for (let i = 0; i < maxHeart; i++) {

        getHeart = document.createElement("img");

        if (i < heart) {
            getHeart.src = "sprites/生命2.png";
        }
        else {
            getHeart.src = "sprites/灰色心.png";
        }

        healthBox.appendChild(getHeart);

    }

}
