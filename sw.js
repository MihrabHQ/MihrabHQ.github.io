/**
 * Mihrab Web without a network.
 *
 * The page and everything it is built from are kept in the browser after the
 * first visit, so prayer times, the Qur'an's text and the settings open on a
 * plane as they do at home.
 *
 *   The page itself   the network's (and the list of its tables), so a new version is seen at once; the
 *                     kept one when there is no network
 *   The app's files   the kept ones: each has its content's hash in its name,
 *                     so a name never means two things
 *   files/            the network's (the muṣḥaf's fonts, the hadith packs —
 *                     their names stay when their contents change); what has
 *                     been read before when there is no network
 *
 * A new version's worker waits until the pages of the old one are closed: an
 * open page may still fetch its own pieces, and they are kept for it.
 *
 * Nothing is reported to anyone: this file fetches from the page's own
 * address and nowhere else.
 */
const APP = `mihrab-app-7d8df5071f50`;
const FILES = 'mihrab-files';
const SHELL = ["1904.app.1b719a60.js","3142.app.9ef1aa42.js","3909.app.90755dd6.js","5350.app.76b3cfd6.js","9881.app.10e47db0.js","app.13afabb4.js","data/index.json","index.html"];
const PIECES = ["00003bbeb9fd85da.webp","004ca122ffa5a738.webp","00ad2d692be9ead7.png","00bd3683328d1a0b.png","01486da14af0df3a.webp","033d1c1e27a8ba6d.png","0388bd41ec104683.webp","054a6bdd8ecead22.webp","0561d80dd6a27062.webp","05c3396e8861fba2.webp","063e341a778e3da2.png","0709f777009ece37.webp","08a8f9a1442d9ec3.webp","08b65717e1266ce4.webp","08fb78a186649410.webp","091f35a2956665a3.webp","092d30eddb781b93.webp","0978c034944112e1.png","09f2f02f9d4a3199.webp","0cab6bb30b31f6a3.ttf","0e381c82c9b55058.webp","0f82c34a07c218fc.png","0f8dadf95ca995a2.webp","1071d835651b67b7.png","11a43b4772712e69.webp","120de9c8fbb70fb2.webp","134.app.df5d39f9.js","135f98925652db8d.webp","1364.app.bd029f0c.js","1456.app.a8cc027f.js","1486.app.5beb7860.js","150e582dacf71ec3.webp","1582dc631b640cb6.webp","1601.app.143c5947.js","16780a834a9fd8bc.mp3","1690.app.35241030.js","16ab6d63e30267a1.webp","16be513bb83a783f.webp","17d0830e6c11d227.webp","19a500fb92b4e97c.webp","19a63b442ae738b4.webp","1ac986dc7f4f5c34.webp","1b639ed7f3a0e79c.webp","1beaaaf334a19f6b.webp","1c30fdb0764fb9ed.webp","1c7a541484a70afc.png","1d9ba0720c30a40a.png","1e4bfbc4f43aeccd.webp","20009e371c65d63d.webp","2159.app.aabb2d8b.js","217a242363fc0ab2.png","2180400a02771684.webp","2220.app.26dfc7d2.js","228c42fc53b1d1de.webp","22c0b8af6cdbb4e6.webp","22d94e7a85b4f1fa.webp","2369.app.48797ed9.js","2385ec8d93d14d3a.webp","23f1905faff2b472.webp","2403ca0d22f14c95.mp3","24a4f001f5e6e630.webp","24ea2d568bc2c585.png","25a8ccbb0ec2978e.png","262.app.f1b31d3c.js","26c85ab23930509f.webp","27a68aeba6594572.webp","2905.app.33418473.js","291672dfb94deb9e.png","2946.app.9115318e.js","2a943a3453a4e3d4.webp","2aece56ba0277728.png","2b43f425cbb7d573.png","2bc806d420d17dbf.webp","2c27970807e7b751.webp","2e70ebff6e1a04c2.webp","2f6e25b389012801.webp","2fd41fcf91f9c712.webp","2fe17f6f515d952b.mp3","3009b765dd815e6d.png","31bcd92e5c28b366.webp","31caeb965755b47f.webp","323b7b12657d45b9.webp","3326.app.44895921.js","3346.app.26cc449c.js","3452.app.ea9025be.js","3534.app.ca59979c.js","3547.app.76a19426.js","3595557180721c69.webp","3673.app.6d3dd29b.js","36e07e9d643a5c61.webp","36f544983b43156d.webp","3758.app.0e11fe81.js","3935d3deec082fa7.webp","393a17f4c9c41238.webp","39a956b46aef8789.png","39d4e5aae7416bd8.webp","3a551d9bf0021e1b.webp","3ac2f0ca12dafe65.webp","3b3649d3c34d81e4.webp","3bc6a2e97dfbf92d.png","3c6c91a49c365491.png","3c7b5836d9e0248a.mp3","3e38a34c30a9b16d.webp","3e98edffd72d8617.webp","3eefeaedbbd403bb.webp","40fc4cb12c14b51d.webp","410302c2ecbef475.webp","414397ccf1e71495.webp","4171.app.22f31fc9.js","4176d75dfee8a741.webp","4193f0244ddc8603.webp","41c63f4437a641a8.webp","428e4ebb2ac9fd40.webp","42f4860157b3efc8.webp","43e8e7cffbcefecc.webp","4415fd842a6ed5ec.webp","4453c4fd6f7e4dd6.webp","451d6b25e820ef52.webp","470f4a6e5a16aedf.webp","47c57f22589adf62.webp","4821.app.72740226.js","4850.app.2293bdf5.js","4860.app.fb140c7f.js","4a2a672e9084879e.webp","4a44d731d2d93c03.webp","4a4f43813effca0b.webp","4ad0ac573616c62e.webp","4ebd196ea1933c6e.webp","4fd28d7ee8166960.webp","4fdfc151dc58edb4.webp","501a44d2567189f2.webp","50f457ee3660c3ef.webp","513b4c4b899f721f.png","525f55f896d18862.png","52815a3c77db8b68.png","5284.app.48121e77.js","52cedfad87b1e39f.webp","5353.app.33677f71.js","5375dc23baa9d1f9.mp3","5396.app.36844139.js","5467.app.d44b05ea.js","5482da1e9371ddca.png","548d46d55de250c8.webp","549441d95e5a6e98.png","552b6636315bb67b.webp","5592cdfaea487e22.webp","55ab63b67f07025c.png","5636ea6da934a854.webp","5662.app.c4bd7f12.js","5749.app.53252606.js","5821.app.d797ede9.js","5875b2434a1f8781.png","5880.app.2cc8fbe2.js","5882.app.3c9c0b97.js","594c9a00d143cf95.png","5a91a7de2a1b2e74.webp","5c779856b69bcfc1.webp","5ca3af87d1bf2fd9.webp","5d5402b0efea9095.png","5da62930d0ffbd6a.webp","5dea71b9bcc54f73.webp","5fe7fa621b6c1763.webp","6018.app.0ff67e33.js","60374a9c7d3f61e1.png","604.app.6295ec23.js","6118.app.14146dd7.js","628c5f4bee435b2b.webp","62b5502802a8073e.webp","62fd9c9983942f0a.webp","63764d9bc34b7e81.png","63ad389f2076491e.webp","663640861c9fd38d.webp","6644.app.55b12ae2.js","673ce0a27595631c.webp","68b7b6ae31ae910a.webp","6921.app.cda22a17.js","6944.app.132f12cd.js","6b5577122ab98189.webp","6ee99f8e4acb5075.webp","701738c05d4d5e01.webp","7076abc0c234f364.webp","714a858b4dda7c1a.webp","7274.app.85b5ad9d.js","72cceb9ad4967b23.png","7436feb333355230.webp","7585.app.41fdfe32.js","75862735963b4d25.png","774.app.fbd8ed34.js","7928.app.881930e0.js","7970.app.55bdbe53.js","7997.app.80b811b1.js","7a1ccf8157180230.webp","7ae8bb1b26da6b59.webp","7b97bc4a0c20a596.webp","7c7f156f0a6650f0.webp","7d1f8492af0753a5.webp","7d90626913608245.webp","7dde54c7c0731c49.webp","7dea8503179c031e.png","7f1ea1bf7f9a4520.png","7f3133f8403adbe5.webp","7fca79f0381f44f2.webp","8006.app.8acde8dd.js","8059.app.917db3bf.js","823e93da0e2ce0e6.webp","8286.app.4ea142ed.js","82d428e0ca5c0f5a.png","82e21e699b56e148.webp","839.app.5e3bfded.js","83c29d0a05884f04.webp","8491.app.a7d86934.js","8502.app.047998c6.js","85ecbe5598fa1c22.webp","85feb897ab9314c3.webp","860a1132b472ae59.png","8645b7c18d0e88c2.webp","8660.app.e501e067.js","8677.app.99a12aa4.js","8714.app.883af7ce.js","8738cff1c6b03797.webp","8863.app.1fc927ad.js","89039d071ac79a9b.webp","89afec8ee20d66d3.webp","8aaede86a71a0944.webp","8adada49819f7c0b.png","8b21b1d4857d7716.webp","8d5ab4e98edbfee4.webp","8e1da29e4430c480.webp","8e41a8f50cc26f8c.webp","8f81f0ba87f12001.webp","8fc7a585a5e30d8b.webp","904b7f0711129fe2.png","9067.app.b2dc4278.js","9077.app.434cb5a6.js","90943964c1195bf6.webp","91660e4a51cfc356.webp","9269.app.8e67de7f.js","93180c4814f3386e.webp","93588541fb49d93b.png","94e3fc728dc7bf7f.png","953.app.1b46e455.js","95b585e8f6fdb73b.webp","95bda836176b3388.webp","9612.app.2c21638a.js","9703c8bfdac50ffb.png","9748.app.b549ee41.js","98a9f9fc95624d5e.webp","9974.app.73ec0edc.js","9982.app.6bf7b16b.js","9a3aa9ba00c8f4c5.webp","9a7bf4ecb0209fc9.webp","9c5436242d200907.png","9c802555854d1a96.webp","9cec3a6bd8d48690.webp","9dfa04e2ff2208ed.webp","9e7e2fc06883efea.webp","9e9f8f980ddaed19.webp","9eea6b196a4e7f83.webp","9f6bc4d23efa0cf1.webp","a0344ded9f934a48.webp","a0ee94f72259dc3e.webp","a0f0a1c9088142fa.webp","a1801e367e1ef407.webp","a1d99cdcc75e6a52.webp","a1dfce087be07842.webp","a389dfdc3ba86a54.webp","a3e55b58d95bf2ee.webp","a43515bbf8a00a45.webp","a448fd1ddac88d7d.webp","a563a30c9cecfd02.webp","a63800745c53cc97.png","a9fb8dd21f0e652f.webp","aadfcfc184f5e83d.webp","ab446629da2fdafb.webp","ac851b98f9300f0e.webp","ad568b96614a39bd.png","ae566e4a6b3f9cb2.webp","af08158f4482ea8b.png","afa4dc19c25f0a84.webp","b0fe4647f303c243.webp","b128ee54eded0d1e.webp","b527e006cb1594df.webp","b69f954789d94b96.webp","b71fc301e92d2afb.webp","b7674b8933cfa984.png","b7f0377a1384b24b.webp","b86a9467651fb927.webp","b8e4529657e7ee97.webp","b8e47db2158c89e3.png","b96b5690b3f8265d.png","b9e5efc2cfb3a002.webp","ba4cb6807489e0ba.webp","ba737fd2779d847a.webp","bb36eeb562882742.ttf","bcae58d0bcee96b9.webp","bcb452c09430fd06.webp","bcfe1b717bd4c3e5.webp","be588b6201d6c33d.webp","bf570450eae41e84.png","bfc8f4180d91cbab.webp","c02d99460fad9dcd.webp","c3b15c88a31b9850.webp","c45d13eca3b431ed.png","c4a5827d01c74b95.webp","c5c2e3bd2f5cc4fd.webp","c5e0928381fe0dc6.webp","c6e162a847e3aeb8.webp","c6f7b9765e12c18a.webp","c791d0459c10c543.webp","c7f66d388232c065.webp","c85a581b9b75d840.webp","c86dc98bebd84597.webp","c8a4b5ee0ac94d27.webp","ca18fa318780cc80.png","ca1eeba41c9cdff6.webp","ca3c1cfa8bad32df.png","cc560de1af0148aa.webp","cde40792885d78e5.webp","cea255ab3836b61c.png","cf3fdc3b526e53b0.png","d040bc800edbd34b.webp","d0861373fd04a575.webp","d09956af2f3df792.webp","d13313500a8a6875.png","d17626958bc92e35.webp","d21e266366cf2597.webp","d223983cae50c01b.webp","d2802c43515516ff.webp","d30a6df596b98da7.webp","d4f602fc3da63101.webp","d53ac3311133a75f.webp","d6d6b456603f6819.mjs","d6e09f6103885d24.webp","d7f14964fea8333f.webp","d89b17e456e75949.png","d8f8cd8a523261ba.webp","data/Abdul_Basit_Mujawwad_128kbps.394de393.json","data/Abdul_Basit_Murattal_64kbps.7d3679d9.json","data/Abdullah_Basfar_64kbps.1b86530b.json","data/Ahmed_Neana_128kbps.cf7ddf95.json","data/Ali_Jaber_64kbps.4cc12484.json","data/Ayman_Sowaid_64kbps.d419590c.json","data/Hudhaify_128kbps.14682d2f.json","data/Husary_64kbps.90f4a506.json","data/Husary_Mujawwad_64kbps.f2a0fac6.json","data/Ibrahim_Akhdar_32kbps.af709763.json","data/Karim_Mansoori_40kbps.7962c182.json","data/Mahmoud_Ali_Al_Banna_32kbps.1dd7e493.json","data/Minshawy_Mujawwad_192kbps.eb526427.json","data/Minshawy_Murattal_128kbps.551ee946.json","data/Muhammad_Ayyoub_128kbps.de09210b.json","data/Muhammad_Jibreel_128kbps.b3d746b4.json","data/albaniaCorrections.dce77d2a.json","data/ar.36a29ffc.json","data/balilah.f186df5b.json","data/bashkortostanSeed.ac4dce57.json","data/bn.82c8a098.json","data/buaijan.28fe4245.json","data/bulgariaCorrections.833145ee.json","data/countryShapes.c22be758.json","data/dagestanSeed.ecd23d9f.json","data/daily-list.05840c6a.json","data/de.79c63bca.json","data/diyanetCorrections.352d5423.json","data/diyanetPlaces.1955da24.json","data/dosari-hafs.9026e6da.json","data/dukhain.53c622a9.json","data/duriLines.55f9ddae.json","data/egyptCorrections.5a3b2bbc.json","data/es.864429c1.json","data/fahrenheitShapes.cce73f49.json","data/findWords.1afd37a7.json","data/fr.c6e8672b.json","data/hi.e0473547.json","data/husary-qalun.dd7ccec8.json","data/husary-warsh.6398c6c0.json","data/id.0c08ce6e.json","data/kemenagPlaces.2d2c8ade.json","data/kmdbSeed.1fbe86f2.json","data/kuwaitCorrections.f635d5d2.json","data/maasaraawi.cd8e9be3.json","data/maldivesCorrections.7596de05.json","data/manifest.4459bfc6.json","data/moroccoCities.092c76e9.json","data/mushafLayoutV2.f2fd9e10.json","data/mushafLayoutV4.f4931176.json","data/northAmericaShape.75eb800b.json","data/norwayPlaces.d860202d.json","data/norwayShape.54ac0699.json","data/pages.a6960ba2.json","data/placeCountries.23beb68b.json","data/qalun-hudhaify.7e741d52.json","data/releaseNotes.e5803f6b.json","data/riyad.4fdc2d63.json","data/ru.ae966be1.json","data/salah-hashim.058d6e22.json","data/salemi.83bf83ac.json","data/saudiCorrections.1553ab20.json","data/seeInBook.6a53a7f2.json","data/shubah-hudhaify.dfbdf0c4.json","data/shubahLines.f6843f37.json","data/srilankaCorrections.c14c3c50.json","data/sv.502d7868.json","data/tatarstanCorrections.146f3941.json","data/tehranCorrections.33c9073d.json","data/tr.6965cea9.json","data/tunaiji.40f6dd8b.json","data/tunisiaCorrections.904cce75.json","data/uaeCorrections.a3318ae9.json","data/unicodeEdgeInk.516bf45d.json","data/ur.b649a3be.json","data/wadee-yamani.1397bcb0.json","data/warsh-koshi.0f68ff7e.json","data/warshLines.b8b2ae31.json","data/warsh_warsh_ibrahim_aldosary_128kbps.b81cc803.json","data/warsh_warsh_yassin_al_jazaery_64kbps.c2a32a9b.json","data/wifaqCorrections.261df4e5.json","data/wifaqExtraCorrections.5fc2da2d.json","data/zahrani.6d56b388.json","data/zh.8d506d18.json","dc86db3dd28335c9.png","dceeca2a444d6ee0.wasm","def89b708a1e86e1.webp","df1ad348df8658d2.webp","df46383a150e3622.webp","df761afc3b5852f0.webp","dfdd36b6c1192b09.webp","e1d1bf52e1459624.webp","e27585e8f26f84bf.webp","e3d2b4de9a80c67f.webp","e59effddae835599.webp","e5dc706880ad3647.webp","e7484bab657f7efd.webp","e80de2d554abf732.webp","e8c9cf6c7ddd64c1.webp","e8d40a45363a6c3a.webp","e8e8d70a3bdc5286.ttf","e97b44a36cae5d40.webp","e9ae175c89bf79b3.webp","eb667b93d0e790a3.webp","eb985333b2bcaca1.webp","ec4f124bbb703125.png","ed07dd60155919e0.webp","ed8c0bc03e297ce9.webp","ef6d4bbf5563f78c.webp","f1d0e4102e609791.webp","f25aca949c64e70c.webp","f29a84620c579b39.webp","f29f89cd2764915d.webp","f2bb32712c371094.png","f4ae4791e6d98984.webp","f5a041f86a652b71.webp","f5be5b8363a480c2.webp","f6e1def675848023.webp","f6f5ed4fb12c6bd1.webp","f799e402b24cc7d4.webp","f83c0bb3a7ae29cb.webp","f88080842b890187.webp","f9ed8a390efb96af.webp","fb106ec7b90ff428.webp","fd536b5c3438be7e.webp","fdf968bfdc60738c.webp","reciteCapture.worklet.716275a6.js"];
/** A file kept from files/ is at most this large: the recitation model is not kept. */
const FILE_MAX = 12 * 1024 * 1024;

const here = new URL('./', self.location.href);
const at = name => new URL(name, here).href;
const ours = new Set([...SHELL, ...PIECES].map(at));

/**
 * The app's own pages, by the first word of their path
 * (src/navigation/linking.ts; __tests__/webWorkerKeepsToItsPages.test.ts
 * holds the two together).
 *
 * This worker is registered where the app is served, and at the root of a
 * host that is every address under it: other sites live in folders there
 * (the methods' documentation, the package repository's pages). A
 * navigation to one of them is not this worker's to answer, with the
 * network's page or with the app's kept one. So it answers for these and
 * leaves every other address to the browser.
 */
const PAGES = new Set([
  '',
  'index.html',
  'card',
  'dev',
  'dhikr',
  'downloads',
  'duas',
  'fasting',
  'find',
  'hadith',
  'help',
  'hifz',
  'khatmah',
  'log',
  'month',
  'qibla',
  'quran',
  'read',
  'settings',
  'sync',
  'tajweed',
  'tasbih',
  'tilawah',
  'today',
  'widgets',
]);
const page = url => PAGES.has(url.pathname.slice(here.pathname.length).split('/')[0]);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(APP).then(c => c.addAll(SHELL.map(at))));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) {
        if (name.startsWith('mihrab-app-') && name !== APP) await caches.delete(name);
      }
      await self.clients.claim();
    })(),
  );
});

/** The page is up and idle: keep the rest. One at a time, and only what is not here. */
self.addEventListener('message', event => {
  if (event.data !== 'keep') return;
  event.waitUntil(
    (async () => {
      // The list of what files/ holds was read before this worker was here.
      const list = at('files/index.json');
      const files = await caches.open(FILES);
      if (!(await files.match(list))) await file(new Request(list)).catch(() => undefined);
      // The Qur'an's text, every surah: under a megabyte on the way.
      const held = await files.match(list);
      const surahs = held ? Object.keys(await held.json()).filter(n => n.startsWith('bundle/quran/surahs/')) : [];
      for (const name of surahs) {
        const url = at(`files/${name}`);
        if (!(await files.match(url)) && !(await file(new Request(url)).catch(() => null))) return;
      }
      const cache = await caches.open(APP);
      for (const name of PIECES) {
        // Pictures and sounds are kept as they are shown and played.
        if (!/\.(js|json|ttf)$/.test(name)) continue;
        if (await cache.match(at(name))) continue;
        try {
          const r = await fetch(at(name));
          if (r.ok) await cache.put(at(name), r);
        } catch {
          return; // The network went: the next visit goes on from here.
        }
      }
    })(),
  );
});

async function kept(request) {
  const cache = await caches.open(APP);
  const hit = await cache.match(request.url);
  if (hit) return hit;
  const r = await fetch(request);
  if (r.ok) await cache.put(request.url, r.clone());
  return r;
}

/** The network's, or the kept one under this name. */
async function fresh(request, name) {
  try {
    return await fetch(request);
  } catch (e) {
    const hit = await (await caches.open(APP)).match(at(name));
    if (hit) return hit;
    throw e;
  }
}

async function file(request) {
  const cache = await caches.open(FILES);
  try {
    const r = await fetch(request);
    if (r.status === 200 && Number(r.headers.get('content-length') ?? 0) <= FILE_MAX) {
      await cache.put(request.url, r.clone()).catch(() => undefined);
    }
    return r;
  } catch (e) {
    const hit = await cache.match(request.url);
    if (hit) return hit;
    throw e;
  }
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  if (url.origin !== here.origin || !url.pathname.startsWith(here.pathname)) return;
  if (request.mode === 'navigate') {
    if (page(url)) event.respondWith(fresh(request, 'index.html'));
  }
  // The list of the tables has no hash in its name: a new version's page asks
  // the old worker for it.
  else if (url.href === at('data/index.json')) event.respondWith(fresh(request, 'data/index.json'));
  else if (ours.has(url.href)) event.respondWith(kept(request));
  else if (url.pathname.startsWith(`${here.pathname}files/`)) event.respondWith(file(request));
});
