
export function add(a: number, b: number): number {
  return a + b;
}

export function sub(a: number, b: number): number {
  return a - b;
}

export function mul(a: number, b: number): number {
  return a * b;
}

export function div(a: number, b: number): number {
  return a / b;
}


export function power(base: number, exponent?: number): number {
  const exp: number = exponent ?? 2;
  return Math.pow(base, exp);
}

export function sum(...numbers: number[]): number {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
}


export function greet(name: string = "Guest"): string {
  return `Hello, ${name}!`;
}

console.log("Add:", add(5, 3));            

