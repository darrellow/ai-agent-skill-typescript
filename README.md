# TypeScript programming skill

An agent skill for building and maintaining TypeScript applications and libraries. It covers API modeling, type inference, runtime validation, asynchronous behavior, module resolution, and consumer-facing tests.

Give your coding agent [SKILL.md](SKILL.md), or place this directory in its skill search path as `ai-agent-skill-typescript`. Keep the references and examples alongside the entry point.

**Example request**

> Use ai-agent-skill-typescript to simplify our request state API. Callers need typed access to data after success and the cause after failure. Update the current consumers and test both outcomes.

The [JSON event decoding guide](references/json-event-decoding.md) demonstrates how to validate a tagged payload before exposing a union to callers. With TypeScript 5 and Node.js available, check and run its example from the repository root.

```sh
out=$(mktemp -d)
tsc --strict --exactOptionalPropertyTypes --target es2020 --outDir "$out" examples/decode-event.ts && node "$out/decode-event.js"
```
