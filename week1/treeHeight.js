const fs = require("fs");
const path = require("path");

function treeHeight(n, parents) {
  // Altura de cada node, index representa o node, valor representa altura
  const heights = new Int32Array(n).fill(0);
  let maxHeight = 0;

  for (let i = 0; i < n; i++) {
    let currentNode = i;
    let path = [];

    // Sobe o caminho até a raiz ou até um nó já calculado
    while (currentNode !== -1 && heights[currentNode] === 0) {
      path.push(currentNode);
      currentNode = parents[currentNode];
    }

    // Recupera a altura base (do nó onde paramos)
    let baseHeight = currentNode === -1 ? 0 : heights[currentNode];

    // Preenche as alturas de todos os nós no caminho que fizemos
    while (path.length > 0) {
      let node = path.pop();
      baseHeight++;
      heights[node] = baseHeight;
    }

    maxHeight = Math.max(maxHeight, heights[i]);
  }

  return maxHeight;
}

const res1 = treeHeight(5, [4, -1, 4, 1, 1]);
console.log(`Expect: 3 | Result ${res1}`);

const res2 = treeHeight(5, [-1, 0, 4, 0, 3]);
console.log(`Expect: 4 | Result ${res2}`);

const runTests = () => {
  console.log("--- INICIANDO TESTES ---");
  const testFolder = "./treeHeight";

  const files = fs.readdirSync(testFolder);
  const testCases = files.filter((f) => !f.endsWith(".a") && !isNaN(f));

  testCases.forEach((testId) => {
    const inputPath = path.join(testFolder, testId);
    const expectedPath = path.join(testFolder, `${testId}.a`);

    const inputData = fs.readFileSync(inputPath, "utf-8").split("\n");
    const expected = fs.readFileSync(expectedPath, "utf-8").trim();

    const param1 = +inputData[0].trim();
    const param2 = inputData[1]
      .trim()
      .split(" ")
      .map((n) => +n);

    // --- Medição de tempo ---
    const start = performance.now();
    const result = treeHeight(param1, param2);
    const end = performance.now();
    const duration = (end - start).toFixed(4); // Formata para 4 casas decimais
    // ------------------------

    if (String(result) === expected) {
      console.log(`Teste ${testId}: ✅ PASSED (${duration} ms)`);
    } else {
      console.log(`Teste ${testId}: ❌ FAILED (${duration} ms)`);
      console.log(`   Esperado: ${expected}, Recebido: ${result}`);
    }
  });
};

runTests();
