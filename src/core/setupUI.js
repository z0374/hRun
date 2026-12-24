export function setupUI(g){
 const $=s=>document.querySelector(s),show=s=>$(s).classList.remove("hidden"),hide=s=>$(s).classList.add("hidden");
 const hud=$("#hud"),touch=$("#touch-controls");
 const start=async()=>{try{if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();}catch{}try{await screen.orientation?.lock?.("landscape");}catch{}hide("#start-screen");hide("#message-screen");show("#hud");show("#touch-controls");g.start(Number($("#start-phase").value));};
 $("#start-button").addEventListener("click",start);
 $("#settings-open").addEventListener("click",()=>{g.pause();show("#pause-screen");show("#settings-modal");});
 $("#pause-settings").addEventListener("click",()=>{hide("#pause-screen");show("#settings-modal");});
 $("#close-settings").addEventListener("click",()=>{hide("#settings-modal");if(g.state==="paused")show("#pause-screen");});
 $("#resume-button").addEventListener("click",()=>{hide("#pause-screen");g.resume();});
 $("#menu-button").addEventListener("click",()=>{hide("#pause-screen");hide("#hud");hide("#touch-controls");show("#start-screen");g.state="menu";});
 $("#apply-settings").addEventListener("click",()=>{g.duration=Number($("#duration").value);g.speed=Number($("#speed").value);g.audio.setEnabled($("#sound").checked);hide("#settings-modal");hide("#pause-screen");hide("#message-screen");show("#hud");show("#touch-controls");g.start(Number($("#start-phase").value));});
 $("#start-phase").addEventListener("input",e=>$("#phase-value").textContent=e.target.value);
 $("#duration").addEventListener("input",e=>$("#duration-value").textContent=e.target.value+"s");
 $("#speed").addEventListener("input",e=>$("#speed-value").textContent=Number(e.target.value).toFixed(1)+"×");
 $("#sound").addEventListener("change",e=>g.audio.setEnabled(e.target.checked));
 $("#reset-record").addEventListener("click",()=>{localStorage.removeItem("flag-run-record");g.record=0;$("#record").textContent="REC 0";});
 $("#retry-button").addEventListener("click",()=>{hide("#message-screen");g.start(g.phase);});
 $("#message-menu").addEventListener("click",()=>{hide("#message-screen");hide("#hud");hide("#touch-controls");show("#start-screen");g.state="menu";});
 const jump=()=>g.jump(),down=()=>g.slide(true);
 $("#jump-button").addEventListener("pointerdown",e=>{e.preventDefault();jump();});
 $("#slide-button").addEventListener("pointerdown",e=>{e.preventDefault();down();});
 $("#slide-button").addEventListener("pointerup",()=>g.slide(false));
 window.addEventListener("keydown",e=>{if(["Space","ArrowUp"].includes(e.code)){e.preventDefault();if(!e.repeat)jump();}if(["ArrowDown","KeyS"].includes(e.code)){e.preventDefault();down();}if(e.code==="Escape"){if(g.state==="running"){g.pause();show("#pause-screen");}else if(g.state==="paused"){g.resume();hide("#pause-screen");}}});
 window.addEventListener("keyup",e=>{if(["ArrowDown","KeyS"].includes(e.code))g.slide(false);});
 $("#game").addEventListener("pointerdown",e=>{if(g.state==="running"&&e.clientY<window.innerHeight*.72)jump();});
 $("#game").addEventListener("pointerup",()=>g.slide(false));
}