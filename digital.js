
let morn = document.getElementById('morn').innerHTML;
let night = document.getElementById('night').innerHTML;


document.getElementById('night').style.display = 'none';


function myTime () {

let hrs = document.getElementById('hrs');
let min = document.getElementById('min');
let sec = document.getElementById('sec');

setInterval(() => {
    
let currentDate = new Date();
// console.log(currentDate)

hrs.innerHTML = (currentDate.getHours() < 10? '0':'') + currentDate.getHours();
min.innerHTML = (currentDate.getMinutes()< 10? '0':'') + currentDate.getMinutes();
sec.innerHTML = (currentDate.getSeconds()< 10? '0':'') + currentDate.getSeconds();

if (currentDate.getHours() >= 12) {
    document.getElementById('night').style.display = 'block';
    document.getElementById('morn').style.display = 'none';

} else {
    document.getElementById('night').style.display = 'none';
    document.getElementById('morn').style.display = 'block';




}


},1000);

}

myTime();
