const menuToggle=document.getElementById("menuToggle"),navLinks=document.getElementById("navLinks");
menuToggle.addEventListener("click",()=>{const o=navLinks.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(o));});
document.querySelectorAll(".nav-links a").forEach(l=>l.addEventListener("click",()=>{navLinks.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
function copyText(t,btn){const done=()=>{const o=btn.textContent;btn.textContent="Copied";setTimeout(()=>btn.textContent=o,1500);};
  const fb=()=>{const a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();try{document.execCommand("copy");done();}catch(e){}a.remove();};
  try{navigator.clipboard.writeText(t).then(done,fb);}catch(e){fb();}}
document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",()=>copyText(b.dataset.copy,b)));
document.getElementById("contactForm").addEventListener("submit",e=>{
  e.preventDefault();
  const v=id=>document.getElementById(id).value.trim();
  const to="chamindudilshan343@gmail.com";
  const text="Name: "+v("name")+"\nEmail: "+v("email")+"\nSubject: "+v("subject")+"\n\n"+v("message");
  const r=document.getElementById("result");
  r.innerHTML="";
  const p=document.createElement("span");p.textContent="Your message is ready. Open your email app, or copy it and send it to "+to+".";
  const a=document.createElement("a");a.href="mailto:"+to+"?subject="+encodeURIComponent(v("subject"))+"&body="+encodeURIComponent("Name: "+v("name")+"\nEmail: "+v("email")+"\n\n"+v("message"));a.textContent="Open in email app";
  const b=document.createElement("button");b.type="button";b.className="copy-btn";b.textContent="Copy message";b.addEventListener("click",()=>copyText(text,b));
  r.append(p,a,b);r.hidden=false;
});
