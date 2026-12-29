/* ============================================================
   DATA
   ============================================================ */

function imgUrl(host, path) {
    return 'ht' + 'tps:/' + '/' + host + '/' + path;
}

const productsData = {
    'Telegram': [
        {
            name: 'Telegram Premium',
            desc: 'Подписка Telegram Premium на 1 месяц',
            price: '',
            filter: 'Premium',
            img: imgUrl('i.ibb.co', 'RkLvqms5/IMG-20260920-224429-549.jpg'),
            options: [
                { label: 'Без входа', price: '265 ₽' },
                { label: 'Со входом', price: '250 ₽' }
            ]
        },
        {
            name: 'Telegram Premium',
            desc: 'Подписка Telegram Premium на 3 месяца',
            price: '',
            filter: 'Premium',
            img: imgUrl('i.ibb.co', '8LhQLbYT/IMG-20260920-224550-595.jpg'),
            options: [
                { label: '🎁 Подарком', price: '950 ₽' }
            ]
        },
        {
            name: 'Telegram Premium',
            desc: 'Подписка Telegram Premium на 6 месяцев',
            price: '',
            filter: 'Premium',
            img: imgUrl('i.ibb.co', 'xqcQX4Hc/IMG-20260920-224740-600.jpg'),
            options: [
                { label: '🎁 Подарком', price: '1150 ₽' }
            ]
        },
        {
            name: 'Telegram Premium',
            desc: 'Подписка Telegram Premium на 12 месяцев',
            price: '',
            filter: 'Premium',
            img: imgUrl('i.ibb.co', 'B55rkbc4/IMG-20260920-224844-835.jpg'),
            options: [
                { label: '✈️ Без входа', price: '1700 ₽' },
                { label: '✈️ Со входом', price: '1650 ₽' },
                { label: '🎁 Подарком', price: '2050 ₽' }
            ]
        },
        {
            name: 'Telegram Premium',
            desc: 'Подписка Telegram Premium на 24 месяца',
            price: '',
            filter: 'Premium',
            img: imgUrl('i.ibb.co', '1fRbCc0B/IMG-20260920-225006-007.jpg'),
            options: [
                { label: '✈️ Без входа', price: '2750 ₽' },
                { label: '✈️ Со входом', price: '2700 ₽' }
            ]
        }
    ],
    'Brawl Stars': [
        {
            name: 'Brawl Pass',
            desc: 'Пропуск Brawl Pass для Brawl Stars',
            price: '',
            filter: 'Passes',
            img: imgUrl('i.ibb.co', 'Ng15RvPP/Picsart-26-09-17-20-28-16-938.png'),
            options: [
                { label: 'Со входом', price: '780 ₽' }
            ]
        },
        {
            name: 'Brawl Pass Plus',
            desc: 'Пропуск Brawl Pass Plus для Brawl Stars',
            price: '',
            filter: 'Passes',
            img: imgUrl('i.ibb.co', 'Ndk8RD9K/Picsart-26-09-17-20-31-03-326.png'),
            options: [
                { label: 'Со входом', price: '1100 ₽' }
            ]
        },
        {
            name: 'Pro Pass',
            desc: 'Пропуск Pro Pass для Brawl Stars',
            price: '',
            filter: 'Passes',
            img: imgUrl('i.ibb.co', 'v4BRJb13/Picsart-26-09-17-20-33-36-994.png'),
            options: [
                { label: 'Со входом', price: '2075 ₽' }
            ]
        },
        {
            name: '30 Gems',
            desc: 'Игровая валюта Brawl Stars — 30 гемов',
            price: '',
            filter: 'Gems',
            img: imgUrl('iili.io', '8aEj5P9T.jpg'),
            options: [
                { label: 'Со входом', price: '200 ₽' }
            ]
        },
        {
            name: '80 Gems',
            desc: 'Игровая валюта Brawl Stars — 80 гемов',
            price: '',
            filter: 'Gems',
            img: imgUrl('iili.io', 'oVhZ67Zb.jpg'),
            options: [
                { label: 'Со входом', price: '450 ₽' }
            ]
        },
        {
            name: '170 Gems',
            desc: 'Игровая валюта Brawl Stars — 170 гемов',
            price: '',
            filter: 'Gems',
            img: imgUrl('iili.io', 'BKd2AtsV.jpg'),
            options: [
                { label: 'Со входом', price: '870 ₽' }
            ]
        },
        {
            name: '360 Gems',
            desc: 'Игровая валюта Brawl Stars — 360 гемов',
            price: '',
            filter: 'Gems',
            img: imgUrl('iili.io', 'dA9EknRb.jpg'),
            options: [
                { label: 'Со входом', price: '1700 ₽' }
            ]
        },
        {
            name: '950 Gems',
            desc: 'Игровая валюта Brawl Stars — 950 гемов',
            price: '',
            filter: 'Gems',
            img: imgUrl('iili.io', 'GzCjyYcn.jpg'),
            options: [
                { label: 'Со входом', price: '4300 ₽' }
            ]
        },
        {
            name: '2000 Gems',
            desc: 'Игровая валюта Brawl Stars — 2000 гемов',
            price: '',
            filter: 'Gems',
            img: imgUrl('iili.io', 'xZqXRkDv.jpg'),
            options: [
                { label: 'Со входом', price: '8400 ₽' }
            ]
        }
    ],
    'Roblox': [],
    'Clash Royale': [],
    'Clash of Clans': [],
    'Standoff 2': [
        {
            name: 'Gold',
            desc: 'Игровая валюта Standoff 2 — 100 Gold',
            price: '110 ₽',
            filter: 'Gold',
            img: imgUrl('i.ibb.co', 'RT7PYTRM/Picsart-26-09-22-22-01-57-361.jpg')
        },
        {
            name: 'Gold',
            desc: 'Игровая валюта Standoff 2 — 500 Gold',
            price: '500 ₽',
            filter: 'Gold',
            img: imgUrl('i.ibb.co', 'qYJw4Wks/Picsart-26-09-23-00-02-28-285.jpg')
        },
        {
            name: 'Gold',
            desc: 'Игровая валюта Standoff 2 — 1000 Gold',
            price: '820 ₽',
            filter: 'Gold',
            img: imgUrl('i.ibb.co', 'jPNxpZ5c/Picsart-26-09-23-00-04-58-992.jpg')
        },
        {
            name: 'Gold',
            desc: 'Игровая валюта Standoff 2 — 3000 Gold',
            price: '1800 ₽',
            filter: 'Gold',
            img: imgUrl('i.ibb.co', 'qMwwF29t/Picsart-26-09-23-00-06-17-829.jpg')
        }
    ]
};

const filtersData = {
    'Telegram': ['Stars', 'Premium', 'Другое'],
    'Brawl Stars': ['Gems', 'Passes', 'Другое'],
    'Roblox': ['Robux', 'Другое'],
    'Clash Royale': ['Gems', 'Passes', 'Другое'],
    'Clash of Clans': ['Gems', 'Passes', 'Другое'],
    'Standoff 2': ['Gold', 'Gold Passes', 'Другое']
};

let currentCategory = '';
let currentFilter = 'all';
let currentProducts = [];
