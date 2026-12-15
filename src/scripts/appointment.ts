// Validación accesible del formulario de cita y armado del mensaje de WhatsApp.
// No hay servidor: los datos solo viajan si la persona envía el mensaje en WhatsApp.

type Config = {
  whatsapp: string;
  closedWeekdays: number[];
  errors: Record<string, string>;
  message: Record<string, string>;
  yes: string;
  no: string;
  opened: string;
};

export function initAppointmentForm() {
  const form = document.querySelector<HTMLFormElement>('#appointment-form');
  if (!form) return;
  const config: Config = JSON.parse(form.dataset.config ?? '{}');
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const dateInput = form.querySelector<HTMLInputElement>('#f-date');

  // Fecha mínima: hoy (en la hora local de quien visita).
  const today = new Date();
  const todayIso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  if (dateInput) dateInput.min = todayIso;

  const setError = (name: string, message: string) => {
    const box = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
    const fields = form.querySelectorAll<HTMLInputElement>(`[name="${name}"]`);
    if (box) box.textContent = message;
    fields.forEach((f) => {
      if (message) f.setAttribute('aria-invalid', 'true');
      else f.removeAttribute('aria-invalid');
    });
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const value = (k: string) => String(data.get(k) ?? '').trim();
    const errors: Record<string, string> = {};

    if (value('name').length < 2) errors.name = config.errors.name;
    if (value('phone').replace(/\D/g, '').length < 10) errors.phone = config.errors.phone;
    if (!value('service')) errors.service = config.errors.service;

    const date = value('date');
    if (!date) errors.date = config.errors.date;
    else if (date < todayIso) errors.date = config.errors.datePast;
    else if (config.closedWeekdays.includes(new Date(`${date}T12:00:00`).getDay())) errors.date = config.errors.dateSunday;

    if (!value('firstVisit')) errors.firstVisit = config.errors.firstVisit;

    ['name', 'phone', 'service', 'date', 'firstVisit'].forEach((k) => setError(k, errors[k] ?? ''));

    const count = Object.keys(errors).length;
    if (count > 0) {
      // Anuncia cuántos errores hay y lleva el foco al primer campo con error.
      if (status) status.textContent = count === 1 ? config.errors.summaryOne : config.errors.summaryMany.replace('{n}', String(count));
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }

    const m = config.message;
    const text = [
      m.greeting,
      `${m.name}: ${value('name')}`,
      `${m.phone}: ${value('phone')}`,
      `${m.service}: ${value('service')}`,
      `${m.date}: ${date}`,
      `${m.firstVisit}: ${value('firstVisit') === 'yes' ? config.yes : config.no}`,
    ].join('\n');

    window.open(`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    if (status) status.textContent = config.opened;
  });
}
