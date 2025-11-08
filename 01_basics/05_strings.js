const name = "hitesh"
const repoCount = 50

// console.log(name + repoCount + " Value"); not a good mthd

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`); //backtics mthd is more common

const gameName = new String('hitesh-hc-com')

// console.log(gameName[0]);
// console.log(gameName.__proto__);


// console.log(gameName.length);
// console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf('h')); //first position return hogi

const newString = gameName.substring(0, 4) //negative values nhi de skte 
console.log(newString);

const anotherString = gameName.slice(-8, 4) //negative values de skte hai, denge toh reverse order me strt hoga
console.log(anotherString);

const newStringOne = "   hitesh    "
console.log(newStringOne);
console.log(newStringOne.trim()); //remove reduntant spaces

const url = "https://hitesh.com/hitesh%20choudhary"

console.log(url.replace('%20', '-'))

console.log(url.includes('sundar')) //checks if it is present or not returns true or false

console.log(gameName.split('-'));