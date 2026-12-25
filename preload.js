const { webFrame } = require('electron');

// Route tifouuu-vip.pages.dev requests through tifouuu-proxy.vercel.app (works on Algerian ISPs where 188.114.96.7 times out),
// preserving POST method, body, and HMAC headers. Falls back to the original URL if the proxy fails.
webFrame.executeJavaScript(`
  (function () {
    if (window.__tifouFetchPatched) return;
    window.__tifouFetchPatched = true;
    const origFetch = window.fetch.bind(window);
    const PRIMARY = 'https://tifouuu-vip.pages.dev';
    const PROXY = 'https://tifouuu-proxy.vercel.app';
    window.fetch = function (input, init) {
      try {
        const rawUrl = typeof input === 'string' ? input : (input && input.url ? input.url : '');
        if (rawUrl && rawUrl.startsWith(PRIMARY)) {
          const proxiedUrl = PROXY + rawUrl.slice(PRIMARY.length);
          const proxiedInput = typeof input === 'string' ? proxiedUrl : new Request(proxiedUrl, input);
          return origFetch(proxiedInput, init).catch(function () {
            return origFetch(input, init);
          });
        }
      } catch (e) {}
      return origFetch(input, init);
    };
  })();
`);
