function getSelectedTableData() {
    let selection = window.getSelection();
    if (!selection.rangeCount) return null;

    let range = selection.getRangeAt(0);
    let table = range.commonAncestorContainer.closest("table");
    if (!table) {
        alert("Lütfen bir tablo seçtiğinizden emin olun!");
        return null;
    }

    let data = [];
    table.querySelectorAll("tr").forEach(row => {
        let rowData = [];
        row.querySelectorAll("td, th").forEach(cell => rowData.push(cell.innerText.trim()));
        data.push(rowData);
    });

    return data;
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "get_table_data") {
        let data = getSelectedTableData();
        sendResponse({ tableData: data });
    }
});
