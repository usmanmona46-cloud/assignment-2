
//write a javascript code to output
//1. you qualified for a discounted ticket or regular ticket pricing applies.
// let isStudent = true
// let isSeniorCitizen = false
// let isWeekday = true
// if ((isSeniorCitizen && isWeekday) || isSeniorCitizen){
//     console.log('You qualify for a discounted ticket.')
// }else {
//     console.log('Regular ticket pricing applies.')
// }

// let studentAge = 16;
// let weekdays = 'Monday';
// let seniorcitizen = 15;

// if (studentAge <= 16 && (weekdays !== 'Saturday' || weekdays !== 'Sunday') || seniorcitizen >= 65) {
//     console.log('You are qualified for a discounted price')
// } else {
//     console.log('Regular ticket pricing applies')
// }

// //if .. else..
// let mathGrade = 45;

// if (mathGrade >= 90) {
//     console.log('A+')
// } else if (mathGrade >= 80) {
//     console.log('A-')

// } else if (mathGrade >= 70) {
//     console.log('B+')
// } else if (mathGrade >= 60) {
//     console.log('B-')
// } else {
//     console.log('Retake')
// }


// //Ternary operator
// let myFavFood = 'Rice';

// myFavFood === 'beans' ? console.log('that is my food') : console.log('that is not it ')

// let message;
// let isloggedIn = true;

// let myText = isloggedIn === true ? message = 'He has logged in' : message = 'he has not loogged in';
// console.log(myText)
// console.log(message)

// //switch
// let currentDay = new Date().getDay();
// let output;

// switch (currentDay) {
//     case 0:
//         output = 'Sunday';
//         break;
//     case 1:
//         output = "Monday";
//         break;
//     case 2:
//         output = 'Tuesday';
//         break;
//     case 3:
//         output = 'Wedneday';
//         break;
//     case 4:
//         output = 'Thursday';
//         break;
//     case 5:
//         output = 'Friday';
//         break;
//     case 6:
//         output = 'Saturday';
//         break;
//     default:
//         output = 'Its not a day'


// }
// console.log(output)


// let mark = 78;
// let grades;

// switch (true) {
//     case mark >= 90:
//         grades = 'A+';
//         break;
//     case mark >= 80:
//         grades = 'A-';
//         break;
//     case mark >= 70:
//         grades = 'B+';
//         break;
//     case mark >= 60:
//         grades = 'B-';
//         break;
//     default:
//         grades = 'Retake'
// }
// console.log(grades)

// //Loop
// for (index = 0; index <= 20; index++) {
//     console.log(index);

// }

// for (i = 0; i <= 20; i++) {
//     if (i % 2 === 1) {
//         console.log(i)
//     }
// }


// for (i = 0; i <= 20; i++) {
//     if (i % 2 === 1) {
//         console.log(i)
//     }
// }

// let aa = 'a';
// for (i = 0; i <= 20; i++) {
//     if (i % 2 === 0) {
//         console.log(i + aa)
//     }
// }

// 1. write a foreloop that counts backwards from 10 to 1 and then logs blast off at the end.

// 2. write a foreloop that calculates the sum of all numbers from 0 to 20.

// 3. write a foreloop that iterates from number 1 to 50.
// 3i. for multiples of 3, log fizz instead of the number.
// 3ii. for multiples of 5, log buzz. 
// 3iii. for numbers which are multiples of both 3 and 5, log fizzbuzz.

for (i = 10; i >= 1; i-- ){
    console.log (i);
}
console.log('blast off');

let sum = 0;
for (i =0; i <=20; i++){
    sum += i
}
console.log(sum);


for (i = 1; i <= 50; i++){
    if (i % 3 === 0 && i % 5 === 0){
        console.log('fizz buzz')
    }
    else if (i % 3 === 0){
        console.log('fizz')
    }
    else if (i % 5 === 0){
        console.log('buzz')
    }
}