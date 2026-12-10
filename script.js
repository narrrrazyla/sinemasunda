// Menu mobile + dropdown
const menu=document.querySelector('.menu'),burger=document.querySelector('.burger'),dd=document.querySelector('.dd');
burger?.addEventListener('click',()=>menu.classList.toggle('open'));
dd?.querySelector('.dd-btn').addEventListener('click',e=>{e.stopPropagation();dd.classList.toggle('open')});
document.addEventListener('click',()=>dd?.classList.remove('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')dd?.classList.remove('open')});
// Tandai halaman aktif
const here=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.menu a').forEach(a=>{if(a.getAttribute('href')===here)a.classList.add('on')});
// Gambar gagal dimuat -> sembunyikan, bingkai placeholder tetap tampil
document.querySelectorAll('.frame img,.avatar img').forEach(i=>{i.addEventListener('error',()=>i.remove())});
// Embed YouTube: ganti data-yt di HTML dengan ID atau URL video
document.querySelectorAll('.video').forEach(v=>{
  const raw=v.dataset.yt||'';
  const m=raw.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)||raw.match(/^([\w-]{11})$/);
  if(m&&m[1]!=='VIDEO_ID_11'){
    v.innerHTML='<iframe src="https://www.youtube.com/embed/'+m[1]+'" title="'+(v.dataset.title||'Video')+'" allowfullscreen loading="lazy"></iframe>';
  }
});
document.getElementById('year')&&(document.getElementById('year').textContent=new Date().getFullYear());
