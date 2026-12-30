let count = 0;
// ใน HTMLมีขีดกลาง ไม่ใช่addBtn
const addBtn = document.getElementById("add-btn");
const output = document.getElementById("output");

function addOne() {
  count = count + 1;
  console.log("addOne ทำงาน", count);
  // พิมพ์ใหญ่
  output.textContent = `จำนวน ${count}`;
}


addBtn.addEventListener("click", addOne);
