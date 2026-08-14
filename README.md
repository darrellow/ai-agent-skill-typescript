# TypeScript event decoding

Use this skill when a typed application consumes JSON events from another service. It guides the agent through modeling tag-specific fields, handling older payloads, and testing runtime validation alongside static types.

Point your agent to [SKILL.md](SKILL.md), or copy this entire directory to its skill search path as `ai-agent-skill-typescript`.

> Use ai-agent-skill-typescript to replace our invoice event cast with a decoder. Older queued events omit the optional flag and newer ones can explicitly send false.

With TypeScript 5 and Node.js available, check and run the [example](examples/decode-event.ts) from the root using a temporary output directory.

```sh
out=$(mktemp -d)
tsc --strict --exactOptionalPropertyTypes --target es2020 --outDir "$out" examples/decode-event.ts && node "$out/decode-event.js"
```

The example exits successfully when valid events decode and invalid events produce the expected field errors.
