/*
  Booking flow controller — front-end only, no submission.
  Handles step navigation, per-step validation, the review summary, and the
  designed confirmation state. Keyboard-friendly: focus moves to each step's
  legend, native inputs carry the validation and labels.
*/
const root = document.querySelector<HTMLElement>("[data-booking-root]");

if (root) {
  const form = root.querySelector<HTMLFormElement>("[data-booking]")!;
  const stepEls = Array.from(form.querySelectorAll<HTMLFieldSetElement>(".step"));
  const progressItems = Array.from(
    form.querySelectorAll<HTMLElement>("[data-booking-progress] li"),
  );
  const backBtn = form.querySelector<HTMLButtonElement>("[data-booking-back]")!;
  const nextBtn = form.querySelector<HTMLButtonElement>("[data-booking-next]")!;
  const confirmBtn = form.querySelector<HTMLButtonElement>("[data-booking-confirm]")!;
  const success = root.querySelector<HTMLElement>("[data-booking-success]")!;
  const successReview = root.querySelector<HTMLElement>("[data-booking-success-review]")!;

  const last = stepEls.length - 1;
  let current = 0;

  // Date input: no past dates.
  const dateInput = form.querySelector<HTMLInputElement>('input[name="date"]');
  if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

  const fmtDate = (value: string): string => {
    if (!value) return "—";
    const d = new Date(`${value}T00:00:00`);
    return new Intl.DateTimeFormat("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(d);
  };

  const val = (name: string): string => {
    const el = form.elements.namedItem(name);
    if (!el) return "";
    if (el instanceof RadioNodeList) return el.value;
    if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)
      return el.value;
    return "";
  };

  function validateStep(stepEl: HTMLElement): boolean {
    const controls = stepEl.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      "input, textarea, select",
    );
    for (const c of controls) {
      if (!c.checkValidity()) {
        c.reportValidity();
        c.focus();
        return false;
      }
    }
    return true;
  }

  function buildReview() {
    const set = (key: string, value: string) => {
      root!
        .querySelectorAll<HTMLElement>(`[data-review="${key}"]`)
        .forEach((el) => (el.textContent = value || "—"));
    };
    const notes = val("notes").trim();
    set("party", val("party"));
    set("date", fmtDate(val("date")));
    set("time", val("time"));
    set("name", val("name"));
    set("email", val("email"));
    set("phone", val("phone"));
    set("notes", notes || "—");

    const notesRow = form.querySelector<HTMLElement>("[data-review-notes-row]");
    if (notesRow) notesRow.hidden = !notes;
  }

  function render() {
    stepEls.forEach((el, i) => {
      el.hidden = i !== current;
    });
    progressItems.forEach((item, i) => {
      item.dataset.state = i === current ? "active" : i < current ? "done" : "";
    });
    backBtn.hidden = current === 0;
    nextBtn.hidden = current === last;
    confirmBtn.hidden = current !== last;

    if (current === last) buildReview();

    // Move focus to the new step's legend for screen-reader + keyboard users.
    const legend = stepEls[current].querySelector<HTMLElement>(".step__legend");
    if (legend) {
      legend.setAttribute("tabindex", "-1");
      legend.focus();
    }
  }

  function goNext() {
    if (!validateStep(stepEls[current])) return;
    if (current < last) {
      current += 1;
      render();
    }
  }

  function goBack() {
    if (current > 0) {
      current -= 1;
      render();
    }
  }

  function confirmBooking() {
    // Stub — a real implementation would POST the reservation here.
    // Clone the (server-rendered, already-populated) review rows so they keep
    // their scoped styles, rather than injecting unscoped markup.
    buildReview();
    const reviewDl = form.querySelector<HTMLElement>("[data-booking-review]");
    successReview.replaceChildren();
    reviewDl?.querySelectorAll<HTMLElement>(":scope > div").forEach((row) => {
      if (!row.hidden) successReview.appendChild(row.cloneNode(true));
    });
    form.hidden = true;
    success.hidden = false;
    const h = success.querySelector<HTMLElement>("#success-h");
    h?.setAttribute("tabindex", "-1");
    h?.focus();
    success.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  nextBtn.addEventListener("click", goNext);
  backBtn.addEventListener("click", goBack);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // Enter inside an input on an earlier step advances rather than submits.
    if (current < last) {
      goNext();
      return;
    }
    confirmBooking();
  });

  render();
}
