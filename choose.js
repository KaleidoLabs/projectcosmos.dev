// Download buttons that offer several formats. Pointing at one opens its list with CSS alone.
// This adds the tap, the keyboard and the state that screen readers announce.
(() => {
  const groups = [...document.querySelectorAll(".choose")];

  /** Opens or closes one list. */
  const set = (group, open) => {
    group.classList.toggle("open", open);
    group.querySelector("button").setAttribute("aria-expanded", String(open));
  };

  groups.forEach(group => {
    const button = group.querySelector("button");
    const links = [...group.querySelectorAll("a")];

    button.addEventListener("click", () => {
      group.classList.remove("shut");
      set(group, !group.classList.contains("open"));
    });
    group.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        set(group, false);
        group.classList.add("shut");
        button.focus();
      } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        group.classList.remove("shut");
        set(group, true);
        const step = event.key === "ArrowDown" ? 1 : -1;
        const from = links.indexOf(document.activeElement);
        links[from < 0 ? (step > 0 ? 0 : links.length - 1) : (from + step + links.length) % links.length].focus();
      }
    });
    group.addEventListener("mouseleave", () => group.classList.remove("shut"));
    group.addEventListener("focusout", event => {
      if (!group.contains(event.relatedTarget)) set(group, false);
    });
    links.forEach(link => link.addEventListener("click", () => set(group, false)));
  });

  document.addEventListener("pointerdown", event => {
    groups.filter(group => !group.contains(event.target)).forEach(group => set(group, false));
  });
})();
