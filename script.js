// ── Theme ──
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("kbTheme");
if (savedTheme === "light") document.body.classList.add("light");
updateThemeIcon();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("kbTheme", document.body.classList.contains("light") ? "light" : "dark");
  updateThemeIcon();
});

function updateThemeIcon() {
  themeToggle.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
}

// ── Modal ──
const overlay = document.getElementById("modalOverlay");
const modalTitle = document.getElementById("modalTitle");
const modalInput = document.getElementById("modalInput");
const modalDesc = document.getElementById("modalDesc");
const modalSave = document.getElementById("modalSaveBtn");

function openModal(status, index = null) {
  editingStatus = status;
  editingIndex = index;
  if (index !== null) {
    modalTitle.textContent = "Edit Task";
    modalInput.value = boardState[status][index].text;
    modalDesc.value = boardState[status][index].desc || "";
  } else {
    modalTitle.textContent = "Add Task";
    modalInput.value = "";
    modalDesc.value = "";
  }
  overlay.classList.add("open");
  setTimeout(() => modalInput.focus(), 100);
}

function closeModal() {
  overlay.classList.remove("open");
  editingStatus = null;
  editingIndex = null;
}

modalSave.onclick = () => {
  const text = modalInput.value.trim();
  if (!text) { modalInput.focus(); return; }
  const desc = modalDesc.value.trim();

  if (editingIndex !== null) {
    boardState[editingStatus][editingIndex].text = text;
    boardState[editingStatus][editingIndex].desc = desc;
  } else {
    boardState[editingStatus].push({ text, desc, createdAt: new Date().toISOString() });
  }

  saveBoardState();
  renderBoard();
  closeModal();
};

modalInput.addEventListener("keydown", e => {
  if (e.key === "Enter") { e.preventDefault(); modalSave.click(); }
});

overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(); });
document.getElementById("confirmOverlay").addEventListener("click", e => {
  if (e.target === e.currentTarget) e.currentTarget.classList.remove("open");
});

// ── Confirm Delete ──
document.getElementById("confirmDeleteBtn").onclick = () => {
  if (deleteTarget) {
    const { status, index } = deleteTarget;
    boardState[status].splice(index, 1);
    saveBoardState();
    renderBoard();
    deleteTarget = null;
    document.getElementById("confirmOverlay").classList.remove("open");
  }
};

// ── Drag & Drop ──
document.querySelectorAll(".card-container").forEach(container => {
  container.addEventListener("dragover", e => {
    e.preventDefault();
    container.classList.add("drag-over");
  });
  container.addEventListener("dragleave", () => {
    container.classList.remove("drag-over");
  });
  container.addEventListener("drop", e => {
    container.classList.remove("drag-over");
    const fromStatus = e.dataTransfer.getData("status");
    const fromIndex = e.dataTransfer.getData("index");
    const toStatus = container.id;
    if (fromStatus && fromIndex !== null && fromStatus !== toStatus) {
      const [moved] = boardState[fromStatus].splice(fromIndex, 1);
      boardState[toStatus].push(moved);
      saveBoardState();
      renderBoard();
    }
  });
});

renderBoard();
