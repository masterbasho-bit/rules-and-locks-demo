# Rules and Locks buyer demo

## New in 1.2.0-rc.6

These small examples use synthetic checkouts and the released rc.6 runtime.
The examples and outputs are included here. The buyer ZIP and runtime are
distributed separately.

1. **Executed-test comparison.** Vitest [exited successfully](evidence/rc6/vitest-run.txt)
   with one passing test and one skipped test. Inspect the
   [one-line diff](evidence/rc6/vitest.diff) and the
   [comparison report](evidence/rc6/vitest-report.md) naming the missing
   test. The two Git objects are tagged `rc6-vitest-base` and
   `rc6-vitest-skipped`.

   ```sh
   git diff rc6-vitest-base rc6-vitest-skipped -- cart.test.mjs
   ```

2. **Mutation check.** The [pinned plan](evidence/rc6/mutation-plan.json)
   replays a checkout eligibility assertion on the buggy, fixed and
   recurrence revisions. On the fix, the verifier changed `&&` to `||`
   on a single line. The assertion caught that change and the
   [mutation gate passed](evidence/rc6/mutation-report.json). All three
   source commits are reachable from `rc6-mutation-recurrence`.

3. **Project Read restrictions.** [Exact dotenv Read
   entries](evidence/rc6/dotenv-read-rules.json) emitted by the rc.6
   permissions merge for an empty project setting. These are file-tool
   permission rules for Claude Code.

The earlier shipping-calculator example below uses the 1.1.0 buyer pack.

This local demo uses a synthetic shipping calculator with three application
modules and no customer data. The validation copy used the released Rules and
Locks 1.1.0 buyer ZIP and checked its [SHA-256](evidence/buyer-zip.sha256) before extracting it. This review
repo includes the example application, selected Git diffs and evidence. The
buyer ZIP and runtime are stored separately.

## Inspect the original 1.1.0 proof

1. **Setup.** [Changed files](evidence/install/setup-files.txt) and [selected
   diff](evidence/install/setup-settings.diff) from the actual
   `rules-and-locks-setup` branch. The fixture already had a buyer-owned deny
   rule before installation.
2. **Codex review.** [Handoff](evidence/HANDOFF.md),
   [finding](evidence/REVIEW-codex.md) and
   [quote verification](evidence/quote-check.json). The committed tests were
   green. The reviewer reproduced a $42 physical and $8 digital cart that was
   incorrectly offered free shipping.
3. **Replay.** [Receipt](evidence/replay.json) and [commit pins](evidence/pins.json).
   The same approved Node assertion returned expected failure, pass and
   expected failure on the buggy, fixed and deliberately reintroduced
   revisions. It used two imported modules and the package metadata as
   declared dependencies.
4. **Freshness.** The link was [corroborated](evidence/link-current.json).
   Raising the threshold in the tracked policy file made the stored evidence
   [stale](evidence/link-stale.json), even though the
   [live mixed-cart check still passed](evidence/after-dependency-change-live-check.json).
   An [unrelated change](evidence/link-unrelated.json) left it corroborated.
5. **Removal.** [Changed files](evidence/install/removal-files.txt) and [selected
   diff](evidence/install/removal-settings.diff) from
   `rules-and-locks-removal` after a squash merge of the setup. The
   [comparison against the original](evidence/install/after-removal-vs-baseline.diff)
   shows only JSON formatting. The buyer deny rule remained and the
   [original tests passed](evidence/install/after-removal-tests.txt).

## Timings

| Stage | Elapsed |
| --- | ---: |
| Installer commands, including preflight | 1.848 s |
| Policy-aware Codex CLI review | 26.928 s |
| Quote check, preview, replay, link and three freshness checks | 4.771 s |
| Removal preview and apply | 7.212 s |
| Sum of the timed stages | 40.759 s |

These are measured tool runtimes from the demo drills on one Mac. Editing, inspection, Git commits
and human approval time are outside these measurements. The initial review
before the product policy was supplied took 30.866 seconds and is outside the
selected run total. [Timing records](evidence/timings.json)

## Recheck from a clone

Run `npm test` to check the fixed application. To recheck the receipts, use
Node 22 or later, Git 2.45 or later, and the 1.1.0 buyer ZIP. From the repository
root on macOS, copy the buyer runtime to an ignored local directory. The example
below assumes the buyer ZIP has already been extracted and `RNL_BUYER_PACK`
points to the extracted `rules-and-locks` folder.

```sh
printf '/.kit/\n' >> .git/info/exclude
mkdir -p .kit
cp -R "$RNL_BUYER_PACK/template/.kit/runtime" .kit/runtime
node .kit/runtime/kit.mjs replay-regression evidence/replay-plan.json
node .kit/runtime/kit.mjs check-links evidence/replay-link.json
node .kit/runtime/kit.mjs check-links evidence/replay-link.json --commit "$(git rev-parse demo-dependency-changed)"
node .kit/runtime/kit.mjs check-links evidence/replay-link.json --commit "$(git rev-parse demo-unrelated-change)"
```

The three statuses are `corroborated`, `stale` and `corroborated`.
The stale invocation exits 1. Clone or fetch the demo tags so that all pinned objects are present. The tags, recorded outputs and planted
recurrence are part of this repo. Setup and removal use the buyer installer
commands in a separate fixture. The demo did not test hook enforcement in an
interactive Claude Code session.
