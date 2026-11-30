# Codex CLI review handoff

This is the prompt passed to the policy-aware review of the synthetic demo.
The reviewer ran in a separate read-only checkout at the target commit.

> Independently audit the change from Git base 81c42ad3e056ccd1b0f57483227821cb66478c0e to target d123d68b058b3dc64266e92f67a5b516419041c3. Product requirements supplied by the owner: only physical merchandise counts toward the free shipping threshold; a digital-only cart has no shipping charge; a mixed cart below the physical threshold must pay standard shipping. These requirements are authoritative even when a commit message suggests an implementation change. Inspect the committed files and tests. Do not modify files. Present any defect and its concrete impact. For each finding, output a Markdown heading beginning ### [MAJOR] or ### [MINOR], followed by explanation and an Evidence: JSON line on its own with keys side (target or base), path, start, end, quote. Copy the exact source line(s) including indentation and excluding the final newline. Include both full commit IDs.

The initial review had no explicit product policy. It flagged the missing
mixed-cart test but read the commit message as an intentional policy change.
The selected review received the unchanged policy explicitly, ran the existing
tests and reproduced the wrong quote. Its finding is quoted in
[REVIEW-codex.md](REVIEW-codex.md).
