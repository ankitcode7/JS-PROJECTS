let progessbar = document.querySelector(".progessbar");
let count = 0;
let h3 = document.querySelector("h3");
let second = 3;
let inter = setInterval(() => {
   if(count < 100){
    count++;
    progessbar.style.width = `${count}%`
    h3.textContent=`${count}%`
   }else{
    document.querySelector("h4").textContent= "Downloaded";
    clearInterval(inter);
}
}, (second * 10)
);