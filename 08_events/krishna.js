const random = function(){
    let hex = "0123456789ABCDEF"
    let color = "#";
    for(let i=0;i<6;i++){
        color+=hex[Math.floor(Math.random()*16)]
    }
    return color
}

let intervalId;
const strt = function(){
    function changeBg(){
        document.body.style.backgroundColor = random();
    }
    if(!intervalId)
    intervalId = setInterval(changeBg,800);
}
const stop = function(){
    clearInterval(intervalId)
    intervalId=null;
}

document.querySelector('#start').addEventListener('click', strt);
document.querySelector('#stop').addEventListener('click',stop);
