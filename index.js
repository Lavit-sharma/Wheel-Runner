var anim=document.getElementById('big');
var inc=document.getElementById('inc');
var dec=document.getElementById('dec');
var mtr=document.getElementById('meter');
var speed=0;
mtr.value=`${speed} km/h`;
function incspeed() {
    speed = Math.min(100, speed + 5);

    let duration = Math.max(1, 50 - speed);
    anim.style.animation = `myani ${duration}s linear infinite`;

    mtr.value = `${speed} km/h`;
}

function decspeed() {

    speed = Math.max(0, speed - 5);

    if (speed === 0) {
        anim.style.animation = "none";
        mtr.value = "0 km/h";
        return;
    }

    let duration = Math.max(1, 50 - speed);
    anim.style.animation = `myani ${duration}s linear infinite`;
    mtr.value = `${speed} km/h`;
}
function  animations(){
    anim.style.animation=`myani ${speed}s linear infinite forwards`; 
}
console.log(speed)