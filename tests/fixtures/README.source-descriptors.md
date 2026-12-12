These five public fixtures describe source identity and provenance. They contain no classification decisions or model review receipts.

`source-descriptors.actual.json` contains five sources read from existing sealed local bundles:

- `arxiv:2605.12987` and `arxiv:2606.01009`: the production source-only `loadSource()` replayed generation 1 from the historical `fetched-arxiv-sources` store. The official v1 text and unversioned PDF URL remain separately described; no PDF version is inferred.
- ICML `n1mAjfRDZ6` alone permits an earlier author preprint under a different title. `jfpkqjhex4` uses the same-title, same-author arXiv preprint `2510.06927v3`. Neither binding certifies a camera-ready PDF. The producer replayed the metadata and acquisition bindings and reported 73,880 and 90,368 extracted characters, respectively.
- ICASSP `11460320`: the same producer replayed its historical metadata/PDF and extracted 31,824 text characters. Its acquisition has no network receipt, and the descriptor retains the explicit disclosure.

The producer reported no model or API requests during fixture creation. Extraction lengths and request history are producer observations. The public fixtures omit the full text, PDF bytes, private paths, credentials and complete request logs, so readers cannot reproduce those observations from these files alone. Tests check the published hashes and metadata without assigning classifications.

The consumer checks public field structure, source identity and relationships between retained hashes. It does not attempt to reconstruct the private acquisition receipt or full writer-input payload from their redacted public descriptors. Their hashes remain bound by the published page proof and the producer's sealed-source replay.
