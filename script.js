let header=document.getElementById("header");
let icon=document.getElementById("one-icon");
let links=document.getElementById("links");
let link=document.querySelectorAll("li");
let a=document.querySelectorAll(".a");
let div=document.getElementsByTagName("div");

let arrayA=Array.from(a);
console.log(arrayA)

let arrayDiv=Array.from(div);
console.log(arrayDiv)




 let linkArray=Array.from(link);
//  console.log(linkArray)
// console.log(link)
function updateVisibility(){
if (document.body.clientWidth<= 767) {
  
    icon.classList.add("visible");
    icon.classList.remove("hidden");
    links.classList.add("hidden");
   
        
    }
  
    
else{
    links.classList.add("visible");
    links.classList.remove("hidden");
    icon.classList.add("hidden");
    linkArray.forEach((li) => li.classList.remove("mm"));
    links.style.flexDirection="row";
    links.style.marginTop="0";
 
   
    

       }

}

function toggleLinks(){
    if (links.className==="hidden") {
        links.className="visible";
        links.style.flexDirection="column";
        links.style.marginTop="30px";
      
        linkArray.forEach((li) => li.classList.add("mm"));
         

         

        
    }else{
        links.className="hidden";
    }

}
// التمرير على اي قسم في الصفحة
arrayA.forEach(ai=>ai.addEventListener("click",function(event){
    event.preventDefault();
    const targetId=this.getAttribute("href");
    const targetSection=document.getElementById(targetId);
    if (targetSection) {
        targetSection.scrollIntoView({behavior:"smooth"})
        
    }
}))



updateVisibility();

window.addEventListener("resize",toggleLinks)
window.addEventListener("resize",updateVisibility)
