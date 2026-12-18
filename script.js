/* ===== EDIT THIS PART ===== */
var PHONE="233598797173";   // WhatsApp number: digits only, with country code
var EMAIL="info@rahmahcity.com";

/* Documents shown on the website.
   file: the document inside the "documents" folder, e.g. "documents/registration.pdf"
   Leave file as "" until you have the document. */
var DOCS=[
  {title:"Business Registration", desc:"Certificate from the Registrar General's Department.", file:""},
  {title:"Operating Licence",     desc:"Our licence to build and sell property.",               file:""},
  {title:"Building Permit",       desc:"Approval from the local assembly.",                     file:""},
  {title:"Land Title Sample",     desc:"An example of the land documents you receive.",         file:""}
];
/* ===== END OF EDIT PART ===== */


/* 1) Navigation: every button with data-go switches the section */
(function(){
  var ids=["home","about","contact","docs"];
  function show(id){
    var secs=document.querySelectorAll("section");
    for(var i=0;i<secs.length;i++){secs[i].classList.toggle("on",secs[i].id===id)}
    var bs=document.querySelectorAll("nav button");
    for(var j=0;j<bs.length;j++){
      if(bs[j].getAttribute("data-go")===id)bs[j].setAttribute("aria-current","page");
      else bs[j].removeAttribute("aria-current");
    }
    try{history.replaceState(null,"","#"+id)}catch(e){}
    window.scrollTo(0,0);
  }
  document.addEventListener("click",function(e){
    var b=e.target.closest("[data-go]");
    if(b)show(b.getAttribute("data-go"));
  });
  var h=location.hash.slice(1);
  if(ids.indexOf(h)>-1)show(h);
})();

/* 2) Documents */
(function(){
  var grid=document.getElementById("docGrid");
  DOCS.forEach(function(x){
    var c=document.createElement("div");c.className="card doc";
    var ic=document.createElement("div");ic.className="ic";ic.textContent="PDF";
    var b=document.createElement("div"),h=document.createElement("h3"),p=document.createElement("p");
    h.textContent=x.title;p.textContent=x.desc;b.appendChild(h);b.appendChild(p);
    if(x.file){
      var a=document.createElement("a");a.href=x.file;a.target="_blank";a.rel="noopener";a.textContent="View document";b.appendChild(a);
    }
    c.appendChild(ic);c.appendChild(b);grid.appendChild(c);
  });
})();

/* 3) Contact: WhatsApp and email */
(function(){
  function msg(){return "Hello Rahmah City Real Estate, my name is "+document.getElementById("n").value+" ("+document.getElementById("p").value+"). "+document.getElementById("m").value}
  document.getElementById("waSide").href="https://wa.me/"+PHONE;
  document.getElementById("wa").addEventListener("click",function(){window.open("https://wa.me/"+PHONE+"?text="+encodeURIComponent(msg()),"_blank")});
  document.getElementById("em").addEventListener("click",function(){window.open("mailto:"+EMAIL+"?subject="+encodeURIComponent("Enquiry")+"&body="+encodeURIComponent(msg()))});
  document.getElementById("yr").textContent=new Date().getFullYear();
})();