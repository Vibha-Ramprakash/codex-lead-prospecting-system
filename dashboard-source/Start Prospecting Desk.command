#!/bin/zsh
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
echo 'Open http://127.0.0.1:4317 in your browser. Keep this window open while recording.'
node server.mjs
