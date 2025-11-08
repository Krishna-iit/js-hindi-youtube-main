// singleton
// Object.create

// object literals

const mySym = Symbol("key1")
// Every Symbol is guaranteed to be unique, even if two symbols have the same description
// This is very useful when you need keys that will never accidentally collide.


const JsUser = { 
    // key : value
    name: "Hitesh",
    "full name": "Hitesh Choudhary", // this cannot be accessed by dot mthd we need to use square brackets only 
    [mySym]: "mykey1",
    age: 18,
    location: "Jaipur",
    email: "hitesh@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

// console.log(JsUser.email)
// console.log(JsUser["email"]) more preferable mthd
// console.log(JsUser["full name"])
// console.log(JsUser[mySym])

JsUser.email = "hitesh@chatgpt.com"
// Object.freeze(JsUser)
JsUser.email = "hitesh@microsoft.com"
// console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello JS user");
}
JsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}`);
}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());