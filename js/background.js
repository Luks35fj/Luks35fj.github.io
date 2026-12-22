//用于生成背景。

let backgroundStar;




function createBackground(){

    // 以下是用于背景的素材
    for (let i = 0; i < 20; i++) {

        backgroundStar = document.createElement("img");
        backgroundStar.src = "sprites/背景星星素材.gif";
        backgroundStar.classList.add("backgroundStar");

        backgroundStar.style.left = `${Math.random() * window.innerWidth - 20}px`;
        backgroundStar.style.top = `${Math.random() * window.innerHeight - 20}px`;

        document.body.appendChild(backgroundStar);

    }

}

