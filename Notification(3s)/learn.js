function createToaster(conf){
    return function(str){
     
    // h1 area
    let h1 = document.createElement("h1");
     h1.textContent = str;
     h1.classList.add("h1");
    

     // notification area
     let notification= document.createElement("div");
     notification.classList.add("notification");
     notification.appendChild(h1);

     if(conf.theme === "dark"){
        notification.classList.add("dark");
        
     }else{
        notification.classList.add("light");

     }

     // main area
     let main =document.querySelector(".main");
     
     main.appendChild(notification);
     // if/else
        if(conf.positionX === "left"){
            main.style.alignItems="flex-start";
        }else{
            main.style.alignItems= "flex-end";
        }
        if(conf.positionY === "top"){
            main.style.justifyContent= "flex-start";
        }else{
            main.style.justifyContent= "flex-end";
        }

     // time area
    setTimeout(()=>{
    main.removeChild(notification);
    }, conf.duration*1000)
    }
}
let Toaster = createToaster({
    positionX: "right",
    positionY: "down",
    theme: "dark",
    duration: 3,
})
Toaster("Notification!");
setTimeout(()=>{
    Toaster("Hello Ankit!");
}, 2000)
