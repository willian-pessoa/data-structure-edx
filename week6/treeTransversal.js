function solveTreeTraversals(n, data) {
  if (n === 0) return;

  // Inicializa estruturas de dados para performance
  const keys = new Int32Array(n);
  const left = new Int32Array(n);
  const right = new Int32Array(n);

  // Parse dos dados recebidos
  for (let i = 0; i < n; i++) {
    const row =
      typeof data[i] === "string" ? data[i].split(" ").map(Number) : data[i];
    keys[i] = row[0];
    left[i] = row[1];
    right[i] = row[2];
  }

  const inOrderRes = [];
  const preOrderRes = [];
  const postOrderRes = [];

  // In-order: Esquerda -> Raiz -> Direita
  function inOrder(idx) {
    if (idx === -1) return;
    inOrder(left[idx]);
    inOrderRes.push(keys[idx]);
    inOrder(right[idx]);
  }

  // Pre-order: Raiz -> Esquerda -> Direita
  function preOrder(idx) {
    if (idx === -1) return;
    preOrderRes.push(keys[idx]);
    preOrder(left[idx]);
    preOrder(right[idx]);
  }

  // Post-order: Esquerda -> Direita -> Raiz
  function postOrder(idx) {
    if (idx === -1) return;
    postOrder(left[idx]);
    postOrder(right[idx]);
    postOrderRes.push(keys[idx]);
  }

  // Executa as travessias começando da raiz (índice 0)
  inOrder(0);
  preOrder(0);
  postOrder(0);

  // Exibe os resultados formatados
  console.log("In-order:  ", inOrderRes.join(" "));
  console.log("Pre-order: ", preOrderRes.join(" "));
  console.log("Post-order:", postOrderRes.join(" "));
}

// --- TESTES COM OS SAMPLES ---

console.log("--- Testando Sample 1 ---");
const sample1 = [
  [4, 1, 2],
  [2, 3, 4],
  [5, -1, -1],
  [1, -1, -1],
  [3, -1, -1],
];
solveTreeTraversals(5, sample1);

console.log("\n--- Testando Sample 2 ---");
const sample2 = [
  [0, 7, 2],
  [10, -1, -1],
  [20, -1, 6],
  [30, 8, 9],
  [40, 3, -1],
  [50, -1, -1],
  [60, 1, -1],
  [70, 5, 4],
  [80, -1, -1],
  [90, -1, -1],
];
solveTreeTraversals(10, sample2);
