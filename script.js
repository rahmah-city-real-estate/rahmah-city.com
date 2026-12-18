/* ===== EDIT THIS PART ===== */
var PHONE="233596479292";   // WhatsApp number: digits only, with country code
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

/* Gallery photos. Put them in the "images" folder next to index.html.
   The names below are the file names WITHOUT the extension (.jpg, .jpeg, .png and .webp are found automatically).
   Photos 1 and 2 are left out because they look like documents. Add "1" or "2" here if you want them in the gallery. */
var GALLERY_FOLDER="images/";
var GALLERY=["3","4","5","6","7","8","9","10","11","12","13","14","15","16","17","18","19","20","21"];

/* Video tour: rename your WhatsApp video to video.mp4 and put it in the "images" folder.
   Set to "" to hide the video section. */
var VIDEO="images/video.mp4";
/* ===== END OF EDIT PART ===== */


/* 1) Navigation: every button with data-go switches the section */
(function(){
  var ids=["home","about","gallery","contact","docs"];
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

/* 4) Gallery and photo viewer */
(function(){
  var grid=document.getElementById("galGrid");
  var EXTS=[".jpg",".jpeg",".png",".webp",".JPG",".JPEG",".PNG"];
  var items=[];
  var cur=-1;

  GALLERY.forEach(function(name,idx){
    var btn=document.createElement("button");
    btn.className="gal-item";btn.type="button";
    btn.setAttribute("aria-label","Open photo "+(idx+1));
    var img=document.createElement("img");
    img.loading="lazy";img.alt="Rahmah City house photo "+(idx+1);
    var item={btn:btn,img:img,src:"",tries:0};
    items.push(item);
    img.addEventListener("load",function(){item.src=img.src});
    img.addEventListener("error",function(){
      item.tries++;
      if(item.tries<EXTS.length){img.src=GALLERY_FOLDER+name+EXTS[item.tries]}
      else{btn.remove();item.src=""}   // file not found: hide this tile
    });
    img.src=GALLERY_FOLDER+name+EXTS[0];
    btn.appendChild(img);
    btn.addEventListener("click",function(){open(item)});
    grid.appendChild(btn);
  });

  /* Video */
  if(VIDEO){
    var v=document.getElementById("galVid"),box=document.getElementById("galVideo");
    v.addEventListener("loadedmetadata",function(){box.hidden=false});
    v.src=VIDEO;
  }

  /* Viewer */
  var lb=document.getElementById("lb"),lbImg=document.getElementById("lbImg"),lbC=document.getElementById("lbC");
  function list(){return items.filter(function(i){return i.src})}
  function render(){
    var l=list();if(!l.length)return;
    cur=(cur+l.length)%l.length;
    lbImg.src=l[cur].src;lbImg.alt=l[cur].img.alt;
    lbC.textContent=(cur+1)+" / "+l.length;
  }
  function open(item){
    cur=list().indexOf(item);if(cur<0)return;
    lb.hidden=false;document.body.style.overflow="hidden";render();
    document.getElementById("lbX").focus();
  }
  function close(){lb.hidden=true;document.body.style.overflow="";lbImg.removeAttribute("src")}
  document.getElementById("lbX").addEventListener("click",close);
  document.getElementById("lbPrev").addEventListener("click",function(){cur--;render()});
  document.getElementById("lbNext").addEventListener("click",function(){cur++;render()});
  lb.addEventListener("click",function(e){if(e.target===lb)close()});
  document.addEventListener("keydown",function(e){
    if(lb.hidden)return;
    if(e.key==="Escape")close();
    else if(e.key==="ArrowLeft"){cur--;render()}
    else if(e.key==="ArrowRight"){cur++;render()}
  });
  /* Swipe on phones */
  var sx=null;
  lb.addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});
  lb.addEventListener("touchend",function(e){
    if(sx===null)return;
    var dx=e.changedTouches[0].clientX-sx;sx=null;
    if(Math.abs(dx)>50){cur+=dx<0?1:-1;render()}
  });
})();
