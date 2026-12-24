import { phases } from "../data/phases.js";
import { makeSprite } from "../assets/sprites.js";
import { random } from "../utils/random.js";
import { clamp } from "../utils/clamp.js";
import { createAudio } from "./audio.js";
import { render } from "./render.js";
import { update } from "./update.js";
export function createGame(canvas){
 const ctx=canvas.getContext("2d");const audio=createAudio();
 const game={canvas,ctx,audio,phases,state:"menu",phase:1,elapsed:0,duration:45,speed:1,score:0,lives:3,record:Number(localStorage.getItem("flag-run-record")||0),entities:[],distance:0,last:0,invuln:0,slow:0,player:{x:150,y:0,vy:0,jumps:0,slide:0},sprites:{runner:makeSprite("runner"),chaser:makeSprite("chaser"),chaserFrames:Array.from({length:6},(_,i)=>{const im=new Image();im.src=`./assets/chaser/run-${i}.png`;return im;}),block:makeSprite("block"),air:makeSprite("air"),item:makeSprite("item"),gate:makeSprite("gate")},banner:0,phaseStart:1,sound:true};
 game.start=(phase=game.phase)=>{game.phase=clamp(phase,1,30);game.phaseStart=game.phase;game.elapsed=0;game.score=0;game.lives=3;game.entities=[];game.distance=0;game.invuln=0;game.slow=0;game.player={x:150,y:0,vy:0,jumps:0,slide:0};game.state="running";game.banner=2.5;};
 game.pause=()=>{if(game.state==="running")game.state="paused";};
 game.resume=()=>{if(game.state==="paused")game.state="running";};
 game.jump=()=>{if(game.state!=="running")return;if(game.player.jumps<2){game.player.vy=-680;game.player.jumps++;audio.play(640,.07);}};
 game.slide=(on)=>{if(game.state==="running")game.player.slide=on?0.45:0;};
 game.drawMenu=()=>{resize();render(game,0,true);};
 function resize(){const dpr=Math.min(devicePixelRatio||1,2);const r=canvas.getBoundingClientRect();const w=Math.max(1,r.width),h=Math.max(1,r.height);if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}ctx.setTransform(dpr,0,0,dpr,0,0);game.width=w;game.height=h;}
 game.loop=(t)=>{resize();const dt=Math.min(.035,(t-game.last)/1000||0);game.last=t;if(game.state==="running")update(game,dt);render(game,dt,false);requestAnimationFrame(game.loop);};
 requestAnimationFrame(game.loop);return game;
}