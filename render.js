function renderBoard() {
  ["todo", "inprogress", "done"].forEach(status => {
    const container = document.getElementById(status);
    container.innerHTML = "";
    const cards = boardState[status];
    document.getElementById(`count-${status}`).textContent = cards.length;

    if (cards.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML = `<svg viewBox="0 0 80 80" fill="none" width="48" height="48"><rect x="10" y="20" width="60" height="48" rx="6" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3" fill="none"/><path d="M30 38h20M30 48h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 2"/></svg><span>No tasks yet</span>`;
      container.appendChild(empty);
    }

    cards.forEach((card, index) => {
      const cardEl = document.createElement("div");
      cardEl.className = "card";
      cardEl.draggable = true;

      const time = card.createdAt ? new Date(card.createdAt).toLocaleDateString() : "";

      cardEl.innerHTML = `
        <div class="card-body">
          <strong>${escHtml(card.text)}</strong>
          ${card.desc ? `<p>${escHtml(card.desc)}</p>` : ""}
          ${time ? `<span class="card-date">${time}</span>` : ""}
        </div>
        <div class="card-actions">
          <button class="edit-btn" title="Edit">✏️</button>
          <button class="del-btn" title="Delete">🗑️</button>
        </div>
      `;

      cardEl.querySelector(".edit-btn").onclick = (e) => {
        e.stopPropagation();
        openModal(status, index);
      };
      cardEl.querySelector(".del-btn").onclick = (e) => {
        e.stopPropagation();
        deleteTarget = { status, index };
        document.getElementById("confirmOverlay").classList.add("open");
      };

      cardEl.ondblclick = () => openModal(status, index);

      cardEl.addEventListener("dragstart", e => {
        cardEl.classList.add("dragging");
        e.dataTransfer.setData("status", status);
        e.dataTransfer.setData("index", index);
      });
      cardEl.addEventListener("dragend", () => cardEl.classList.remove("dragging"));

      container.appendChild(cardEl);
    });
  });

  updateTotalCount();
}

function updateTotalCount() {
  const total = boardState.todo.length + boardState.inprogress.length + boardState.done.length;
  document.getElementById("totalCount").textContent = total + " task" + (total !== 1 ? "s" : "");
}

function escHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
