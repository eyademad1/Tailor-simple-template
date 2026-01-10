

const preloader = document.getElementsByClassName("preloader")[0];
const header = document.getElementsByClassName("header")[0];
const offers = document.getElementsByClassName("offers__item");
const hero__content = document.querySelector(".hero__content");


window.onload = function(){
    setTimeout(function(){
        
        preloader.style.transition = "opacity 300ms"
        preloader.style.opacity = 0;
       setTimeout(function(){
         preloader.style.display = "none"
         hero__content.style.transform = "translateX(0)";
         hero__content.style.transition = "transform 300ms"
       },400)


    }, 1000)
}


window.onscroll = function(){
    if(scrollY > 440){
        header.classList.add("fixed-bar")
        

    }
    else{
        header.classList.remove("fixed-bar")

    }

}
const offersContainer = document.getElementsByClassName("offers")[0];
const observer = new IntersectionObserver( (entries)=>{

   
    entries.forEach((entry)=>{
        

        if(entry.isIntersecting){
            offers[0].style.animation = "fadeInUp 1.5s ease forwards"
            offers[1].style.animation = "fadeInUp 1.5s ease .4s forwards"
            offers[2].style.animation = "fadeInUp 1.5s ease .8s forwards"
        }
    })
    

});


observer.observe(offersContainer)