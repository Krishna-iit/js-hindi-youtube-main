//var c = 300
let a = 300
if (true) {
    let a = 10
    const b = 20
    // console.log("INNER: ", a);
    
}

// var scope ke bahar bhi chl jata hai jaise ki if else ke bahar isliye use nhi krte

// console.log(a);
// console.log(b);ddddddddd
// console.log(c);


function one(){
    const username = "hitesh"

    function two(){
        const website = "youtube"
        // console.log(username);
    }
    // console.log(website);

    two()

}

one()

if (true) {
    const username = "hitesh"
    if (username === "hitesh") {
        const website = " youtube"
        // console.log(username + website);
    }
    // console.log(website);
}

// console.log(username);


// ++++++++++++++++++ interesting ++++++++++++++++++


console.log(addone(5))

function addone(num){
    return num + 1
}



// addTwo(5) idar nhi hoga niche ho jayega after declaring function
const addTwo = function(num){
    return num + 2
}
console.log(addTwo(5))
