let dark = window.matchMedia("(prefers-color-scheme: dark)")
let light = window.matchMedia("(prefers-color-scheme: light)")
function DarkorLight(){

if(dark.matches){
    document.body.classList.add("dark")
    document.body.classList.remove("light")
}else{
    document.body.classList.add("light")
    document.body.classList.remove("dark")

}}
let btn = document.querySelector("button");
btn.addEventListener("click",function(){
    if(document.body.classList.contains("light")){
        document.body.classList.add("dark");
        document.body.classList.remove("light");
        localStorage.setItem("theme","dark");
    }else{
        document.body.classList.add("light");
    document.body.classList.remove("dark");
    localStorage.setItem("theme","light");
    }
})
if(localStorage.getItem("theme")){
document.body.classList.add(localStorage.getItem("theme"))
}else{
     DarkorLight();
}
dark.addEventListener("change",function(){
    if(!localStorage.getItem("theme")){
        DarkorLight();
    }
})