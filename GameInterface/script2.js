// 不同关卡的背景图片
const mapImage0 = 'map/0.jpg';
const mapImage1 = 'map/1.png';
const mapImage2 = 'map/2.png';
const mapImage3 = 'map/3.png';
const mapImage4 = 'map/4.png';
let crtMapImage = mapImage0;
let stageNum = 2;

// 切换背景图片的函数
function switchBgImage() {
    if (stageNum == 0){
        crtMapImage = mapImage0;
    }
    if (stageNum == 1){
        crtMapImage = mapImage1;
    }
    if (stageNum == 2){
        crtMapImage = mapImage2;
    }
    if (stageNum == 3){
        crtMapImage = mapImage3;
    }
    if (stageNum == 4){
        crtMapImage = mapImage4;
    }
    document.documentElement.style.setProperty('--bg-image', `url(${crtMapImage})`);
}

switchBgImage();