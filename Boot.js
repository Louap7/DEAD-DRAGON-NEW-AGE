function startBootCounters() {
  document.querySelectorAll(".circle-loader").forEach((el) => {
    const value = parseInt(el.dataset.value, 10);
    const span = el.querySelector(".circle-value span");

    if (!span || isNaN(value)) return;

    let current = 0;

    const interval = setInterval(() => {
      current++;
      span.textContent = current + "%";

      if (current >= value) {
        span.textContent = value + "%";
        clearInterval(interval);
      }
    }, 20);
  });
}

/* roda IMEDIATO se já estiver pronto */
if (document.readyState === "complete" || document.readyState === "interactive") {
  startBootCounters();
} else {
  document.addEventListener("DOMContentLoaded", startBootCounters);
}