// nesting of map and filter

const myNumers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// const newNums = myNumers.map( (num) => { return num + 10})
// console.log(newNums);

//we can use nesting of map and filter as well 
//like myNumers.map().map().filter()
// map performs operation at each element of the array whereas filter is a boolean which checks only condition to the array elements
const newNums = myNumers
                .map((num) => num * 10 )
                .map( (num) => num + 1) // here num will be updated from the first map
                .filter( (num) => num >= 40)

console.log(newNums);