document.addEventListener("DOMContentLoaded", async () => {
  const res = await chrome.runtime.sendMessage({ type: "GET_LAST" });

  if (!res) {
    document.getElementById("empty").style.display = "block";
    return;
  }

  document.getElementById("empty").style.display = "none";
  document.getElementById("result").style.display = "block";

  document.getElementById("original").textContent = res.original;
  const shortEl = document.getElementById("short");
  shortEl.href = res.short;
  shortEl.textContent = res.short;
  document.getElementById("qr").src = res.qr;

  document.getElementById("copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(res.short);
      alert("Copied to clipboard!");
    } catch (err) {
      console.error("Copy failed", err);
    }
  });
});
