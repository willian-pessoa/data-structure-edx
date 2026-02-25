const arrayIntoHeap = (n, arr) => {
  // Array para armazenar o hitorico de swaps
  const swaps = [];

  const siftDown = (i) => {
    let minIndex = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    // verfica se a folha esquerda é menor que o nó atual
    // se for, atualiza o nó
    if (left < n && arr[left] < arr[minIndex]) {
      minIndex = left;
    }

    // verifica se a folha direita é menor que o nó atual
    // se for, atualiza o nó
    if (right < n && arr[right] < arr[minIndex]) {
      minIndex = right;
    }

    // verifica se o nó atual (que é o menor) é diferente do inicial
    if (i !== minIndex) {
      // Realiza a troca
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
      swaps.push([i, minIndex]);

      // Continua descendo
      siftDown(minIndex);
    }
  };

  // Começa do último pai até a raiz
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    siftDown(i);
  }

  // Saída conforme o formato solicitado
  return [swaps.length, swaps, arr];
};

const res1 = arrayIntoHeap(5, [5, 4, 3, 2, 1]);
console.log("TESTE 1 \n");
console.log(`Expected: 3 | Result: ${res1[0]}`);
console.log(`Expected: [1 4] [0 1] [1 3] | Result: ${res1[1]}`);
console.log(`Expected: [5 1 3 2 4] | Result: ${res1[2]}`);

const res2 = arrayIntoHeap(5, [1, 2, 3, 4, 5]);
console.log("TESTE 2 \n");
console.log(`Expected: 0 | Result: ${res2[0]}`);
console.log(`Expected: [] | Result: ${res2[1]}`);
console.log(`Expected: [1 2 3 4 5] | Result: ${res2[2]}`);
