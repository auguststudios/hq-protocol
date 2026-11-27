# HQ Protocol — Design Language Brief

## North star

HQ Protocol should feel like a human-rights institution built for the agent internet: editorial enough to be emotionally legible, technical enough to feel inspectable, and kinetic enough to make an unfamiliar product model understandable.

The central visual metaphor is the **Human Signal**. A coral-red trace begins with a person and persists through permission, verification, receipt and return. Motion is never a separate spectacle; it explains what the protocol is doing.

## Product story

The experience follows one durable causal chain:

| State | Meaning | Visual behavior |
| --- | --- | --- |
| Detected | A face, voice, work or expertise signal exists | Exposure scan and unresolved trace |
| Terms set | The holder defines permitted use and duration | Identity field gains boundaries and labels |
| Request checked | A requester is compared with those terms | Gate, beam and allowed/denied decision |
| Receipt issued | Holder, use and term remain attached | Structured dark receipt surface |
| Return previewed | Value can travel back to the holder | Trace completes a loop in local currency |

This chain is repeated with different levels of detail across Home, For business and About, so every visual has a narrative job.

## Design principles

1. **Keep the human at the origin.** Portraiture appears before protocol machinery, and the holder remains visible in every record.
2. **Explain with structure.** Grids, borders, labels and receipts show relationships; they are not decorative card chrome.
3. **Use one signal consistently.** Coral red means active consent, movement, attention or return—not generic decoration.
4. **Alternate emotion and proof.** Open editorial compositions are followed by denser technical evidence, preventing the experience from feeling either abstract or bureaucratic.
5. **Make state changes inspectable.** Interactions resolve into stable compositions with visible labels and outcomes.
6. **State the prototype boundary.** Illustrative flows are clearly marked and unpublished economics are not fabricated.

## Color system

| Token | Value | Role |
| --- | --- | --- |
| Paper | `#f3f2f2` | Primary editorial surface |
| Paper bright | `#fbf8f5` | Elevated human and receipt-adjacent surfaces |
| Paper muted | `#e7e1dd` | Secondary fields and quiet separation |
| Ink | `#201e1d` | Protocol surfaces, type and verification contrast |
| Ink soft | `#57514d` | Supporting copy |
| Signal | `#ec3013` | Active human signal, motion, focus and return |
| Signal deep | `#a91d0c` | Primary actions and stronger emphasis |
| Signal dark | `#68170d` | Pressed states and deep tonal contrast |
| Signal pale | `#f4b4a7` | Secondary annotations on dark fields |
| Signal wash | `#f8ded8` | Low-intensity selected and explanatory states |

Near-black and warm paper provide the institutional base. Signal red is intentionally scarce enough to retain semantic force.

## Typography

The type system separates human voice, institutional clarity and machine-readable proof.

- **Instrument Sans** is the primary display and interface face. Its compressed, high-impact forms carry the large declarative headlines and functional UI.
- **Instrument Serif** is the human register. Italic emphasis introduces warmth, authorship and vulnerability without becoming decorative script.
- **Archivo** is bundled as a broad-weight supporting/fallback sans.
- **System monospace** is reserved for IDs, states, coordinates, code, labels and receipt metadata.

Headlines use tight tracking and deliberately short measures. Serif emphasis is used only where the message turns from system language back to the person.

## Grid and composition

- A 12-column desktop grid creates the protocol's architectural rhythm.
- The main content field is capped at `112rem`, with fluid gutters and section spacing.
- Hero and key explanatory scenes may expose the grid; ordinary sections do not carry grid lines by default.
- Asymmetry is intentional: human copy and system proof rarely receive equal width.
- Full-bleed dark chapters create contrast between editorial argument and technical inspection.
- Borders identify boundaries, requests and records. Rounded card stacks are avoided.
- The global navigation is fixed flush to the top edge, creating a stable instrument panel rather than a floating object.

## Visual vocabulary

Each route has its own character while sharing the same signal:

- **Home — human and editorial:** holder portrait, consent trace, five-state journey, settlement loop and return horizon.
- **For business — dense and verifiable:** permission engine, provenance wave, scenario receipts and request/decision stages.
- **About — constitutional and portrait-led:** belief ribbon, principle register, stewardship ledger and layered human record.

Portraits are fictional editorial images with restrained grain, warm paper, near-black clothing and coral edge light. They avoid stock-photo expressions, futuristic hardware and literal AI clichés.

## Motion language

Four timing tiers keep the experience coherent:

| Tier | Duration | Use |
| --- | --- | --- |
| Micro | `160ms` | Immediate controls and small feedback |
| State | `360ms` | Selection and component state changes |
| Story | `720ms` | Traces, records and explanatory transitions |
| Cinema | `1200ms` | Scene entrances and major narrative reveals |

The primary easing curve, `cubic-bezier(.16, 1, .3, 1)`, gives movement a decisive arrival. A symmetric in/out curve is used for scans and transfers.

### Navigation interaction

The fixed header's hover/focus treatment is a compact expression of the whole brand system:

1. The selected label rises by two pixels and turns signal red.
2. A low-opacity red scan travels behind it.
3. A two-pixel underline draws from the point of entry and gains a restrained red glow.
4. Adjacent labels recede slightly, creating cinematic focus without shifting layout.
5. Mobile links use the same color logic with a short horizontal motion.

### Story motion

- The vertical story spine tracks progress from **Human** to **Return**.
- The hero portrait and attached receipt use subtle fine-pointer depth.
- Scroll reveals draw titles from a baseline instead of applying generic fades.
- Tabs morph one persistent identity object rather than swapping unrelated illustrations.
- Request beams, permission gates and settlement packets show direction and causality.
- Offscreen and reduced-motion states limit unnecessary animation work.

## Responsive behavior

Responsive design changes the composition, not only the scale.

- Wide screens use asymmetric multi-column scenes and exposed protocol grids.
- Below approximately `1100px`, dense flows become legible vertical pipelines, the fixed header becomes a full-screen menu trigger, and journey navigation adapts for touch.
- Below approximately `760px`, type, receipts and ledgers recompose into single-column reading sequences with protected spacing and viewport-safe imagery.
- Pointer depth and hover-only effects run only on fine-pointer devices.
- Images use explicit dimensions, controlled object positioning and breakpoint-specific crops to avoid accidental clipping.

## Accessibility and interaction contract

The prototype includes:

- A skip link and semantic landmarks
- Visible keyboard focus states
- Route-aware `aria-current` navigation
- Keyboard-operable tabs with arrow-key behavior
- Accessible expanded/collapsed navigation state
- Dialog focus management, scroll lock and trigger focus restoration
- Live-region status messaging for deliberate actions
- Descriptive alternative text for meaningful portraits
- Decorative visual layers hidden from assistive technology
- `prefers-reduced-motion` alternatives that keep state changes legible without spatial animation
- Coarse-pointer and short-viewport fallbacks

These measures establish the interaction contract; they do not replace a formal accessibility audit before production release.

## Implementation layers

The source is intentionally layered so visual ambition does not compromise core behavior:

1. `styles.css` defines tokens, typography, core components, layout and responsive foundations.
2. `award.css` adds expressive scene art direction and higher-order motion.
3. `experience.css` contains the final narrative system, viewport-specific composition and fixed-header refinement.
4. `app.js` owns product state, routing and accessible interaction behavior.
5. `award.js` injects decorative visual fields and coordinates scene progress.
6. `experience.js` connects product state changes to narrative motion.

The JavaScript layers progressively enhance a readable semantic document. Core content remains present in `index.html`.

## Content guardrails

- Describe the protocol as a proposal or design prototype unless a production capability has been verified.
- Label consent records, agent checks, signatures, settlement values and payouts as illustrative.
- Do not imply that the access form transmits data.
- Do not invent the unpublished holder/protocol operating split.
- Keep links beside quantitative market and language claims.
- Preserve “No token” messaging unless the product strategy explicitly changes.

## Production considerations

Before treating the prototype as a production service, add and validate a real backend, consent semantics, authentication, data handling, security controls, legal review, analytics policy, form submission, monitoring and end-to-end accessibility testing. None of those capabilities should be inferred from the current visual demonstration.
