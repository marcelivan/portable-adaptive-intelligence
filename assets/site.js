"use strict";
const button=document.querySelector("#copy-prompt");
const prompt=document.querySelector("#bootstrap-prompt");
const status=document.querySelector("#copy-status");
if(button&&prompt&&status){
 button.addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText(prompt.textContent.trim());status.textContent="Prompt copied.";}
  catch{const range=document.createRange();range.selectNodeContents(prompt);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);status.textContent="Prompt selected. Use your device’s copy command.";}
 });
}
