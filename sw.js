const VERSION='ae4f0481200332';
const CARD_HASHES = {"c01":"977913411b55e2ecc07e79bb92f6d257355d40a16695bb79166f7147a0874c8f","c02":"1c7988d9c8eca0c4e54af6f6dcbf53effe9696b1656b7f333c692a70b1f19465","c03":"0902d1b7eae45bb2c8f6b89f52d2dbf908a0e83e813bd7de5fc66edf47bd85ef","c04":"6771b953ec90e6d96093ad9d593843c02135c2a7b23fabdd0e85032effc9a656","c05":"42e4aaf40ee59208f3f442ebdf6ca55409452d68dcafa8aac4be615e0f826a33","c06":"23a4beae76ddf2e2c70a931a80b70a2c9b4393c8ff1dbd92e68dbefcf41baa61","c07":"306bff1fe2f95a9bb1c8844064a2335788a4804db1db5ec73744826c3819c446","c08":"4ca7f7c89f81f7e31de165a0e25cb8a878aa8f32a3fa7fa9da5442c6b465dfb3","c09":"2a64596b58aaf39feb53e31fc68426ece0bdd996068fe0a5b78259cffeded577","c10":"648f8d66f494a6b43e228e2af0df09fd1f5d291409752b903a77c366fda81036","c11":"e03eefed7207ec00aed7c84d364bfb471b8e002cd634e2effd38a75c04fb8535","c12":"3eb33b4f5e77f109275ed071294f5b0461b3fec110d3a42e8f97a6129e094207","c13":"d5a27a9f79302977353d52611a00b9bace55fe17e21fe09c1f8a5445e69d01d3","c14":"b00819f1064df27fddad4e78bb422aa4c3e472f6b9ad374544160db625318159","m00":"d563204ab5f7470e5ac29eb5bb4600232b030131991512c744d8aef1dd58c8d7","m01":"60ed58b5c8cdbf47b670ec35d9d7e06f1be097ce0db84567e69c77a8dc3e714b","m02":"08c9aa32d1c45e0acea029c6d8392332f71a3bc03565ff982447153d3f9e5760","m03":"581dd11d4cf731ba0c3704b4aa48878cbb96023edabf1570ee20335578a88550","m04":"61cdcb3a756254d1f311f30919aa7d6cf023cc52d26637d9b5b3c2661251054e","m05":"a9952bfa9527016196c8ce9ee88b77754b14704274663ad688c65101ae7b4062","m06":"127b2bc9b416db7276793bee4593cdd31dabf413839ddc2f33a765299195e998","m07":"62c813fc9689affeb31ac11bc1b134dfc11fcf98701c77f8347d9ac94245d2ea","m08":"1507b3bbfc07dcd483bc185f8dc7fbda9e06faa01211cb5b38d962823e2836cb","m09":"29af3f638d6a9c288c42df8e7f9e7f62d336a0ad11c8d560e5cf436306561694","m10":"b8b0df948af3c3b9d16a6eea4581a89f72f2dcb7314a2fe0274ea5486cc03d51","m11":"00f3338c82c1b1164d45db492de1648912493a0fcd73e5b24727b38958fc2fcb","m12":"e59e4f5f531218fd28dc447a56b01ac7f91b94e4aec4bc6499187d42b899175f","m13":"b5522d6be92a58fbdbebf3d32727e0425418828f900cfa2a32d52cacd476f476","m14":"9d34e978fe5851031ccc42ce8376b2d68e069ccde93c4ccb22de697a0d3c14af","m15":"e8b5da955b7f4b2a1ce63800ae685f661c817a92a1e179df19c917454fc74f5e","m16":"c935bfc89949b6c95914621318268357a0ad201794f4b8edc71a28fd2246bb91","m17":"ae52278063c319710c5a3d6e399ee0380cf824a053df7e2b13aef57b7a0b68aa","m18":"3d9d8ef17ba4942cea17f5955b8ab629873db925d29e991de6b7ac1872b20d64","m19":"6ffe67099b08f79c54001ddf417b3642c40facd5ed74e5323468e2b78caeab2a","m20":"32a8326f8bb8a195e90efa8ba5ad807a3275456ac79d9161332f460859e9aad1","m21":"3037339b1ae683e0276f7bb93d0ec3a5aeedd7fb6d0fe21d578fb3d3c87e2d29","p01":"5ba61bf6fc82980604272ff442ac1c965555c9341436e4b599f1004e07832dda","p02":"a43732b629c831ae38931ca493f04e991d393314e600ada1564923da2a9ce0d2","p03":"ef77a35c339b77ab11b33edc0eeb9ea8a705a55a91bad7632c829640b3b0fdd5","p04":"7ad1bf0dbd7da37198910f566139618614ed3cedc33caa33b3369714b3d1ae28","p05":"790d1921a2039b6d7ed4c69b6537b39556e319c6fa3116bd708591b33e16f610","p06":"71b383ca18c39374536d3ccc17d095ddd6bccf99e1f5dea4529e3c818387ffba","p07":"76dd6c46d6dc04e7fd6b62d996ecd4f82d982fe715b7b08882ab8897441fc67c","p08":"fbf4a950cabfda4ca51ea722d110d607d74905bd717969ac12ab754d028e4747","p09":"aff4dc46826e600a0089c5c847f8aa5448037d9148611986de0a9c82daca556d","p10":"433640ab0bab546530e49bd26bc99e0fde43fd2ba1ba027889d70dc8ef74541b","p11":"cb765c8e89b86c0eae31dae31ea6020214c9a01eb0b4121cc0165a7ab39751c9","p12":"8c8239a69384b9d52c5559dc37540a6ecf808274e3da8eaa7eee0f5ed9ce63e5","p13":"abad3c4373fa1f523e44d9e1fa13de0c93e8fd4d76c76979e8b82190e81dc5a2","p14":"c996c20c75638553e588d1f9d948e5e4423b610064e032a75ed942808dc61ad4","s01":"8e48cc233fa007f49b1db1ff91a1e7a7edafece6feefb2b3f3b18574d9046522","s02":"069a87573b0b727b6a5cc729e507f1cc9f90f558e9d643c09baa9d1934a47a32","s03":"05077f3e62df0b5c1210cb77abf85bc22dc1562a0bb7e251aab2eb531fbee06f","s04":"61948360585bd02e29695ea6f7255b6cee907f40657029e984581ab503f0fd64","s05":"2093a306024e1e75c024a9109f3e81a27a8f90dd78f92f8b29923b3bca7f56d7","s06":"2c15d275ffde4b0d16e26b5ae7878be074e12c43a12aa8af82898cf48e1726ef","s07":"1a2c4de9100d37018d589876471f3d6e2fa1a1590bfed24a35ced38fe7b53a15","s08":"74b5fdda308cce939c9603cdf1c173f88536a3fea5e0ef0c14ff15aa0316792b","s09":"365e91bb56aea0555fc1a0950bc6c7da3f2dd6c839380fa3bdd81bea6906d5f5","s10":"de84e69f676e36b710a53461db4701e7d34228f3dfdbec8be5a9cc29e926593e","s11":"79d88d858acbf504015641505c01bd98d5ca50ed4b2fe32b118f0ca01038fd5d","s12":"20a6450eecd53693219709df566aed6bfd2749afb223461d8a94eaa0f08d50f9","s13":"0cc1fed0c699892a943f8e0a6fbc7a679528c33553fd6d1233caebf92aa4a7a5","s14":"0e839f939c9c4a2893787c9e641bd358731cf1ddd06356decb0b56f0da26789f","w01":"6a6d6601d052915ff423d89b40097af480799c13218416f84b6f639cad7e6cd4","w02":"84169d16fcc54ebb99cc821a6f2b71b3ec6870a55a2eeec2b84210437e4f6cb5","w03":"0c4d638ecf93ca9587328644361c4a09ebf11c5a63405025019ba845b3097f28","w04":"35d62606f2e3050c2268378f7d2ce2c8662de6081eaf448bfde61a17671166bd","w05":"8fb0c7abf046ce3c852a7890d29e6a7e3e7010817a575335c1e32d6526e97827","w06":"c9e7bf0d9ac9856fdc1d8cee2868cb5eb06d7222a5308e957c6e8d2bd6410af3","w07":"cacf61c9171b7f45662af9288e81d340782841d9e6d6edcb1b167c1aac98e9d0","w08":"9c76d3c1d3ec5bec76ceec8d01f25a401af02962f8a5a989768435ce6b8ea496","w09":"eebe3ede483f08e0f3a6eb092653fced1f4b93e170ceaec8300386362bcec8cc","w10":"a8303beabc9d3031cd610fd8aab6c4895c42b2b59a47bb3ecda9451fc427c523","w11":"5ccb732dcb72304a84649fc69a1d3983567addb214958f7cf73e7546a61eb7aa","w12":"c7fb49372e307b9660d3a9df25842c4344ec4a476d920e79340cc94bf6ec46d2","w13":"2c51fb8829093a45f05e16ee75804d0b01833bec581b964cb1efffed8b0835db","w14":"5dc4d63ca2ea86dd8588bdc178593b4dd16d52738650d4fb3be8f269b97b7657"};
const PREFIX=`arcana-${encodeURIComponent(self.registration.scope)}-`;
const CORE=PREFIX+VERSION,ART=PREFIX+VERSION+'-cards';
const SHELL=['./index.html','./manifest.webmanifest','./privacy.html','./credits.html','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png','./assets/rayner-avatar.jpg','./assets/html2canvas.min.js'];
// Registration happens after window.load: offline preparation does not block
// first rendering. Cache the optional assets without executing the renderer.
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CORE);await cache.addAll(SHELL);
  // The root and index URL share one fetched HTML response.
  await cache.put('./',(await cache.match('./index.html')).clone());
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CORE&&key!==ART)await caches.delete(key);await self.clients.claim();})()));
async function localArtwork(request) {
  const url = new URL(request.url);
  const retry = url.searchParams.has('retry');
  url.searchParams.delete('retry');
  let cache;
  try {
    cache = await caches.open(ART);
    if (!retry) {
      const cached = await cache.match(url.href);
      if (cached) return cached;
    }
  } catch { /* Private browsing or storage pressure can disable caches. */ }

  const response = await fetch(request, retry ? {cache:'reload'} : {});
  const code = url.pathname.split('/').pop().replace(/\.jpg$/, '');
  if (!cache || response.status !== 200 || !CARD_HASHES[code]) return response;
  try {
    // A broken transfer or an HTML error page can still have a 200 status.
    const bytes = await response.clone().arrayBuffer();
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
    // Use a regular HTTP failure so WebKit dispatches an image error without
    // treating a rejected response as a service-worker execution failure.
    if (hash !== CARD_HASHES[code]) return new Response(null, {status:502});
    await cache.put(url.href, response.clone());
  } catch { /* A failed cache write must never hide a usable download. */ }
  return response;
}
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;const url=new URL(event.request.url);
  if(url.origin!==self.location.origin)return;
  if(url.pathname.startsWith(new URL('./assets/cards/',self.registration.scope).pathname))event.respondWith(localArtwork(event.request));
  else if(event.request.mode==='navigate')event.respondWith(fetch(event.request).catch(async()=>await caches.match(event.request)||await caches.match(new URL('./index.html',self.registration.scope))));
  else event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request)));
});
