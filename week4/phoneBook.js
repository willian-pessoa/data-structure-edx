function processQueries(queries) {
  const phoneBook = new Map();
  const results = [];

  for (let query of queries) {
    const [type, number, name] = query.split(" ");

    if (type === "add") {
      phoneBook.set(number, name);
    } else if (type === "del") {
      phoneBook.delete(number);
    } else if (type === "find") {
      if (phoneBook.has(number)) {
        results.push(phoneBook.get(number));
      } else {
        results.push("not found");
      }
    }
  }
  return results;
}

const sample1 = [
  "add 911 police",
  "add 76213 Mom",
  "add 17239 Bob",
  "find 76213",
  "find 910",
  "find 911",
  "del 910",
  "del 911",
  "find 911",
  "find 76213",
  "add 76213 daddy",
  "find 76213",
];

const sample2 = [
  "find 3839442",
  "add 123456 me",
  "add 0 granny",
  "find 0",
  "find 123456",
  "del 0",
  "del 0",
  "find 0",
];

console.log("--- Resultado Sample 1 ---");
console.log(processQueries(sample1).join("\n"));

console.log("\n--- Resultado Sample 2 ---");
console.log(processQueries(sample2).join("\n"));
