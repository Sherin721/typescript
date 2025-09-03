// tiny-validate.ts

// ---------- Basic result types ----------
type Ok<T> = { success: true; data: T };
type Err = { success: false; errors: string[] };
type Result<T> = Ok<T> | Err;

const ok = <T>(data: T): Ok<T> => ({ success: true, data });
const err = (msg: string): Err => ({ success: false, errors: [msg] });
const pp = (path: string[]) => (path.length ? path.join(".") + ":" : "");

// ---------- Schema wrapper ----------
export type Schema<T> = {
  parse: (v: unknown, path?: string[]) => Result<T>;
};

function schema<T>(parser: (v: unknown, path: string[]) => Result<T>): Schema<T> {
  return {
    parse(v, path = []) {
      return parser(v, path);
    },
  };
}

// ---------- Primitive schemas ----------
export const string = schema<string>((v, path) =>
  typeof v === "string" ? ok(v) : err(`${pp(path)} expected string`)
);

export const number = schema<number>((v, path) =>
  typeof v === "number" && Number.isFinite(v) ? ok(v) : err(`${pp(path)} expected number`)
);

export const boolean = schema<boolean>((v, path) =>
  typeof v === "boolean" ? ok(v) : err(`${pp(path)} expected boolean`)
);

// ---------- Literal ----------
export function literal<T extends string | number | boolean>(lit: T): Schema<T> {
  return schema<T>((v, path) => (v === lit ? ok(lit) : err(`${pp(path)} expected ${JSON.stringify(lit)}`)));
}

// ---------- Enum ----------
export function enumValues<T extends Record<string, string | number>>(e: T): Schema<T[keyof T]> {
  const values = new Set(Object.values(e));
  return schema<any>((v, path) =>
    values.has(v as any) ? ok(v as any) : err(`${pp(path)} expected one of ${[...values].join(", ")}`)
  );
}

// ---------- Union (fixed typing) ----------
export function union<Schemas extends Schema<any>[]>(...schemas: Schemas) {
  type U = Schemas[number] extends Schema<infer T> ? T : never;
  return schema<U>((v, path) => {
    const errors: string[] = [];
    for (const s of schemas) {
      const r = s.parse(v, path);
      if (r.success) return r as Result<U>;
      errors.push(...r.errors);
    }
    return { success: false, errors } as Err;
  });
}

// ---------- Tuple ----------
export function tuple<T extends any[]>(...schemas: { [K in keyof T]: Schema<T[K]> }) {
  return schema<T>((v, path) => {
    if (!Array.isArray(v)) return err(`${pp(path)} expected tuple`);
    if (v.length !== schemas.length) return err(`${pp(path)} length mismatch`);
    const out: any[] = [];
    const errors: string[] = [];
    schemas.forEach((s, i) => {
      const r = s.parse(v[i], [...path, String(i)]);
      if (r.success) out[i] = r.data;
      else errors.push(...r.errors);
    });
    return errors.length ? ({ success: false, errors } as Err) : ok(out as T);
  });
}

// ---------- Object (fixed typing) ----------
export function object<S extends Record<string, Schema<any>>>(shape: S) {
  type Out = { [K in keyof S]: S[K] extends Schema<infer T> ? T : never };
  return schema<Out>((v, path) => {
    if (typeof v !== "object" || v === null) return err(`${pp(path)} expected object`);
    const out: Record<string, any> = {};
    const errors: string[] = [];
    for (const key in shape) {
      const r = shape[key].parse((v as any)[key], [...path, key]);
      if (r.success) out[key] = r.data;
      else errors.push(...r.errors);
    }
    return errors.length ? ({ success: false, errors } as Err) : ok(out as Out);
  });
}

// ---------- Optional ----------
export function optional<T>(inner: Schema<T>) {
  return schema<T | undefined>((v, path) => (v === undefined ? ok(undefined) : inner.parse(v, path)));
}

// ---------------- Example Usage ----------------
const Name = string;
const Age = union(number, literal("unknown"));

enum Status {
  Active = "Active",
  Inactive = "Inactive",
}
const StatusSchema = enumValues(Status);

const Location = tuple(number, number);

const Person = object({
  name: Name,
  age: Age,
  status: StatusSchema,
  location: optional(Location),
});

// Demo
const inputs = [
  { name: "Alice", age: 20, status: "Active", location: [10, 20] },
  { name: "Bob", age: "unknown", status: "Inactive" },
  { name: "Charlie", age: -5, status: "Active" },
];

for (const input of inputs) {
  const r = Person.parse(input);
  console.log(r.success ? "✅ OK:" : "❌ ERR:", r);
}
