---
name: ai-agent-skill-typescript
description: Implement TypeScript runtime decoders for JSON payloads whose shapes vary by discriminator, optional field, or producer version.
---

# Decode JSON into a discriminated union

Find the first boundary where data from a file, transport, or message queue becomes a typed application value. Collect representative payloads and producer contracts there. Record which fields choose a variant, which may be omitted or null, and whether unknown tags can occur during a rolling release.

Use `unknown` for the raw value. Narrow the container and discriminator, then validate the fields required by that variant. Construct the typed result from checked fields. Returning the input with a type assertion can admit garbage properties that downstream consumers later serialize.

Adopt the project's existing validation library and error contract where present. Keep wire names, normalization, and validation paths inside the decoder. Give consumers a union they can switch on directly.

Consult [field presence](references/field-presence.md) for missing, null, and falsy values. Use [variant evolution](references/variant-evolution.md) when multiple producer versions share the boundary. Run the existing strict type check and exercise each tag with a real payload and one malformed counterpart. The [event example](examples/decode-event.ts) demonstrates a decoder plus executable cases.
