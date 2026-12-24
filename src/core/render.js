export function render(g,dt,menu=false){
 const c=g.ctx,w=g.width,h=g.height,phase=g.phases[g.phase-1]||g.phases[0],ground=h*.79;
 c.clearRect(0,0,w,h);
 const grad=c.createLinearGradient(0,0,0,h);grad.addColorStop(0,phase.sky);grad.addColorStop(1,"#f7c5a5");c.fillStyle=grad;c.fillRect(0,0,w,h);
 const shift=(g.distance*.22)%180;c.fillStyle=phase.buildings;
 for(let x=-180-shift;x<w+180;x+=180){const bh=100+((Math.abs(x/180*37)%5)*28);c.fillRect(x,ground-bh,145,bh);c.fillStyle="#ffe7a6";for(let yy=ground-bh+18;yy<ground-12;yy+=28)for(let xx=x+16;xx<x+130;xx+=30)c.fillRect(xx,yy,11,12);c.fillStyle=phase.buildings;}
 c.fillStyle=phase.ground;c.fillRect(0,ground,w,h-ground);
 c.fillStyle="#f5c36a";c.fillRect(0,ground,w,7);
 for(let x=-(g.distance%90);x<w;x+=90){c.fillStyle="#ffffff38";c.fillRect(x,ground+32,45,5);}
 const runnerY=ground-65+g.player.y;
 if(g.state!=="menu"){
  const frames=g.sprites.chaserFrames||[];
  const frame=frames.length?frames[Math.floor(g.elapsed*9)%frames.length]:g.sprites.chaser;
  if(frame&&frame.complete&&frame.naturalWidth){
   const maxH=Math.min(214,h*.34),ratio=frame.naturalWidth/frame.naturalHeight;
   const drawH=maxH,drawW=drawH*ratio;
   c.save();c.globalAlpha=.98;
   c.drawImage(frame,12,ground-drawH+Math.sin(g.elapsed*18)*1.5,drawW,drawH);
   c.restore();
  }
  for(const e of g.entities){const im=g.sprites[e.type==="item"?"item":e.type];if(im.complete)c.drawImage(im,e.x-25,e.y-27,52,52);else{c.fillStyle=e.type==="item"?"#ffcf62":"#392c45";c.fillRect(e.x-18,e.y-18,36,36);}}
  if(g.elapsed/g.duration>.68){c.fillStyle="#fff3d9";c.fillRect(w-82,ground-130,12,130);c.fillRect(w-82,ground-130,62,9);c.fillStyle="#2c1937";c.font="bold 12px sans-serif";c.fillText("SAÍDA",w-78,ground-108);}
  const im=g.sprites.runner;if(im.complete){
   if(g.invuln>0&&Math.floor(g.elapsed*14)%2===0)c.globalAlpha=.45;
   const stride=Math.sin(g.elapsed*18)*3.5;
   c.save();c.translate(g.player.x,runnerY+(g.player.slide?17:stride));
   if(g.player.slide){c.rotate(-.12);c.drawImage(im,0,0,76,42);}
   else c.drawImage(im,0,0,62,68);
   c.restore();c.globalAlpha=1;
  }
 }else{
  const im=g.sprites.runner;if(im.complete)c.drawImage(im,w*.2,ground-68,65,70);
  c.fillStyle="#fff";c.font=`900 ${Math.max(18,w*.035)}px system-ui`;c.fillText("30 FASES. UM FLAGRA ATRÁS DO OUTRO.",w*.33,h*.35);
 }
 if(g.banner>0&&g.state==="running"){c.fillStyle="#21132bdc";c.fillRect(w*.25,h*.18,w*.5,58);c.fillStyle="#fff";c.textAlign="center";c.font="900 20px system-ui";c.fillText(`FASE ${g.phase} • ${phase.title.toUpperCase()}`,w*.5,h*.18+25);c.font="bold 13px system-ui";c.fillText(phase.intro,w*.5,h*.18+45);c.textAlign="left";}
 if(g.state==="running"||g.state==="paused"){
  const pct=Math.min(100,Math.floor(g.elapsed/g.duration*100));const segment=pct<33?"INÍCIO":pct<68?"MEIO":"FIM";
  document.querySelector("#phase").textContent=`FASE ${g.phase}/30`;document.querySelector("#segment").textContent=segment;document.querySelector("#progress").textContent=`${pct}%`;
  document.querySelector("#dignity").textContent="❤".repeat(g.lives)+"♡".repeat(3-g.lives);document.querySelector("#score").textContent=`${g.score} pts`;document.querySelector("#record").textContent=`REC ${g.record}`;
 }
}