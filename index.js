// 📌 Practice Questions (Easy → Medium)
// 1. Variables & Operators
// Ek program banao jo do numbers input le aur unka sum, difference, product aur division print kare.
// Temperature Celsius me input lo aur Fahrenheit me convert karo.
// Do numbers me se bada number print karo.

// let x = parseInt(prompt("enter first number: "));
// let y = parseInt(prompt("enter second number: "));
// console.log(x+y);
// console.log(x-y);
// console.log(x*y);
// console.log(x/y);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<


// let t = parseFloat(prompt("enter the temperature: "));
// let f = (t*9/5)+32;
// console.log(t ,"is", f, "in fahrenheit");

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// let b = 90;
// let s = 10;
// if(b>s){
//     console.log("greater",b)
//     }
//   else{
//     console.log("smaller",s);
    
//   }

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// 2. Conditionals (if/else, ternary, switch)
// Ek program banao jo check kare ki number even hai ya odd.

// Age input lo → agar 18 se zyada hai to "Eligible to vote", warna "Not eligible" print karo.

// Month number input lo (1–12) → month ka naam print karo using switch.

// Marks input lo → grade assign karo:

// 90+ → A

// 80–89 → B

// 70–79 → C

// 60–69 → D

// 60 se kam → Fail

///////////////////////////////////////////////////////////////////////////////////
// let num = parseInt(prompt("enter a number"));
// if(num % 2 == 0){
//     console.log("number is even");
//     }
//     else{
//         console.log("number is odd");
        
//     };

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<,

// let age = parseInt(prompt("enter your age: "));
// if(age > 18){
//     console.log("eligible to vote");
// }
// else{
//     console.log("not eligible");
    
// };

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// let day = parseInt(prompt("enter month number: "));
// switch (day) {
//     case 1:
//         console.log("january");
//         break;
//     case 2:
//         console.log("February");
//         break;
//     case 3:
//         console.log("March");
//         break;
//     case 4:
//         console.log("April");
//         break;
//     case 5:
//         console.log("May");
//         break;
//     case 6:
//         console.log("june");
//         break;
//     case 7:
//         console.log("july");
//         break;
//     case 8:
//         console.log("August");
//         break;
//     case 9:
//         console.log("September");
//         break;
//     case 10:
//         console.log("October");
//         break;
//     case 11:
//         console.log("November");
//         break;
//     case 12:
//         console.log("December");
//         break;

//     default:
//         console.log("invalid number");
        
//         break;
// }
// console.log(day);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// let marks = parseInt(prompt("enter your marks: "));
// let grade;
// switch (true) {
//     case (marks > 90 && marks<100):
//         console.log("A");
//         break;
//     case (marks >=80 && marks<90):
//         console.log("b");
//         break;
//     case (marks >=70 && marks<80):
//         console.log("c");
//         break;
//     case (marks >=60 && marks<70):
//         console.log("d");
//         break;

//     default:
//         console.log("detained");
        
//         break;
// }
// console.log(marks);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// 3. Loops
// 1 se 10 tak ke numbers print karo using for loop.

// 1 se 20 tak ke sirf even numbers print karo.

// Ek number ka factorial nikalne ka program likho.

// Fibonacci series ka program likho (first 10 terms).

// 1 se 100 tak numbers print karo lekin:

// Agar number 3 ka multiple hai → "Fizz"

// Agar 5 ka multiple hai → "Buzz"

// Agar dono ka multiple hai → "FizzBuzz"

///////////////////////////////////////////////////////////////////////////////////

// for(let i=1;i<11;i++){
// console.log(i);
// };

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// for (let i = 1; i <=20 ; i++) {
//     if(i % 2 == 0){
//         console.log(i);
//     }
// };

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// let num = 5;
// let result=1;
// for(let i =1;i<=num; i++){
//     result = result*i;
    
//     }
//     console.log(result);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<,,,
    
// Fibonacci series ka program likho (first 10 terms).

// let num = 10;
// let a = 0, b = 1;

// console.log(a);
// console.log(b);

// for(let i=2;i<num;i++){
//     let c = a+b;
//     console.log(c);
//     a= b;
//     b = c;
// }

///<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<,

// 1 se 100 tak numbers print karo lekin:

// Agar number 3 ka multiple hai → "Fizz"

// Agar 5 ka multiple hai → "Buzz"

// Agar dono ka multiple hai → "FizzBuzz"


// let num = 100;
// for(let i =1; i<=num;i++){
//     if(i%3 === 0 && i%5 === 0){
//         console.log("FizzBuzz");
        
//     }
//     else if(i%3 ==0){
//         console.log("Fizz");
        
//     }
//     else if(i%5==0){
//         console.log("Buzz");
        
//     }
//     else(
//         console.log(i)
//     )
// }

///////////////////////////////////////////////////////////////////////////////////////

// 4. Arrays
// Ek array banake usme numbers store karo aur unka sum print karo.

// Ek array me se maximum aur minimum number find karo.

// Ek array ko reverse karo without .reverse().

// Ek array me se first even number find karo using .find().

// Ek array me se 50 se chhote saare numbers filter karo.


//////<<<<<<<<<<<<<<<<<<<<<///////////////////////////
// Ek array banake usme numbers store karo aur unka sum print karo.
// let arr = [1,2,3,4,5];
// let sum = 0;
// for(let i = 0; i<arr.length;i++){
//     sum = sum+arr[i];
    
// }
// console.log(sum);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Ek array me se maximum aur minimum number find karo.

// let arr = [10,30,50,60,85];
// let mi = arr[0];
// let mx = arr[0];
// for(let i=1;i<arr.length;i++){
//     if(arr[i]>mx){
//         mx = arr[i];
//     }
//     if(arr[i]<mi){
//         mi = arr[i];
//     }
// }
// console.log(mx);
// console.log(mi);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Ek array ko reverse karo without .reverse().

// let arr = [1,2,3,4,5];
// let reversed = [];
// for(let i = arr.length-1; i>=0; i--){
//     reversed.push(arr[i]);
// }
// console.log(arr);
// console.log(reversed);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Ek array me se first even number find karo using .find().

// let arr = [5,6,8,3,12,2,34,89];
// let res = arr.find((num) => num % 2 === 0);{
    
// };
// console.log(res);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Ek array me se 50 se chhote saare numbers filter karo.

// let arr = [34,67,89,23,45,12,90];
// let res = arr.filter((num) => num <50);{
//     console.log(res);
    
// };

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// 5. Strings
// Ek string input lo aur uski length print karo.

// Ek string ka pehla aur aakhri character print karo.

// Ek string palindrome hai ya nahi check karo.

// Ek string me vowels ki count nikalne ka program banao.

// Ek string ko reverse karo without .reverse().

////////////////////////////////////////////////////////////////////////////////////////

// Ek string input lo aur uski length print karo.

// let str = ["a","b","j","a","y"];
// console.log(str.length);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Ek string ka pehla aur aakhri character print karo.

// let str = ["a","b","j","a","y"];
// let res = str[0];
// let last = str[str.length-1];
// console.log(res,last);

/////<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Ek string palindrome hai ya nahi check karo.

// let str = 'ursru'
// let reversed = str.split('').reverse().join('');

// if (str === reversed){
//     console.log('true');
    
// }
// else{
//     console.log('false');
    
// }



///////////          FUNCTIONS          /////////////////////

// 6. Functions
// Function banao jo do numbers ka sum return kare.

// Function banao jo ek number ka factorial return kare.

// Function banao jo check kare ki diya gaya number prime hai ya nahi.

// Arrow function banao jo square of a number return kare.

// Function expression banao jo ek string ko uppercase me convert kare.

//////////////////////////////////////////////////////////////////////////////////

// Function banao jo do numbers ka sum return kare.

// function num(num1,num2){
//     return num1+num2;
// }
// let result = num(1,2)
// console.log(result);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Function banao jo ek number ka factorial return kare.

// function num(n){
//     let result = 1;
//     for(let i = 1; i<=n; i++){
//         result = result*i;
//     }
  
//    return result;
// }
// console.log(num(5));

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Function banao jo check kare ki diya gaya number prime hai ya nahi.

// function prime(n){
//     if (n <=1) return false;
//     for(let i = 2; i<n;i++){
//         if(n % i === 0){
//             return false;
//         }
//     }
//     return true;
//     }
// console.log(prime(15));
// console.log(prime(70));
// console.log(prime(2));

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<,

// Arrow function banao jo square of a number return kare.

// const square = (n) => {
//     return n*n;
// }
// console.log(square(8));

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// Function expression banao jo ek string ko uppercase me convert kare.

// const a = function(str){
//     console.log(str.toUpperCase());
    
    
// }
// a('abhay');