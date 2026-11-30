const CACHE = 'moneyshift-shell-v08-1';
const SHELL = ['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('moneyshift-shell-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
 const r=e.request, u=new URL(r.url);
 if(r.method!=='GET' || u.origin!==self.location.origin) return;
 if(r.mode==='navigate') { e.respondWith(fetch(r).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html')))); return; }
 if(SHELL.some(path=>new URL(path,self.registration.scope).href===r.url)) e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(hit=>hit||fetch(r)));
});
