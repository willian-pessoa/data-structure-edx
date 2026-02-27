function rabinKarp(pattern, text) {
  const p = 1000000007n;
  const x = BigInt(Math.floor(Math.random() * 100) + 1);
  const patternLen = pattern.length;
  const textLen = text.length;
  const result = [];

  // Função para calcular o hash inicial
  function calculateHash(s) {
    let hash = 0n;
    for (let i = s.length - 1; i >= 0; i--) {
      hash = (hash * x + BigInt(s.charCodeAt(i))) % p;
    }
    return hash;
  }

  // Hash do padrao para busca
  const patternHash = calculateHash(pattern);

  // arr para todos os sub hashs de mesmo tamanho do hash da string de busca
  const hashes = new Array(textLen - patternLen + 1);

  // Calcula o hash da última janela do texto
  const lastWindow = text.substring(textLen - patternLen);
  hashes[textLen - patternLen] = calculateHash(lastWindow);

  // Pré-calcula x^patternLen mod p
  let xMultiplier = 1n;
  for (let i = 1; i <= patternLen; i++) {
    xMultiplier = (xMultiplier * x) % p;
  }

  // Calcula os hashes anteriores usando a fórmula de rolling hash:
  // H[i] = (x * H[i+1] + S[i] - S[i+patternLen] * x^patternLen) mod p
  for (let i = textLen - patternLen - 1; i >= 0; i--) {
    let val =
      (x * hashes[i + 1] +
        BigInt(text.charCodeAt(i)) -
        BigInt(text.charCodeAt(i + patternLen)) * xMultiplier) %
      p;

    // Garante que o hash seja positivo
    while (val < 0n) val += p;
    hashes[i] = val;
  }

  // Compara os hashes e, em caso de igualdade, verifica a string (Double Check)
  for (let i = 0; i <= textLen - patternLen; i++) {
    if (hashes[i] === patternHash) {
      // Verificação direta para evitar colisões de hash
      if (text.substring(i, i + patternLen) === pattern) {
        result.push(i);
      }
    }
  }

  return result;
}

// --- Área de Testes com os Samples ---

function test(pattern, text) {
  console.log(`Input: \nPattern: ${pattern}\nText: ${text}`);
  const res = rabinKarp(pattern, text);
  console.log(`Output: ${res.join(" ")}\n`);
}

test("aba", "abacaba"); // Esperado: 0 4
test("Test", "testTesttesT"); // Esperado: 4
test("aaaaa", "baaaaaaa"); // Esperado: 1 2 3
