// 1. 建立一個靜態的清單陣列，先用假資料測試
let items = ["apple", "banana"]; // 這裡先寫死兩個項目

// 2. 取得顯示清單的容器
const itemsDiv = document.getElementById("items"); // 用來顯示所有項目的區塊

// 3. 將清單項目顯示到頁面上
function renderItems() {
    itemsDiv.innerHTML = ""; // 每次渲染前先清空內容

    // 用 forEach 走訪每個項目
    items.forEach((item, idx) => {
        // 建立一個 div 當作每個項目的容器
        const container = document.createElement("div");
        container.style.marginBottom = "10px";

        // 建立一個 p 元素顯示項目文字
        const text = document.createElement("p");
        text.style.display = "inline";
        text.style.marginRight = "10px";
        text.textContent = item;

        // 建立一個刪除按鈕
        const button = document.createElement("button");
        button.textContent = "Delete";
        button.onclick = () => removeItem(idx); // 點擊時呼叫刪除函式

        // 把文字和按鈕加到容器裡
        container.appendChild(text);
        container.appendChild(button);

        // 把容器加到主清單區塊
        itemsDiv.appendChild(container);
    });
}



// 4. 取得輸入框
const input = document.getElementById("itemInput"); // 用來輸入新項目的欄位

// 5. 新增項目到清單
function addItem() {
    const value = input.value; // 取得輸入框的值
    if (!value) { // 如果沒輸入內容
        alert("You cannot add an empty item"); // 跳出警告
        return;
    }
    items.push(value); // 把新項目加到清單
    renderItems();     // 重新渲染清單
    input.value = "";  // 清空輸入框
    saveItems();       // 儲存到 localStorage
}

// 6. 刪除指定索引的項目
function removeItem(idx) {
    items.splice(idx, 1); // 移除指定位置的項目
    renderItems();        // 重新渲染清單
    saveItems();          // 儲存到 localStorage
}

// 7. 將清單儲存到 localStorage
function saveItems() {
    const stringItems = JSON.stringify(items); // 轉成字串
    localStorage.setItem("items", stringItems); // 存到 localStorage
}

// 8. 從 localStorage 載入清單
function loadItems() {
    const oldItems = localStorage.getItem("items"); // 取得儲存的資料
    if (oldItems) items = JSON.parse(oldItems);     // 如果有資料就轉回陣列
    renderItems();                                  // 渲染清單
}

// 9. 頁面載入完成時，自動載入清單
document.addEventListener("DOMContentLoaded", loadItems); // "DOMContentLoaded"加載完成時觸發 , loadItems 回調函式 當事件觸發時執行該函式

