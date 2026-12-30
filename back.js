// The Back link on each page. It returns to the page the visitor came from on this site,
// using the browser's own history, so going back never adds a step and can't go in circles.
// Without that history (a page opened directly, or no JavaScript), it follows its own address:
// the page one level up.
(() => {
  const link = document.getElementById("back");
  if (!link) return;
  const page = address => address.split("#")[0];
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const visits = window.navigation;
    if (visits && visits.currentEntry) {
      // Skip steps within this page, such as a tap on "On this page".
      const earlier = visits.entries().slice(0, visits.currentEntry.index)
        .filter(visit => visit.url && page(visit.url) !== page(location.href)).pop();
      if (!earlier) return;
      event.preventDefault();
      visits.traverseTo(earlier.key);
    } else if (!location.hash && document.referrer && new URL(document.referrer).origin === location.origin) {
      event.preventDefault();
      history.back();
    }
  });
})();
