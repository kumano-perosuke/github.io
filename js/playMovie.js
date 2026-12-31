const sleep = (msec) => new Promise((resolve) => setTimeout(resolve, msec));
const ID_DANCE = "dance";
const ID_TAISOU = "taisou";
const ID_NEW_YEAR = "newYear"
const ID_HOOP = "hoop";
const ID_PINPON = "pinpon";
const ID_DRAW_PEROSUKE = "draw-perosuke";
const ID_NAWATOBI = "nawatobi";
const ID_ANBA = "anba";
//const playingMovies = [];

// 一定時間ごとに画像を変える
async function changeImage(element, images, idx, interval) {
    if (images.length <= 1) {
      return;
    }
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
export default function playMovie(id) {
  let max = 0;
  let imagePath = '';
  let speed = 100;
  let imageList = [];
  switch (id) {
    case ID_DANCE:
      imagePath = './img/dance/dance_';
      max = 5;
      break;
    case ID_TAISOU:
      imagePath = './img/taisou/taisou_';
      max = 8;
      speed = 200;
      break;
    case ID_NEW_YEAR:
      console.log(ID_NEW_YEAR);
      imagePath = './img/newYear/2027_';
      max = 1;
      speed = 300;
      break;
    case ID_HOOP:
      imagePath = './img/hoop/hoop_';
      max = 3;
      break;
    case ID_PINPON:
      imagePath = './img/pinpon/pinpon_';
      max = 16;
      break;
    case ID_DRAW_PEROSUKE:
      imagePath = './img/drawPerosuke/drawPerosuke_';
      max = 53;
      speed = 400;
      break;
    case ID_NAWATOBI:
      imagePath = './img/nawatobi/nawatobi_';
      max = 1;
      speed = 120;
      break;
    case ID_ANBA:
      imagePath = './img/anba/anba_';
      max = 3;
      speed = 120;
      break;
  }
  for (let i=0; i<=max; i++) {
    imageList.push(imagePath + i + '.png');
  }
  //playingMovies.push(id);
  const element = document.getElementById(id);
  if(element) {
    changeImage(element , imageList, 0, speed);
  }
}