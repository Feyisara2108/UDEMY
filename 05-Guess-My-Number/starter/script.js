'use strict';


console.log(document.querySelector('.message') .textContent);  // this is me basecally seleting an element from a page
document.querySelector('.message') .textContent = 'Correct Number!';
console.log(document.querySelector('.message') .textContent);

document.querySelector('.number') .textContent = 13;
document.querySelector('.score') .textContent = 10

document.querySelector('.guess') .value = 23;
console.log(document.querySelector('.guess') .value);