const M = 1000000001;

class Node {
  constructor(key, left = null, right = null, parent = null) {
    this.key = key;
    this.left = left;
    this.right = right;
    this.parent = parent;
    this.sum = key;
  }
}

function getSum(node) {
  return node ? node.sum : 0;
}

function update(node) {
  if (node) {
    node.sum = node.key + getSum(node.left) + getSum(node.right);
    if (node.left) node.left.parent = node;
    if (node.right) node.right.parent = node;
  }
}

function rotate(node) {
  const parent = node.parent;
  if (!parent) return;
  const grandparent = parent.parent;

  if (parent.left === node) {
    const m = node.right;
    node.right = parent;
    parent.left = m;
  } else {
    const m = node.left;
    node.left = parent;
    parent.right = m;
  }

  update(parent);
  update(node);
  node.parent = grandparent;

  if (grandparent) {
    if (grandparent.left === parent) grandparent.left = node;
    else grandparent.right = node;
  }
}

function splay(node) {
  if (!node) return null;
  while (node.parent) {
    const parent = node.parent;
    const grandparent = parent.parent;
    if (!grandparent) {
      rotate(node);
    } else {
      if ((grandparent.left === parent) === (parent.left === node)) {
        rotate(parent);
        rotate(node);
      } else {
        rotate(node);
        rotate(node);
      }
    }
  }
  return node;
}

function find(root, key) {
  let v = root;
  let last = root;
  while (v) {
    if (v.key === key) return splay(v);
    last = v;
    v = key < v.key ? v.left : v.right;
  }
  return splay(last);
}

function split(root, key) {
  if (!root) return [null, null];
  root = find(root, key);
  if (root.key < key) {
    const right = root.right;
    root.right = null;
    if (right) right.parent = null;
    update(root);
    return [root, right];
  } else {
    const left = root.left;
    root.left = null;
    if (left) left.parent = null;
    update(root);
    return [left, root];
  }
}

function merge(left, right) {
  if (!left) return right;
  if (!right) return left;
  while (left.right) left = left.right;
  left = splay(left);
  left.right = right;
  update(left);
  return left;
}

// --- Lógica Principal ---

let root = null;
let lastSumResult = 0;

function add(i) {
  const x = (i + lastSumResult) % M;
  let [left, right] = split(root, x);
  if (!right || right.key !== x) {
    root = merge(merge(left, new Node(x)), right);
  } else {
    root = merge(left, right);
  }
}

function del(i) {
  const x = (i + lastSumResult) % M;
  let [left, midRight] = split(root, x);
  let [mid, right] = split(midRight, x + 1);
  // mid conterá o nó com a chave x se ela existir
  root = merge(left, right);
}

function search(i) {
  const x = (i + lastSumResult) % M;
  root = find(root, x);
  if (root && root.key === x) {
    console.log("Found");
  } else {
    console.log("Not found");
  }
}

function sum(l, r) {
  const lx = (l + lastSumResult) % M;
  const rx = (r + lastSumResult) % M;
  let [left, midRight] = split(root, lx);
  let [mid, right] = split(midRight, rx + 1);

  let currentSum = getSum(mid);
  console.log(currentSum);
  lastSumResult = currentSum;

  root = merge(left, merge(mid, right));
}

// --- Execução do Sample 1 ---
const sample1 = [
  ["?", 1],
  ["+", 1],
  ["?", 1],
  ["+", 2],
  ["s", 1, 2],
  ["+", 1000000000],
  ["?", 1000000000],
  ["-", 1000000000],
  ["?", 1000000000],
  ["s", 999999999, 1000000000],
  ["-", 2],
  ["?", 2],
  ["-", 0],
  ["+", 9],
  ["s", 0, 9],
];

console.log("--- Executando Sample 1 ---");
sample1.forEach((op) => {
  if (op[0] === "+") add(op[1]);
  if (op[0] === "-") del(op[1]);
  if (op[0] === "?") search(op[1]);
  if (op[0] === "s") sum(op[1], op[2]);
});

const sample2 = [
  ["?", 0], // x=0 -> find(0) -> Not found
  ["+", 0], // x=0 -> add(0)
  ["?", 0], // x=0 -> find(0) -> Found
  ["-", 0], // x=0 -> del(0)
  ["?", 0], // x=0 -> find(0) -> Not found
];

console.log("--- Executando Sample 2 ---");
sample2.forEach((op) => {
  if (op[0] === "+") add(op[1]);
  if (op[0] === "-") del(op[1]);
  if (op[0] === "?") search(op[1]);
  if (op[0] === "s") sum(op[1], op[2]);
});

const sample3 = [
  ["+", 491572259], // add(491572259 + 0)
  ["?", 491572259], // find(491572259 + 0) -> Found
  ["?", 899375874], // find(899375874 + 0) -> Not found
  ["s", 310971296, 877523306], // sum(310971296, 877523306) -> 491572259
  ["+", 352411209], // add((352411209 + 491572259) % M)
];

console.log("--- Executando Sample 3 ---");
sample3.forEach((op) => {
  if (op[0] === "+") {
    // A função add já faz o cálculo: (i + lastSumResult) % M
    add(op[1]);
  } else if (op[0] === "?") {
    search(op[1]);
  } else if (op[0] === "s") {
    sum(op[1], op[2]);
  }
});
