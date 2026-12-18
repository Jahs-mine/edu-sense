const SCRIPT_URL="https://script.google.com/macros/s/AKfycbxzgOvPJO8KMuegqrZx1cvQ9lfb5KhjqS2kfDNQstpR8Y-1sgyilcKhqj53PV96_uQCFw/exec";
const f=document.querySelector("form"),m=document.getElementById("msg"),b=f.querySelector("button");
let busy=false;
const show=(t,err)=>{m.className="msg"+(err?" err":"");m.textContent=t};
f.addEventListener("submit",async e=>{
  e.preventDefault();
  if(busy)return;
  const d=Object.fromEntries(new FormData(f));
  if(d.website)return show(f.dataset.done); // spam trap
  const body={form:f.dataset.form,name:d.name.trim(),phone:d.phone.trim(),email:d.email.trim()};
  busy=true;b.setAttribute("aria-busy","true");show("Sending. Please wait.");
  try{
    const r=await(await fetch(SCRIPT_URL,{method:"POST",body:JSON.stringify(body)})).json();
    if(!r.ok)throw 0;
    f.reset();show(f.dataset.done);
  }catch(err){show("Not sent. Check your connection and try again, or email temiloluwajik@gmail.com.",true)}
  busy=false;b.removeAttribute("aria-busy");
});
