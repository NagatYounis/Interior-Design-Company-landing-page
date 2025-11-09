
let span1 =document.querySelector(" .head span");
span1.addEventListener("click" , ()=>{
    document.querySelector(".head").style.display = 'none';
 
 })

    let scond = document.querySelector('.second-header');
  window.onscroll =function(){
    if(document.documentElement.scrollTop >= scond.offsetTop && window.scrollY >= 50){
        scond.classList.remove("second-header");
        scond.classList.add("second2");
    }else{
        scond.classList.remove("second2");
        scond.classList.add("second-header");
    }

  }
  const typed = new Typed( '.multiple-text' , {
    strings: ["I'am so excited to help you create your dream home", "I'am so excited to help you create your dream home"] ,
    typeSpeed: 20,
    backSpeed: 70,
    backDelay: 1000,
    loop: true,
})
 let mark = document.querySelector(".mark");
let bar = document.querySelector(" .fa-bars");
bar.addEventListener( 'click' , ()=>{
 
  bar.classList.add("on")
    document.querySelector(".second-header").style.display ='block'; 
   mark.style.display ='block'; 
   bar.style.display ='none'; 
  window.onscroll = function(){
    if(document.documentElement.scrollTop >= scond.offsetTop && window.scrollY >= 50){
        scond.classList.remove("second2");}}   
})
mark.onclick = ()=>{
    document.querySelector(".second-header").style.display ='none'; 
    bar.style.display ='block'; 
    mark.style.display ='none'; 
  }


  






   
