# HQ Protocol

An editorial, interaction-led prototype for a human-held consent layer for the AI internet.

**Live site:** [hq-protocol.vercel.app](https://hq-protocol.vercel.app)

HQ Protocol explores a simple idea: a person's face, voice, work and expertise should remain connected to that person when AI systems request, license or use them. The experience turns that idea into one continuous visual story:

**Human signal → holder-defined terms → request check → inspectable receipt → value return**

## Experience

- A photographic hero connects a human holder to terms, verification and an illustrative receipt.
- A five-state consent journey moves from exposure detection to a local-currency payout preview.
- A proposed holder-first settlement path is compared with a conventional one-off marketplace model.
- Audience paths adapt the story for people, experts, AI teams and brands.
- Business scenarios demonstrate allowed, denied and issued prototype outcomes.
- A fixed, full-width navigation bar uses a cinematic red signal reveal on hover and keyboard focus.
- Desktop, tablet and mobile use purpose-built compositions rather than a uniformly scaled layout.

## Routes

| Route | Purpose |
| --- | --- |
| `/#/home` | Human-first introduction, consent journey, value-return story and agent check |
| `/#/business` | Buyer paths, permission engine, prototype API flow and design-partner invitation |
| `/#/about` | Manifesto, principles, stewardship and human-record anatomy |

## Technology

The site is intentionally buildless:

- Semantic HTML
- Layered CSS with locally hosted fonts
- Vanilla JavaScript for routing, state, motion and accessible interactions
- No framework, package installation or backend required

## Run locally

From the project directory:

```sh
python3 -m http.server 8766
```

Open [http://127.0.0.1:8766/#/home](http://127.0.0.1:8766/#/home).

## Project structure

| File | Responsibility |
| --- | --- |
| `index.html` | Semantic content and the three client-side routes |
| `styles.css` | Core tokens, type, layout, responsive behavior and components |
| `award.css` | Art-direction layer, scene treatments and expressive motion |
| `experience.css` | Final visual system, narrative refinements and viewport-specific compositions |
| `app.js` | Routing, UI state, dialogs, tabs, keyboard behavior and product demonstrations |
| `award.js` | Scene progress, decorative visual fields and responsive motion orchestration |
| `experience.js` | Narrative state transitions and visual morphing |
| `assets/` | Self-hosted fonts and fictional editorial portrait assets |
| `llms.txt` | Agent-readable project and prototype summary |
| `DESIGN-BRIEF.md` | Design language, narrative system and implementation guardrails |

## Deploy to Vercel

The repository root is the static site root. After linking the intended Vercel project:

```sh
vercel project inspect --non-interactive
vercel --prod
```

Confirm the resolved owner and project before deploying.

## Prototype boundary

This is a design-led prototype, not a production consent or payments system. Access forms do not submit data. Receipts, checks, signatures, licences, enforcement decisions, currency values and payouts are illustrative; nothing is issued, verified, enforced, submitted or executed.

Market and data-imbalance references are linked in the interface, and unpublished operating percentages are deliberately not invented.

## Design documentation

Read [DESIGN-BRIEF.md](DESIGN-BRIEF.md) for the current design language and [ART_DIRECTION.md](ART_DIRECTION.md) for the original Human Signal creative thesis.
