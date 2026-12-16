// fade in, photo scroll thing
// all just for looks, page still works without any of this

const nomotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// pops stuff in as you scroll down, one after the other
function fadeinstuff() {
  if (nomotion || !("IntersectionObserver" in window)) {
    document.documentElement.classList.add("shown");
    return;
  }

  let firsttime = true; // first lot waits a sec for the sign to drop

  const watcher = new IntersectionObserver(function (things) {
    const onscreen = things.filter(function (t) { return t.isIntersecting; });
    const wait = firsttime ? 0.5 : 0;
    firsttime = false;

    onscreen.forEach(function (t, i) {
      t.target.style.setProperty("--wait", (wait + i * 0.08).toFixed(2) + "s");
      t.target.classList.add("in");
      watcher.unobserve(t.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });

  document.querySelectorAll(".popin").forEach(function (el) { watcher.observe(el); });
}

// photo moves slower than the page when scrolling
// only runs while the photo is actually on screen
function photoscroll() {
  if (nomotion) return;

  const pic = document.querySelector(".hero picture");
  const hero = document.querySelector(".hero");
  let busy = false;
  let visible = true;

  new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(hero);

  function move() {
    pic.style.setProperty("--slide", (window.scrollY * 0.35).toFixed(1) + "px");
    busy = false;
  }

  window.addEventListener("scroll", function () {
    if (visible && !busy) {
      busy = true;
      requestAnimationFrame(move);
    }
  }, { passive: true });
}

fadeinstuff();
photoscroll();
