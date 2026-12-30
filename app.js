(function(){
  var data=(window.LOOT_DATA&&window.LOOT_DATA.drops)||[];
  var page=document.body.getAttribute("data-page")||"home";
  var filters={
    home:function(d){return true;},
    "free-fire":function(d){return d.game==="Free Fire MAX";},
    bgmi:function(d){return d.game==="BGMI";},
    cod:function(d){return d.game==="COD Mobile";},
    epic:function(d){return d.game==="Epic Games Store"||d.category==="pc";},
    gta:function(d){return d.game==="GTA Online"||d.category==="big";}
  };
  var f=filters[page]||filters.home;
  function esc(s){return String(s||"").replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function left(ms){
    if(ms<=0)return"EXPIRED";
    var s=Math.floor(ms/1000),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),sec=s%60;
    if(d>0)return d+"d "+h+"h left";
    if(h>0)return h+"h "+m+"m left";
    return m+"m "+sec+"s left";
  }
  function card(d){
    var tag=d.reported?'<span class="tag grey">Reported code</span>':'<span class="tag">'+esc(d.game)+'</span>';
    var code=d.code?'<div class="code-box"><code>'+esc(d.code)+'</code><button class="btn" data-copy="'+esc(d.code)+'">COPY</button></div>':'';
    var val=d.value?' <span class="value">Worth '+esc(d.value)+'</span>':'';
    return '<article class="card">'+tag+'<h3>'+esc(d.title)+'</h3><p>'+esc(d.detail)+val+'</p>'+code+
      '<div class="count" data-expiry="'+esc(d.expiry)+'"></div>'+
      '<a class="btn" href="'+esc(d.claimUrl)+'" target="_blank" rel="noopener nofollow">'+(d.code?"Redeem on official site":"Claim free")+'</a>'+
      '<div class="src">Source: '+esc(d.source)+'</div></article>';
  }
  function render(list,el){
    if(!el)return;
    if(!list.length){el.innerHTML='<div class="empty"><b>No verified live drop right now</b>We never post fake codes. Check back tomorrow morning — new drops land daily.</div>';return;}
    el.innerHTML=list.map(card).join("");
  }
  var now=Date.now();
  var mine=data.filter(f).sort(function(a,b){return new Date(a.expiry)-new Date(b.expiry);});
  var live=mine.filter(function(d){return new Date(d.expiry)>now;});
  var shown=live.length?live:mine;
  if(page==="home"){
    render(shown.slice(0,6),document.getElementById("expiring"));
    render(shown.filter(function(d){return d.category==="pc";}),document.getElementById("pc"));
    render(shown.filter(function(d){return d.category==="mobile";}),document.getElementById("mobile"));
    render(shown.filter(function(d){return d.category==="big";}),document.getElementById("big"));
  }else{
    render(shown,document.getElementById("drops"));
  }
  var c=document.getElementById("live-count");if(c)c.textContent=live.length;
  var upd=document.getElementById("updated");
  if(upd&&window.LOOT_DATA)upd.textContent=window.LOOT_DATA.updated;
  function tick(){
    var t=Date.now();
    document.querySelectorAll("[data-expiry]").forEach(function(el){
      var ms=new Date(el.getAttribute("data-expiry"))-t;
      el.textContent=ms>0?"⏳ "+left(ms):"EXPIRED";
      el.classList.toggle("expired",ms<=0);
    });
  }
  tick();setInterval(tick,1000);
  document.addEventListener("click",function(e){
    var b=e.target.closest("[data-copy]");
    if(b){
      var txt=b.getAttribute("data-copy");
      if(navigator.clipboard)navigator.clipboard.writeText(txt);
      var old=b.textContent;b.textContent="COPIED!";setTimeout(function(){b.textContent=old;},1600);
    }
    var s=e.target.closest("[data-share-copy]");
    if(s){
      if(navigator.clipboard)navigator.clipboard.writeText(location.href);
      var o=s.textContent;s.textContent="Link copied!";setTimeout(function(){s.textContent=o;},1600);
    }
  });
  var q=document.getElementById("search");
  if(q){
    q.addEventListener("input",function(){
      var term=q.value.toLowerCase();
      document.querySelectorAll(".card").forEach(function(c){
        c.style.display=c.textContent.toLowerCase().indexOf(term)>-1?"":"none";
      });
    });
  }
  var wa=document.getElementById("share-wa"),x=document.getElementById("share-x");
  var msg=encodeURIComponent(document.title+" — "+location.href);
  if(wa)wa.href="https://wa.me/?text="+msg;
  if(x)x.href="https://twitter.com/intent/tweet?text="+msg;
})();
