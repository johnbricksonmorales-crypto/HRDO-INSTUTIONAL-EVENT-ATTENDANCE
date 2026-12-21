document.querySelectorAll(".cookie-notice-dismiss").forEach(button => {
  button.addEventListener("click", () => {
    button.closest(".cookie-notice").hidden = true;
  });
});
