let decrease = document.getElementById('decreasebtn');
let reset = document.getElementById('resetbtn');
let increase = document.getElementById('increasebtn');
let counts = document.getElementById('countlabel');

let count = 0;

decrease.onclick= function(){
    count --;
    counts.textContent=count;
}

reset.onclick = function(){
    count = 0;
    counts.textContent = count;
}

increase.onclick = function(){
    count ++;
    counts.textContent = count
}
