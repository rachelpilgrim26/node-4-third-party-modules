/*  ---------------------------
💎 Leap Year Challenge
------------------------------
Make an app that determines if a given year is a leap year! 

Read the instructions in the README.md file in this folder.
------------------------------ */
import moment from "moment";
// console.log("hello world");

const year = process.argv[2];

async function checkLeapYear() {
  const result = moment([year]).isLeapYear();

  result
    ? console.log(`${year} is a leap year!`)
    : console.log(`${year} is not a leap year!`);
}

checkLeapYear();

// const check2000 = moment([2000]).isLeapYear(); // true
// console.log(check2000);

// const check2001 = moment([2001]).isLeapYear(); // false
// console.log(check2001);

// const check2100 = moment([2100]).isLeapYear(); // false
// console.log(check2100);
