// Mintlify swaps page content on navigation. Handle only brand kit copy controls.
document.addEventListener("click", async (event) => {
  const button = event.target.closest?.("button.rd-brand-copy");
  if (!button || button.disabled) return;

  const png = button.dataset.png;
  const value = button.closest(".rd-brand-item").querySelector(".rd-brand-value");
  const label = button.textContent;
  button.disabled = true;
  button.setAttribute("aria-live", "polite");

  try {
    if (png) {
      // Pass the promise immediately so Safari retains the user's click.
      if (!navigator.clipboard?.write || !window.ClipboardItem) throw new Error("Image copy unavailable");
      const image = fetch(png, { headers: { Accept: "image/png" } }).then((response) => {
        if (!response.ok || response.headers.get("content-type")?.split(";")[0] !== "image/png") {
          throw new Error("PNG unavailable");
        }
        return response.blob();
      });
      await navigator.clipboard.write([new ClipboardItem({ "image/png": image })]);
    } else {
      await navigator.clipboard.writeText(value.textContent.trim());
    }
    button.textContent = "Copied";
  } catch {
    if (png) {
      const link = document.createElement("a");
      link.className = "rd-brand-copy";
      link.href = png;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Open PNG";
      link.title = "Copy unavailable. Open the original PNG to copy or save it.";
      button.replaceWith(link);
      return;
    }
    const range = document.createRange();
    range.selectNodeContents(value);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    button.textContent = "Copy manually";
  }
  setTimeout(() => {
    button.textContent = label;
    button.disabled = false;
  }, 1800);
});
