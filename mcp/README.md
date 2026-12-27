# Quiz archive MCP server

This branch contains the MCP server and its small client used for the module 9 archive exercise. Install the pinned packages from this directory with `npm install`, then run `node probeer.js Emma` from the repository root or `node mcp/probeer.js Emma` from the root after installing at `mcp/`.

The server reads `data/uitslagen.csv`. If the root project has generated `data/uitslagen-large-demo.csv` with `npm run demo:archive`, the server prefers that synthetic file. It does not publish or copy the original archive.

