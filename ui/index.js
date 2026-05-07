let nextId = 4;

let customers = [
  { id: 1, name: 'Alice Johnson', email: 'alice@acme.com',    company: 'Acme Corp' },
  { id: 2, name: 'Bob Smith',     email: 'bob@startup.io',   company: 'Startup IO' },
  { id: 3, name: 'Carol White',   email: 'carol@example.com', company: null },
];

const form       = document.getElementById('customer-form');
const formTitle  = document.getElementById('form-title');
const submitBtn  = document.getElementById('submit-btn');
const cancelBtn  = document.getElementById('cancel-btn');
const editId     = document.getElementById('edit-id');
const nameInput  = document.getElementById('name');
const emailInput = document.getElementById('email');
const companyInput = document.getElementById('company');
const list       = document.getElementById('customer-list');
const emptyMsg   = document.getElementById('empty-msg');
const table      = document.getElementById('customer-table');

function load() {
  render();
}

function render() {
  list.innerHTML = '';
  const empty = customers.length === 0;
  emptyMsg.hidden = !empty;
  table.hidden = empty;

  customers.forEach(c => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${esc(c.name)}</td>
      <td>${esc(c.email)}</td>
      <td>${esc(c.company || '—')}</td>
      <td><div class="row-actions">
        <button class="btn-edit"   data-id="${c.id}">Edit</button>
        <button class="btn-delete" data-id="${c.id}">Delete</button>
      </div></td>`;
    list.appendChild(tr);
  });
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  const body = {
    name:    nameInput.value.trim(),
    email:   emailInput.value.trim(),
    company: companyInput.value.trim() || null,
  };
  const id = editId.value;
  if (id) {
    const i = customers.findIndex(x => String(x.id) === id);
    if (i !== -1) customers[i] = { ...customers[i], ...body };
  } else {
    customers.push({ id: nextId++, ...body });
  }
  resetForm();
  load();
});

list.addEventListener('click', e => {
  const id = e.target.dataset.id;
  if (!id) return;

  if (e.target.classList.contains('btn-delete')) {
    if (!confirm('Delete this customer?')) return;
    customers = customers.filter(x => String(x.id) !== id);
    load();
  }

  if (e.target.classList.contains('btn-edit')) {
    const c = customers.find(x => String(x.id) === id);
    if (!c) return;
    editId.value     = c.id;
    nameInput.value  = c.name;
    emailInput.value = c.email;
    companyInput.value = c.company || '';
    formTitle.textContent = 'Edit Customer';
    submitBtn.textContent = 'Save';
    cancelBtn.hidden = false;
    nameInput.focus();
  }
});

cancelBtn.addEventListener('click', resetForm);

function resetForm() {
  form.reset();
  editId.value = '';
  formTitle.textContent = 'New Customer';
  submitBtn.textContent = 'Create';
  cancelBtn.hidden = true;
}

function esc(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

load();
