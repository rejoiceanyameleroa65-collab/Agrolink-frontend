const $ = (id) => document.getElementById(id);
function go(id) {
  document
    .querySelectorAll("main section")
    .forEach((s) => (s.hidden = s.id !== id));
  window.scrollTo(0, 0);
}
document
  .querySelectorAll("[data-go]")
  .forEach((b) => b.addEventListener("click", () => go(b.dataset.go)));
$("farmer").addEventListener("submit", (e) => {
  e.preventDefault();
  go("step2");
});
$("farm").addEventListener("submit", (e) => {
  e.preventDefault();
  go("step3");
});
const catalog = {
  "Cereal and Grains": ["Yellow maize", "Rice", "Millet"],
  "Tubers and Roots": ["Yam", "Cassava"],
  "Fruits and Vegetables": ["Tomato", "Orange"],
  Livestock: ["Cattle", "Goat"],
  Poultry: ["Chicken", "Eggs"],
  Oilseeds: ["Groundnut"],
  Legumes: ["Beans"],
  Spices: ["Ginger"],
  Seafood: ["Catfish"],
};
function options(el, values) {
  el.replaceChildren(...values.map((v) => new Option(v, v)));
}
options($("category"), Object.keys(catalog));
function update() {
  options($("produceName"), catalog[$("category").value]);
}
update();
$("category").addEventListener("change", update);
const urls = new Map();
document.querySelectorAll("input[type=file]").forEach((input) =>
  input.addEventListener("change", () => {
    const file = input.files[0],
      wrap = input.parentElement;
    if (!file) return;
    wrap.querySelector("span").textContent = file.name;
    if (input.name === "farmImage") {
      if (urls.has(input)) URL.revokeObjectURL(urls.get(input));
      const url = URL.createObjectURL(file);
      urls.set(input, url);
      wrap.querySelector("img").src = url;
    }
  }),
);
const listings = [];
function render() {
  const list = $("list");
  list.replaceChildren();
  if (!listings.length) {
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = "No produce Added yet";
    list.append(p);
  }
  listings.forEach((item, i) => {
    const row = document.createElement("div");
    row.className = "listing";
    if (item.url) {
      const img = document.createElement("img");
      img.src = item.url;
      img.alt = item.name;
      row.append(img);
    }
    const text = document.createElement("span");
    text.textContent = `${item.name} — ₦${item.price.toLocaleString("en-NG")} / ${item.unit}`;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    remove.onclick = () => {
      if (item.url) URL.revokeObjectURL(item.url);
      listings.splice(i, 1);
      render();
    };
    row.append(text, remove);
    list.append(row);
  });
  $("publish").disabled = !listings.length;
}
render();
$("produce").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.currentTarget;
  const d = new FormData(f);
  const file = d.get("image");
  listings.push({
    category: d.get("category"),
    name: d.get("produceName"),
    price: Number(d.get("price")),
    unit: d.get("unit"),
    url: file.size ? URL.createObjectURL(file) : null,
  });
  f.elements.price.value = "";
  f.elements.image.value = "";
  f.elements.image.parentElement.querySelector("span").textContent =
    "Choose produce image";
  render();
});
$("publish").addEventListener("click", () => {
  if (listings.length) go("success");
});
