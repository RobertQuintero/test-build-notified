export function initAlerts() {
  const alertForm = document.querySelector(".alert-form");

  alertForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement) || !form.reportValidity()) return;

    const email = new FormData(form).get("email");
    window.alert(`Subscribed ${email}`);
    form.reset();
  });
}
