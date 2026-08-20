/* =========================
   GOLDEN TECH JAVASCRIPT
========================= */


/* =========================
   MOBILE MENU
========================= */

 const menuToggle = 
 document.getElementById("menuToggle");
 const navLinks = 
 document.getElementById("navLinks");

 if (menuToggle && navLinks) {

 menuToggle.addEventListener("click", function () {
     navLinks.classList.toggle("active");

     if 
     (navLinks.classList.contains("active")) {
        menuToggle.textContent 
        = "✕";
    } else {
         menuToggle.textContent 
         = "☰";
     }
 });
 
}

document.addEventListener(
    "DOMContentLoaded", function(){
        let menu = document.getElementById("menuToggle");
        let nave = document.getElementById("navLinks");
        
        if (menu){
            menu.addEventListener('click', ()=>{
                nave.classList.toggle("active");

                if (nave.classList.toggle("active")){
                    menu.textContent = "✕";
                }else{
                    menu.textContent = "☰";
                }
                
            })
        }
    }
)


// ============================
// CLOSE MOBILE MENU
// ============================

if (navLinks) {

    const links =
navLinks.querySelectorAll("a");

links.forEach(function (link) 
{

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        if (menuToggle) {
        menuToggle.textContent = "☰";
        }

    });

});

}

/* =========================
   AI DEMO
========================= */

const aiButton = document.getElementById("aiButton");
const aiMessage = document.getElementById("aiMessage");

aiButton.addEventListener("click", () => {

    aiMessage.textContent =
        "Golden AI is coming soon. We're building intelligent tools to help you work smarter.GOLDEN AI HELPS YOU NOT TO WORK HARDER BUT SMARTER";

});


/* =========================
   CONTACT FORM DEMO
========================= */

const contactForm = 
document.getElementById("contactForm");
const formMessage = 
document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {

        formMessage.textContent =
            "Please kindly complete all the fields.";

        return;
    }

    formMessage.textContent =
        "Thank you! Your message has been received and is under review.";

    contactForm.reset();

});


/* =========================
   CURRENT YEAR
========================= */

document.getElementById("year").textContent =
    new Date().getFullYear();
// =========================
// GOLDEN AI FRONTEND DEMO
//==========================
const aiForm =
document .getElementById("aiForm");

const aiInput =
Document.getElementById("aiInput");

const aichat =
document .getElementById("aiChat");

const aisuggestions =

document .querySelectorAll("ai-suggestion");

function addUserMessage(message) {

    const UserMessage =

    document .createElement("div");

    UserMessage. className =

    "ai-message";

    UserMessage. style.marginTop =

    "25px"

    UserMessage.innerHTML = 

    aichat.appendChild(UserMessage);
}

function addDemoResonse (){

    const response =

    document.createElement("div");

    response.className =

    "ai-message";

    response.innerHTML =
    
    
aichat.appendChild(response);

aichat.scrollTop=
aichat.scrollHeight;
}
// =========================
// CONTACT FORM DEMO
// =========================

const contactForm =
    document.getElementById("contactForm");

const formMessage =
    document.getElementById("formMessage");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        formMessage.textContent =
            "Thank you! Your message has been received. Golden Tech will get back to you shortly.";

        contactForm.reset();

    });

}