# Quizclub-website

A small Dutch quiz-club website used for the AI in Programming exercises. The names and scores are fictional.

## Start

Use Node.js 20 or newer:

```sh
npm start
```

The site listens on port 8080. Set `PORT` to use another port. Open `/` for the latest scores, `/archief` for the searchable archive, and `/spel` for the five-question quiz.

## Test

```sh
npm test
```

## Quiz rules

- There are two rounds; a missing round counts as zero.
- Total is round 1 plus round 2.
- A player passes with a total of at least 20.
- Average is the sum of all totals divided by the number of players.
- Gold starts at 35, silver at 30, and bronze at 25.
- The highest total wins. A tie is decided by round 2; if still tied, the first player in the list wins.

## Project layout

- `src/quiz.js`: score calculations.
- `src/archive.js`: archive parsing and player search.
- `src/server.js`: HTTP routes.
- `data/`: fictional scores and quiz archive.
- `public/`: styles and the browser quiz.
- `tests/`: automated checks.

`data/uitslagen.csv` is a small synthetic sample. For a local MCP demonstration with more rows, run `npm run demo:archive`; it creates a separate synthetic file and does not copy the source archive.

## AI-gebruik

Codex assisted with restructuring the exercise project, implementing the player search and quiz page, and drafting tests and documentation. The changes and tests should be reviewed before use.

## License

MIT. See `LICENSE` for the full text.


## Module 9 branches

- `skill-controleer`: a read-only project review skill.
- `mcp-archief`: the quiz archive MCP server and its pinned dependencies.
- `excalidraw`: the hosted Excalidraw MCP configuration and data-flow note.
- `skill-spelersprofiel`: an archive-only player profile skill.
- `skill-quiz`: a text-grounded quiz skill.
