import { local, site } from '@/data/site';
import { readRequest, saveRequest } from './request';

const MAX_MB = 10;
const MAX_FILES = 6;
const TYPES = ['image/jpeg', 'image/png', 'application/pdf'];
const byId = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

const form = byId<HTMLFormElement>('visit');
const send = byId<HTMLButtonElement>('send');
const status = byId('form-status');
const fileInput = byId<HTMLInputElement>('files');
const fileError = byId('file-error');
const preview = byId<HTMLImageElement>('preview');
const controls = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('.control')];
let files: File[] = [];

form.noValidate = true; // our messages replace the browser's; without scripts the browser still checks

/* ---- fields ---- */
function check(control: (typeof controls)[number]) {
  const error = byId(`${control.id}-error`);
  const ok = control.value.trim() !== '' && control.checkValidity();
  control.setAttribute('aria-invalid', String(!ok));
  error.hidden = ok;
  error.textContent = ok ? '' : error.dataset.error!;
  return ok;
}
for (const control of controls) {
  control.addEventListener('blur', () => control.value && check(control));
  control.addEventListener(
    'input',
    () => control.getAttribute('aria-invalid') === 'true' && check(control),
  );
}

const updateUrgent = () => {
  byId('urgent').hidden = new FormData(form).get('kind') !== 'Something stopped working';
};
form.addEventListener('change', updateUrgent);

/* "Change something" on the next page brings people back with their words in place */
const saved = readRequest();
if (saved) {
  for (const control of controls) control.value ||= saved[control.name] ?? '';
  const kind = form.querySelector<HTMLInputElement>(
    `[name=kind][value="${CSS.escape(saved.kind ?? '')}"]`,
  );
  if (kind) kind.checked = true;
}
updateUrgent();

/* ---- files ---- */
function addFiles(list: FileList | null) {
  fileError.textContent = '';
  for (const file of list ?? []) {
    if (!TYPES.includes(file.type))
      fileError.textContent = `${file.name} is not a JPG, PNG or PDF.`;
    else if (file.size > MAX_MB * 1024 ** 2)
      fileError.textContent = `${file.name} is over ${MAX_MB} MB.`;
    else if (files.length >= MAX_FILES)
      fileError.textContent = `${MAX_FILES} files is the most we can take here.`;
    else if (!files.some((f) => f.name === file.name && f.size === file.size)) files.push(file);
  }
  fileInput.value = '';
  showFiles();
}

function showFiles() {
  byId('file-title').textContent = files.length
    ? `${files.length} ${files.length === 1 ? 'file' : 'files'} added`
    : 'Add a drawing or a photo';
  byId('file-action').textContent = files.length ? 'Add another' : 'Choose';
  byId('file-list').replaceChildren(
    ...files.map((file) => {
      const row = document.createElement('li');
      row.className = 'mt-1 flex items-center justify-between gap-4 border-t border-rule';
      const name = document.createElement('span');
      name.className = 'truncate';
      name.textContent = file.name;
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'min-h-11 text-grey hover:text-rust-deep';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', `Remove ${file.name}`);
      remove.addEventListener('click', () => {
        files = files.filter((f) => f !== file);
        showFiles();
        fileInput.focus();
      });
      row.append(name, remove);
      return row;
    }),
  );
  if (preview.src) URL.revokeObjectURL(preview.src);
  const picture = files.findLast((f) => f.type.startsWith('image/'));
  preview.hidden = !picture;
  if (picture) {
    preview.src = URL.createObjectURL(picture);
    preview.alt = `Your picture, ${picture.name}`;
  } else preview.removeAttribute('src');
}
fileInput.addEventListener('change', () => addFiles(fileInput.files));

const drop = byId('drop');
drop.addEventListener('dragover', (e) => {
  e.preventDefault();
  drop.classList.add('over');
});
drop.addEventListener('dragleave', () => drop.classList.remove('over'));
drop.addEventListener('drop', (e) => {
  e.preventDefault();
  drop.classList.remove('over');
  addFiles(e.dataTransfer?.files ?? null);
});

/* ---- send ---- */
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  status.textContent = '';
  const wrong = controls.filter((c) => !check(c));
  if (wrong.length) return wrong[0]!.focus();

  const data = new FormData(form);
  if (data.get('website')) return; // filled in by a bot
  data.delete('website');
  data.delete('files');
  const request = Object.fromEntries([...data].map(([k, v]) => [k, String(v).trim()]));
  request.files = files.map((f) => f.name).join(', ');

  const endpoint = form.dataset.endpoint;
  if (!endpoint) {
    // No form service is connected: hand over a written email and say so plainly.
    const body = [
      `For: ${request.kind}`,
      `Work: ${request.work}`,
      `Where: ${request.place}`,
      `Name: ${request.name}`,
      `Phone: ${request.phone}`,
    ].join('\n');
    location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent('Ask for a visit')}&body=${encodeURIComponent(body)}`;
    status.textContent = `We’ve written the email for you. Press send in your mail app${files.length ? ', and attach your drawing there' : ''}. No mail app? Call ${site.phone.label}.`;
    return;
  }

  files.forEach((file) => data.append('files', file));
  send.disabled = true;
  send.setAttribute('aria-busy', 'true');
  status.textContent = 'Sending…';
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(60_000),
    });
    if (!response.ok) throw new Error(String(response.status));
    saveRequest(request);
    location.assign(local('/visit/sent/'));
  } catch {
    status.textContent = `That didn’t go through. Nothing you wrote is lost. Try again, or call ${site.phone.label}.`;
    send.disabled = false;
    send.removeAttribute('aria-busy');
  }
});
