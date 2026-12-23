/* Kho từ điển mở rộng: khoảng 60.000 từ ở thư mục tu-dien, chỉ mở khi cần để app khởi động nhanh.
   Nguồn và giấy phép dữ liệu: tu-dien/GIAY-PHEP.txt. */
(function () {
  "use strict";
  const COUNT = 59992;
  const FILES = ["./tu-dien/tu-1.js", "./tu-dien/tu-2.js", "./tu-dien/tu-3.js"];
  const data = window.NEM_KHO = window.NEM_KHO || {};
  const plain = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  const keyOf = row => row.slice(0, row.indexOf("|")).toLowerCase();
  const rows = [];          // mỗi tệp một mảng dòng
  const where = new Map();  // từ -> [số tệp, số dòng, ...]
  const forms = new Map();  // dạng biến đổi -> [từ gốc, ghi chú]
  let keys = [], ready = false, loading = null, meanings = null;

  // Dùng thẻ script thay cho fetch để mở được cả khi chạy thẳng từ thư mục trên máy.
  const addScript = src => new Promise((done, fail) => {
    const tag = document.createElement("script");
    tag.src = src; tag.onload = () => { tag.remove(); done(); }; tag.onerror = () => { tag.remove(); fail(new Error(src)); };
    document.head.append(tag);
  });
  const rest = () => new Promise(done => setTimeout(done, 0));
  const split = name => { const list = data[name].trim().split("\n"); data[name] = ""; return list; };

  function load() {
    if (loading) return loading;
    loading = (async () => {
      await Promise.all(FILES.map(addScript));
      for (const [n, name] of ["a", "b", "c"].entries()) {
        await rest();
        rows[n] = split(name);
        rows[n].forEach((row, i) => { const key = keyOf(row), spot = where.get(key); if (spot) spot.push(n, i); else where.set(key, [n, i]); });
      }
      await rest();
      split("f").forEach(line => { const [form, base, note] = line.split("|"); if (!forms.has(form)) forms.set(form, [base, note]); });
      keys = [...where.keys()].sort((a, b) => a < b ? -1 : a > b ? 1 : 0);
      ready = true;
    })();
    loading.catch(() => { loading = null; rows.length = 0; where.clear(); forms.clear(); });
    return loading;
  }

  // Một từ có thể nằm ở nhiều tệp: tệp 1 đủ nghĩa thông dụng, tệp 2 và 3 bổ sung cho nhau.
  function get(key) {
    const spot = where.get(key);
    if (!spot) return null;
    const list = [], sound = new Map();
    let band = 0;
    for (let i = 0; i < spot.length; i += 2) {
      const [head, ...senses] = rows[spot[i]][spot[i + 1]].split("\t"), [word, ipa, level] = head.split("|");
      if (ipa) sound.set(word, ipa);
      band = Math.max(band, Number(level) || 0);
      senses.forEach((sense, order) => { const [pos, mean, label] = sense.split("|"); list.push({ word, key, pos, mean, label: label || "", big: true, order, eg: "", egVi: "", core: spot[i] === 0 }); });
    }
    if (!list.length) return null;
    list.forEach(entry => { entry.ipa = sound.has(entry.word) ? `/${sound.get(entry.word)}/` : ""; entry.band = band; });
    // Viết thường đứng trước viết hoa: march (diễu hành) rồi mới tới March (tháng Ba), trừ khi chỉ có dạng viết hoa.
    return list.sort((a, b) => (a.word !== a.key) - (b.word !== b.key) || b.core - a.core);
  }
  const bandOf = key => { const spot = where.get(key); let band = 0; for (let i = 0; i < spot.length; i += 2) band = Math.max(band, Number(rows[spot[i]][spot[i + 1]].split("\t", 1)[0].split("|")[2]) || 0); return band; };

  function starts(prefix, count) {
    let low = 0, high = keys.length;
    while (low < high) { const mid = (low + high) >> 1; if (keys[mid] < prefix) low = mid + 1; else high = mid; }
    const found = [];
    for (; low < keys.length && keys[low].startsWith(prefix); low += 1) if (keys[low] !== prefix) found.push(keys[low]);
    return found.map(key => [key, bandOf(key)]).sort((a, b) => b[1] - a[1] || a[0].length - b[0].length).slice(0, count).map(item => item[0]);
  }

  // Tìm theo nghĩa: dò trên một chuỗi dài, nhanh hơn nhiều so với xét từng mục.
  function prepare() {
    if (meanings) return;
    meanings = rows.map(list => {
      const marked = list.map(row => { const cut = row.indexOf("\t"); return cut < 0 ? "" : `;${row.slice(cut).replace(/\t[^|]*\|/g, ";").replace(/\|[^;]*/g, "")};`; }).join("\n").toLowerCase().normalize("NFC");
      const bare = plain(marked), at = [0];
      for (let i = marked.indexOf("\n"); i >= 0; i = marked.indexOf("\n", i + 1)) at.push(i + 1);
      return { marked, bare, at };
    });
  }
  const LETTER = /\p{L}/u;
  function byMeaning(target, hasMarks, count) {
    prepare();
    const best = new Map();
    meanings.forEach(({ marked, bare, at }, n) => {
      const text = hasMarks ? marked : bare;
      let line = 0, budget = 6000;
      for (let i = text.indexOf(target); i >= 0 && budget; i = text.indexOf(target, i + 1), budget -= 1) {
        const end = i + target.length;
        if (LETTER.test(text[i - 1] || " ") || LETTER.test(text[end] || " ")) continue;
        let low = line, high = at.length - 1;
        while (low < high) { const mid = (low + high + 1) >> 1; if (at[mid] <= i) low = mid; else high = mid - 1; }
        line = low;
        const open = /[;,]\s*$/.test(text.slice(Math.max(0, i - 2), i)), close = /^\s*[;,(]/.test(text.slice(end, end + 2));
        const rank = open && close ? 0 : open ? 1 : 2, key = keyOf(rows[n][line]);
        if (!best.has(key) || best.get(key) > rank) best.set(key, rank);
      }
    });
    return [...best].map(([key, rank]) => [key, rank, bandOf(key)]).sort((a, b) => a[1] - b[1] || b[2] - a[2] || a[0].length - b[0].length).slice(0, count);
  }

  // Câu ví dụ để riêng theo chữ cái đầu, chỉ tải chữ cái đang tra.
  const examples = {};
  function addExamples(list) {
    const key = list[0].key, letter = /^[a-z]/.test(key) ? key[0] : "z";
    if (!list.some(entry => entry.core)) return null;
    if (!examples[letter]) {
      examples[letter] = addScript(`./tu-dien/vi-du-${letter}.js`).then(() => {
        const map = new Map();
        data.x[letter].trim().split("\n").forEach(line => { const cut = line.indexOf("\t"); map.set(line.slice(0, cut), line.slice(cut + 1)); });
        data.x[letter] = "";
        return map;
      });
      examples[letter].catch(() => { delete examples[letter]; });
    }
    return examples[letter].then(map => {
      list.forEach(entry => {
        if (!entry.core || !map.has(entry.word)) return;
        const pair = map.get(entry.word).split("\t")[entry.order];
        if (pair) [entry.eg, entry.egVi] = pair.split("|");
      });
      return list;
    });
  }

  window.NemKhoTu = { count: COUNT, load, get, starts, byMeaning, addExamples, form: key => forms.get(key), has: key => where.has(key), get ready() { return ready; } };
})();
