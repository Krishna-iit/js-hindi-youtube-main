const user = {
    username: "hitesh",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to website`);
        console.log(this); //prints the entire object
    }

}

//this prints the entire object

user.welcomeMessage()
user.username = "sam"
user.welcomeMessage()

console.log(this); // returns empty object

// function chai(){
//     let username = "hitesh"
//     console.log(this.username);
// }
// chai() // return undefined

// const chai = function () {
//     let username = "hitesh"
//     console.log(this.username);
// }
// chai() // return undefined

// const chai =  () => {
//     let username = "hitesh"
//     console.log(this);
// }
// chai() // return empty object

// const addTwo = (num1, num2) => {
//     return num1 + num2
// }

// const addTwo = (num1, num2) =>  num1 + num2

// const addTwo = (num1, num2) => ( num1 + num2 )

//ya toh return use kro ya parenthesis()

const addTwo = (num1, num2) => ({username: "hitesh"})


// console.log(addTwo(3, 4))
