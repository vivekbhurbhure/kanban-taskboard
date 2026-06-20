let boardState = JSON.parse(localStorage.getItem("kanbanBoard")) || {
  todo: [],
  inprogress: [],
  done: []
};

let editingStatus = null;
let editingIndex = null;
let deleteTarget = null;

function saveBoardState() {
  localStorage.setItem("kanbanBoard", JSON.stringify(boardState));
}
