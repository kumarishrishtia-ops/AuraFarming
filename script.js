const body=document.body,modal=document.querySelector('#loginModal'),toast=document.querySelector('#toast');
const themes=['','sunset','ocean'];let index=0;
function cycleTheme(){body.classList.remove(...themes.slice(1));index=(index+1)%themes.length;if(themes[index])body.classList.add(themes[index]);showToast(['Earth green theme selected','Harvest sunset theme selected','Fresh ocean theme selected'][index]);}
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>toast.classList.remove('show'),3200)}
function openLogin(){modal.classList.add('active');modal.setAttribute('aria-hidden','false');modal.querySelector('input').focus()}
function closeLogin(){modal.classList.remove('active');modal.setAttribute('aria-hidden','true')}
document.querySelector('#themeToggle').addEventListener('click',cycleTheme);document.querySelector('#footerTheme').addEventListener('click',cycleTheme);
document.querySelector('#openLogin').addEventListener('click',openLogin);document.querySelector('#heroLogin').addEventListener('click',openLogin);
document.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',closeLogin));
document.querySelector('#menuButton').addEventListener('click',()=>document.querySelector('#nav').classList.toggle('open'));
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('#nav').classList.remove('open')));
document.querySelector('#ticketForm').addEventListener('submit',event=>{event.preventDefault();const name=new FormData(event.currentTarget).get('name');event.currentTarget.reset();showToast(`Thank you, ${name}. Your support ticket has been received.`)});
document.querySelector('#loginForm').addEventListener('submit',event=>{event.preventDefault();closeLogin();event.currentTarget.reset();showToast('Welcome back! Your member area is coming soon.')});
document.querySelector('#year').textContent=new Date().getFullYear();
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeLogin()});
