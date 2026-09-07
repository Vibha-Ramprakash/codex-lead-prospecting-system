# Build your four-skill AI prospecting team

**The complete Prospecting Desk guide**  
By @vibha.in.progress · 7 September 2026  
Includes the dashboard source, build prompts, workflow prompts and filming schematic.

You should be able to open your workspace and start with something useful: companies worth investigating, the evidence behind them, and a message already waiting in Gmail.

That is what we are building. Four repeatable jobs share one saved workspace: **Buyer Investigator → Prospect Researcher → Outreach Writer → Sales Analyst**. You can run one job when you need it, or run the four in order.

If you already know your buyer, start with those criteria. If you are still figuring it out, compare two plausible audiences. The point is to reduce the work between “who could need this?” and a relevant conversation.

![Four specialists, one saved workspace](assets/shared-context-square.png)

## Start here

Choose the route that matches what you want:

| Your goal | Start with |
|---|---|
| Run the same dashboard shown in the reel | Section 3: use the included source |
| Build it yourself with Codex | Section 4: the master build prompt, then the staged prompts |
| Understand or customize the four skills | Sections 5–8 |
| Test different buyer groups | Section 9 |
| Get drafts into Gmail and read replies | Section 10 |
| Understand how context survives a restart | Section 11 |
| Film a populated walkthrough | Section 14 |
| Fix something that is not working | Section 15 |

**What is included:** this Markdown guide, an offline HTML reading version with copy buttons, a square PNG and editable SVG schematic, individual prompt files, and a clean `dashboard-source/` folder. The complete ZIP keeps these together.

The source is the reliable route to the same interface and behavior. Prompts can recreate the design and workflow, but generated code will vary. Attach the source if you want Codex to reproduce this exact implementation.

## 1. What this dashboard actually does

| Part | Implemented behavior |
|---|---|
| Buyer profile | Saves your offer, market, buyer roles, exclusions and customer context; Astra organizes a buyer profile |
| Prospect research | Qualifies supplied evidence or searches public company sources; records company/site fit, source URLs, dates and unknowns |
| Audience A/B | Suggests two editable groups and aims to research three fitting sites per group |
| Outreach | Produces two first-message openings and a conditional follow-up; supports edit, save, approve and copy |
| Gmail drafts | Creates a real unsent draft from one opening; optional automatic drafting after writer runs uses opening A |
| Gmail sync | Reads only threads linked by this workspace; identifies sends and detected replies before analysis |
| Learning loop | Reviews actual outcomes and proposes a next test; you decide whether to change the brief |
| Memory | Saves structured data on disk and supplies relevant fields to later runs |
| Filming mode | Shows clearly labeled sample results without adding them to live data or AI inputs |

This build has no LinkedIn message sender, Apollo enrichment, CRM synchronization, voice notes, automatic email sending or always-on scheduler. It does not require HubSpot, Agent Reach, Fathom or Fish Audio. Those are possible future integrations, not hidden dependencies of this demo.

A company that fits is not yet a verified person, a qualified opportunity or proof that someone is buying. Named contacts and emails can remain empty. That is a useful research result too: it tells you what needs checking before outreach.

### What has been verified

In the creator's local workspace, all four Astra stages and public research ran. The audience planner and audience research ran. The dashboard created a real Gmail draft, which was independently checked for its DRAFT label and blank recipient. Gmail sync preserved zero actual outreach outcomes. Seventeen automated checks covered parsing, saves, cancellation and Gmail outcome handling.

The sample conversion figures are illustrative. They are not sales results achieved by the tool. Sending, real incoming prospect replies and positive-reply classification have not been tested by contacting prospects for this demonstration. The automatic-draft option is implemented; the explicitly verified real draft was created using the per-prospect action.

## 2. What you need

| Requirement | Why it is needed | Check before continuing |
|---|---|---|
| Codex access | Runs the model tasks | A small task completes in your account |
| Access to the requested model | The filmed build selects Astra, `gpt-6-astra` | Confirm it is available in your account |
| Node.js | Runs the local dashboard server | `node --version` returns a version; the original environment used Node 26.5 |
| A local project folder | Holds source and saved business data | You can create and edit files there |
| Codex CLI | The Node server launches it for each run | Check its executable path and sign-in |
| Connected Gmail, for Gmail features | Creates unsent drafts and reads linked threads | Read-only connector check succeeds in the CLI context |
| Public web research, for discovery | Finds new source-backed company signals | Research can retrieve a source; otherwise use imports |

Model runs consume your account's usage. This guide does not promise unlimited research, a particular subscription entitlement or free enrichment. The sample app uses existing CLI authentication, rather than asking you to put API keys into the dashboard. Account access and connector availability can differ.

Codex's documented non-interactive mode supports scripts, JSON event output, schema-constrained responses and saved CLI authentication. This implementation uses those facilities to turn dashboard actions into model runs. [Official non-interactive mode documentation](https://learn.chatgpt.com/docs/non-interactive-mode)

### Paste this readiness check into Codex

```text
Help me prepare to run the attached Prospecting Desk locally.

Inspect its package.json, server.mjs, engine.mjs and gmail.mjs first.
Check Node, the installed Codex CLI executable, saved sign-in and access
 to gpt-6-astra. Keep the requested model unless it is unavailable;
if unavailable, tell me and let me choose a supported alternative.

Check whether the connected Gmail tools are callable from the SAME CLI
context the app uses. A connector being visible in this chat is not enough.
Use a read-only check. Do not create or send an email during this check.

Report: ready, needs setup, or unavailable for each dependency.
Use normal sign-in/connector flows. Do not copy credentials into this folder.
Help me fix local paths and launch the app after the checks.
```

## 3. Run the included dashboard

### Step 1: Extract the kit

Unzip the download into a private local folder. Open `dashboard-source/` as your Codex project. The source copy contains no saved Gmail IDs, user mailbox content, recorded outcomes or model transcripts from the filming workspace.

It includes a generic cleanroom-supply business brief and a small public-source packet. Those are starting examples, not your business strategy. Replace the brief with your own information before producing real outreach.

### Step 2: Launch

In the terminal, from `dashboard-source/`:

```bash
npm start
```

Open `http://127.0.0.1:4317/`. Keep the terminal running. The Mac launcher `Start Prospecting Desk.command` does the same thing from its folder. There are no third-party npm runtime dependencies in this source.

The default Codex executable is the path used in the filmed Mac environment:

```text
/Applications/ChatGPT.app/Contents/Resources/codex
```

If your CLI is elsewhere, point `CODEX_BIN` at the real executable. Example, replacing the path with yours:

```bash
CODEX_BIN="/absolute/path/to/codex" npm start
```

Do not paste that placeholder literally. On Windows, ask Codex to adapt the executable path and launch command for your installed CLI. This package has been exercised on macOS, not certified across every operating system.

If port 4317 is occupied, use a different port for this copy:

```bash
PORT=4318 npm start
```

Then open `http://127.0.0.1:4318/`.

### Step 3: Fill the brief

Open **Buyer profile**. Complete the eight fields described in Section 5. Save the brief, then run Buyer Investigator.

### Step 4: Choose your research path

If targeting is already clear, use **Research new signals**, or import source records and run qualification. If targeting is uncertain, use **Suggest two audiences** first, review the criteria, save them, then click **Research both audiences**.

**Run four skills** uses the saved source packet for research. It does not automatically perform fresh live discovery. Use the explicitly labeled research buttons for new web research.

### Step 5: Prepare one useful draft

Choose a suitable company in **Outreach studio**. Run the writer if it does not have a draft. Check the facts, edit the message, and create an unsent Gmail draft. An unknown recipient stays blank.

### Step 6: Switch to live results

The Learning loop's **Show demo results** switch is initially on for the filmable example. Turn it off before interpreting your own results. With no real outreach, your live counts should be zero.

## 4. Build this exact dashboard with prompts

Use these in order. Let Codex finish each stage and show its working result before moving on. You do not need to keep inventing instructions: the expected result under each prompt tells you what to look for.

### Prompt 1: Master build brief

```text
Build me the Prospecting Desk shown in the attached source and schematic.
Use the attached dashboard-source folder as the source of truth for the
exact layout and existing behaviors. Work in a new local project folder.

This is a private, single-user B2B prospecting tool. Its four workflows are:
1. Buyer Investigator
2. Prospect Researcher
3. Outreach Writer
4. Sales Analyst

Build five views: Your desk, Buyer profile, Prospect queue,
Outreach studio, and Learning loop. Every control must work.

Use a Node standard-library HTTP server, native ES modules and vanilla
HTML/CSS/JavaScript. Keep model and connector calls server-side. Persist
real state in data/state.json. Start on 127.0.0.1:4317. Do not deploy it
publicly. Use CODEX_BIN for the CLI path when supplied.

Run Astra through authenticated Codex CLI, with JSON event output and a
schema-constrained final response. Validate the decoded output before
changing business state. No fake successful runs or invented tool results.

Use warm ivory #fcfaf4, paper #fffefa, espresso #3a2a22,
berry #a8174a, plum sidebar #2b171d, olive #496537,
and soft borders #e6d8c5. Use the supplied CSS for exact reproduction.
Use compact type, a clear sidebar, searchable tables, editable text,
visible sources and a four-stage strip. Put the working queue first.
Adapt gracefully to mobile; keep wide tables inside a scroll container.

Save the business brief, generated profile, source records, prospects,
review decisions, drafts, Gmail IDs, outcomes, experiment assignments,
analysis and run metadata. On a new run, construct the input from the
relevant saved fields. Do not rely on remembering an old chat.

Support research from saved sources and a separate live web option.
Support two audience hypotheses, two message openings, real unsent
Gmail drafts, linked-thread sync and an isolated demo-results toggle.
Do not confuse audience A/B with message A/B.

Implement in stages: persistence and interface; model workflows;
research experiments; Gmail; then verification. Preserve working results
when one stage fails. Show me how to run it and what remains unverified.
```

**Expected result:** the five views open, navigation works, the brief saves, and reload restores the saved fields. The model and Gmail buttons must report actual connection state.

### Prompt 2: The state and handoff layer

```text
Implement the shared state and workflow handoffs for this dashboard.
Read the existing source before changing it.

Use a single server-owned state file with queued atomic writes.
Validate requests on a cloned next-state before committing them.
Keep stable prospect IDs when re-research identifies the same company
and site. Preserve decisions, drafts, Gmail links and outcomes.
If site identity is ambiguous, flag a possible duplicate for review.

Keep one model/connector job active at a time. Show progress, completion,
errors and cancellation. Hold the job lock until the process exits.
Preserve last good outputs if a response is malformed or a run fails.

Save each stage's validated output under data/<step>-latest.json,
retain raw model outputs under runtime/, and record run ID, timestamp,
model, profile revision and source count.

The next stage should receive the saved brief, profile, sources,
prospects, decisions, actual outcomes and active experiment as relevant.
Keep model reasoning separate from the business record. Do not claim
that every previous chat message is stored or replayed.

Add an export action and demonstrate save → reload → same record.
```

**Expected result:** an edited draft survives navigation and browser reload. Running a later stage uses the saved profile rather than asking for the business again.

### Prompt 3: Implement the four workflows

```text
Implement the four workflow contracts in Sections 5–8 of the guide.
Use engine.mjs as the exact instruction/validation reference when supplied.

Keep the specialist instructions separate from the orchestration code.
For the current schema wrapper, require an outer object with a payload
string containing the inner JSON result. Parse and validate both layers.
Show a useful error when required fields are missing.

Run all four stages sequentially. Save each result before starting the
next stage. Only the live-research branch may use public web search.
Gmail operations belong to their own narrowly scoped connector branch.
Do not give every workflow unrestricted inbox access.

Demonstrate buyer profile → source-backed prospects → usable outreach
→ analyst recommendation. With zero outcomes, explain what to test;
do not manufacture a result.
```

**Expected result:** each stage can run individually, show its output and save it. A canceled stage does not overwrite the previous valid output.

### Prompt 4: The audience experiment

```text
Add the Prospect Researcher audience test from Section 9.
A user who does not know their ICP can ask for two plausible groups.
Use the business brief to propose A and B, each with a name,
inclusion criteria and a reason to investigate.

Make both groups editable before research. Save edits before the user
navigates away or clicks Research both audiences. Research up to three
fitting company/sites per group. Return fewer rather than force a fit.
Keep evidence, source, date, unknowns and assignment per prospect.

Store an experiment ID and preserve the group on each Gmail-linked
prospect and outcome. Keep offer, channel and opening A constant.
Reject opening B for contacts in this active audience experiment.

Compare contacted count, detected replies and qualified conversations
with denominators. Do not count unsent Gmail drafts as contacted.
Keep small-sample results directional. In the reference version,
Gmail links lock audience-plan edits: explain that in the interface.
```

**Expected result:** two editable hypotheses, prospect assignments and a comparison whose figures come from the corresponding records.

### Prompt 5: Gmail drafts and reply sync

```text
Add the Gmail workflow in Section 10 using the user's authenticated
Codex connector. First verify tools in the CLI environment used by
this server. Do not copy access tokens into the source or browser.

Create exactly one unsent first-message draft for the selected prospect
and opening. Preserve the subject/body. Omit To when unknown.
Persist a pending link before the remote operation, then store the real
draft, message and thread IDs returned by Gmail.

Do not send mail. Do not overwrite an existing linked Gmail draft.
On uncertain failure, pause automatic retry and tell the user to inspect
Gmail Drafts rather than risk creating duplicates.

Add optional automatic drafting after writer runs: opening A, eligible
unlinked prospects only. Exclude rejected, excluded, already contacted,
replied, qualified, meeting and opted-out records. Conditional follow-ups
remain local for review, rather than being queued automatically.

Add Sync Gmail & analyze. Read only linked thread IDs. Require exactly
one matching result per requested thread. Draft-only and unreadable
threads must not become sends. Incoming replies require evidence after
an outgoing send. Flag automation/bounces; do not count them as qualified.
Preserve manual qualified/meeting/opt-out decisions and never downgrade
a known reply because an older sent message was returned.

Sync before an analyst run. Do not describe this as continuous monitoring.
Verify a real unsent draft and a read-only sync without contacting anyone.
```

**Expected result:** a draft really exists in Gmail with the chosen content. Clicking twice cannot create another. Syncing that unsent draft leaves live sent/reply counts at zero.

### Prompt 6: The filming layer

```text
Add a clearly labeled Demo results switch to Learning loop.
The example is 40 contacts, 10 replies and 5 qualified conversations.
Audience A: 20 contacts, 7 replies, 4 qualified conversations.
Audience B: 20 contacts, 3 replies, 1 qualified conversation.
Show the actual denominators and 35% / 15% reply rates.

Store only the display preference in browser localStorage.
Never insert these figures into data/state.json, Gmail, exported real
outcomes or model prompts. Keep live research and drafting functional.
Switching the toggle off must immediately show real saved results.
Make the sample analyst explanation explicitly illustrative too.
```

**Expected result:** the populated view can be used for a walkthrough; live mode stays truthful to the mailbox and saved records.

### Prompt 7: Verify and hand over

```text
Verify the finished app against Section 13 of the guide.
Run deterministic parser, persistence, cancellation and Gmail outcome tests
against a disposable data directory and a fake test-only model runner.
Never use fake outputs as a production fallback.

Then run one real buyer/research/writer example with public or authorized
inputs. With my authorization to create unsent drafts, create one Gmail
draft and verify its actual ID and content. Do not send it.

Check desktop and mobile layout, edits surviving navigation/reload,
clipboard copying, audience assignments and demo/live switching.
Distinguish code-tested behavior from provider-tested behavior.

Provide startup instructions, dependencies, known limitations and recovery
steps. Prepare a shareable source copy that excludes data/, runtime/,
credentials, private inputs, mailbox IDs and generated email contents.
Do not alter my working recording workspace while preparing the kit.
```

## 5. Skill one: Buyer Investigator

**The question:** What makes someone a plausible buyer for this particular offer?

Start with evidence from customers if you have it. Useful context includes what they bought, the problem they were trying to solve, who owned the decision, and what happened before they bought. If you do not have customers, say that. Astra should produce testable hypotheses rather than an invented customer history.

### Fill the business brief

| Dashboard field | Put this here | Example for the demonstration |
|---|---|---|
| Workspace name | A name you recognize | Cleanroom supply business |
| What you sell | Specific offer and practical limits | Reusable contamination-control floor matting |
| Where you sell | Geography you can serve | Ireland and United Kingdom |
| Industries to investigate | Established segments or hypotheses | Biopharmaceutical and medical-device manufacturing |
| Who owns the buying decision? | Roles to investigate, not assumed authority | Site facilities, quality, contamination control, procurement |
| Signals worth watching | Events that justify investigation | Facility expansion, commissioning, a site leadership change |
| Who should be excluded? | Poor fit and commercial boundaries | Offices without controlled production; outside the market |
| Customer patterns & sales context | Actual evidence, voice examples and unknowns | Targeting may already work; manual discovery takes too long |

### Copy-paste workflow prompt

```text
Act as my Buyer Investigator.
Read my saved business brief and the customer evidence I supplied.

Separate:
- established criteria supported by my evidence;
- plausible buyer hypotheses to test;
- missing information that could change the recommendation.

Identify relevant buyer roles, reasons to investigate, useful signals
and exclusions. Preserve my geography and offer constraints.
A weak reply rate alone does not prove the ICP is wrong.
Do not invent customers, results, decision authority or market facts.

Return a concise summary, buyer roles, signals, exclusions and open
questions. Save the output as the buyer profile for the research stage.
```

**Saved result in the app:** `profile` in `data/state.json` and `data/buyer-latest.json`.

**Review:** Is the offer specific? Are company fit and decision authority separate? Does the profile reflect your business rather than an imagined better-funded version of it?

## 6. Skill two: Prospect Researcher

**The question:** Which companies deserve attention, and what evidence supports that?

The current build researches company/site opportunities. It may suggest a role while leaving a person's name and email empty. Public facility announcements can help prioritize investigation, but an old announcement is not a current buying signal simply because an AI found it today.

### Copy-paste workflow prompt

```text
Act as my Prospect Researcher.
Read the saved business brief, buyer profile, exclusions, previous
prospects, decisions and current audience experiment.

For this run, use [saved source packet / live public web research].
Find company-level prospects in the selected market. Record:
company, site, sector, fit, signal, signal date, exact source URL,
evidence, why it fits, buyer role, unknowns and audience assignment.

Keep facts separate from inference. A strong company fit is not a
qualified opportunity. Do not invent a contact name or email.
Only add a named contact when you can verify the current site-level
role from a primary source and include that source.

For an active audience test, aim for three fitting sites per group.
Leave a prospect unassigned if neither definition is supported.
Preserve existing contacted records and their original assignments.
Flag ambiguous duplicates rather than merging different sites blindly.

Save the prospects and research notes for the writer.
```

### Importing evidence

Use **Prospect queue → Sources** and paste a JSON array. Replace all bracketed values before importing:

```json
[
  {
    "company": "[Company name]",
    "location": "[Specific site and country]",
    "sector": "[Industry]",
    "title": "[Source page title]",
    "date": "[YYYY-MM-DD, or empty string if unknown]",
    "url": "https://[exact-source-url]",
    "evidence": "[What the source actually establishes]",
    "signal": "[Reason this is worth investigating]"
  }
]
```

An import records when evidence entered the workspace. It does not automatically prove that the imported claim was independently verified. The reference endpoint accepts up to 50 sources per import.

**Saved result:** `prospects`, `researchNotes` and each source link; latest researcher output in `data/research-latest.json`. Live findings can be attached to prospect records without all being added to the original source library. The library count is therefore not the total count of sources ever consulted.

**Review:** open the original source, check its date, confirm the exact site, and read the unknowns. A 2025 expansion may support site fit while saying little about procurement today.

## 7. Skill three: Outreach Writer

**The question:** What is a relevant first message for this company, based on what we actually know?

Give the writer successful messages if you have them. In this demonstration there is no supplied corpus of won outreach threads. The app should not claim it has learned a proven voice from examples it never received.

### Copy-paste workflow prompt

```text
Act as my Outreach Writer.
Read the saved business brief, buyer profile and this prospect's evidence.
Use supplied approved writing examples if available; otherwise say that
no successful-message corpus was supplied.

Write a subject, two opening variants and one conditional follow-up.
Change only the opening angle between A and B. Keep the offer and ask
comparable. Keep each opening under 95 words and follow-up under 65.

Use a source-backed reason for reaching out. Do not imply we know each
other, attended an event together, have a certification or achieved a
result unless that evidence was supplied. Do not invent buyer names.
An unknown recipient stays unknown.

Skip replied, qualified, meeting, opted-out and rejected prospects.
Save editable drafts. Gmail drafting is a separate unsent operation;
never send or schedule an email from this writing task.
```

**Saved result:** subject, `angleA`, `angleB`, conditional follow-up, notes, approval state and edit timestamp. A typed recipient is preserved when regenerating the local draft.

### Use the studio

1. Choose the company and read its conversation brief.
2. Generate or review the message.
3. Edit and save. “Approve draft” records your local review; it does not send.
4. Copy the message, or click **Create Gmail draft**.
5. Review the draft in Gmail, add a verified recipient if needed, and send yourself when ready.

Once linked, the Gmail draft is the place for final edits. Editing the dashboard does not overwrite it. The current app intentionally does not create a replacement draft every time you regenerate locally.

During an audience experiment, use opening A for both groups. Outside that experiment, the two opening variants can support a separate messaging test.

## 8. Skill four: Sales Analyst

**The question:** What do the observed outcomes suggest we test next?

A reply is not automatically a qualified conversation. A polite rejection, an out-of-office message and a meeting request mean different things. The dashboard provides a starting signal; you still judge commercial relevance.

### Copy-paste workflow prompt

```text
Act as my Sales Analyst.
Read the real saved outcomes and current audience experiment.
If Gmail links exist, sync only those threads before analysis.
Do not read an unrelated inbox or use demo-mode figures.

Separate contacts reached, detected replies, qualified conversations
and meetings. Show denominators, not just percentages.
Compare audience groups separately from message openings.

Use zero when there are zero observations. A small, uneven or
observational batch is not proof that an ICP won.
Consider targeting, offer, timing, channel, execution and deliverability
as possible explanations. Propose one practical next test.

Save a summary, observations, nextTest and limitations.
Do not automatically rewrite the buyer profile. Ask the user to review
the recommendation and save any accepted change in the business brief.
```

**Saved result:** `analysis` and `data/analyst-latest.json`. Actual outcomes remain separate from the recommendation.

### What “learning” means here

You sync real activity. Astra interprets it and proposes a test. You accept, reject or adjust that proposal, then update the business brief for the next run. The current app does not train the model on your sales history, automatically change its weights, or silently adopt an analyst recommendation as a new ICP.

## 9. Audience A/B testing without confusing yourself

There are two different questions:

| Test | What changes | What stays as similar as practical |
|---|---|---|
| Audience test | Buyer group A versus group B | Offer, channel, opening, sending period and batch size |
| Message test | Opening A versus opening B | Buyer group, offer, channel, sending period and batch size |

The dashboard's audience-test path holds opening A constant. This helps avoid mistaking a copy difference for an audience difference. It does not magically make a small observational test a controlled experiment.

### Start an audience test

```text
I am unsure which buyer segment to prioritize for my saved offer.
Propose two distinct, plausible groups with clear inclusion criteria.
Explain why each could need the offer and what evidence is missing.
Use my actual geography and exclusions.

Keep this a test plan, not a claim that you found my perfect ICP.
Aim for three researchable companies per group as a first pilot.
Hold the opening, offer and channel constant. Save the plan before
researching prospects, then show the evidence and assignment per record.
```

For the cleanroom example, groups might be biopharmaceutical controlled-production sites and medical-device controlled-production sites. They are hypotheses. The researcher should not put a generic office or an unrelated laboratory into a group just to hit the target count.

### Read the comparison

The illustrative film view uses:

| Audience | Contacts | Replies | Reply rate | Qualified |
|---|---:|---:|---:|---:|
| A | 20 | 7 | 35% | 4 |
| B | 20 | 3 | 15% | 1 |

Reply rate = replies ÷ contacts reached. Here, the sample suggests investigating A further. It does not prove A is always better, nor that the tool achieved these results.

In the live app, draft creation is not contact. An unsent draft contributes zero to contacts reached. “Qualified” and “meeting” are user-reviewed outcomes; the Gmail sync does not invent them.

### Current test-management limit

The reference version supports one active audience plan in a workspace. Once there are Gmail links, it locks plan edits and new suggestions to preserve assignments. Creating a Gmail draft before setting up an audience plan also triggers this lock. Set up your audiences first if you want to use this feature.

For a later independent test, use a separate workspace/data directory and keep automatic Gmail drafting off until you have excluded people already contacted in the earlier test. Cross-workspace deduplication and a multi-experiment archive are future upgrades, not current controls.

## 10. Gmail: the exact handoff

```text
Saved message → create unsent draft → save Gmail IDs
→ you review/send in Gmail → sync linked thread → analyze outcomes
```

### What is stored

For each linked prospect, the app records the selected opening, audience, experiment ID, draft ID, message ID, thread ID, state and timestamp. It marks whether the draft was created without a recipient. That indicator is not a continuous read of edits you later make inside Gmail.

### Why the pending state matters

Imagine Gmail creates the draft but the response connection fails. Retrying blindly can create a duplicate. The app records the attempt before calling Gmail, and an uncertain response blocks automatic retries. Check Gmail Drafts before repairing that link. Do not delete the pending record and click again without checking.

### Automatic drafting

The checkbox creates opening A in Gmail after writer runs for eligible, unlinked saved drafts. It can include earlier saved drafts that are still eligible, not only text generated in that exact invocation. Existing Gmail links are skipped. Rejected, excluded, sent, replied, qualified, meeting and opted-out records are filtered out.

The clean distributed source starts with automatic Gmail drafting off. Enable it after checking one draft. The creator's filming workspace may have a different saved preference.

### What sync does

- It reads the linked conversations and the connected account identity.
- A sent state needs a real sent message, rather than a missing draft.
- A reply needs incoming evidence after an outgoing message.
- It treats unreadable threads as unavailable, not as successful contact.
- It asks the connector task to distinguish obvious automated replies and bounces; classification can still need review.
- It preserves qualified, meeting and opted-out decisions already made by the user.
- It never sends a follow-up.

Sync runs when you click **Sync Gmail & analyze**, or before a Sales Analyst run. It does not keep watching the inbox after you close the app. Threads that were never linked by this workspace are outside the sync scope.

### Connector setup prompt

```text
Check the Gmail connector for this local dashboard using the same
Codex CLI configuration the Node server uses. Start read-only.
After it succeeds, use the draft I select to create exactly one unsent
Gmail draft. Preserve its text and omit To if I have not supplied a
verified address. Do not send. Verify the returned Gmail identifiers.
Then sync that draft's thread and confirm it is not counted as sent.
```

## 11. How the saved context really works

The central idea is that **memory belongs to the workspace**. A new model call can start fresh because the application supplies relevant saved business data again.

### The sequence

1. You save the business brief.
2. Buyer Investigator reads it and produces a profile.
3. The server validates and saves the profile.
4. Prospect Researcher receives the profile plus the brief and evidence.
5. The server saves the researched companies and sources beside them.
6. Outreach Writer receives the saved context and selected company.
7. The server saves drafts; Gmail IDs are added when drafts are created.
8. Gmail sync adds actual outcomes; Sales Analyst receives those outcomes.
9. The analyst's recommendation is saved for your review.
10. You update the approved brief. Future runs receive that saved version.

### What is and is not replayed

| Stored item | Used how |
|---|---|
| `brief` | Included in later analysis inputs |
| `profile` | Included in research/writing context |
| `sources`, `prospects`, `decisions` | Included as research and selection context |
| `outcomes`, `experiment` | Included for analysis and test consistency |
| `drafts` | Persisted for editing, copying and Gmail creation |
| `gmail.links` | Used by the Gmail branch to identify relevant threads |
| `analysis` | Displayed for review; not automatically adopted as instructions |
| `runtime/` model files | Retained outputs for inspection; not all replayed into every prompt |
| Entire previous chats or hidden reasoning | Not the business memory mechanism |

The current `promptFor` function sends the brief, profile, sources, prospects, decisions, outcomes, experiment and selected prospect. It does **not** automatically include every stored draft or prior analyst paragraph. The shared-store schematic represents coordinated access, not unrestricted replay of everything into every model call.

### Verify memory yourself

```text
Show me which saved fields this run receives, without exposing private
mail contents. Update a harmless business-brief phrase, save it, reload
the app and run Buyer Investigator. Confirm the updated field appears
in its input. Show where the validated result is written. Explain which
saved fields are intentionally not included in the next prompt.
```

### Optional improvement: approve the next brief in one click

The reference version requires you to update the brief after reviewing an analyst recommendation. To add a deliberate acceptance step:

```text
Add a proposed-next-brief review to Sales Analyst. Keep the current brief
and the proposed changes side by side. Apply changes only when I click
Accept changes. Save the prior brief, the accepted diff, timestamp and
new profile revision. Then use the accepted brief in future runs.
Do not treat a recommendation or a Gmail reply as automatic approval.
Test accept, reject and unchanged-brief cases.
```

This is an extension prompt, not a claim that the filmed interface already has this button.

## 12. Turn the workflows into reusable Codex skills

In the filmed source, the four “skills” are named prompt routines in `engine.mjs`, launched by the server. They are not four separately installed `SKILL.md` packages. That is enough for the dashboard workflow; reusable Codex skill files are an optional packaging step.

A Codex skill is a folder containing `SKILL.md` instructions with a name and description, plus optional supporting files. Project-local skills can live under `.agents/skills`. This makes the playbook discoverable; it does not create storage, connector access or a schedule by itself. [Official skills documentation](https://learn.chatgpt.com/docs/build-skills)

### Packaging prompt

```text
Use the existing engine.mjs workflows to create four project-local Codex
skills using the installed skill-creator workflow:
- buyer-investigator
- prospect-researcher
- outreach-writer
- sales-analyst

Put each in .agents/skills/<name>/SKILL.md with valid name and description.
Define its trigger, inputs, method, output contract, evidence rules and
handoff. Keep the exact runtime prompts as references rather than
maintaining an unrelated second copy of business logic.

Tell each skill how to access this app's saved state through its existing
API or a deliberately implemented adapter. Do not edit the running
server's state.json directly, since that can conflict with server writes.

Distinguish a skill invoked in Codex from a dashboard button that calls
engine.mjs. Do not claim the dashboard automatically discovers and runs
new skill files unless you implement and test that routing.

Test activation and outputs with a small nonprivate fixture. Explain
how to invoke each skill and what access it requires.
```

### A reusable instruction template

```markdown
---
name: buyer-investigator
description: Build or refresh a buyer profile from the saved business brief and supplied customer evidence. Use for buyer criteria and ICP hypotheses, not sending outreach.
---

Read the saved business brief using the project's supported state adapter.
Separate evidence, hypotheses and unknowns.
Preserve geography, offer constraints and exclusions.
Return summary, buyers, signals, exclusions and questions.
Validate the output before saving through the app's state owner.
Report the saved output and the next handoff.
Never invent customer history or send messages.
```

This template needs the adapter described above before it can operate the dashboard state. The app source already has its own runtime prompts; the template is not a second automatic persistence system.

## 13. Technical map and acceptance checks

### Files

| File | Responsibility |
|---|---|
| `server.mjs` | Local HTTP routes, single active job, validation, saved state and stage order |
| `engine.mjs` | Four prompt routines, audience planner, payload validation and matching |
| `gmail.mjs` | Scoped Gmail draft/sync task, identifier checks and outcome merge rules |
| `seed.mjs` | Generic business brief and public-source examples |
| `public/index.html` | Page shell |
| `public/app.js` | Five views, controls, editing, polling and demo overlay |
| `public/style.css` | Dashboard visual design and responsive layout |
| `data/state.json` | Generated on startup; the real local business record |
| `data/*-latest.json` | Latest validated stage outputs |
| `runtime/` | Schema, raw results and Gmail task event transcripts |
| `tests/` | Deterministic checks with a test-only fake runner |

Do not share your working `data/` or `runtime/` folder casually. Gmail task events can contain provider responses. The distributed source deliberately excludes both folders.

### Routes in the reference source

| Route | Purpose |
|---|---|
| `GET /api/state` | Read workspace, job state and model |
| `GET /api/export` | Download real saved workspace |
| `POST /api/brief` | Save brief, clear stale profile/analysis and approvals |
| `POST /api/run` | Run buyer, research, writer, analyst, experiment or all |
| `POST /api/cancel` | Request cancellation |
| `POST /api/decision` | Review, shortlist or reject a prospect |
| `POST /api/draft` | Save local draft fields and approval |
| `POST /api/outcome` | Add an offline or reviewed outcome |
| `POST /api/sources` | Import source evidence |
| `POST /api/experiment` | Save audience criteria before the test is locked |
| `POST /api/gmail` | Create an unsent draft or sync and analyze |
| `POST /api/gmail-settings` | Set automatic draft preference |

The server accepts local requests, checks Host and Origin, requires JSON for changes, and serializes jobs. This is a local prototype, not a hosted multi-user CRM with account-level access control. A read-only CLI filesystem sandbox is not an independent guarantee that a connector cannot modify an external service; this Gmail branch is deliberately instructed and implemented around drafts and reads, with no send route.

### Verification checklist

- Save a business field, reload, and confirm it remains.
- Run a buyer profile and inspect the saved JSON.
- Research one source, open its URL, and confirm evidence/date/site.
- Make an invalid source import; no partial records should be committed.
- Edit a draft, switch views, reload, and confirm the edit remains.
- Cancel a model run; a new run cannot begin until the old process exits.
- Create one Gmail draft with no recipient; verify that it stays unaddressed.
- Repeat the creation action; it must not make another linked draft.
- Sync the unsent thread; contacted and replied counts stay zero.
- Test outcome merges with fixtures: qualification and opt-out survive sync.
- Reject missing, duplicate or partial thread-sync results.
- Confirm an audience-test contact cannot use opening B in recorded outcomes.
- Toggle demo results; exported real outcomes stay unchanged.
- Check mobile reading and horizontal table containment.

Run deterministic checks from the source folder:

```bash
npm test
```

Tests that use a fake runner verify the application's logic. They are not evidence that another user's Gmail connection or model account works. Complete that user's small real integration check separately.

## 14. Film the workflow clearly

### Suggested shot order

| Beat | Show |
|---|---|
| Opening proof | The real Gmail draft, cropped to the relevant message |
| Buyer Investigator | Your saved offer and market, then the buyer criteria |
| Prospect Researcher | The two audiences, one company and its original source |
| Outreach Writer | First message → Create Gmail draft; optional auto-draft checkbox |
| Sales Analyst | Demo/live switch, group comparison and next-test explanation |
| Closing sentence | The simple shared-context schematic |

Keep the demo label visible with illustrative results. A useful line over that shot is: “Here's what the comparison looks like once replies start coming in.” Cut back to the live workflow to show what actually runs.

### Closing line

> Each skill works like a specialist agent and saves its work, so the next skill, and the next run, can pick up where it left off.

If you prefer your original phrasing, replace “all the context” with “the relevant context.” It is both easier to explain and more accurate.

For the closing shot, hold the square schematic for roughly three seconds. The top row is the sequence; the arrows underneath show shared reading and saving; the lime block is the persistent workspace.

## 15. Troubleshooting

| What you see | Likely explanation | What to do |
|---|---|---|
| Local page will not open | Server stopped or wrong port | Start from the source folder; check terminal and chosen URL |
| Node not found | Node is missing or not on PATH | Ask Codex to locate/install an appropriate runtime |
| Model job fails immediately | CLI path, sign-in, model access or usage issue | Run the readiness check using the actual server environment |
| Research takes too long | Batch or tool calls are too large | Cancel, retain saved results, retry a smaller batch; stage timeout is five minutes |
| No named buyers | Current identity/site role could not be verified | Investigate the suggested role or supply a verified source |
| Same company appears twice | Different site or different source/location spelling | Compare evidence before merging; stable-ID matching is intentionally simple |
| Gmail works in chat but not the app | Different CLI tool/configuration context | Check the connector from the executable used by the server |
| Gmail attempt is uncertain | Remote action may have happened before response failed | Inspect Gmail Drafts first; no automatic retry |
| Gmail opens the wrong account | Browser uses another default Gmail account | Switch to the account connected to Codex |
| Edited message differs from Gmail | Linked remote drafts are not overwritten | Finish edits in Gmail |
| Nothing appears in reply tracking | Draft unsent, wrong thread or no linked incoming reply | Check the linked conversation and run sync; do not infer a reply |
| Group editing is locked | Gmail links already exist | Preserve the current test; use the later-test procedure in Section 9 |
| Sample numbers appear | Demo results is enabled | Turn it off for real analysis |
| Copy button fails in a file preview | Clipboard permissions or insecure/local file context | Open the dashboard on localhost or manually select and copy |

### Recovery prompt

```text
Diagnose the failing stage in this Prospecting Desk without resetting
my business data. Read the relevant source, current job error and only
the necessary local output. Keep private mail contents out of the report.

Check executable path, sign-in, connector availability, payload validation
and saved state as relevant. If a Gmail draft attempt is uncertain, do
not retry creation until the existing remote draft has been checked.
Fix the smallest cause, preserve existing IDs, and verify that stage.
```

## 16. Your first useful week

**First session:** complete the brief, review a buyer profile and investigate a small source-backed batch. If needed, define the two audiences before creating Gmail links.

**Next session:** verify the relevant people, review messages and create drafts. Send only when you are ready, in Gmail. Keep the test conditions comparable.

**After replies have had time to arrive:** sync, review reply quality, add qualification and read the next-test recommendation. Review actual message content before acting on a classification.

**Next batch:** change one deliberate variable. Update the saved brief if you accept a targeting change. Keep a record of why you changed it.

You do not need to automate every sales task at once. Start with the part that saves you real work: relevant research, a usable message and context you can reuse.

Love,  
Vibha

## Source notes

Implementation claims in this guide come from the accompanying local source and the checks described above, inspected on 7 September 2026. Official product behavior is referenced where used: [Codex skills](https://learn.chatgpt.com/docs/build-skills) and [non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode). Availability and sign-in must be checked in the recipient's account.
