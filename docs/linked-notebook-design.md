# Portfolio — linked notebook

Design-only draft, 3 November 2026. Website implementation is unchanged by this design pass.

Paper page: https://app.paper.design/file/01M6GM2YM3ZRHPYFCNNF0MP9HK/p-2-0

## Direction

Text-led personal portfolio inspired by https://shadcn.com/ and the user's supplied screenshots. White surface, readable Inter type, restrained underlines, grey hover surfaces, meaningful inline navigation. Prioritize backend engineering, cloud and DevOps; distinguish current learning in AI infrastructure and AIOps from established experience.

Palette: white #FFFFFF, ink #202020, secondary text #6B6B6B, hover #F4F4F4, rules #E8E8E8, link accent #49637B.

Desktop: 1440px frame; home reading column 720px, work index 800px. Intro 26/40px, body 22/36px, index rows 19/28px, secondary labels 14/24px. Mobile plan: 390px frame, 24px horizontal padding, intro 22/34px, body 18/30px; single-column content and 48px minimum link targets.

## Landing-page copy

I’m Yash, a backend engineer working with cloud and DevOps. I build systems in Python, TypeScript, and Rust.

Currently learning AI infrastructure and AIOps, and building agentic systems. Explore my lab or see my work.

Recently, we built Pramanik, an autonomous civic accountability office — 3rd place at the OpenAI DevDay Community Hackathon, Pune. I’m also building Socratica, a voice-first learning space with a shared canvas.

Our autonomous QA agent reached the Top 5 at FlytBase’s Tireless Hand Challenge. More wins & events, and a few notes on what I’m learning.

I’m looking for a summer internship where I can build backend systems, work on infrastructure, and learn from experienced engineers. Let’s talk.

## Inline navigation

- Name → home.
- Cloud and DevOps → engineering focus section on work.
- Work → work index.
- Lab → systems experiments.
- Pramanik → project detail; live link https://pramanick.vercel.app.
- Socratica → project detail; live link https://socratica-v0.vercel.app.
- Wins & events → work page's milestones section, with full existing events available.
- Notes → existing blog index.
- Let’s talk → existing LinkedIn contact until the user supplies a preferred contact address.
- GitHub → https://github.com/yash-dot-com.
- LinkedIn → https://www.linkedin.com/in/yash-sonalekar/.

Meaningful words carry links; ordinary prose remains readable text. Underlines identify links without requiring hover. Equivalent focus styles are needed when implemented.

## Work

Rows: Pramanik / voice agents; Socratica / learning; Autonomous QA agent / developer tooling; Kickoff / backend template; Bites / caching; Kraby / agent scheduler.

Desktop rows: fixed 28px mark slot, 235px name slot, flexible hairline, 145px type slot, 20px arrow slot. Hover uses #F4F4F4 with a 32px radius and reveals the arrow. Mobile: name and type stack, arrow occupies a fixed trailing slot, no horizontal scrolling. Marks are neutral initials, not claimed official project logos.

Milestones supported by available context:

- OpenAI DevDay Community Hackathon, Pune — 3rd place, Pramanik. Source: user's own message in “LinkedIn Post Draft”, and “Hackathon Win Message”. Team: Yash, Vipul, Anushka.
- FlytBase Tireless Hand Challenge — Top 5, autonomous end-to-end QA agent. Source: user's own Top 5 statement and related draft in “LinkedIn Post Draft”.
- Neurathon 2025, INNS at PCCoE Pune — runner-up, ₹5,000 prize. Source: current website's src/lib/participation.ts.

No employment history, traffic metrics, usage counts, or new awards have been inferred.

## Project detail copy

Pramanik: An autonomous civic accountability office. Voice agents follow up on public complaints, record commitments, schedule further calls, and check repair claims against residents’ observations and photos. The public case history brings together conversations, evidence, and next steps. Source: live site's rendered HTML, retrieved on 3 November 2026. Present it as a built project, without claiming real-world resolution rates or adoption.

Socratica: A voice-first learning space with a shared canvas for questions, drawings, and visual explanations. Source: “Build Socratica multimodal tutor” chat and the existing website's voice-learning description. The live site is a JavaScript app; server HTML exposed its title but not the full product interface. Avoid unverified user counts, outcomes, awards, and production-readiness claims.

Autonomous QA agent: Investigates application behavior through UI interactions, network/API signals, and evidence for coding-agent handoff. Source: “LinkedIn Post Draft”. Distinguish a hackathon prototype from a deployed testing service.

## Lab plan

Desktop: broad two-column visual index with pale grey preview surfaces and restrained borders. Mobile: single-column vertical feed. Use engineering examples from existing projects, rather than borrowing the reference portfolio's UI experiments.

1. Cache layers — from Bites. Preview: request → cache → database, with a key/value record stack; caption describes caching exploration without fabricated benchmarks.
2. Scheduled agents — from Kraby. Preview: cron expression and a small task sequence; caption describes recurring agent work without claiming unsupported guarantees.
3. Verification loop — autonomous QA agent. Preview: action, observation, evidence, handoff; link to its project description.

AI infrastructure and AIOps remain explicitly labelled as areas being learned. Do not present planned experiments as completed shipped projects. Avoid fake screenshots and terminal outputs that imply measured performance.

## Paper progress and blocker

- Home desktop: created and visually reviewed; final copy tightened to prevent orphaned links.
- Work desktop: six project rows created and visually reviewed, including Pramanik's grey hover state. Two milestone rows were confirmed created before the quota response; remaining footer and milestones could not be verified.
- Lab desktop: empty artboard created; content blocked.
- Mobile home/work/lab: pending.
- Next checkpoint: complete work, design lab and mobile variants, verify spacing/contrast/alignment/content fit, and review navigation states.

Paper returned “Weekly MCP limit reached. It resets in 3 days.” Further reads, writes, screenshots, and the finish-working call are blocked. Resume once Paper MCP access is restored. Do not bypass the service limit.

Calendar remains deferred.
