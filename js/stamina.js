//计算体力。


let staminaBox;



function staminaValue() {

    staminaBox = document.querySelector("#stamina");
    staminaBox.innerHTML = "";

    for (let i = 0; i < maxStamina; i++) {

        let staminaIcon = document.createElement("img");

        if (i < stamina) {
            staminaIcon.src = "sprites/体力条.png";
        } else {
            staminaIcon.src = "sprites/灰色体力.png";
        }

        staminaBox.appendChild(staminaIcon);
    }
    renderSkillSlots();
}
