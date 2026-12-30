function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "PASS" : "FAIL", label, ok ? "" : `ได้ ${JSON.stringify(actual)} ควรได้ ${JSON.stringify(expected)}`);
}

function texts(selector) {
  return Array.from(document.querySelectorAll(selector)).map((el) => el.textContent);
}

function countOf(selector) {
  return document.querySelectorAll(selector).length;
}

function setValue(id, value) {
  document.getElementById(id).value = value;
}

function clickId(id) {
  document.getElementById(id).click();
}

// ข้อ 1
const p1Area = document.getElementById("p1-area");
const p1Heading = document.createElement("h2");
p1Heading.textContent = "สวัสดี JavaScript";
p1Area.appendChild(p1Heading);

check("ข้อ 1 ข้อความ", texts("#p1-area h2"), ["สวัสดี JavaScript"]);
check("ข้อ 1 จำนวน", countOf("#p1-area h2"), 1);

// ข้อ 2
function addParagraph(text) {
  const area = document.getElementById("p2-area");
  const p = document.createElement("p");
  p.textContent = text;
  area.appendChild(p);
}

addParagraph("ย่อหน้าแรก");
addParagraph("ย่อหน้าสอง");
check("ข้อ 2 สองย่อหน้า", texts("#p2-area p"), ["ย่อหน้าแรก", "ย่อหน้าสอง"]);

// ข้อ 3
function showNames(names) {
  const list = document.getElementById("p3-list");
  names.forEach((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    list.appendChild(li);
  });
}

showNames(["ก", "ข", "ค"]);
check("ข้อ 3 เรียกครั้งแรก", texts("#p3-list li"), ["ก", "ข", "ค"]);
showNames(["ง"]);
check("ข้อ 3 เรียกครั้งที่สองต่อท้าย", texts("#p3-list li"), ["ก", "ข", "ค", "ง"]);

// ข้อ 4
function renderNames(names) {
  const list = document.getElementById("p4-list");
  list.innerHTML = "";
  names.forEach((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    list.appendChild(li);
  });
}

renderNames(["ก", "ข", "ค"]);
check("ข้อ 4 ครั้งแรก", texts("#p4-list li"), ["ก", "ข", "ค"]);
renderNames(["ง"]);
check("ข้อ 4 วาดใหม่ ไม่ซ้ำ", texts("#p4-list li"), ["ง"]);
renderNames([]);
check("ข้อ 4 ข้อมูลว่าง", countOf("#p4-list li"), 0);

// ข้อ 5
function renderProducts(products) {
  const list = document.getElementById("p5-list");
  list.innerHTML = "";
  products.forEach((product) => {
    const li = document.createElement("li");

    const nameSpan = document.createElement("span");
    nameSpan.classList.add("name");
    nameSpan.textContent = product.name;

    const priceSpan = document.createElement("span");
    priceSpan.classList.add("price");
    priceSpan.textContent = `${product.price} บาท`;

    li.appendChild(nameSpan);
    li.appendChild(priceSpan);
    list.appendChild(li);
  });
}

renderProducts([{ name: "สมุด", price: 40 }, { name: "ปากกา", price: 15 }]);
check("ข้อ 5 จำนวน li", countOf("#p5-list li"), 2);
check("ข้อ 5 ชื่อ", texts("#p5-list .name"), ["สมุด", "ปากกา"]);
check("ข้อ 5 ราคา", texts("#p5-list .price"), ["40 บาท", "15 บาท"]);
check("ข้อ 5 span อยู่ใน li", countOf("#p5-list li > span"), 4);

// ข้อ 6
function renderCards(items) {
  const area = document.getElementById("p6-area");
  area.innerHTML = "";
  items.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const h3 = document.createElement("h3");
    h3.textContent = item.title;

    const p = document.createElement("p");
    p.textContent = item.description;

    const btn = document.createElement("button");
    btn.textContent = "อ่านต่อ";

    card.appendChild(h3);
    card.appendChild(p);
    card.appendChild(btn);
    area.appendChild(card);
  });
}

renderCards([
  { title: "บทที่ 1", description: "เริ่มต้น" },
  { title: "บทที่ 2", description: "ต่อยอด" },
]);
check("ข้อ 6 จำนวนการ์ด", countOf("#p6-area .card"), 2);
check("ข้อ 6 หัวข้อ", texts("#p6-area .card h3"), ["บทที่ 1", "บทที่ 2"]);
check("ข้อ 6 คำอธิบาย", texts("#p6-area .card p"), ["เริ่มต้น", "ต่อยอด"]);
check("ข้อ 6 ปุ่ม", texts("#p6-area .card button"), ["อ่านต่อ", "อ่านต่อ"]);
renderCards([{ title: "ใหม่", description: "ล้างของเดิมแล้ว" }]);
check("ข้อ 6 วาดใหม่ ไม่ซ้ำ", countOf("#p6-area .card"), 1);

// ข้อ 7
const p7todos = [];

function p7render() {
  const list = document.getElementById("p7-list");
  list.innerHTML = "";
  p7todos.forEach((todo) => {
    const li = document.createElement("li");
    li.textContent = todo;
    list.appendChild(li);
  });
}

document.getElementById("p7-add").addEventListener("click", () => {
  const input = document.getElementById("p7-input");
  const text = input.value.trim();
  if (text !== "") {
    p7todos.push(text);
    input.value = "";
    p7render();
  }
});

setValue("p7-input", "ซื้อนม");
clickId("p7-add");
setValue("p7-input", "ส่งงาน");
clickId("p7-add");
check("ข้อ 7 หน้าเว็บ", texts("#p7-list li"), ["ซื้อนม", "ส่งงาน"]);
check("ข้อ 7 ข้อมูล", p7todos, ["ซื้อนม", "ส่งงาน"]);
check("ข้อ 7 ล้างช่อง", document.getElementById("p7-input").value, "");
setValue("p7-input", "   ");
clickId("p7-add");
check("ข้อ 7 ช่องว่างไม่เพิ่ม", p7todos, ["ซื้อนม", "ส่งงาน"]);

// ข้อ 8
const p8items = ["ก", "ข", "ค"];

function p8render() {
  const list = document.getElementById("p8-list");
  list.innerHTML = "";
  p8items.forEach((item, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = item;

    const btn = document.createElement("button");
    btn.textContent = "ลบ";
    btn.addEventListener("click", () => {
      p8items.splice(index, 1);
      p8render();
    });

    li.appendChild(span);
    li.appendChild(btn);
    list.appendChild(li);
  });
}

p8render();

check("ข้อ 8 วาดครั้งแรก", texts("#p8-list li span"), ["ก", "ข", "ค"]);
document.querySelectorAll("#p8-list button")[1].click();
check("ข้อ 8 ลบตัวกลาง หน้าเว็บ", texts("#p8-list li span"), ["ก", "ค"]);
check("ข้อ 8 ลบตัวกลาง ข้อมูล", p8items, ["ก", "ค"]);
document.querySelectorAll("#p8-list button")[0].click();
check("ข้อ 8 ลบตัวแรก หน้าเว็บ", texts("#p8-list li span"), ["ค"]);
check("ข้อ 8 ลบตัวแรก ข้อมูล", p8items, ["ค"]);

// ข้อ 9
function addComment(text) {
  const area = document.getElementById("p9-area");
  const p = document.createElement("p");
  p.textContent = text;
  area.appendChild(p);
}

addComment("สวัสดี");
addComment("<b>ตัวหนา</b>");
check("ข้อ 9 ข้อความ", texts("#p9-area p"), ["สวัสดี", "<b>ตัวหนา</b>"]);
check("ข้อ 9 ไม่มี element b", countOf("#p9-area b"), 0);

// ข้อ 10
const p10menu = [
  { label: "หน้าแรก", href: "/home" },
  { label: "ติดต่อ", href: "/contact" },
];

let p10html = "";
p10menu.forEach((item) => {
  p10html += `<li><a href="${item.href}">${item.label}</a></li>`;
});
document.getElementById("p10-menu").innerHTML = p10html;

check("ข้อ 10 ข้อความลิงก์", texts("#p10-menu a"), ["หน้าแรก", "ติดต่อ"]);
check("ข้อ 10 href", Array.from(document.querySelectorAll("#p10-menu a")).map((a) => a.getAttribute("href")), ["/home", "/contact"]);
check("ข้อ 10 อยู่ใน li", countOf("#p10-menu li > a"), 2);

// ข้อ 11
function sayHello() {
  document.getElementById("p11-out").textContent = "สวัสดี";
}
// 1. ใส่วงเล็บ () หลัง sayHello ทำให้มันรันเลยตั้งแต่เปิดหน้า ต้องเอาวงเล็บออก
document.getElementById("p11-btn").addEventListener("click", sayHello);

const p11names = ["ก", "ข"];
function p11render() {
  // 2. id ผิด ตัว L ใหญ่ ต้องเป็น p11-list
  const list = document.getElementById("p11-list");
  // 3. ลืมล้างของเก่าออกก่อน ไม่งั้นวาดซ้ำแล้วข้อมูลเบิ้ล
  list.innerHTML = "";
  p11names.forEach((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    // 4. สร้าง li แล้วลืม appendChild เข้า list
    list.appendChild(li);
  });
}
p11render();
p11names.push("ค");
p11render();

check("ข้อ 11 ก่อนกดปุ่ม ยังว่าง", texts("#p11-out"), [""]);
clickId("p11-btn");
check("ข้อ 11 หลังกดปุ่ม", texts("#p11-out"), ["สวัสดี"]);
check("ข้อ 11 รายการ", texts("#p11-list li"), ["ก", "ข", "ค"]);
