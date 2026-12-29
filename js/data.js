/* ============================================================
   DATA
   ============================================================ */

const productsData = {
    'Telegram': [
        {
            name: 'Telegram Premium',
            desc: 'Подписка Telegram Premium на 1 месяц',
            price: '',
            filter: 'Premium',
            img: 'https://ibb.co',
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
            img: 'https://ibb.co',
            options: [
                { label: '🎁 Подарком', price: '950 ₽' }
            ]
        },
        {
            name: 'Telegram Premium',
            desc: 'Подписка Telegram Premium на 6 месяцев',
            price: '',
            filter: 'Premium',
            img: 'https://ibb.co',
            options: [
                { label: '🎁 Подарком', price: '1150 ₽' }
            ]
        },
        {
            name: 'Telegram Premium',
            desc: 'Подписка Telegram Premium на 12 месяцев',
            price: '',
            filter: 'Premium',
            img: 'https://ibb.co',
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
            img: 'https://ibb.co',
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
            img: 'https://i.ibb.co/Ng15RvPP/Picsart-26-09-17-20-28-16-938.png',
            options: [
                { label: 'Со входом', price: '780 ₽' }
            ]
        },
        {
            name: 'Brawl Pass Plus',
            desc: 'Пропуск Brawl Pass Plus для Brawl Stars',
            price: '',
            filter: 'Passes',
            img: 'https://i.ibb.co/Ndk8RD9K/Picsart-26-09-17-20-31-03-326.png',
            options: [
                { label: 'Со входом', price: '1100 ₽' }
            ]
        },
        {
            name: 'Pro Pass',
            desc: 'Пропуск Pro Pass для Brawl Stars',
            price: '',
            filter: 'Passes',
            img: 'https://i.ibb.co/v4BRJb13/Picsart-26-09-17-20-33-36-994.png',
            options: [
                { label: 'Со входом', price: '2075 ₽' }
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
            img: 'https://ibb.co'
        },
        {
            name: 'Gold',
            desc: 'Игровая валюта Standoff 2 — 500 Gold',
            price: '500 ₽',
            filter: 'Gold',
            img: 'https://ibb.co'
        },
        {
            name: 'Gold',
            desc: 'Игровая валюта Standoff 2 — 1000 Gold',
            price: '820 ₽',
            filter: 'Gold',
            img: 'https://ibb.co'
        },
        {
            name: 'Gold',
            desc: 'Игровая валюта Standoff 2 — 3000 Gold',
            price: '1800 ₽',
            filter: 'Gold',
            img: 'https://ibb.co'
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
