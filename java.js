const key = 'mtm6302-streamplanner';
const get = id => document.getElementById(id);
const form = get('idea-form');
const title = get('idea-title');
const category = get('idea-category');
const categories = Array.from(category.options, option => option.value).slice(1);
const filter = get('category-filter');
const list = get('ideas-list');
const template = get('row');
const dialog = get('confirm-dialog');
const clear = get('clear-all');
let damaged = false;
let ideas = loadIdeas();
let pendingId = null;

function message(id, text = '', type = 'success') {
  const box = get(id);
  box.className = 'feedback ' + type;
  box.hidden = !text;
  box.textContent = text;
}

function resetFeedback() {
  message('form-feedback');
  message('list-feedback');
}

function loadIdeas() {
  try {
    const saved = localStorage.getItem(key);
    if (saved === null) return [];
    const rows = JSON.parse(saved);
    const valid = Array.isArray(rows) && rows.every(item =>
      item && Number.isSafeInteger(item.id) && item.id > 0 &&
      typeof item.title === 'string' && item.title.trim() && item.title.length <= 100 &&
      categories.includes(item.category) && ['Planned', 'Completed'].includes(item.status)
    );
    if (!valid || new Set(rows.map(item => item.id)).size !== rows.length) {
      throw new Error('Invalid list');
    }
    return rows;
  } catch {
    damaged = true;
    message('storage-error', 'Cannot read saved ideas. Enable browser storage and reload, or use Clear All to discard saved data.', 'error');
    return [];
  }
}

// Update the screen only after the browser accepts the change.
function saveIdeas(next) {
  try {
    if (next.length) localStorage.setItem(key, JSON.stringify(next));
    else localStorage.removeItem(key);
  } catch {
    message('storage-error', 'Could not save. Allow browser storage or free up space and try again.', 'error');
    return false;
  }
  damaged = false;
  message('storage-error');
  ideas = next;
  return true;
}

function createRow(idea) {
  const row = template.content.firstElementChild.cloneNode(true);
  row.dataset.id = idea.id;
  row.querySelector('h3').textContent = idea.title;
  row.querySelector('p').textContent = idea.category;
  const badge = row.querySelector('.status');
  badge.textContent = idea.status;
  badge.className = 'status ' + idea.status.toLowerCase();
  row.querySelector('button').textContent = idea.status === 'Planned' ? 'Mark Completed' : 'Mark Planned';
  for (const button of row.querySelectorAll('button')) {
    button.setAttribute('aria-label', button.textContent + ' ' + idea.title + ' (' + idea.category + ')');
  }
  return row;
}

function showIdeas() {
  const visible = ideas.filter(item => filter.value === 'All' || item.category === filter.value);
  list.replaceChildren(...visible.map(createRow));
  list.hidden = !visible.length;
  get('empty-state').hidden = damaged || visible.length > 0;
  get('empty-state').textContent = ideas.length ? 'No ideas in this category.' : 'No ideas yet. Add your first idea.';
  const done = ideas.filter(item => item.status === 'Completed').length;
  get('counts').textContent = damaged ? '' : 'All ideas · ' + (ideas.length - done) + ' planned · ' + done + ' completed';
  clear.disabled = !ideas.length && !damaged;
  form.querySelector('button').disabled = damaged;
}

function fieldError(field, id, text) {
  field.setAttribute('aria-invalid', Boolean(text));
  get(id).hidden = !text;
  get(id).textContent = text;
}

function addIdea(event) {
  event.preventDefault();
  resetFeedback();
  if (damaged) return;
  const name = title.value.trim();
  let error = '';
  if (!name) error = 'Enter a title with at least one non-space character.';
  else if (title.value.length > 100) error = 'Shorten your title to 100 characters or fewer.';
  const missing = !categories.includes(category.value);
  fieldError(title, 'title-error', error);
  fieldError(category, 'category-error', missing ? 'Select a category.' : '');
  if (error || missing) {
    (error ? title : category).focus();
    return;
  }
  const id = ideas.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  const idea = { id, title: name, category: category.value, status: 'Planned' };
  if (!saveIdeas([...ideas, idea])) return;
  form.reset();
  filter.value = 'All';
  showIdeas();
  message('form-feedback', 'Idea added.');
  title.focus();
}

function changeStatus(idea) {
  const status = idea.status === 'Planned' ? 'Completed' : 'Planned';
  const updated = ideas.map(item => item.id === idea.id ? { ...item, status } : item);
  if (!saveIdeas(updated)) return;
  showIdeas();
  list.querySelector('[data-id="' + idea.id + '"] button').focus();
  message('list-feedback', 'Idea marked ' + status.toLowerCase() + '.');
}

function confirmRemoval(idea) {
  resetFeedback();
  pendingId = idea ? idea.id : null;
  get('confirm-title').textContent = idea ? 'Delete idea?' : 'Clear all ideas?';
  get('confirm-description').textContent = idea ? 'Remove “' + idea.title + '” from your list?' :
    'This permanently removes all saved ideas, including those hidden by a filter.';
  get('confirm-delete').textContent = idea ? 'Delete' : 'Clear All';
  dialog.returnValue = '';
  dialog.showModal();
}

function finishRemoval() {
  if (dialog.returnValue !== 'confirm') return;
  const all = pendingId === null;
  const next = all ? [] : ideas.filter(item => item.id !== pendingId);
  if (!all && next.length === ideas.length) return message('list-feedback', 'Idea not found', 'error');
  if (!saveIdeas(next)) return;
  if (all) filter.value = 'All';
  showIdeas();
  message('list-feedback', all ? 'All ideas cleared.' : 'Idea deleted.');
  (list.querySelector('button') || filter).focus();
}

form.noValidate = true;
form.addEventListener('submit', addIdea);
title.addEventListener('input', () => fieldError(title, 'title-error', ''));
category.addEventListener('change', () => fieldError(category, 'category-error', ''));
filter.addEventListener('change', () => {
  resetFeedback();
  showIdeas();
});
list.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  resetFeedback();
  const id = Number(button.closest('li').dataset.id);
  const idea = ideas.find(item => item.id === id);
  if (!idea) return message('list-feedback', 'Idea not found', 'error');
  if (button.dataset.action === 'status') changeStatus(idea);
  else confirmRemoval(idea);
});
clear.addEventListener('click', () => confirmRemoval(null));
dialog.addEventListener('close', finishRemoval);
form.reset();
filter.value = 'All';
showIdeas();
