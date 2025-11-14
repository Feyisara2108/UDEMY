// let js ='amazing';
// console.log("jonas");
// if(js === 'amazing') alert("JavaScript is FUN!");
// console.log("Feyisara");
// console.log(23);

// let firstName = "Feyisara";
// console.log(firstName);
// console.log(firstName);
// console.log(firstName);

// let PI = 3.1415;
// console.log(PI);

// console.log(typeof false);
// console.log(typeof "Feyisara");
// console.log(typeof 21);
// console.log(typeof javaScriptIsFun);
// console.log(typeof null);


//Maths Operators
// const ageFeyi = 2030 - 2004;
// const ageLayi = 2020 - 2004;
// console.log(ageFeyi, ageLayi );
// console.log(ageFeyi * 2, ageFeyi /10, 3 ** 3);

// const firstName = "Feyisara";
// const lastName = "Arowolo";
// console.log(firstName + " " + lastName);

//Assignment Operators
let x = 20 + 10; //30
x += 10; //x = x + 10 = 40
x *= 5;  //x =x * 5 = 200
x++;   //x = x + 1 = 201
x--;   //x = x - 1 = 200
console.log(x);


//Comparison Operations
//   console.log (ageFeyi >= ageLayi);

//   const now = 2030;
//   const ageFeyi = now - 2004;
//   const ageLayi = now - 2020;

//   console.log(now - 2004 > now - 2020);

   //CODING CHALENGE
//   const markWeight = 78;
//   const markHeight = 1.69;
//   const johnWeight = 92;
//   const johnHeight = 1.95;

//string 
// const firstName = 'Feyisara';
// const job = 'teacher';
// const birthYear = 2004;
// const year = 2025;
// const feyisara = "I'm" + " " + firstName + " " 
// + "a" + " " + (year - birthYear) + " " + "years old" + " " + job + "!";
// console.log(feyisara);

// // Using of backtick is the magic here
// const feyiNew = ` I'm ${firstName}, a ${year - birthYear} years old ${job}!`;
// console.log(feyiNew);


// const calcAge = function(birthYear){
//    return 2037 - birthYear;
// }

// const yearUntilRetirement = function (birthYear, firstName) {
//    const age = 2037 - calcAge(birthYear);
//    const retirement = 65 - age;
//    return `${firstName} retires in ${retirement} years`
// }


//Coding Challenges
// Const calcAverage = (a, b, c) => (a + b + c) / 3;
// console.log(calcAverage(3, 4, 5));

// //Test 1
// const scoreDolphins = calcAverage(44, 23, 71);
// const scoreKoalas = calcAverage(65, 54, 49);
// console.log(scoreDolphins, scoreKoalas);

// const checkWinner = function (avgDolphins, avgKoalas) {
//    if (avgDolphins >= 2 * avgKoalas) {
//       console.log(`Dolphins wins  (${avgKoalas} 
//       vs. ${avgKoalas})`);
//    } else if (avgKoalas >= 2 * avgDolphins) {
//       console.log(`Koalas wins  (${avgKoalas} 
//       vs. ${avgKoalas})`);
//    } else {
//       console.log(`No team wins...`);
//    }  
// }

//ARRAYS
// const friends = ['Leeyah', 'Feyi', 'Dewa'];
// console.log(friends);

// const year = new Array(2001, 2004, 2007);

// console.log([0]);
// console.log([2]);

// console.log(friends.length);


//Array methods
// const friends = ['Leeyah', 'Feyi', 'Dewa'];
// //Add element
// friends.push('Bola');//at the end of the array 
// console.log(friends);
// friends.unshift('kay');// at the beginning of the array
// console.log(friends);

// //remove element
// friends.pop();// remover the array at the end
// console.log(friends);
// friends.shift(); // removes at the beginning
// console.log(friends);

// //indexOf
// console.log(friends.indexOf('feyi'));//use to get the index of an eement in the array return -1 if not present
// console.log(friends.indexOf('kola'));

// //includes
// console.log(friends.includes('Feyi'));//use to get the index of an eement in the array return -1 if not present
// console.log(friends.includes('kola'));

// //we also use includes to write conditionals
// if (friends.includes('Feyi')) {
//    console.log('You have a friend called feyi');
// }

//Coding challenge
const data1 = [17, 21, 23];
const data2 = [12, 5, -5, 0, 4];

//Assignment
// i should print out -5, remove 12 and add 2 to the array and find the indexOf 0

//To print out -5
console.log(data2[2]); //prints out -5 in the console

//To remove 12
// console.log(data2.shift());
//but if the 12 wasnt at the beginning of the array, the best way to remove 12 is
console.log(data2.splice(data2.indexOf(12, 1)));

//to add 2
console.log(data2.push(2)); //will print out 5, because after removint the 12 earlier, the array is ow 4, so adding this 2 make the array 5 back

//to find index0f 0
console.log(data2.indexOf(0)); //will print out 2 since the beginning of the array is 5 now after removing 12






//Objects
// const feyiArray = [
//    'Feyi',
//    'Arowolo',
//    2020 - 2004,
//    'programmer',
//    ['kola', 'dapo', 'dada']
// ];
// console.log(feyiArray);

// const feyi = {
//    firstName: 'Feyi',
//    lastName: 'Arowolo',
//    age: 2020 - 2004,
//    job: 'programmer',
//    friends: ['kola', 'dapo', 'dada'] 
// };

// //Dot Notation
// console.log(feyi.lastName);
// //Bracket Notation
// console.log(feyi['lastName']);

// //How to use the dot and bracket notation to add new properties to the object
// feyi.location = 'Lagos';
// feyi['twitter'] = '@ayokomi21';
// console.log(feyi);

//  //Challenge
//  //Feyi has 3 friends, and her best friens is called Kola
//  console.log(`${feyi.firstName} has ${feyi.friends.length} friends, and her 
//    best friend is called ${feyi.friends[0]} `);

// Object Methods
// const feyi = {
//    firstName: 'Feyi',
//    lastName: 'Arowolo',
//    birthYear: 2004,
//    job: 'programmer',
//    friends: ['kola', 'dapo', 'dada'],
//    hasDriversLicense: true,

//    calcAge: function (birthYear) {
//       return 2004 - birthYear;
//    }
// };
// console.log(feyi.calcAge(2004));
// console.log(feyi['calcAge'](2004));


//coding challenge
// Let's go back to Mark and John comparing their BMIs!
// This time, let’s use objects to implement the calculations!
// Remember:
// BMI = mass / height ** 2 = mass / (height * height).
// (mass in kg and height in meter)

// Tasks:

// For each of them, create an object with properties for their full name, mass, and height (Mark Miller and John Smith).
// Create a calcBMI method on each object to calculate the BMI (the same method on both objects).
// Store the BMI value to a property, and also return it from the method.
// Log to the console who has the higher BMI, together with the full name and the respective BMI.

// Example: "John’s BMI (28.3) is higher than Mark’s (23.9)!"

// TEST DATA:
// Mark weighs 78 kg and is 1.69 m tall.
// John weighs 92 kg and is 1.95 m tall.



const mark = {
   fullName: "Mark Miller",
   mass: 78,
   height: 1.69,
   calcBMI: function () {
      this.bmi = this.mass / this.height ** 2;
      return this.bmi;
   }
}
const john = {
   fullName: "John Smith",
   mass: 92,
   height: 1.95,
   calcBMI: function () {
      this.bmi = this.mass / this.height ** 2;
      return this.bmi;
   }
}
mark.calcBMI();
john.calcBMI();

console.log(mark.bmi, john.bmi);

if (mark.bmi > john.bmi) {
   console.log(`${mark.fullName}'s BMI(${mark.bmi}) 
      is higher than ${john.fullName}'s BMI(${john.bmi}`)
} else if (john.bmi > mark.bmi) {
   console.log(`${john.fullName}'s BMI(${john.bmi}) 
      is higher than ${mark.fullName}'s BMI(${mark.bmi}`)
   
}



//For Loop
// A for loop repeats a block of code a specific number of times until a given condition is no longer true.

//for loop keeps running while codition is TRUE
for (let rep = 1; rep <= 10; rep++) {
   console.log(`lifting weight repitition ${rep}`);
}

//Looping arrays
const feyi = [
   'Feyi',
   'Arowolo',
   2020 - 2004,
   'programmer',
   ['kola', 'dapo', 'dada'],
   true,
]; 
//this is created in reference to the code in line 310 and the ouput on line 313
const types= [];

//This is how i will have to start logging it in the console to see the elements in the array
// console.log([0])
// console.log([1])
// console.log([2])
// console.log([3])
// console.log([4])

//feyi[5] doesnt exist currently so this will log out successfully
for (let i = 0; i < 5; i++) {
   console.log(feyi[i]);
}
//since the index of te array is 5 so this will work perfectly since the length of the 
// array is 5 itself and if any other value is adde to the array it automatically logs it
//  out in the console because of the expression of the .length as the condition is saying
//  it always need to stay below the length of the array we are lopping through
for (let i = 0; i < feyi.length; i++) {
   console.log(feyi[i], typeof feyi[i]); //all these was just to read the values from the feyi array
   //to create a new array which will contain this typeof each of the element
   types[i] = typeof feyi[i];
   //it can also be written like this as written in line 311
   types.push(typeof feyi[i]);
}

console.log(types) //So it will log out the types of the elements in the array like this:
//  (6) ['string', 'string', 'number', 'string', 'object', 'boolean']



//More exercise
const years =  [1992, 2003, 2004, 2020];
const age = [];

for (let i = 0; i < years.length; i++) {
   //to calculate the age of the current year,
   // we do the current year minus year at the current loop position
   age.push(2037 - years[i]); //to add the calculation to the empty array on line 323, we use .push
}
console.log(age);


//CONTINUE AND BREAK
// Break is used to completely terminate the whole loop while continue
// is use to skip the current iteration of the loop and continue to the next one

console.log('---Only Strings---') // the only ones it will log out of the console will be the strings in the feyi array
for (let i = 0; i < feyi.length; i++) {
   if (typeof feyi[i] !== 'string') continue;
   console.log(feyi[i], typeof feyi[i]); //this code here wouldnt be executed in the current iteration or wouldnt even be reached at all 
}

console.log('---BREAK WITH NUMBER---') // the only ones it will log out of the console will be any value that comes before the nunber and whhen it get to the numbebr, it breaks and nothing is logged out again
for (let i = 0; i < feyi.length; i++) {
   if (typeof feyi[i] === 'number') break;
   console.log(feyi[i], typeof feyi[i]); //this code here wouldnt be executed in the current iteration or wouldnt even be reached at all 
}


//Looping backwards and loop in loop
const jonas = [
   'jonas',
   'Arowolo',
   2020 - 2004,
   'programmer',
   ['kola', 'dapo', 'dada'],
];

//TO LOOP BACKWARD
for (let i = jonas.length - 1; i >= 0; i--) { //these are just like the opposite and there is jonas.length - 1 
// becasue we want outrightly always count the number of array we have everytime, this just does the magic and 
// if its small as well, we can write the nymer and it seem fit 
   console.log(i, jonas[i]);
}

//Loop in a loop
for (let exercise = 1; exercise < 4; exercise ++) {
   console.log(`-------Starting exercise ${exercise}`);

   //the loop inside a loop so for each exercise we can
   // have the 5 repition we want and the repitions themselves are a loop
   for ( let rep = 1; rep < 6; rep++) {
      console.log(`Lifting weight repition ${rep}`)
   }
}

//While Loop
//this for loop here is for comparison on the difference of for and while loop
// for (let rep = 1; rep <= 10; rep++) {
//    console.log(`lifting weight repitition ${rep}`);
// }

 //for while loop, we can only specify a condition,
 // it is called while loop because it will run while the condition at its front is true 
 let rep = 1;
 while (rep <= 10) {
   console.log(`While: lifting weight repitition ${rep}`);
   rep++;
 }

//Exercise
//an example that depends on a random variabe , so we roll a dice and keep reolling the dice till we get 6, then when we get 6, we stop
let dice = Math.random() * 6    //Math.random() would cretae a number between 0 and 1 and it will give an answer in decimal number
console.log(dice);
//to take off the decimal part is why the Math.trunc is here
let game = Math.trunc(Math.random() * 6) + 1;
console.log(dice);

//to keep rolling the oop until we roll a 6, then the conditin of the loop will be
while ( dice !== 6) { //this ( dice !== 6) means dice different fron 6 and apparently its different
   console.log(`You rolled a ${dice}`); //any number thst comes out first will be the first random number of the dice that will e logged out in the console
   d
}

//coding challenge
const bills = [22, 295, 176, 440, 37, 105, 1100, 86, 52];
const tips = [];
const totals = [];

//loop over the bills array, and then fil up the tip and totals array
for  ( let i = 0; i < bills.length; i++) {
   const tip = calcTip(bills[i]);
   tips.push(tips);
   totals.push(tips + bills[i]);
}
console.log(bills, tips, totals);


//DOM and Event Manipulator













































