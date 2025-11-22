const icon = {
    success:
        '<span class="material-symbols-outlined">task_alt</span>',
    danger:
        '<span class="material-symbols-outlined">error</span>',
    warning:
        '<span class="material-symbols-outlined">warning</span>',
    info:
        '<span class="material-symbols-outlined">info</span>',
};

export const showToast = (
    message = "Sample Message",
    toastType = "info",
    duration = 7000) => {
    if (
        !Object.keys(icon).includes(toastType))
        toastType = "info";

    const box = document.createElement("div");
    box.classList.add(
        "toast", `toast-${toastType}`);
    box.innerHTML = ` <div class="toast-content-wrapper">
                      <div class="toast-message">${message}</div>
                      <div class="toast-progress"></div>
                      </div>`;
    duration = duration || 7000;
    const progress = box.querySelector(".toast-progress") as HTMLDivElement;
    progress.style.animationDuration =
        `${duration / 1000}s`;

    const toastAlready =
        document.body.querySelector(".toast");
    if (toastAlready) {
        toastAlready.remove();
    }

    document.body.appendChild(box)
};

// showToast("Article Submitted Successfully", "success", 7000);
// showToast("Do POTD and Earn Coins", "info", 5000);
// showToast("Failed unexpected error", "danger", 5000);
// showToast("!warning! server error", "warning", 5000);
