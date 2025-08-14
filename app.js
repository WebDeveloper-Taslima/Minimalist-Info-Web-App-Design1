/* ---------- View switching ---------- */
const navLinks = document.querySelectorAll('[data-view]');
const sections = {
  dashboard: document.getElementById('view-dashboard'),
  news: document.getElementById('view-news'),
  files: document.getElementById('view-files'),
  profile: document.getElementById('view-profile'),
  forms: document.getElementById('view-forms')
};

function showView(name){
  Object.values(sections).forEach(s => s.classList.add('d-none'));
  sections[name].classList.remove('d-none');
  document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
  document.querySelectorAll(`[data-view="${name}"]`).forEach(a => a.classList.add('active'));
}
navLinks.forEach(a => a.addEventListener('click', e=>{
  e.preventDefault();
  showView(a.dataset.view);
}));

/* ---------- Theme toggle ---------- */
const themeToggle = document.getElementById('themeToggle');
const themeSelect = document.getElementById('themeSelect');
function setTheme(mode){
  document.documentElement.setAttribute('data-bs-theme', mode);
  themeToggle.innerHTML = mode === 'dark' ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon"></i>';
  if (themeSelect) themeSelect.value = mode;
}
themeToggle.addEventListener('click', ()=>{
  const current = document.documentElement.getAttribute('data-bs-theme') || 'light';
  setTheme(current === 'light' ? 'dark' : 'light');
});
themeSelect?.addEventListener('change', e => setTheme(e.target.value));

/* ---------- Sortable cards (drag to reorder) ---------- */
const sortable = document.getElementById('sortable');
let dragEl, placeholder;
sortable?.addEventListener('dragstart', (e)=>{
  const card = e.target.closest('.col-12, .col-md-6, .col-xl-3, .col-xl-4, .col-xl-8');
  dragEl = card;
  dragEl.classList.add('dragging');
  placeholder = document.createElement('div');
  placeholder.className = card.className + ' placeholder';
  placeholder.style.height = card.offsetHeight + 'px';
  card.after(placeholder);
});
sortable?.addEventListener('dragover', (e)=>{
  e.preventDefault();
  const col = e.target.closest('.col-12, .col-md-6, .col-xl-3, .col-xl-4, .col-xl-8');
  if(!col || col === placeholder || col === dragEl) return;
  const rect = col.getBoundingClientRect();
  const before = (e.clientY - rect.top) < rect.height / 2;
  before ? col.before(placeholder) : col.after(placeholder);
});
sortable?.addEventListener('dragend', ()=>{
  dragEl?.classList.remove('dragging');
  placeholder?.replaceWith(dragEl);
  dragEl = placeholder = null;
});

/* ---------- Collapsible widget header buttons ---------- */
document.querySelectorAll('[data-action="collapse"]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const body = btn.closest('.card').querySelector('.card-body');
    body.classList.toggle('d-none');
    btn.innerHTML = body.classList.contains('d-none') ? '<i class="bi bi-chevron-down"></i>' : '<i class="bi bi-chevron-up"></i>';
  });
});

/* ---------- File uploads (drag & drop + list) ---------- */
function bindDropzone(zoneId, inputId, listId){
  const zone = document.getElementById(zoneId);
  const input = document.getElementById(inputId);
  const list = document.getElementById(listId);

  if(!zone) return;

  const addFiles = (files)=>{
    [...files].forEach(f=>{
      const li = document.createElement('li');
      li.className = 'd-flex justify-content-between align-items-center py-1 border-bottom';
      li.innerHTML = `<span class="text-truncate me-2">${f.name}</span><span class="text-secondary small">${Math.round(f.size/1024)} KB</span>`;
      list.appendChild(li);
    });
  };

  zone.addEventListener('dragover', (e)=>{ e.preventDefault(); zone.classList.add('dragover'); });
  zone.addEventListener('dragleave', ()=> zone.classList.remove('dragover'));
  zone.addEventListener('drop', (e)=>{ e.preventDefault(); zone.classList.remove('dragover'); addFiles(e.dataTransfer.files); });
  input.addEventListener('change', ()=> addFiles(input.files));
}

bindDropzone('quickDrop','quickInput','quickList');
bindDropzone('mainDrop','fileInput','fileList');

/* Default view */
showView('dashboard');
