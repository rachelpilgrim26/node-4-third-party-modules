/* ---------------------------
💎 Sign Finder Challenge
------------------------------
Create a Node.js app that determines the astrological and zodiac signs for the user based on their birthday.

Read the instructions in the README.md file in this folder.
---------------------------- */

import { getSign, getZodiac } from "horoscope";

console.log(process.argv);

const month = Number(process.argv[2]);
const day = Number(process.argv[3]);
const year = Number(process.argv[4]);

async function findSigns() {
  const astroSign = getSign({ month, day });
  const zodiacSign = getZodiac(year);

  console.log(
    `Your astrological sign is ${astroSign} and your zodiac sign is ${zodiacSign}`
  );
}

findSigns();
