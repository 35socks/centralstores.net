// instagram/tiktok on android keep links stuck in their own browser
// so swap them for android intents. opens the app if they have it,
// if not it goes to the normal link (browser_fallback_url) so no blank page
// iphone already does this fine on its own so leave it alone

function breakoutofinstagram() {
  const ua = navigator.userAgent || "";
  const android = /Android/i.test(ua);
  const stuckinapp = /Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|BytedanceWebview|Snapchat|Twitter|Threads|Line\//i.test(ua);
  if (!android || !stuckinapp) return;

  document.querySelectorAll("a[data-app]").forEach(function (a) {
    let url;
    try { url = new URL(a.href); } catch (e) { return; }
    if (url.protocol !== "https:") return;

    a.href = "intent://" + url.host + url.pathname + url.search +
      "#Intent;scheme=https;package=" + a.dataset.app +
      ";S.browser_fallback_url=" + encodeURIComponent(url.href) + ";end";
  });
}

breakoutofinstagram();
