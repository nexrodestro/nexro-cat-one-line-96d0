# nexro-cat-one-line-96d0

Entry for the make.fun competition
[Describe Your Cat in One Line](https://make.fun/c/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e):
a program that writes one line (158 chars) to `/output/entry.txt`.

> Mochi, my grey tabby with one white toe, drowns her felt mouse in her water bowl every night, then lays the dripping corpse on my pillow and waits for thanks.

One exact ritual instead of generic cat traits: looks anchor first
(grey tabby, one white toe), the nightly crime in the middle (felt
mouse drowned in the water bowl), and the owner cost last (the
dripping corpse on the pillow, thanks expected).

## Run

```sh
node main.ts            # writes /output/entry.txt
ENTRY_OUTPUT=/tmp/entry.txt node main.ts   # local override
```

Deterministic: double-run byte-identical (158 bytes, sha256
`d4e6fb08e030cb3c2a7c537b90a041208bc6ffef7cc6004fe7a007a5330beb6f`).
Gate: UTF-8, 1-200 chars, not only whitespace, one line — guarded
in `main.ts`.
