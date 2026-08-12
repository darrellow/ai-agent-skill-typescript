# Evolving event variants

A recognized tag with malformed fields and an unrecognized tag have different operational meanings. The first can indicate producer drift. The second may be an event introduced by a newer release. Check how the queue or caller handles a rejected event before choosing an unknown-tag policy.

For closed protocols, reject unknown tags at the boundary. A downstream exhaustive switch with a `never` check can then catch application changes that add a decoded variant but forget a consumer. That compile-time check only applies after decoding.

For open protocols, consider a distinct unknown-event variant containing the raw tag and just the data the caller needs. Keep its discriminator separate from known tags so a wide string type does not defeat narrowing. Cover an unfamiliar tag, a familiar tag with the wrong field type, and an older valid payload in the same suite.
