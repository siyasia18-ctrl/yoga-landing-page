const menuBtn=document.querySelector(".menu-btn");
const navlist=document.querySelector(".navbar-items");
const menuBtnicon=document.querySelector("i");


menuBtn.addEventListener("click",()=>{
    navlist.classList.toggle("open");

    const isOpen=navlist.classList.contains("open");
    menuBtnicon.setAttribute(
        "class",

        isOpen?"bi bi-x-circle":"bi bi-list"
    );

});

navlist.addEventListener("click",()=>{
    navlist.classList.remove("open");
    menuBtnicon.setAttribute("class","bi bi-list");
});