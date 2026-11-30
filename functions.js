var words=["Data Analyst","Game Developer","Programmer"],skills={hard:["Data analysis","Data cleaning and preparation","Exploratory data analysis","Business intelligence","Data interpretation","Roblox Studio","Luau scripting","Client-server logic","UI development","Game systems","SQL (DDL and DML)","MySQL","SQL Server","Oracle SQL and PL/SQL","Go","C#","ASP.NET","HTML and CSS","Java EE (Servlet and JSP)"],soft:["Logical thinking","Problem solving","Strategic thinking","Teamwork","Independent work and ownership"]};
var root=document.documentElement;
try{var sv=localStorage.getItem("theme");if(sv)root.setAttribute("data-theme",sv)}catch(e){}
var themeButton=document.getElementById("theme");themeButton.onclick=function(){var current=root.getAttribute("data-theme")||(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"),next=current==="dark"?"light":"dark";root.setAttribute("data-theme",next);themeButton.setAttribute("aria-label",next==="dark"?"Switch to light theme":"Switch to dark theme");try{localStorage.setItem("theme",next)}catch(e){}};
var links=Array.prototype.slice.call(document.querySelectorAll(".links a"));
var sections=Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
var header=document.querySelector("header");
function setActive(id){links.forEach(function(l){var active=l.getAttribute("href")==="#"+id;l.classList.toggle("on",active);if(active)l.setAttribute("aria-current","location");else l.removeAttribute("aria-current")})}
function updateActive(){var line=(header?header.getBoundingClientRect().height:64)+24;var current=sections[0];sections.forEach(function(sec){if(sec.getBoundingClientRect().top<=line)current=sec});if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)current=sections[sections.length-1];if(current)setActive(current.id)}
links.forEach(function(link){link.addEventListener("click",function(){var id=link.getAttribute("href").slice(1);setActive(id)})});
var scrollPending=false;window.addEventListener("scroll",function(){if(!scrollPending){scrollPending=true;requestAnimationFrame(function(){updateActive();scrollPending=false})}},{passive:true});
window.addEventListener("resize",updateActive);window.addEventListener("hashchange",function(){var id=location.hash.slice(1);if(id)setActive(id)});updateActive();
document.querySelectorAll(".cc[data-copy]").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();var t=a.getAttribute("data-copy"),ct=a.querySelector(".ct");function done(ok){var old=ct.getAttribute("data-t")||ct.textContent;ct.setAttribute("data-t",old);ct.textContent=ok?"Copied to clipboard!":"Copy failed, long-press to copy";a.classList.add("copied");clearTimeout(a._t);a._t=setTimeout(function(){ct.textContent=old;a.classList.remove("copied")},1600)}
function fb(){var x=document.createElement("textarea");x.value=t;x.style.cssText="position:fixed;opacity:0";document.body.appendChild(x);x.select();var ok=false;try{ok=document.execCommand("copy")}catch(_){}document.body.removeChild(x);done(ok)}
if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(function(){done(true)},fb)}else{fb()}})});
var cf=document.getElementById("cf");
if(cf){cf.addEventListener("submit",async function(e){
  e.preventDefault();
  var name=document.getElementById("cn").value.trim();
  var email=document.getElementById("ce").value.trim();
  var message=document.getElementById("cm").value.trim();
  var status=document.getElementById("cf-status");
  var button=cf.querySelector('button[type="submit"]');
  button.disabled=true;
  status.removeAttribute("data-state");
  status.textContent="Sending your message…";
  try{
    var response=await fetch("https://formsubmit.co/ajax/morschekitanaa@gmail.com",{
      method:"POST",
      headers:{"Content-Type":"application/json","Accept":"application/json"},
      body:JSON.stringify({name:name,email:email,_replyto:email,message:message,_subject:"New portfolio message"})
    });
    var result=await response.json();
    if(!response.ok||result.success===false)throw new Error(result.message||"Unable to send your message.");
    status.dataset.state="success";
    status.textContent="Thanks! Your message was sent.";
    cf.reset();
  }catch(error){
    status.dataset.state="error";
    status.textContent="Sorry, the message could not be sent. Please try again later or email me directly.";
  }finally{button.disabled=false}
})}


// Scroll progress fills as the page moves from Home to Contact.
(function(){
  var bar=document.getElementById('scroll-progress-bar');
  var contact=document.getElementById('contact');
  if(!bar||!contact)return;
  var scheduled=false;
  function update(){
    var max=Math.max(1,contact.offsetTop-(window.innerHeight-contact.offsetHeight));
    var progress=Math.max(0,Math.min(1,window.scrollY/max));
    bar.style.width=(progress*100)+'%';
    scheduled=false;
  }
  function requestUpdate(){if(!scheduled){scheduled=true;requestAnimationFrame(update)}}
  window.addEventListener('scroll',requestUpdate,{passive:true});
  window.addEventListener('resize',requestUpdate);
  update();
})();

// Reveal sections and cards gently as they enter the viewport.
(function(){
  var items=document.querySelectorAll('main > section.s > .wrap > *, .project-card, .cd, .edu-card, .fact, .hs-row, .soft > div, .contact-top > *, .cform');
  items.forEach(function(el,index){el.classList.add('scroll-reveal');if(index%3===1)el.classList.add('delay-1');else if(index%3===2)el.classList.add('delay-2')});
  if(!('IntersectionObserver' in window)){items.forEach(function(el){el.classList.add('is-visible')});return}
  var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}})},{threshold:.12,rootMargin:'0px 0px -36px 0px'});
  items.forEach(function(el){observer.observe(el)});
})();
