const sleep = (msec) => new Promise((resolve) => setTimeout(resolve, msec));
const imageElement = document.getElementById('top-image');
const imageList = [];
const DANCE_HTML = 'dance.html';
const HOOP_HTML = 'hoop.html';

let max = 0;
let imagePath = '';
let documentName = '';

// 一定時間ごとに画像を変える
async function changeImage(element, images, idx, interval) {
    await sleep(interval);
    element.src = images[idx];
    changeImage(
        element,
        images,
        ((idx + 1) % images.length), 
        interval
    );
}

// ムービー上映
function playMovie() {
  switch (documentName) {
    case DANCE_HTML:
      imagePath = './img/top/dance_';
      max = 5;
      break;
    case HOOP_HTML:
      imagePath = './img/hoop/hoop_';
      max = 3;
      break;
  }
  for (let i=0; i<=max; i++) {
    imageList.push(imagePath + i + '.png');
  }
  changeImage(imageElement, imageList, 0, 100);
}

window.addEventListener('load', () => {
    // 画面がロードされたらドキュメント名取得
    documentName = window.location.pathname.split('/').pop();
    playMovie();
});