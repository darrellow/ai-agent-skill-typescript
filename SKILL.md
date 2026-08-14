---
name: ai-agent-skill-typescript
description: Implement, debug, review, test, and maintain TypeScript libraries and applications, including typed APIs, asynchronous workflows, and runtime data boundaries.
---

# TypeScript programming

## Establish the execution context

Find the affected package and a caller of the symbol being changed. Inspect that package's scripts, lockfile, `tsconfig` inheritance, runtime target, and package exports. Determine who transforms TypeScript and who executes the emitted modules. A path alias understood by the type checker also needs support in the runtime or bundler when it appears in emitted imports.

For a type error, capture the failing call and the inferred types on both sides. For a runtime error, reproduce it through the actual execution path and inspect the first value that differs from the declared contract. Follow the project compiler invocation. Passing individual filenames to `tsc` bypasses the project's tsconfig.

## Model what callers can do

- Represent mutually exclusive states with a discriminated union. A successful request can carry a value and a failed request can carry an error. Requiring the matching payload in each variant lets control-flow narrowing protect downstream code.
- Use a type parameter when it ties positions together, such as a selected key `K extends keyof T` and a return value of type `T[K]`. For a simple fixed set of alternative inputs with one return type, a union parameter is often easier to call and maintain.
- Annotate public contracts where a change in inference would affect consumers. Let short local computations infer types. With a compatible compiler, use `satisfies` to check a configuration literal against a contract while retaining its useful inferred property types.
- Distinguish omission, explicit null, and valid falsy values. Use `??` for fallback when both null and undefined mean “use the default.” A returned optional field can affect serialization, object spread, and property-presence checks.
- Treat external payloads as `unknown` until validated. An assertion changes the type checker's view and emits no runtime check. Use the project's decoder or a narrow guard to build a typed result. Consult the [JSON event decoding guide](references/json-event-decoding.md) for versioned or tagged payloads.

## Make asynchronous behavior observable

Trace which caller awaits the work and where rejections go. For independent operations, decide whether parallel completion and first-error propagation fit the API. `Promise.all` rejects on a failure while operations already started can still run. If every outcome matters, collect individual results or use `Promise.allSettled` when the target supports it.

A retry can duplicate side effects after an ambiguous failure. Check the operation's contract before adding one. When the API supports cancellation, pass the caller's signal through to the underlying operation and clean up timers and listeners on completion. Preserve the project's established error shape when wrapping failures.

## Verify the public surface

Run both the package type check and its runtime tests. A transpiling test runner may skip type checking. For public generics or overloads, exercise inference with a call site and include a deliberate invalid call in a type-test fixture where the project supports one. In runtime tests, assert caller-visible outcomes such as rejection, preserved ordering, or serialized output.

For library changes, check the package's public import path and emitted declarations against a small consumer. For a module-resolution failure, inspect the package's resolution trace and its published files together. Keep compiler flag migrations separate when the requested fix only affects one behavior.
