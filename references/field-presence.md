# Field presence at JSON boundaries

| Contract | Input to try | Implementation choice |
| --- | --- | --- |
| Required nonempty identifier | missing, null, empty string, whitespace-only | Check the type first. Apply trimming only if the contract equates surrounding whitespace. |
| Optional boolean | missing, false, null | Check own-property presence before checking type. Preserve explicit false. |
| Nullable integer | null, zero, fraction, numeric string | Distinguish the null branch from the integer branch. Use a safe-integer check where precision matters. |

JSON text cannot contain `undefined`. Tests that call the decoder with JavaScript objects can pass an own property whose value is undefined. Decide explicitly whether that broader input is supported. If an optional property is absent, omitting it in the constructed result also works with `exactOptionalPropertyTypes`.

For a nested mismatch, carry a field path such as `items[2].id` and the expected category. This gives the caller enough context to identify the bad payload without logging all its values.
