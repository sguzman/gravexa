# Gravexa

Analytical research into the Newtonian three-body problem, with power-series coefficient dynamics as the primary approach.

**North star:** an explicit, nonrecursive analytical representation of the trajectories for arbitrary positive masses and collision-free initial data, ideally in a finite composition of independently characterized special functions. This is a research objective, not a claim of solvability or novelty.

Start with [roadmap](ROADMAP.md), [current state](STATE.md), [mathematical specification](research/coefficients.md), and [claim ledger](research/claims.md). See [AGENTS.md](AGENTS.md) for research and handoff rules.

## Reproduce

On x86_64 Linux with Nix flakes enabled:

```sh
nix develop --command bash scripts/check.sh
```

Rust is used for computational experiments; Lean formalization has begun for selected algebraic identities; see [formalization report](research/formalization.md). The development shell uses a fixed revision of nix-pilot, not nixpkgs unstable. The existing license remains unchanged.

The initial implementation is a local Taylor coefficient generator, not a global orbit solver. No general closed form has been established.

