# Doppio poster — make.fun entry

Bounty: **Make a Doppio poster, post it on X, win $2**
Slug: `u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401`
Prize: $2 USDC, 1 place. Winner = the post with the most engagement
(likes + reposts + quotes) read once after the deadline.
Deadline: **Senin 30 Nov 2026 00:00 WIB** (2026-11-29T17:00:00Z).
Opens: Sabtu 28 Nov 2026 00:00 WIB (2026-11-27T17:00:00Z).
Entry fee: **FREE** (entryFeeUsd null, "0.00"). Participants at discovery: 0.

## The poster

`poster.png` (1600×900) — original poster made by the agent with
`build_poster.py` (Pillow + Outfit font). It shows the official Doppio logo
unaltered (geometry copied verbatim from the brief's SVG, Outfit 700, colours
#3B2C56 / #F0664A / #F4A47E, verified pixel-by-pixel) and a 3-beat story:

1. Everyone talks — nobody remembers a word.
2. Doppio listens — transcribes & summarises in 60+ languages, even
   Bangla + English mid-sentence. No bot joins.
3. Meeting ends — summary + action items right away, speaker labels,
   Ask Doppio.

Only facts from the brief are used: AI note taker for meetings, classes and
calls; audio is never kept; free 2 hours a month, no card.

## The post (X)

The user posts from their own phone, from public account @muhammad_nurud,
as a **NEW post (bukan reply, bukan quote-post)** with the poster attached.
There is NO sponsor post to quote or link in this bounty — the rules only
require the caption and a play code in the post's own text.

Post text (copy exactly — caption wajib + play code):

> Your meetings, remembered. I made this poster for Doppio — the AI note
> taker for meetings, classes & calls.
>
> AI note taker in 60+ languages. No bot joins. Try free:
> heydoppio.com/?ref=makefun @heydoppio
>
> makefun-guppy-velvet-yarn

Rules that must hold, or the gate refuses the entry:
- Post at/after the opening (28 Nov 00:00 WIB) and before the deadline
  (30 Nov 00:00 WIB). A post before the opening is no entry.
- From a public account; keep the post up and the account public until
  the results are out.
- The post itself carries the picture (uploaded to it) and the caption
  above, verbatim, plus one of the account's make.fun play codes.
- No bought likes, bots or engagement pods.

## The program

`main.ts` (Node 22, stdlib only) copies `POST.json` to `/output/POST.json`.
That is all it does — the house reads the post's counts from X itself.
`POST.json` holds `{"url": "https://x.com/<handle>/status/<id>"}` and is
filled in with the real post URL after the user posts. Test locally:

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Submit (after the X link arrives)

1. `cd` into this repo and run the kit CLI init (only after the opening):
   `node <kit>/cli/makefun.mjs init --competition <slug>`
   (anchor commit; build every later commit on it).
2. Put the real post URL in `POST.json` and commit.
3. Bundle + pre-submit check with the kit CLI, then submit with the
   keypair flag only:
   `... submit --competition <slug> --repo-url <url> --commit <sha>
   --keypair ~/workspace/makefun/gta6-meme-x-01/makefun-keypair.json`
   (never read/print the keypair file).
4. Verify the play code at submit time via the play-code route
   (`GET /api/competitions/<slug>/play-code`).

## Status

SIAP — menunggu link postingan X user. Belum submit (tidak ada submission id).
See `RESUME.md` for the full handover.
