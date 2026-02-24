const checkBrackets = (str) => {
  const stack = [];
  let last = -1;

  for (let index in str) {
    const char = str[index];

    if (char === "(" || char === "[" || char === "{") {
      stack.push({ key: char, idx: +index + 1 });
      last += 1;
      continue;
    }

    if (!stack.length) {
      continue;
    }

    if (stack[last].key === "(" && char === ")") {
      stack.pop();
      last -= 1;
      continue;
    }

    if (stack[last].key === "[" && char === "]") {
      stack.pop();
      last -= 1;
      continue;
    }

    if (stack[last].key === "{" && char === "}") {
      stack.pop();
      last -= 1;
      continue;
    }

    if (!["(", ")", "{", "}", "[", "]"].includes(char)) {
      continue;
    }

    return +index + 1;
  }

  return stack.length === 0 ? "Success" : stack[last].idx;
};

const res1 = checkBrackets("[]");
console.log(`Expected: Success | Result: ${res1}`);

const res2 = checkBrackets("{}[]");
console.log(`Expected: Success | Result: ${res2}`);

const res3 = checkBrackets("[()]");
console.log(`Expected: Success | Result: ${res3}`);

const res4 = checkBrackets("(())");
console.log(`Expected: Success | Result: ${res4}`);

const res5 = checkBrackets("{[]}()");
console.log(`Expected: Success | Result: ${res5}`);

const res6 = checkBrackets("{");
console.log(`Expected: 1 | Result: ${res6}`);

const res7 = checkBrackets("{[}");
console.log(`Expected: 3 | Result: ${res7}`);

const res8 = checkBrackets("foo(bar);");
console.log(`Expected: Success | Result: ${res8}`);

const res9 = checkBrackets("foo(bar[i);");
console.log(`Expected: 10 | Result: ${res9}`);

const res10 = checkBrackets("foo(bar[i;");
console.log(`Expected: 8 | Result: ${res10}`);
