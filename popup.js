document.getElementById("download-csv").addEventListener("click", () => downloadTable("csv"));
document.getElementById("download-excel").addEventListener("click", () => downloadTable("excel"));

function downloadTable(format) {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.scripting.executeScript({
            target: { tabId: tabs[0].id },
            function: getTableDataFromContent
        }, (result) => {
            if (!result || !result[0] || !result[0].result) {
                alert("Tablo bulunamadı!");
                return;
            }

            let tableData = result[0].result;
            if (format === "csv") downloadCSV(tableData);
            else if (format === "excel") downloadExcel(tableData);
        });
    });
}

function getTableDataFromContent() {
    let selection = window.getSelection();
    if (!selection.rangeCount) return null;
    
    let range = selection.getRangeAt(0);
    let table = range.commonAncestorContainer.closest("table");
    if (!table) return null;

    let data = [];
    table.querySelectorAll("tr").forEach(row => {
        let rowData = [];
        row.querySelectorAll("td, th").forEach(cell => rowData.push(cell.innerText.trim()));
        data.push(rowData);
    });

    return data;
}

function downloadCSV(data) {
    let csvContent = "data:text/csv;charset=utf-8," + data.map(e => e.join(",")).join("\n");
    let encodedUri = encodeURI(csvContent);
    let link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "table_data.csv");
    document.body.appendChild(link);
    link.click();
}

function downloadExcel(data) {
    let ws = XLSX.utils.aoa_to_sheet(data);
    let wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Tablo");
    
    XLSX.writeFile(wb, "table_data.xlsx");
}
