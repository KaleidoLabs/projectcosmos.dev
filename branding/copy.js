// The Copy buttons. Each one copies the text it names, and says so.
document.querySelectorAll("[data-copy]").forEach(button => button.addEventListener("click", () => {
  const box = document.getElementById(button.dataset.copy);
  const say = text => { button.textContent = text; setTimeout(() => { button.textContent = "Copy"; }, 2500); };
  const select = () => { getSelection().selectAllChildren(box); say("Selected, now copy it"); };
  (navigator.clipboard ? navigator.clipboard.writeText(box.textContent) : Promise.reject()).then(() => say("Copied"), select);
}));
