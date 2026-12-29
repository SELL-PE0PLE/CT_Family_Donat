/* ============================================================
   CONFIG
   ============================================================ */

const tg = window.Telegram.WebApp;
tg.expand();
tg.requestFullscreen();

const SELLER_LINK = ['https:/', 't.me', 'Dinis_xru_xru'].join('/');

const STARS_PRICES = {
    50: 69,
    100: 139,
    150: 209,
    200: 279,
    250: 349,
    300: 419,
    350: 490,
    500: 699,
    750: 1049,
    1000: 1399,
    1500: 2099
};
const STARS_ALLOWED = Object.keys(STARS_PRICES).map(Number);
const STARS_MIN = 50;
const STARS_MAX = 1500;

const ROBUX_RATE = 1.25;
const ROBUX_MIN = 50;
const ROBUX_MAX = 1500;
const ROBUX_STEP = 50;
