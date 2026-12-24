export function setupOrientation(shell){
 let forced=null;
 const apply=()=>{
  const portrait=window.innerHeight>window.innerWidth;
  const rotated=forced===null?portrait:forced;
  if(rotated){
   shell.style.width=`${window.innerHeight}px`;shell.style.height=`${window.innerWidth}px`;
   shell.style.left=`${(window.innerWidth-window.innerHeight)/2}px`;
   shell.style.top=`${(window.innerHeight-window.innerWidth)/2}px`;
   shell.style.transform="rotate(90deg)";
  }else{shell.style.width="100vw";shell.style.height="100dvh";shell.style.left="0";shell.style.top="0";shell.style.transform="none";}
 };
 window.addEventListener("resize",apply);window.addEventListener("orientationchange",()=>{forced=null;apply();});apply();
 document.querySelector("#rotate").addEventListener("click",()=>{const currently=forced===null?(window.innerHeight>window.innerWidth):forced;forced=!currently;apply();});
 return async()=>{try{if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();}catch{}try{await screen.orientation?.lock?.("landscape");}catch{}};
}