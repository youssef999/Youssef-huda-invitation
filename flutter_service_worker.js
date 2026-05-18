'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "1a2fc28c5ffaf0857c50161625e2454b",
"version.json": "2aa3c57100564158890f8d71e4f523a9",
"index.html": "a494f7d4e6bb7f861b45cb5f19004bfa",
"/": "a494f7d4e6bb7f861b45cb5f19004bfa",
"apple-touch-icon.png": "0c4b755d47dca9b22fbc3871c4ffa7e7",
"main.dart.js": "12fc36db0cd71c5dc848e8f394927410",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"favicon.png": "7e6db10e8b38267200c167551dc3059f",
"icons/Icon-192.png": "0c4b755d47dca9b22fbc3871c4ffa7e7",
"icons/Icon-maskable-192.png": "0c4b755d47dca9b22fbc3871c4ffa7e7",
"icons/Icon-maskable-512.png": "76bdf2cbba5a7b79ba7460136aadff6f",
"icons/Icon-512.png": "76bdf2cbba5a7b79ba7460136aadff6f",
"manifest.json": "0787df52f72ceecf9dd5c3731f4ff823",
".git/config": "d7021ca5bcb026a7a706434f54778e90",
".git/objects/92/b09fa05ab4f23ad996ac1bbbc19a803f8fcdaa": "3bec17bef999d0c68a22e42e3ad8bcf7",
".git/objects/68/ef6de487b0a0266413ba8ddc2211a82fecfd0c": "00ccebd023f6b16d62db28944944a655",
".git/objects/57/17db5e6304b1589dc63bcd099571b5bb3eff6c": "cc76ee45ad367808802d96b520a4556e",
".git/objects/9b/d3accc7e6a1485f4b1ddfbeeaae04e67e121d8": "784f8e1966649133f308f05f2d98214f",
".git/objects/58/31840272dc1c691085a1cda9eff0467b035365": "adfbc6c173c4e9b037c82eb43ea9b9d0",
".git/objects/e2/ea30b27715678892aefc0788fd90f3c39d082a": "18928541d145b79f4f26848c924c1b61",
".git/objects/fc/1425a75a186abf49db2c8d69ad0b7b38cf2696": "d9eb8d9e3eb3ddeca61f57f2b742f512",
".git/objects/fc/670d19e6e092a6aaa54a55eee38b010849b592": "db30ba7b07ab1aaa8d98491333de54a7",
".git/objects/ed/a7412686072bf11b43e63325160c998d9091d3": "893f3f9d11b44d93f39e1f0d54a35eba",
".git/objects/ed/07f3520d87de400e37f4464bde7aaa095d2a22": "2e3987f42a41b2a24e84adf8f6d2f35f",
".git/objects/20/42156234de2ee95930ca7c15e3960254019ad4": "090ccaa7c4c607d49c2f1553a355d670",
".git/objects/7d/37b25d257f509d229b8c3088430925c2ae62a8": "621c0a3cad82d7528b43ff7f2c93bb2e",
".git/objects/42/66aa1a1054a1fa8fca57d0e81b6da86f1f7212": "877e39ca518e59a730889afde6d93385",
".git/objects/7b/92b8eacc8f4fce7be2f1ebcc6a179b1ed8a05e": "24efd15c160b4ca8678d1b6b324e6a1a",
".git/objects/10/846d66f2d8ddf15b062dfbdbc25fdff6f2ffb0": "f332fbfea3b1fe628384de450c169876",
".git/objects/21/4215a03b2343798e31d9cbcc9d8029380a11ad": "b0486f433d29368a047e2605d1a4d154",
".git/objects/2f/5cc8a5666866cabe32f29ca881cb0d62bf49bd": "efc2c4346f61190dfbaa3b3cf7556de8",
".git/objects/07/51d8010c7487dff71b625ec26430ac28b85894": "0106f0b7901eb33585375103e0520928",
".git/objects/9a/54a12e07518d774d1aec7f8994c2ac75cc147f": "62e5b19dc0e38064163a0f5de7638115",
".git/objects/6c/8bc5998590934c63191a803cde4b26380b8306": "4d040198cccb4bfdb04319e9b099d588",
".git/objects/39/558437e977c96ddb376a295f5bec9590d7e823": "aebba05c1e5976a1be9234e569aacf81",
".git/objects/52/06abe810da2b325c090f25f1f3d06be316e4bb": "7877276f09611e01f15712167d1d0d41",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/dc/11fdb45a686de35a7f8c24f3ac5f134761b8a9": "761c08dfe3c67fe7f31a98f6e2be3c9c",
".git/objects/b7/347ecc9e5724a2219db4c971b8e46eb5118605": "cc0ec3486bf4e68981f3a6b64cd6e1ce",
".git/objects/b9/6a5236065a6c0fb7193cb2bb2f538b2d7b4788": "4227e5e94459652d40710ef438055fe5",
".git/objects/ea/b7bd6da4c5b236c0ffc78415b17b7556167908": "d3b078b25f212f29c03c43f9fe9a5659",
".git/objects/cd/d919387334ad76be5c8f8eee80a89e26decd9e": "dc24f367f1f52aaa3464bee4f7b188d3",
".git/objects/e6/9de29bb2d1d6434b8b29ae775ad8c2e48c5391": "c70c34cbeefd40e7c0149b7a0c2c64c2",
".git/objects/c5/a9161ac45e2547fdc8af2f83dd16d1bbdcc4a3": "4019730a1cfceab4698baa0dee97e7b3",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/46/4ab5882a2234c39b1a4dbad5feba0954478155": "2e52a767dc04391de7b4d0beb32e7fc4",
".git/objects/48/37533a8ffb636e111644446b8b5254d152a146": "54ab11d80a5332cf91fd2999264849ea",
".git/objects/70/a234a3df0f8c93b4c4742536b997bf04980585": "d95736cd43d2676a49e58b0ee61c1fb9",
".git/objects/1d/7eb11979e969b93e9dfb57f6a01d00cc5e11d4": "e12c61bf4d4e79359d75988df5800c3e",
".git/objects/78/eaa9901c7a77654e299ca7f8f9de61dd6cf9cc": "fca88ba4afec95d2299019bbdafb3bfc",
".git/objects/14/ab1fa6edb67b0c2b930284e2723b6d812cd6eb": "1313f831dd034b99a5d4384f520fc77a",
".git/HEAD": "4cf2d64e44205fe628ddd534e1151b58",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/index": "af703acdf594e637a7fcaefdbad17883",
".git/FETCH_HEAD": "d41d8cd98f00b204e9800998ecf8427e",
"assets/AssetManifest.json": "53053f04ca980bec63bebc2286cac36f",
"assets/NOTICES": "bc972f7b131f21ca519320b9ed151c7a",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/AssetManifest.bin.json": "f9d8baa59654a673414b5e3fbcf6f932",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/AssetManifest.bin": "7a96c48dca965db057f399b066764c79",
"assets/fonts/MaterialIcons-Regular.otf": "dc1f6e3adb85dccd5b103015de45a5a8",
"assets/assets/bot.png": "1240cf2513ce8d7a10afec2668be647c",
"assets/assets/flower2.png": "18ab150ba47fbd5f9eaf713275f1b330",
"assets/assets/mmmm.png": "1fdfa2139374e0c6a2bc54ae93e15ee3",
"assets/assets/inv1.jpg": "433528bdb8c06741b9e291a3eb028850",
"assets/assets/couples.jpeg": "3d267f9a337e50bcdce06a34dc230d17",
"assets/assets/hy.png": "b9c37297c8d69c90bda51634caef4c3f",
"assets/assets/music.mp3": "88c8667a4dde9d4c68a9a8dcf728559e",
"assets/assets/bg3.jpg": "1e9d534566677f42cd65e7fc0070b26d",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "9fe690d47b904d72c7d020bd303adf16",
"canvaskit/canvaskit.js.symbols": "27361387bc24144b46a745f1afe92b50",
"canvaskit/skwasm.wasm": "1c93738510f202d9ff44d36a4760126b",
"canvaskit/chromium/canvaskit.js.symbols": "f7c5e5502d577306fb6d530b1864ff86",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.wasm": "c054c2c892172308ca5a0bd1d7a7754b",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.wasm": "a37f2b0af4995714de856e21e882325c"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
