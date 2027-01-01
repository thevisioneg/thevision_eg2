// The Vision: ?need=website|video|logo opens the order form with that service already chosen
(function(){
  var need=new URLSearchParams(location.search).get('need');
  var W={logo:[/logo|لوجو|شعار/i,'I need a logo.'],video:[/video|فيديو/i,'I need a 3D video.'],website:[/web|موقع/i,'I need a website.']};
  if(!Object.prototype.hasOwnProperty.call(W,need))return;
  var touched=false;
  ['touchstart','wheel','keydown','mousedown'].forEach(function(n){addEventListener(n,function(){touched=true},{passive:true,once:true})});
  function fire(el,n){el.dispatchEvent(new Event(n,{bubbles:true}))}
  function run(){
    var sec=document.getElementById('order');
    if(!sec||touched)return;
    var sel=sec.querySelector('select');
    if(sel){
      var o=[].find.call(sel.options,function(o){return !o.disabled&&W[need][0].test(o.value+' '+o.textContent)});
      if(o){sel.value=o.value;fire(sel,'change')}
    }
    var t=sec.querySelector('textarea');
    if(t&&!t.value){t.value=W[need][1];fire(t,'input')}
    sec.scrollIntoView({block:'start'});
  }
  function start(){run();[700,2200,4500].forEach(function(ms){setTimeout(run,ms)})}
  if(document.readyState==='complete')start();else addEventListener('load',start);
})();
