/* RRC Management PWA service worker. Isolated from the photobooth RRC-APP. */
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
const APP_BASE='/RRC-MANAGEMENT-PWA/';
const CACHE_NAME='rrc-management-shell-v2';
const SHELL=[APP_BASE,APP_BASE+'index.html',APP_BASE+'manifest.webmanifest',APP_BASE+'icons/rrc-icon.svg'];
firebase.initializeApp({apiKey:'AIzaSyCz08J41y6iXXh-mtnx-WZ8WmteJJhmDIo',authDomain:'rrc-device-notifications.firebaseapp.com',projectId:'rrc-device-notifications',storageBucket:'rrc-device-notifications.firebasestorage.app',messagingSenderId:'975309607145',appId:'1:975309607145:web:448e5db23b866594efa078',measurementId:'G-Y0W3V77G2Y'});
const messaging=firebase.messaging();
messaging.onBackgroundMessage(function(payload){
  if(payload&&payload.notification)return Promise.resolve();
  const d=(payload&&payload.data)||{};
  return self.registration.showNotification(d.title||'RRC Notification',{body:d.body||'You have a new RRC update.',icon:APP_BASE+'icons/rrc-icon.svg',badge:APP_BASE+'icons/rrc-icon.svg',data:{url:d.url||APP_BASE}});
});
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('rrc-management-')&&k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const req=event.request,url=new URL(req.url);if(req.method!=='GET'||url.origin!==self.location.origin)return;if(req.mode==='navigate'){event.respondWith(fetch(req).then(res=>{if(res&&res.ok)caches.open(CACHE_NAME).then(c=>c.put(APP_BASE+'index.html',res.clone()));return res;}).catch(()=>caches.match(req).then(hit=>hit||caches.match(APP_BASE+'index.html'))));}else event.respondWith(caches.match(req).then(hit=>hit||fetch(req)));});
self.addEventListener('notificationclick',event=>{event.notification.close();let target=APP_BASE;try{const u=new URL((event.notification.data&&event.notification.data.url)||APP_BASE,self.location.origin);if(u.origin===self.location.origin&&u.pathname.startsWith(APP_BASE))target=u.href;}catch(e){}event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{for(const c of list){if(c.url.startsWith(self.location.origin+APP_BASE)&&'focus'in c)return c.focus().then(()=>c.navigate?c.navigate(target):undefined);}return self.clients.openWindow(target);}));});
