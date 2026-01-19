function sumPositive(arr) {
  if (!Array.isArray(arr)) return 0;

  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    const v = arr[i];
    if (typeof v !== "number" || Number.isNaN(v)) continue;
    if (v > 0) sum += v; // nula se nepočítá
  }
  return sum;
}

function runTest(name, input, expected) {
  const actual = sumPositive(input);
  const ok = Object.is(actual, expected);

  console.log(`\n[Test] ${name}`);
  console.log("Vstup:", input);
  console.log("Očekávaný:", expected);
  console.log("Skutečný:", actual);
  console.log(ok ? "OK ✅" : "FAIL ❌");
}

console.log("=== A) TESTY: součet kladných ===");

runTest("Prázdné pole", [], 0);
runTest("Jen záporná čísla", [-1, -5, -100], 0);
runTest("Smíšená čísla (nula se nepočítá)", [0, -2, 3, 5, -1], 8);
runTest("Velká čísla", [1000000000, -5, 2000000000], 3000000000);
runTest("Delší pole", [1, 2, 3, 4, 5, -10, 0, 6, 7, -1, 8, 9], 45);
runTest("Nečíselné hodnoty ignoruju", [1, "2", null, 3, NaN, -5], 4);


// B) Odstranění duplicit – 2 varianty

function uniqueList(strings) {
  const result = [];
  for (let i = 0; i < strings.length; i++) {
    const s = strings[i];
    if (!result.includes(s)) result.push(s);
  }
  return result;
}

function uniqueSet(strings) {
  return Array.from(new Set(strings));
}

function generateStrings(count, uniquePoolSize) {
  const out = new Array(count);
  for (let i = 0; i < count; i++) {
    out[i] = "item_" + (i % uniquePoolSize);
  }
  return out;
}

function measureMs(fn) {
  const t0 = performance.now();
  const result = fn();
  const t1 = performance.now();
  return { ms: (t1 - t0), count: result.length };
}

console.log("\n=== B) MĚŘENÍ: odstranění duplicit ===");

const smallInput = generateStrings(1000, 200);
const largeInput = generateStrings(50000, 2000);

const smallList = measureMs(() => uniqueList(smallInput));
const smallSet = measureMs(() => uniqueSet(smallInput));
const largeList = measureMs(() => uniqueList(largeInput));
const largeSet = measureMs(() => uniqueSet(largeInput));

console.table([
  { varianta: "List", velikost: 1000,  cas_ms: smallList.ms.toFixed(2), pocet_unikatnich: smallList.count },
  { varianta: "Set",  velikost: 1000,  cas_ms: smallSet.ms.toFixed(2),  pocet_unikatnich: smallSet.count },
  { varianta: "List", velikost: 50000, cas_ms: largeList.ms.toFixed(2), pocet_unikatnich: largeList.count },
  { varianta: "Set",  velikost: 50000, cas_ms: largeSet.ms.toFixed(2),  pocet_unikatnich: largeSet.count },
]);

console.log("\n=== C) DOPORUČENÍ (pro README) ===");
console.log("- Pro větší vstupy je obvykle rychlejší Set než opakované includes.");
console.log("- Pravidlo: počítám jen čísla > 0, nula se nepočítá; nečíselné hodnoty ignoruju.");
