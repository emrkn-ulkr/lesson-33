
const { fifaData } = require('./fifa.js');

const finallerdekiGolSayilari = (maclar) => {
    const sonuc = {};
    maclar
        .filter((mac) => mac.Stage === 'Final')
        .forEach((mac) => {
            const evSahibi = mac['Home Team Name'];
            const deplasman = mac['Away Team Name'];
            const evSahibiGolleri = mac['Home Team Goals'];
            const deplasmanGolleri = mac['Away Team Goals'];
            if (!sonuc[evSahibi]) {
                sonuc[evSahibi] = 0;
            }
            sonuc[evSahibi] += evSahibiGolleri;
            if (!sonuc[deplasman]) {
                sonuc[deplasman] = 0;
            }
            sonuc[deplasman] += deplasmanGolleri;
        });
    return sonuc;
};

module.exports = finallerdekiGolSayilari;
