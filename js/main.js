let body=document.body
let no=document.getElementsByClassName("no")[0]
let light=document.getElementById("light")
let h1=document.getElementsByClassName("r")[0]
let h2=document.getElementsByClassName("r")[1]
let h3=document.getElementsByClassName("r")[2]
let dark=document.getElementById("dark")
dark.addEventListener("click",function(){
 body.style.backgroundColor="black"
 light.classList.remove("hide") 
 no.style.color="white"
 h1.style.color="white"
 h2.style.color="white"
 h3.style.color="white"
 dark.classList.add("hide")
})
light.addEventListener("click",function(){
 body.style.backgroundColor="rgb(241, 240, 240)"
 dark.classList.remove("hide")
  body.style.color="black"
 light.classList.add("hide")
 no.style.color="black"
 h1.style.color="black"
 h2.style.color="black"
 h3.style.color="black"
})



let bun=document.getElementById("bun")
window.onscroll=function(){
    if(scrollY>=400){
    bun.classList.remove("hide")
    }
    else{
    bun.classList.add("hide")
    }
}

bun.onclick=function(){
    scroll({
        left:0,
        top:0,
        behavior:"smooth",

    })
}

