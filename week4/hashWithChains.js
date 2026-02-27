// Classe para o nó da Linked List
class Node {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

class HashTableChaining {
  constructor(m) {
    this.m = BigInt(m);
    this.p = BigInt(1000000007);
    this.x = BigInt(263);
    // Inicializa buckets com null (listas vazias)
    this.buckets = new Array(Number(m)).fill(null);
  }

  // Função de Hash Polinomial: sum(S[i] * x^i) mod p mod m
  _hash(s) {
    let hash = 0n;
    // Calculando usando a regra de Horner para eficiência
    for (let i = s.length - 1; i >= 0; i--) {
      hash = (hash * this.x + BigInt(s.charCodeAt(i))) % this.p;
    }
    return Number(hash % this.m);
  }

  add(string) {
    const h = this._hash(string);
    let current = this.buckets[h];

    // Verifica se a string já existe na corrente
    while (current !== null) {
      if (current.value === string) return; // Ignora se já existe
      current = current.next;
    }

    // Insere no início da lista (O(1))
    const newNode = new Node(string, this.buckets[h]);
    this.buckets[h] = newNode;
  }

  del(string) {
    const h = this._hash(string);
    let current = this.buckets[h];
    let prev = null;

    while (current !== null) {
      if (current.value === string) {
        if (prev === null) {
          this.buckets[h] = current.next; // Remove o primeiro
        } else {
          prev.next = current.next; // Pula o nó atual
        }
        return;
      }
      prev = current;
      current = current.next;
    }
  }

  find(string) {
    const h = this._hash(string);
    let current = this.buckets[h];

    while (current !== null) {
      if (current.value === string) return "yes";
      current = current.next;
    }
    return "no";
  }

  check(i) {
    const result = [];
    let current = this.buckets[i];

    // As strings já estão na ordem inversa de inserção (o último add é o primeiro da lista)
    while (current !== null) {
      result.push(current.value);
      current = current.next;
    }
    return result.join(" ");
  }
}

// Função principal para processar os inputs e rodar os testes
function runSolution(m, queries) {
  const ht = new HashTableChaining(m);
  const output = [];

  for (let query of queries) {
    const [type, arg] = query.split(" ");

    switch (type) {
      case "add":
        ht.add(arg);
        break;
      case "del":
        ht.del(arg);
        break;
      case "find":
        output.push(ht.find(arg));
        break;
      case "check":
        output.push(ht.check(parseInt(arg)));
        break;
    }
  }
  return output.join("\n");
}

// --- Teste com Sample 1 ---
const m1 = 5;
const q1 = [
  "add world",
  "add HellO",
  "check 4",
  "find World",
  "find world",
  "del world",
  "check 4",
  "del HellO",
  "add luck",
  "add GooD",
  "check 2",
  "del good",
];

console.log("--- Resposta Sample 1 ---");
console.log(runSolution(m1, q1));

const m2 = 4;
const q2 = [
  "add test",
  "add test",
  "find test",
  "del test",
  "find test",
  "find Test",
  "add Test",
  "find Test",
];

console.log("\n--- Resposta Sample 2 ---");
console.log(runSolution(m2, q2));

// --- Teste com Sample 3 (Cenário de strings iguais a comandos) ---
const m3 = 3;
const q3 = [
  "check 0",
  "find help",
  "add help",
  "add del",
  "add add",
  "find add",
  "find del",
  "del del",
  "find del",
  "check 0",
  "check 1",
  "check 2",
];

console.log("\n--- Resposta Sample 3 ---");
console.log(runSolution(m3, q3));
