function parallelProcessing(n, m, jobs) {
  // heap armazena [tempoLivre, threadIndex]
  const heap = [];

  // Inicializa a heap com todas as threads livres no tempo 0
  for (let i = 0; i < n; i++) {
    heap.push([0, i]);
  }

  // Função para manter a propriedade de Min-Heap
  function siftDown(idx) {
    let minIdx = idx;
    let left = 2 * idx + 1;
    let right = 2 * idx + 2;

    // tempo livre da folha esquerda é menor que do nó atual?
    // se for igual, pegar o index da thread menor
    if (
      left < n &&
      (heap[left][0] < heap[minIdx][0] ||
        (heap[left][0] === heap[minIdx][0] && heap[left][1] < heap[minIdx][1]))
    ) {
      minIdx = left;
    }

    // tempo livre da folha direita é menor que do nó atual?
    // se for igual, pegar o index da thread menor
    if (
      right < n &&
      (heap[right][0] < heap[minIdx][0] ||
        (heap[right][0] === heap[minIdx][0] &&
          heap[right][1] < heap[minIdx][1]))
    ) {
      minIdx = right;
    }

    // se achar um nó menor que o inicial, faz o swap
    if (minIdx !== idx) {
      [heap[idx], heap[minIdx]] = [heap[minIdx], heap[idx]];
      siftDown(minIdx);
    }
  }

  // Processa cada job
  for (let i = 0; i < m; i++) {
    const duracao = jobs[i];
    const [tempoAtual, threadIdx] = heap[0];

    // Imprime o resultado do job atual
    console.log(`${i} - ${threadIdx} ${tempoAtual}`);

    // Atualiza a thread com o novo tempo de término e reajusta a heap
    heap[0][0] += duracao;
    siftDown(0);
  }
}

console.log("\n TESTE 1 \n");
parallelProcessing(2, 5, [1, 2, 3, 4, 5]);
console.log("\n TESTE 2 \n");
parallelProcessing(4, 20, new Array(20).fill(1));
