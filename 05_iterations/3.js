// for of

// ["", "", ""] -- array of strings
// [{}, {}, {}] -- array of objects

const arr = [1, 2, 3, 4, 5]

for (const num of arr) {
    //console.log(num);
}

const greetings = "Hello world!"
for (const greet of greetings) {
    //console.log(`Each char is ${greet}`)
}

// Maps

const map = new Map()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")
map.set('IN', "India") // map follows order and stores only unique values it will not appear


// console.log(map);

for (const [key, value] of map) {
    // console.log(key, ':-', value);
} 
//this works for iterating the maps

const myObject = {
    game1: 'NFS',
    game2: 'Spiderman'
}

// for (const [key, value] of myObject) {
//     console.log(key, ':-', value);
    
// } this does not work for objects