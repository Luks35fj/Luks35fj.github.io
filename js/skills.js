//技能箱子。




// 神游，初始技能。
let astralLevel = 1; 
let astralMaxLevel = 6;

let astralDuration = 1000;
let astralCooldown = 10000; 

let isAstralCooling = false;
let isAstralActive = false;


// 技能槽：记录每个位置装了什么技能
let skillSlots = [
    "astral",
    null,
    null,
    null
];

// 技能图鉴：记录每个技能的信息
let skillData = {
    astral: {
        name: "神游",
        icon: "sprites/神游.png",
        level: astralLevel
    }
};



function activateAstral() {

    if (isAstralActive || isAstralCooling) return;

    if (stamina < 1) return;

    stamina -= 1;
    staminaValue();
    renderSkillSlots();

    isAstralActive = true;
    isAstralCooling = true;

    renderSkillSlots();

    // 1秒后结束神游
    setTimeout(function() {
        isAstralActive = false;
    }, astralDuration);

    // 10秒后结束冷却
    setTimeout(function() {
        isAstralCooling = false;
        renderSkillSlots();
    }, astralCooldown);

}






//技能基础设置
function renderSkillSlots() {

    let box = document.querySelector("#skillSlots");
    box.innerHTML = "";

    for (let i = 0; i < skillSlots.length; i++) {

        let slot = document.createElement("div");
        slot.className = "skillSlot";

        let skill = skillSlots[i];

        if (skill !== null) {

            let data = skillData[skill];

            if (skill === "astral" && (isAstralCooling || stamina < 1)) {
                slot.classList.add("skillCooling");
            }

            let img = document.createElement("img");
            img.src = data.icon;

            let level = document.createElement("span");
            level.className = "skillLevel";
            level.textContent = "Lv." + data.level;

            slot.appendChild(img);
            slot.appendChild(level);

        } else {
            slot.classList.add("emptySlot");
        }

        box.appendChild(slot);
    }
}


// 更新技能等级显示
function updateSkillLevel() {

    skillData.astral.level = astralLevel;

    renderSkillSlots();
}

// 绑定技能槽点击事件
document.querySelector("#skillSlots").addEventListener("click", function(event) {

    let slot = event.target.closest(".skillSlot");

    if (!slot) return;

    let index = Array.from(slot.parentNode.children).indexOf(slot);
    let skill = skillSlots[index];

    if (skill === "astral") {
        activateAstral();
    }

});

document.addEventListener("keydown", function(event) {

    if (event.key === "1") {
        if (skillSlots[0] === "astral") {
            activateAstral();
        }
    }

});






