import playMovie from './playMovie.js';
import changeSource from './changeSource.js';
import changeHtml from './changeHtml.js';

//ID
const ID_MENU_HOME = 'menu-home';
const ID_MENU_SELF_INTRO = 'menu-self-intro';
const ID_MENU_ART_BOOK = 'menu-art-book';
const ID_MENU_CERTIFICATIONS_LIST = 'menu-certifications-list';
const ID_MENU_UPDATE_HISTORY = 'menu-update-history';
const ID_DANCE = 'dance';
const ID_TAISOU = 'taisou';
const ID_NEW_YEAR = 'newYear';
const ID_HOOP = 'hoop';
const ID_DRAW_PEROSUKE = "draw-perosuke";
const ID_PINPON = 'pinpon';
const ID_nawatobi = 'nawatobi';
const ID_ANBA = 'anba';
const ID_CONTENTS = 'contents';
const ID_HEADER_MOVIE = 'header-movie';
const ID_CLICK_ME = 'clickMe';
const ID_EVENTS = 'events';
const ID_SIGNS = 'signs';
const ID_SCHOOL = 'school';
const ID_BUSINESS = 'business';
const ID_DAILY_LIFE = 'dailyLife';
const ID_MODAL_IMAGE = 'modal-image';
const ID_PICTURE_MODAL = 'picture-modal';
const ID_CLOSE_BUTTON = 'close-button';
const ID_PRINT_BUTTON = 'print-button';
const ID_PRINT_TARGET = 'print-target';

//PATH
const PATH_HOME = './home.html';
const PATH_SELF_INTRO = './selfIntroduction.html';
const PATH_ART_BOOK = './artBook.html';
const PATH_EVENTS = './events.html';
const PATH_SIGNS = './signs.html';
const PATH_SCHOOL = './school.html';
const PATH_BUSINESS = './business.html';
const PATH_DAILY_LIFE = './dailyLife.html';
const PATH_CERTIFICATIONS_LIST = './certifications.html';
const PATH_UPDATE_HISTORY = './updateHistory.html';
const PATH_CLICK_ME = './img/clickMe/clickMe.png';
const PATH_IYAN_H = './img/clickMe/iyanH.png';

// HTML
const HTML_DANCE = '<img src=\"./img/dance/dance_0.png\" id=\"dance\" class=\"movie\"></img>';
const HTML_TAISOU = '<img src=\"./img/taisou/taisou_0.png\" id=\"taisou\" class=\"movie\"></img>';
const HTML_NEW_YEAR = '<img src=\"./img/newYear/2027_0.png\" id=\"newYear\" class=\"movie\"></img>';
const HTML_HOOP = '<img src=\"./img/hoop/hoop_0.png\" id=\"hoop\" class=\"movie\"></img>';
const HTML_PINPON = '<img src=\"./img/pinpon/pinpon_0.png\" id=\"pinpon\" class=\"movie\"></img>';
const HTML_NAWATOBI = '<img src=\"./img/nawatobi/nawatobi_0.png\" id=\"nawatobi\" class=\"movie\"></img>';
const HTML_ANBA = '<img src=\"./img/anba/anba_0.png\" id=\"anba\" class=\"movie\"></img>';

//CLASS
const CLASS_MOVIE = 'movie';
const MENU_BUTTON = 'menu-button';
const POPUP_PICTURE = 'popup-picture';
const CERTIFICATIONS_POPUP_PICTURE = 'certifications-popup-picture';

//ELEMENT
const DOC_MENU_HOME = document.getElementById(ID_MENU_HOME);
const DOC_MENU_SELF_INTRO = document.getElementById(ID_MENU_SELF_INTRO);
const DOC_MENU_ART_BOOK = document.getElementById(ID_MENU_ART_BOOK);
const DOC_MENU_CERTIFICATIONS_LIST = document.getElementById(ID_MENU_CERTIFICATIONS_LIST);
const DOC_MENU_UPDATE_HISTORY = document.getElementById(ID_MENU_UPDATE_HISTORY);
const DOC_CLICK_ME = document.getElementById(ID_CLICK_ME);
//const movies = document.getElementsByClassName(CLASS_MOVIE);
const menuButtons = document.getElementsByClassName(MENU_BUTTON);
const eventsButton = document.getElementById(ID_EVENTS);
const schoolButton = document.getElementById(ID_SCHOOL);
const businessButton = document.getElementById(ID_BUSINESS);
const dailyLifeButton = document.getElementById(ID_DAILY_LIFE);
const signsButton = document.getElementById(ID_SIGNS);
const pictures = document.getElementsByClassName(POPUP_PICTURE);
const certificationsPictures = document.getElementsByClassName(CERTIFICATIONS_POPUP_PICTURE);
const modalImage = document.getElementById(ID_MODAL_IMAGE);
const modal = document.getElementById(ID_PICTURE_MODAL);
const closeButton = document.getElementById(ID_CLOSE_BUTTON);
const printButton = document.getElementById(ID_PRINT_BUTTON);

//最初、ホームボタンを赤字にする
window.addEventListener('load', () => {
    if (DOC_MENU_HOME) {
        document.getElementById(ID_MENU_HOME).style.color = "red";
    }
    //ムービー
    const movies = document.getElementsByClassName(CLASS_MOVIE);
    for (let i = 0; i < movies.length; i++) {
        if (movies[i].complete) {
            playMovie(movies[i].id);
        }
    }
})

//ムービー
/*for (let i = 0; i < movies.length; i++) {
    if (movies[i].complete) {
        playMovie(movies[i].id);
    }
}*/

//メニュー
for (let i = 0; i < menuButtons.length; i++) {
    if (menuButtons[i]) {
        menuButtons[i].addEventListener('click', () => {
            menuButtons[i].style.color = "red";
            for (let j = 0; j < menuButtons.length; j++) {
                if (j != i) {
                    menuButtons[j].style.color = "black";
                }
            }
        });
    }
}

//ホーム
if (DOC_MENU_HOME) {
    DOC_MENU_HOME.addEventListener('click', () => {
        document.getElementById(ID_MENU_HOME).style.color = "red";
        changeSource(ID_CONTENTS, PATH_HOME);
        /*changeHtml(ID_HEADER_MOVIE, HTML_DANCE);*/
        //changeHtml(ID_HEADER_MOVIE, HTML_TAISOU);
        changeHtml(ID_HEADER_MOVIE, HTML_NEW_YEAR);
        //playMovie(ID_DANCE);
        //playMovie(ID_TAISOU);
        playMovie(ID_NEW_YEAR);
    });
}

//自己紹介
if (DOC_MENU_SELF_INTRO) {
    DOC_MENU_SELF_INTRO.addEventListener('click', () => {
        document.getElementById(ID_MENU_HOME).style.color = "black";
        changeSource(ID_CONTENTS, PATH_SELF_INTRO);
        changeHtml(ID_HEADER_MOVIE, HTML_HOOP);
        playMovie(ID_HOOP);
        //playMovie(ID_DRAW_PEROSUKE);
    });
}

//イラスト集
if (DOC_MENU_ART_BOOK) {
    DOC_MENU_ART_BOOK.addEventListener('click', () => {
        document.getElementById(ID_MENU_HOME).style.color = "black";
        changeSource(ID_CONTENTS, PATH_ART_BOOK);
        changeHtml(ID_HEADER_MOVIE, HTML_PINPON);
        playMovie(ID_PINPON);
    });
}

//イラストを拡大表示
for (let i = 0; i < pictures.length; i++) {
    let picture = pictures[i];
    picture.addEventListener('click', () => {
        // 画像の座標・大きさを取得
        const rect = picture.getBoundingClientRect();
        // モーダルの位置設定
        //modal.style.top = `6vh`;
        modal.style.left = `18vw`;
        modal.style.top = `${rect.top - rect.height * 0.2}px`;
        //modal.style.left = `${rect.left - rect.width * 0.2}px`;
        // モーダルの大きさ設定
        modal.style.height = `36vh`;
        modal.style.width = `60vw`;
        /*modal.style.height = `${rect.height * 1.4}px`;
        modal.style.width = `${rect.width * 1.4}px`;*/
        // クリックされた画像のURLをセット
        modalImage.src = picture.src;
        // 画像の大きさ設定
        modalImage.style.height = `30vh`;
        modalImage.style.width = `50vw`;
        /*modalImage.style.height = `${rect.height * 1.1}px`;
        modalImage.style.width = `${rect.width * 1.1}px`;*/
        // モーダルを表示
        modal.showModal();
    });
}

//certificationsPictures
for (let i = 0; i < certificationsPictures.length; i++) {
    let picture = certificationsPictures[i];
    picture.addEventListener('click', () => {
        // 画像の座標・大きさを取得
        const rect = picture.getBoundingClientRect();
        // モーダルの位置設定
        modal.style.left = `12vw`;
        modal.style.top = `8vw`;
        //modal.style.top = `${rect.top - rect.height * 0.2}px`;
        // モーダルの大きさ設定
        modal.style.height = `36vh`;
        modal.style.width = `48vw`;
        // クリックされた画像のURLをセット
        modalImage.src = picture.src;
        // 画像の大きさ設定
        modalImage.style.height = `30vh`;
        modalImage.style.width = `50vw`;
        // モーダルを表示
        modal.showModal();
    });
}

// 閉じるボタンで非表示
if (closeButton) {
    closeButton.addEventListener('click', () => {
        modal.close();
    });
}

// モーダルの外側（暗い背景）をクリックした時も閉じる
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.close();
        }
    });
}

if (printButton) {
    printButton.addEventListener('click', () => {
        modalImage.classList.add(ID_PRINT_TARGET);
        window.print();
        modalImage.classList.remove(ID_PRINT_TARGET);
    });
}

//イラスト集-季節
if (eventsButton) {
    eventsButton.addEventListener('click', () => {
        changeSource("art-book-body", PATH_EVENTS);
    });
}

//イラスト集-日常
if (dailyLifeButton) {
    dailyLifeButton.addEventListener('click', () => {
        changeSource("art-book-body", PATH_DAILY_LIFE);
    });
}

//イラスト集-学校
if (schoolButton) {
    schoolButton.addEventListener('click', () => {
        changeSource("art-book-body", PATH_SCHOOL);
    });
}

if (businessButton) {
    businessButton.addEventListener('click', () => {
        changeSource("art-book-body", PATH_BUSINESS);
    });
}
//イラスト集-道案内・標識
if (signsButton) {
    signsButton.addEventListener('click', () => {
        changeSource("art-book-body", PATH_SIGNS);
    });
}

//資格一覧
if (DOC_MENU_CERTIFICATIONS_LIST) {
    DOC_MENU_CERTIFICATIONS_LIST.addEventListener('click', () => {
        document.getElementById(ID_MENU_HOME).style.color = "black";
        changeSource(ID_CONTENTS, PATH_CERTIFICATIONS_LIST);
        changeHtml(ID_HEADER_MOVIE, HTML_NAWATOBI);
        playMovie(ID_nawatobi);
    });
}

//更新履歴
if (DOC_MENU_UPDATE_HISTORY) {
    DOC_MENU_UPDATE_HISTORY.addEventListener('click', () => {
        document.getElementById(ID_MENU_HOME).style.color = "black";
        changeSource(ID_CONTENTS, PATH_UPDATE_HISTORY);
        changeHtml(ID_HEADER_MOVIE, HTML_ANBA);
        playMovie(ID_ANBA);
    });
}

//クリックして
if (DOC_CLICK_ME) {
    DOC_CLICK_ME.addEventListener('click', () => {
        changeSource(ID_CLICK_ME, PATH_IYAN_H);
        setTimeout(() => {
            changeSource(ID_CLICK_ME, PATH_CLICK_ME);
        }, 2000);
    });
}

