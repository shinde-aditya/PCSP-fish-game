import { saveVisitor } from "./firebase.js";
import { bubbles, goTo } from "./effects.js";
bubbles();
const form=document.getElementById('form'),input=document.getElementById('name'),err=document.getElementById('err');
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const name=input.value.trim().slice(0,40);
  if(!name){err.textContent='Please type your name first.';return;}
  const btn=form.querySelector('button');btn.disabled=true;
  try{
    const id=await saveVisitor(name);
    sessionStorage.setItem('visitorId',id);sessionStorage.setItem('visitorName',name);
    goTo('draw.html');
  }catch(x){err.textContent='Could not connect. Check the Firebase setup.';btn.disabled=false;console.error(x);}
});
