function isBST(n, nodes) {
  if (n === 0) return "CORRECT";

  // Desestruturando para arrays tipados (mais performance)
  const keys = new Float64Array(n);
  const left = new Int32Array(n);
  const right = new Int32Array(n);

  for (let i = 0; i < n; i++) {
    keys[i] = nodes[i][0];
    left[i] = nodes[i][1];
    right[i] = nodes[i][2];
  }

  let stack = [];
  let current = 0; // Começamos pela raiz (índice 0)
  let lastValue = -Infinity;

  // Travessia In-order Iterativa
  while (stack.length > 0 || current !== -1) {
    // Vai para o nó mais à esquerda possível
    while (current !== -1) {
      stack.push(current);
      current = left[current];
    }

    // Processa o nó (o topo da pilha)
    current = stack.pop();

    // Regra da BST: O valor atual deve ser ESTRITAMENTE maior que o anterior
    if (keys[current] <= lastValue) {
      return "INCORRECT";
    }
    lastValue = keys[current];

    // Move para a subárvore direita
    current = right[current];
  }

  return "CORRECT";
}

// --- TODOS OS SAMPLES PARA TESTE ---

const samples = [
  {
    name: "Sample 1 (Simples)",
    n: 3,
    data: [
      [2, 1, 2],
      [1, -1, -1],
      [3, -1, -1],
    ],
  },
  {
    name: "Sample 2 (Filho esquerdo maior que pai)",
    n: 3,
    data: [
      [1, 1, 2],
      [2, -1, -1],
      [3, -1, -1],
    ],
  },
  {
    name: "Sample 3 (Árvore vazia)",
    n: 0,
    data: [],
  },
  {
    name: "Sample 4 (Árvore profunda/desbalanceada)",
    n: 5,
    data: [
      [1, -1, 1],
      [2, -1, 2],
      [3, -1, 3],
      [4, -1, 4],
      [5, -1, -1],
    ],
  },
  {
    name: "Sample 5 (Árvore cheia e correta)",
    n: 7,
    data: [
      [4, 1, 2],
      [2, 3, 4],
      [6, 5, 6],
      [1, -1, -1],
      [3, -1, -1],
      [5, -1, -1],
      [7, -1, -1],
    ],
  },
  {
    name: "Sample 6 (Violação na subárvore profunda)",
    n: 4,
    data: [
      [4, 1, -1],
      [2, 2, 3],
      [1, -1, -1],
      [5, -1, -1],
    ],
  },
];

// Execução dos testes
console.log("--- RESULTADOS DOS TESTES ---");
samples.forEach((s) => {
  const result = isBST(s.n, s.data);
  console.log(`${s.name}: ${result}`);
});
