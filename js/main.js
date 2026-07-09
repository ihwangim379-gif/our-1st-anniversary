// ===============================
// Side by Side
// World Map Engine
// ===============================

// 월드맵
const worldMap = document.querySelector("#worldMap");

// 팝업
const popup = document.getElementById("memoryPopup");
const popupTitle = document.getElementById("memoryTitle");
const popupImage = document.getElementById("memoryImage");
const popupMessage = document.getElementById("memoryMessage");
const closePopup = document.getElementById("closePopup");

// 현재 열린 추억
let currentMemory = null;

// 현재 사진 번호
let currentPhoto = 1;


// ===============================
// 아이콘 생성
// ===============================

memories.forEach(memory => {

    const icon = document.createElement("div");

    icon.className = "memory";

    icon.innerHTML = memory.icon;

    icon.style.left = memory.left + "%";
    icon.style.top = memory.top + "%";

    icon.onclick = () => {

        openMemory(memory);

    };

    worldMap.appendChild(icon);

});


// ===============================
// 추억 열기
// ===============================

function openMemory(memory){

    currentMemory = memory;

    currentPhoto = 1;

    popup.classList.remove("hidden");

    popupTitle.textContent = memory.title;

    popupMessage.textContent = memory.message;

    updatePhoto();

}


// ===============================
// 사진 변경
// ===============================

function updatePhoto(){

    popupImage.src =
        `images/${currentMemory.folder}/${String(currentPhoto).padStart(2,"0")}.jpg`;

}


// ===============================
// 사진 클릭
// ===============================

popupImage.onclick = () => {

    if(currentPhoto < currentMemory.photoCount){

    currentPhoto++;

}else{

    currentPhoto = 1;

}

updatePhoto();

};


// ===============================
// 팝업 닫기
// ===============================

closePopup.onclick = () => {

    popup.classList.add("hidden");

    currentPhoto = 1;

    currentMemory = null;

};