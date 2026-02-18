var notes = JSON.parse(localStorage.getItem('my_notes') || '[]');
var selectedColor = '#fff9c4';
var editingId = null;
var formOpen = false;

function saveToStorage() {
  localStorage.setItem('my_notes', JSON.stringify(notes));
}

function toggleForm() {
  formOpen = !formOpen;
  if (formOpen) {
    document.getElementById('form-card').classList.add('show');
  } else {
    cancelForm();
  }
}

function cancelForm() {
  formOpen = false;
  editingId = null;
  document.getElementById('form-card').classList.remove('show');
  document.getElementById('f-title').value = '';
  document.getElementById('f-body').value = '';
  selectedColor = '#fff9c4';
}

function selectColor(color, dot) {
  selectedColor = color;
  var dots = document.querySelectorAll('.color-dot');
  dots.forEach(d => d.classList.remove('selected'));
  dot.classList.add('selected');
}

function saveNote() {
  var title = document.getElementById('f-title').value.trim();
  var body = document.getElementById('f-body').value.trim();

  if (!title && !body) return;

  var now = new Date();
  var dateStr = now.toLocaleDateString('en-IN');

  if (editingId !== null) {
    notes.forEach(n => {
      if (n.id === editingId) {
        n.title = title;
        n.body = body;
        n.color = selectedColor;
        n.date = dateStr;
      }
    });
  } else {
    notes.unshift({
      id: Date.now(),
      title,
      body,
      color: selectedColor,
      date: dateStr
    });
  }

  saveToStorage();
  cancelForm();
  renderNotes();
}

function editNote(id) {
  notes.forEach(n => {
    if (n.id === id) {
      editingId = id;
      document.getElementById('f-title').value = n.title;
      document.getElementById('f-body').value = n.body;
      selectedColor = n.color;
      document.getElementById('form-card').classList.add('show');
      formOpen = true;
    }
  });
}

function deleteNote(id) {
  notes = notes.filter(n => n.id !== id);
  saveToStorage();
  renderNotes();
}

function renderNotes() {
  var grid = document.getElementById('notes-grid');
  var search = document.getElementById('search-input').value.toLowerCase();

  var filtered = notes.filter(n =>
    n.title.toLowerCase().includes(search) ||
    n.body.toLowerCase().includes(search)
  );

  document.getElementById('note-count').textContent =
    notes.length + (notes.length === 1 ? ' note' : ' notes');

  if (filtered.length === 0) {
    grid.innerHTML = '<p>No notes found.</p>';
    return;
  }

  var html = '';
  filtered.forEach(n => {
    html += `
      <div class="note-card" style="background:${n.color}">
        <div class="note-title">${n.title}</div>
        <div class="note-body">${n.body}</div>
        <div class="note-footer">
          <div class="note-date">${n.date}</div>
          <div class="note-actions">
            <button onclick="editNote(${n.id})">✏️</button>
            <button onclick="deleteNote(${n.id})">🗑</button>
          </div>
        </div>
      </div>
    `;
  });

  grid.innerHTML = html;
}

renderNotes();
