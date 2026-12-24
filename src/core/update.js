import { random } from "../utils/random.js";
export function update(g,dt){
 const p=g.player,phase=g.phases[g.phase-1],w=g.width,h=g.height,ground=h*.79;
 g.elapsed+=dt;const phaseRatio=g.elapsed/g.duration;const finishBoost=phaseRatio>.68?1+((phaseRatio-.68)/.32)*.38:1;g.distance+=dt*230*g.speed*finishBoost*(g.slow>0?.62:1);g.banner=Math.max(0,g.banner-dt);g.invuln=Math.max(0,g.invuln-dt);g.slow=Math.max(0,g.slow-dt);p.slide=Math.max(0,p.slide-dt);
 p.y+=p.vy*dt;p.vy+=1750*dt;if(p.y>0){p.y=0;p.vy=0;p.jumps=0;}
 if(Math.random()<dt*(1.05+g.phase*.025)*(phaseRatio>.68?1.35:1)){const air=Math.random()<(phaseRatio>.68?.52:.25);g.entities.push({x:w+50,y:air?ground-105:ground-25,type:air?"air":"block",hit:false});}
 if(Math.random()<dt*.48)g.entities.push({x:w+40,y:ground-75,type:"item",hit:false});
 for(const e of g.entities)e.x-=dt*350*g.speed*(g.slow>0?.62:1);
 const px=p.x,py=ground-65+p.y,ph=p.slide?35:65;
 for(const e of g.entities){if(e.hit)continue;const ey=e.type==="air"?e.y:e.y;const collision=Math.abs(e.x-(px+15))<35&&Math.abs(ey-(py+ph/2))<(e.type==="item"?35:45);
  if(collision){e.hit=true;if(e.type==="item"){g.score+=100;if(g.lives<3&&Math.random()<.35)g.lives++;g.audio.play(850,.1);}else if(g.invuln<=0){g.lives--;g.invuln=1.25;g.slow=.8;g.audio.play(130,.18);if(g.lives<=0){finish(g,false);return;}}}
 }
 g.entities=g.entities.filter(e=>e.x>-80&&!e.hit);
 if(g.elapsed>=g.duration){if(g.phase>=30){finish(g,true);return;}g.score+=500+Math.round((g.lives/3)*300);g.phase++;g.elapsed=0;g.entities=[];g.banner=2.5;g.audio.play(980,.2);}
}
function finish(g,won){g.state=won?"won":"gameover";if(g.score>g.record){g.record=g.score;localStorage.setItem("flag-run-record",String(g.record));}document.querySelector("#message-title").textContent=won?"VOCÊ ESCAPOU!":"PEGARAM NO FLAGRA!";document.querySelector("#message-text").textContent=won?`Você concluiu as 30 fases! Pontuação: ${g.score}.`:`A confusão venceu desta vez. Pontuação: ${g.score}.`;document.querySelector("#message-screen").classList.remove("hidden");}