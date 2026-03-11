/**
 * Table Plugin for WysiWyg Editor
 */

class TablePlugin extends (window.WysiWygPlugin || WysiWygPlugin) {
  setup() {
    this.registerIcon(
      "insertTable",
      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="12" y1="3" x2="12" y2="21"/></svg>`,
    );
    this.registerCommand("insertTable", () => this.insertTable());
    this.registerCommand("insertRow", () => this.insertRow());
    this.registerCommand("insertColumn", () => this.insertColumn());
    this.registerCommand("deleteRow", () => this.deleteRow());
    this.registerCommand("deleteColumn", () => this.deleteColumn());
  }

  insertTable() {
    const rows = parseInt(prompt("Number of rows:", "3"), 10) || 3;
    const cols = parseInt(prompt("Number of columns:", "3"), 10) || 3;

    const table = document.createElement("table");
    table.style.cssText = `
      width: 100%;
      border-collapse: collapse;
      margin: 16px 0;
    `;

    for (let i = 0; i < rows; i++) {
      const row = table.insertRow();
      for (let j = 0; j < cols; j++) {
        const cell = row.insertCell();
        cell.style.cssText = `
          border: 1px solid #d1d5db;
          padding: 8px 12px;
          text-align: left;
        `;
        cell.innerHTML = "&nbsp;";
      }
    }

    this.editor.insertNode(table);
  }

  insertRow() {
    const selection = window.getSelection();
    const cell = selection.anchorNode?.closest?.("td, th");
    if (cell) {
      const row = cell.parentElement;
      const newRow = row.parentElement.insertRow(row.rowIndex + 1);
      for (let i = 0; i < row.cells.length; i++) {
        const newCell = newRow.insertCell();
        newCell.style.cssText = cell.style.cssText;
        newCell.innerHTML = "&nbsp;";
      }
    }
  }

  insertColumn() {
    const selection = window.getSelection();
    const cell = selection.anchorNode?.closest?.("td, th");
    if (cell) {
      const colIndex = cell.cellIndex;
      const table = cell.closest("table");
      for (let row of table.rows) {
        const newCell = row.insertCell(colIndex + 1);
        newCell.style.cssText = cell.style.cssText;
        newCell.innerHTML = "&nbsp;";
      }
    }
  }

  deleteRow() {
    const selection = window.getSelection();
    const cell = selection.anchorNode?.closest?.("td, th");
    if (cell) {
      const row = cell.parentElement;
      row.remove();
    }
  }

  deleteColumn() {
    const selection = window.getSelection();
    const cell = selection.anchorNode?.closest?.("td, th");
    if (cell) {
      const colIndex = cell.cellIndex;
      const table = cell.closest("table");
      for (let row of table.rows) {
        if (row.cells[colIndex]) {
          row.cells[colIndex].remove();
        }
      }
    }
  }
}

// Export for ES modules
export default TablePlugin;

// Export for browser
if (typeof window !== "undefined") {
  window.TablePlugin = TablePlugin;
}
