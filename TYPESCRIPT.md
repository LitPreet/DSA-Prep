# TypeScript: Brush-up + Interview Questions (3 YOE Frontend)

Companion to [QUESTION_BANK.md](QUESTION_BANK.md) §9 and [PREP_PLAN.md](PREP_PLAN.md) Week 7. ★ = must know.

## How TS actually gets tested at 3 YOE
1. **Typing while you code (most common).** In machine coding rounds you write React in TS. Weak typing (`any` everywhere, untyped events) is noticed. Being fluent here matters more than theory.
2. **Theory questions** inside the JS/React round: type vs interface, generics, utility types, narrowing, unknown vs any.
3. **Type puzzles** (implement `MyPick`, `DeepPartial`): mostly at TS-heavy product companies. Do the easy ones; skip the crazy ones.

## Seen in real interviews (2025–26 write-ups)
These come from first-hand reports (Veeam, Sparx IT, Airtel, Zomato, Microsoft, Razorpay). TypeScript was a **small part** of every loop: usually 1–2 questions inside the React/JS round. Microsoft and the Razorpay reports had none.
- [ ] ★ *(Veeam SDE-2)* Restrict this generic to `string | number`: `type FooFunc = <B>(bar: B) => B;`
  → `type FooFunc = <B extends string | number>(bar: B) => B;`
- [ ] ★ *(Airtel)* What are generics? (answer with an `identity<T>` example, then a constrained one)
- [ ] ★ *(Sparx IT)* What are interfaces in TypeScript? (follow up with type vs interface)
- [ ] *(Sparx IT)* What is the type of an anchor tag? → `HTMLAnchorElement`; ref: `useRef<HTMLAnchorElement>(null)`; click: `React.MouseEvent<HTMLAnchorElement>`; props: `React.ComponentProps<"a">`
- [ ] *(Zomato HR screen)* Your stack questions: be ready to say how and why your team used TS (strict mode? typed API layer?)
- In machine coding answers, candidates typed hooks as `useState<any[]>`: write `useState<Item[]>` instead. It's a small thing interviewers notice.

**Takeaway:** fluency in §1–3 and §7 covers what's actually asked. §4–5 (type puzzles) are for TS-heavy companies; prep-site guides list Atlassian as one that asks you to implement Pick/Omit, but no first-hand report confirmed it.

## 5-day brush-up (about 2 hrs/day, in the TS Playground)
| Day | Topics | Do |
|---|---|---|
| 1 | Basics, any/unknown/never, literals, `as const`, narrowing, discriminated unions | §1, §2 |
| 2 | Generics, keyof/typeof/indexed access | §3, §4 (first half) |
| 3 | Mapped, conditional, `infer`, template literals, utility types | §4, §5, type challenges |
| 4 | React + TS | §7, build a generic `Table<T>` and `useFetch<T>` |
| 5 | tsconfig, `.d.ts`, tricky snippets | §8, §9, convert one old JS machine-coding solution to strict TS |

---

## 1. Basics

**★ Q: What is TypeScript and what does it do at runtime?**
A typed superset of JS. Types are checked at compile time and **erased** at runtime: no runtime validation. Data from an API is whatever the server sends, whatever your type says (use zod/valibot to validate at the boundary).

**★ Q: `type` vs `interface`?**
- `interface`: object shapes only; supports **declaration merging** (two declarations with the same name combine) and `extends`.
- `type`: any type: unions, primitives, tuples, mapped and conditional types. Combine with `&`.
- Conflicting members: `interface extends` gives an error; `&` silently produces `never` for that property.
- Rule of thumb: `interface` for object shapes/props that others may extend, `type` for unions and computed types. Pick one and be consistent.

**★ Q: `any` vs `unknown` vs `never`?**
- `any`: turns type checking off; anything is allowed in and out.
- `unknown`: anything can be assigned to it, but you must narrow before using it. Safe `any`. Use for `catch (e)`, `JSON.parse` results, API input.
- `never`: no value can be of this type. Return type of a function that always throws or loops forever; the type left after exhaustive narrowing.

**Q: `void` vs `undefined` vs `never` as a return type?**
`void`: the return value should be ignored. `undefined`: it must return `undefined`. `never`: it never returns. A callback typed `() => void` may still be passed a function that returns a value (e.g. `arr.forEach(x => list.push(x))`).

**Q: Optional property `a?: string` vs `a: string | undefined`?**
`a?` means the key may be missing. `a: string | undefined` means the key must be present (value can be `undefined`).

**★ Q: Literal types and widening. Why is `let x = "a"` a `string` but `const x = "a"` is `"a"`?**
`let` can be reassigned, so TS widens it. `as const` stops widening and makes things `readonly`:
```ts
const roles = ["admin", "user"] as const;      // readonly ["admin", "user"]
type Role = (typeof roles)[number];             // "admin" | "user"
```

**★ Q: `enum` vs union of string literals?**
Enums generate runtime JS; numeric enums accept any number and have reverse mappings. Most teams prefer `type Status = "idle" | "loading"` or an `as const` object. `const enum` is inlined but breaks with `isolatedModules` (Babel/esbuild/swc).

**★ Q: `as` vs type annotation vs `satisfies`?**
- Annotation `const c: Config = {...}`: checks the value; the variable's type becomes `Config` (specific info is lost).
- `as Config`: you override the checker. Unsafe; use rarely.
- `satisfies Config`: checks the value against `Config` **but keeps the inferred, narrower type**.
```ts
const colors = { primary: "#000", gap: 8 } satisfies Record<string, string | number>;
colors.primary.toUpperCase(); // OK: still known to be a string
```

**Q: What is the non-null assertion `!`?**
`el!.focus()` tells TS "not null/undefined". No runtime check: if you are wrong, it crashes. Prefer narrowing or `?.`.

**★ Q: Structural typing? Why does this error but the second one not?**
```ts
type Point = { x: number; y: number };
const p: Point = { x: 1, y: 2, z: 3 };  // Error: excess property check on object literals
const obj = { x: 1, y: 2, z: 3 };
const q: Point = obj;                    // OK: obj has at least x and y
```
TS compares shapes, not names. Excess property checks only apply to fresh object literals.

**Q: `object` vs `Object` vs `{}`?**
`object` = any non-primitive. `{}` and `Object` = any value except `null`/`undefined` (even `5`). Use `Record<string, unknown>` for "some object with string keys".

**Q: Tuples?** `type Pair = [string, number]`, optional `[string, number?]`, rest `[string, ...number[]]`, named `[name: string, age: number]`. `useState` returns a tuple.

**Q: Function overloads?** Several signatures above one implementation, so the return type depends on the arguments:
```ts
function parse(x: string): number;
function parse(x: number): string;
function parse(x: string | number) { return typeof x === "string" ? Number(x) : String(x); }
```

**Q: Index signatures?** `{ [key: string]: number }` ≈ `Record<string, number>`. With `noUncheckedIndexedAccess`, `obj[key]` becomes `number | undefined` (safer).

---

## 2. Narrowing

**★ Q: Ways to narrow a union?**
`typeof` (primitives), `instanceof` (classes), `in` (`"swim" in animal`), equality (`x === null`), truthiness, `Array.isArray`, discriminant checks, custom type guards.
Gotcha: `typeof null === "object"`, so `typeof x === "object"` still includes `null`.

**★ Q: Custom type guard and assertion function?**
```ts
function isUser(x: unknown): x is User {
  return typeof x === "object" && x !== null && "id" in x;
}
function assertIsDefined<T>(v: T): asserts v is NonNullable<T> {
  if (v == null) throw new Error("missing");
}
```

**★ Q: Discriminated union + exhaustive check?**
```ts
type State =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; error: string };

function render(s: State) {
  switch (s.status) {
    case "loading": return "…";
    case "success": return s.data.join(", "); // narrowed: data exists
    case "error":   return s.error;
    default: {
      const _exhaustive: never = s; // compile error if a new status is added and not handled
      return _exhaustive;
    }
  }
}
```
Why it beats `{ loading: boolean; data?: T; error?: string }`: impossible states (loading AND error) cannot be represented.

**Q: Why is narrowing lost inside a callback?**
TS can't know the variable wasn't reassigned before the callback runs (for `let` or object properties). Copy to a `const` first.

---

## 3. Generics

**★ Q: What are generics, and why not just use `any`?**
Type parameters let a function/component work with many types **and keep the link between input and output**. `any` throws that link away.
```ts
function first<T>(arr: T[]): T | undefined { return arr[0]; }
first([1, 2]); // number | undefined
```

**★ Q: Constraints and `keyof`?**
```ts
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] { return obj[key]; }
getProp({ a: 1, b: "x" }, "b"); // string
getProp({ a: 1 }, "z");         // Error
function longest<T extends { length: number }>(a: T, b: T) { return a.length >= b.length ? a : b; }
```

**Q: Default type parameters?** `interface ApiResponse<T = unknown> { data: T; status: number }`.

**Q: When should you NOT use a generic?**
When the type parameter appears only once (e.g. `function log<T>(x: T): void`): use `unknown` instead. Generics are for relating two or more positions.

**Q: Generic classes/interfaces?** `class Stack<T> { private items: T[] = []; push(x: T) {...} pop(): T | undefined {...} }`

---

## 4. Type operators

**★ Q: `keyof`, `typeof`, indexed access?**
```ts
const user = { id: 1, name: "A" };
type User = typeof user;          // { id: number; name: string }
type Keys = keyof User;           // "id" | "name"
type Name = User["name"];         // string
type Item = Cart["items"][number]; // element type of an array
```

**★ Q: Mapped types?**
```ts
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
type Mutable<T>    = { -readonly [K in keyof T]: T[K] };
type Getters<T>    = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] }; // key remapping
```

**★ Q: Conditional types and distribution?**
```ts
type IsString<T> = T extends string ? true : false;
type ToArray<T> = T extends any ? T[] : never;
type A = ToArray<string | number>;         // string[] | number[]  (distributes over the union)
type NoDist<T> = [T] extends [any] ? T[] : never;
type B = NoDist<string | number>;          // (string | number)[]
```

**★ Q: What does `infer` do?**
Pulls a type out of another type inside a conditional:
```ts
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never;
type ElementOf<T>   = T extends (infer E)[] ? E : never;
type UnwrapPromise<T> = T extends Promise<infer V> ? V : T;
```

**Q: Template literal types?**
`type Event = \`on${Capitalize<"click" | "hover">}\`` → `"onClick" | "onHover"`. Also used for CSS units: `` `${number}px` ``.

---

## 5. ★ Utility types (know what each does AND write the simple ones)

| Utility | Meaning | Implementation |
|---|---|---|
| `Partial<T>` | all optional | `{ [K in keyof T]?: T[K] }` |
| `Required<T>` | all required | `{ [K in keyof T]-?: T[K] }` |
| `Readonly<T>` | all readonly | `{ readonly [K in keyof T]: T[K] }` |
| `Pick<T, K>` | keep keys K | `{ [P in K]: T[P] }` with `K extends keyof T` |
| `Omit<T, K>` | drop keys K | `Pick<T, Exclude<keyof T, K>>` |
| `Record<K, V>` | object with keys K | `{ [P in K]: V }` |
| `Exclude<U, X>` | remove from union | `U extends X ? never : U` |
| `Extract<U, X>` | keep from union | `U extends X ? U : never` |
| `NonNullable<T>` | drop null/undefined | `T & {}` |
| `ReturnType<F>` | function's return | `infer` (see §4) |
| `Parameters<F>` | args as tuple | `F extends (...a: infer P) => any ? P : never` |
| `Awaited<T>` | unwrap promises (recursive) | |
| `InstanceType<C>` | type of `new C()` | |

Typical question: "Make an `updateUser(id, changes)` where changes can be any subset of User except `id`" → `Partial<Omit<User, "id">>`.

---

## 6. Classes

- `public` / `private` / `protected` are compile-time only; `#field` is real JS privacy at runtime.
- Parameter properties: `constructor(private api: Api) {}` declares and assigns.
- `abstract class` can't be instantiated and can have abstract methods; `implements` only checks shape (no code inherited).
- `readonly` fields can be set only in the constructor.

---

## 7. ★ React + TypeScript (the most important section)

**Props and children**
```ts
type ButtonProps = { variant?: "primary" | "ghost"; children: React.ReactNode };
function Button({ variant = "primary", children }: ButtonProps) { ... }
```
- `React.ReactNode`: anything renderable (string, number, element, null, array). Use for `children`.
- `React.ReactElement` / `JSX.Element`: only an element (not a string).
- `React.FC`: fine now (no implicit children since React 18); most people type props directly.

**Extend native element props**
```ts
type Props = React.ComponentPropsWithoutRef<"button"> & { loading?: boolean };
function Button({ loading, ...rest }: Props) { return <button disabled={loading} {...rest} />; }
```

**Events**
```ts
const onChange = (e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value);
const onSubmit = (e: React.FormEvent<HTMLFormElement>) => e.preventDefault();
const onClick  = (e: React.MouseEvent<HTMLButtonElement>) => {};
const onKey    = (e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") ... };
```
Trick: hover over `onChange` in the editor to see the type.

**Hooks**
```ts
const [user, setUser] = useState<User | null>(null);           // explicit when initial is null
const [items, setItems] = useState<string[]>([]);               // explicit for empty arrays
const inputRef = useRef<HTMLInputElement>(null);                // DOM ref
const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null); // mutable value
```

**useReducer with a discriminated union**
```ts
type Action = { type: "add"; text: string } | { type: "toggle"; id: number } | { type: "clear" };
function reducer(state: Todo[], action: Action): Todo[] { switch (action.type) { ... } }
```

**Context with a safe default**
```ts
const AuthCtx = createContext<AuthValue | undefined>(undefined);
export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx; // AuthValue, no undefined
}
```

**Generic component**
```tsx
type ListProps<T> = { items: T[]; getKey: (item: T) => string; render: (item: T) => React.ReactNode };
function List<T>({ items, getKey, render }: ListProps<T>) {
  return <ul>{items.map(i => <li key={getKey(i)}>{render(i)}</li>)}</ul>;
}
```

**Custom hook returning a tuple**: `return [value, toggle] as const;` (otherwise TS infers `(boolean | (() => void))[]`).

**Refs to child components**: React 19 passes `ref` as a normal prop (`ref?: React.Ref<HTMLInputElement>`); older code uses `forwardRef<HTMLInputElement, Props>`.

**Questions to be ready for**
- [ ] ★ How do you type `children`? ReactNode vs ReactElement?
- [ ] ★ How do you type an input's onChange / a form submit?
- [ ] ★ `useState` with `null` initial value; `useRef` for DOM vs mutable value
- [ ] ★ How do you type API responses? (generic fetch wrapper + runtime validation, because TS doesn't check runtime data)
- [ ] How do you make a component accept all native `<button>` props?
- [ ] Generic `Select<T>` / `Table<T>` component
- [ ] Polymorphic `as` prop (advanced: mention you know it exists; `ComponentPropsWithoutRef<C>` with `C extends React.ElementType`)

---

## 8. Config, declarations and tooling

- [ ] ★ `strict` turns on `noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`, etc. Always on in new projects.
- [ ] `target` (JS output syntax) vs `lib` (which built-in APIs exist, e.g. `DOM`, `ES2022`)
- [ ] `module` / `moduleResolution` (`bundler` for Vite/Next), `paths` for `@/` aliases
- [ ] `noUncheckedIndexedAccess`, `skipLibCheck`, `isolatedModules`, `esModuleInterop`
- [ ] ★ Vite/Next/Babel/esbuild/swc **strip types without checking them**; run `tsc --noEmit` in CI
- [ ] `.d.ts` files, `@types/*` packages, `declare module "untyped-lib"`
- [ ] Module augmentation: add to a global type
  ```ts
  declare global { interface Window { analytics: Analytics } }
  ```
- [ ] `import type { X }`: removed from the JS output
- [ ] Migrating a JS codebase to TS: `allowJs`, convert file by file, start with leaf utils, turn on `strict` gradually

---

## 9. Tricky snippets: "error or not? what's the type?"

Answer first, then check in the Playground.

1. `const a = [1, "x"];` → `(string | number)[]`, not a tuple.
2. `let s = "hi" as const; s = "yo";` → Error: type is `"hi"`.
3. `function f(x: string | number) { if (typeof x === "object") { x } }` → `x` is `never` there.
4. `type T = keyof { a: 1 } | keyof { b: 2 };` → `"a" | "b"`. And `keyof (A | B)` → only the **common** keys.
5. `type X = string & number;` → `never`.
6. `const obj: Record<string, number> = {}; obj.foo.toFixed();` → No error (crashes at runtime) unless `noUncheckedIndexedAccess`.
7. `[1, 2, 3].filter(Boolean)` on `(number | null)[]` → still `(number | null)[]` before TS 5.5; 5.5+ infers the type predicate for `x => x !== null`.
8. `Object.keys(user)` → `string[]`, not `(keyof User)[]` (objects can have extra keys at runtime).
9. `catch (e) { e.message }` → Error with `useUnknownInCatchVariables` (strict): `e` is `unknown`; narrow with `e instanceof Error`.
10. `type A = { a: string } & { a: number }; A["a"]` → `never`.
11. `type D<T> = T extends string ? "s" : "o"; D<string | number>` → `"s" | "o"` (distribution).
12. `type D2 = D<never>` → `never` (distribution over an empty union).

---

## 10. Coding practice

### Type challenges (github.com/type-challenges/type-challenges)
- [ ] ★ MyPick · [ ] ★ MyReadonly · [ ] ★ MyOmit · [ ] ★ MyExclude · [ ] ★ MyReturnType
- [ ] TupleToUnion · [ ] First of array · [ ] Length of tuple · [ ] MyAwaited · [ ] If · [ ] Concat · [ ] Push / Unshift
- [ ] ★ DeepPartial · [ ] DeepReadonly · [ ] Mutable · [ ] PartialByKeys (make only some keys optional)
- Stop at "medium". "Hard" ones are not asked at 3 YOE.

### Typed polyfills (re-do 5 from QUESTION_BANK §2 in TS)
- [ ] ★ `debounce<T extends (...args: any[]) => void>(fn: T, ms: number): (...args: Parameters<T>) => void`
- [ ] ★ `throttle` (same signature idea)
- [ ] ★ Typed fetch wrapper `async function api<T>(url: string): Promise<T>` + error handling
- [ ] `memoize` · [ ] `groupBy<T, K extends PropertyKey>(arr: T[], fn: (x: T) => K): Record<K, T[]>`
- [ ] ★ Typed EventEmitter with an event map:
  ```ts
  type Events = { login: { userId: string }; logout: undefined };
  class Emitter<E extends Record<string, unknown>> {
    on<K extends keyof E>(event: K, cb: (payload: E[K]) => void) { ... }
    emit<K extends keyof E>(event: K, payload: E[K]) { ... }
  }
  ```
- [ ] `Promise.all` polyfill with correct tuple types (stretch)

### React + TS builds
- [ ] ★ Generic `Table<T>` where `columns: { key: keyof T; header: string; render?: (row: T) => React.ReactNode }[]`
- [ ] ★ `useFetch<T>(url)` returning a discriminated union state
- [ ] ★ `useLocalStorage<T>(key, initial)` returning `[T, (v: T) => void] as const`
- [ ] Todo app with `useReducer` + typed actions
- [ ] Auth context with the "throw if outside provider" hook
- [ ] Re-type one machine coding solution you already built (autocomplete or data table) with `strict: true`

---

## Resources
- TypeScript Handbook (typescriptlang.org/docs): Everyday Types, Narrowing, Generics, Type Manipulation chapters
- Total TypeScript free tutorials (Matt Pocock): Beginner's TS + Type Transformations
- React TypeScript Cheatsheet (react-typescript-cheatsheet.netlify.app)
- type-challenges on GitHub (easy + medium)
- TS Playground for every snippet in this file
