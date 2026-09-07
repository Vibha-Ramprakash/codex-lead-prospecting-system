# Prospecting Desk source

This is the clean source accompanying `../SALES-build-guide.md`.

Run `npm start` here, then open http://127.0.0.1:4317/. Requires Node, signed-in Codex CLI, access to the selected model and a working Gmail connector for Gmail features. See the guide for CODEX_BIN and PORT overrides. `npm test` runs deterministic checks with a test-only fake runner.

The default Mac CLI path is `/Applications/ChatGPT.app/Contents/Resources/codex`. The model is `gpt-6-astra`. Confirm your own access before using. No account credentials are included.

This copy excludes the creator's data, runtime transcripts, Gmail links and private files. Startup seeds a generic business brief and public source examples. Replace these with your business context. Automatic Gmail drafting starts off. Demo-results presentation starts on and is labeled.

Do not copy a working data/ or runtime/ directory into a publicly shared source package. The app creates these at runtime. Do not run another copy against a data directory already owned by a running server.
