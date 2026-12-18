/* ===== EDIT THIS PART ===== */
var PHONE="233596479292";   // WhatsApp number: digits only, with country code
var EMAIL="Rahmahcityrealestateagency66@gmail.com";

/* Documents & Credentials shown on the website.
   image: the file name inside the "images" folder, WITHOUT the extension (.jpg, .jpeg, .png, .webp are found automatically).
   Change title and desc to say what each document is. Add more lines for more documents.
   (If you have a PDF instead, use  file:"documents/name.pdf"  and leave out image.) */
var DOCS=[
  {title:"Document 1", desc:"Tap to view full size.", image:"1"},
  {title:"Document 2", desc:"Tap to view full size.", image:"2"},
   {title:"Document 1", desc:"Tap to view full size.", image:"1"},
  {title:"Document 2", desc:"Tap to view full size.", image:"2"}
];

/* Gallery photos. Put them in the "images" folder next to index.html.
   The names are the file names WITHOUT the extension. */
var GALLERY_FOLDER="images/";
var GALLERY=["3","4","5","6","7","8","9","10","11","12","13","14","15","16","17","18","19","20","21"];

/* Video tour: rename your WhatsApp video to video.mp4 and put it in the "images" folder.
   Set to "" to hide the video section. */
var VIDEO="images/video.mp4";
/* ===== END OF EDIT PART ===== */


var EXTS=[".jpg",".jpeg",".png",".webp",".JPG",".JPEG",".PNG"];

/* Load an image whose extension is unknown: tries each one in turn */
function loadImg(img,base,item,onGone){
  var t=0;
  img.addEventListener("load",function(){item.src=img.src});
  img.addEventListener("error",function(){
    t++;
    if(t<EXTS.length){img.src=base+EXTS[t]}
    else{item.src="";if(onGone)onGone()}
  });
  img.src=base+EXTS[0];
}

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

/* 2) Photo viewer (used by the gallery and the documents) */
var openView;
(function(){
  var lb=document.getElementById("lb"),lbImg=document.getElementById("lbImg"),lbC=document.getElementById("lbC");
  var list=[],cur=0;
  function render(){
    if(!list.length)return;
    cur=(cur+list.length)%list.length;
    lbImg.src=list[cur].src;lbImg.alt=list[cur].alt;
    lbC.textContent=list.length>1?(cur+1)+" / "+list.length:"";
    var many=list.length>1;
    document.getElementById("lbPrev").style.display=many?"":"none";
    document.getElementById("lbNext").style.display=many?"":"none";
  }
  openView=function(l,i){
    if(!l.length||i<0)return;
    list=l;cur=i;lb.hidden=false;document.body.style.overflow="hidden";render();
    document.getElementById("lbX").focus();
  };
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
  var sx=null;
  lb.addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});
  lb.addEventListener("touchend",function(e){
    if(sx===null)return;
    var dx=e.changedTouches[0].clientX-sx;sx=null;
    if(Math.abs(dx)>50){cur+=dx<0?1:-1;render()}
  });
})();

/* 3) Documents */
(function(){
  var grid=document.getElementById("docGrid");
  var items=[];
  DOCS.forEach(function(x){
    var c=document.createElement("div");
    var b=document.createElement("div"),h=document.createElement("h3"),p=document.createElement("p");
    h.textContent=x.title;p.textContent=x.desc;b.appendChild(h);b.appendChild(p);
    if(x.image){
      c.className="card docimg";
      var btn=document.createElement("button");btn.type="button";btn.className="doc-pic";
      btn.setAttribute("aria-label","View "+x.title);
      var img=document.createElement("img");img.loading="lazy";img.alt=x.title;
      var item={src:"",alt:x.title};items.push(item);
      loadImg(img,GALLERY_FOLDER+x.image,item,function(){c.remove()});
      btn.appendChild(img);
      btn.addEventListener("click",function(){
        var l=items.filter(function(i){return i.src});
        openView(l,l.indexOf(item));
      });
      b.className="doc-text";
      c.appendChild(btn);c.appendChild(b);
    }else{
      c.className="card doc";
      var ic=document.createElement("div");ic.className="ic";ic.textContent="PDF";
      if(x.file){
        var a=document.createElement("a");a.href=x.file;a.target="_blank";a.rel="noopener";a.textContent="View document";b.appendChild(a);
      }
      c.appendChild(ic);c.appendChild(b);
    }
    grid.appendChild(c);
  });
})();

/* 4) Contact: WhatsApp and email */
(function(){
  function msg(){return "Hello Rahmah City Real Estate, my name is "+document.getElementById("n").value+" ("+document.getElementById("p").value+"). "+document.getElementById("m").value}
  document.getElementById("waSide").href="https://wa.me/"+PHONE;
  document.getElementById("wa").addEventListener("click",function(){window.open("https://wa.me/"+PHONE+"?text="+encodeURIComponent(msg()),"_blank")});
  document.getElementById("em").addEventListener("click",function(){window.open("mailto:"+EMAIL+"?subject="+encodeURIComponent("Enquiry")+"&body="+encodeURIComponent(msg()))});
  document.getElementById("yr").textContent=new Date().getFullYear();
})();

/* 5) Gallery */
(function(){
  var grid=document.getElementById("galGrid");
  var items=[];
  GALLERY.forEach(function(name,idx){
    var btn=document.createElement("button");
    btn.className="gal-item";btn.type="button";
    btn.setAttribute("aria-label","Open photo "+(idx+1));
    var img=document.createElement("img");
    img.loading="lazy";img.alt="Rahmah City house photo "+(idx+1);
    var item={src:"",alt:img.alt};items.push(item);
    loadImg(img,GALLERY_FOLDER+name,item,function(){btn.remove()});
    btn.appendChild(img);
    btn.addEventListener("click",function(){
      var l=items.filter(function(i){return i.src});
      openView(l,l.indexOf(item));
    });
    grid.appendChild(btn);
  });
  if(VIDEO){
    var v=document.getElementById("galVid"),box=document.getElementById("galVideo");
    v.addEventListener("loadedmetadata",function(){box.hidden=false});
    v.src=VIDEO;
  }
})();