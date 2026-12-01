const clubs=[
{name:"Coding & Innovation",category:"Technology",icon:"💻",color:"#e9edff",tag:"Tech",members:"128 members",desc:"Learn to code, build projects, and take part in hackathons and tech challenges."},
{name:"Robotics Club",category:"Technology",icon:"🤖",color:"#e5f8f2",tag:"Engineering",members:"76 members",desc:"Explore robotics, automation, and hands-on engineering through team projects."},
{name:"Photography Club",category:"Arts",icon:"📸",color:"#fff0e4",tag:"Creative",members:"94 members",desc:"Capture campus life, learn camera skills, and share your creative perspective."},
{name:"Music & Dance",category:"Arts",icon:"🎵",color:"#f4e9ff",tag:"Performing arts",members:"112 members",desc:"Practice, perform, and celebrate music and dance with fellow students."},
{name:"Sports & Fitness",category:"Sports",icon:"🏆",color:"#e6f5ff",tag:"Wellness",members:"160 members",desc:"Play your favourite sports, stay active, and join friendly campus matches."},
{name:"Eco & Social Service",category:"Social",icon:"🌱",color:"#e4f7e8",tag:"Community",members:"83 members",desc:"Make a positive difference through green campus projects and volunteering."}
];
let activeFilter="All";const joined=new Set();
function renderClubs(){const q=document.getElementById("clubSearch").value.toLowerCase();const list=clubs.filter(c=>(activeFilter==="All"||c.category===activeFilter)&&(c.name.toLowerCase().includes(q)||c.desc.toLowerCase().includes(q)||c.category.toLowerCase().includes(q)));document.getElementById("clubGrid").innerHTML=list.map(c=>`<article class="club"><div class="club-head"><div class="club-icon" style="background:${c.color}">${c.icon}</div><span class="club-tag">${c.tag}</span></div><h3>${c.name}</h3><p>${c.desc}</p><div class="club-bottom"><span class="club-members">♧ ${c.members}</span><button class="join ${joined.has(c.name)?"joined":""}" onclick="toggleJoin('${c.name.replace(/'/g,"\\'")}')">${joined.has(c.name)?"✓ Joined":"Join club + "}</button></div></article>`).join("")||'<p style="color:var(--muted)">No clubs found. Try another search.</p>'}
function toggleJoin(name){if(joined.has(name)){joined.delete(name);showToast("You left "+name+".")}else{joined.add(name);showToast("You joined "+name+"! Welcome aboard.");}renderClubs()}
function registerEvent(name){showToast("Registration interest saved for "+name+"!")}
let toastTimer;function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2800)}
document.getElementById("clubSearch").addEventListener("input",renderClubs);
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderClubs()});
renderClubs();
