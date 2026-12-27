# Fonts

Two subset Inter `.woff2` faces, loaded by [`./index.ts`](./index.ts) through
`next/font/local`, and the four Source Serif 4 faces of the headings
([`./source-serif.ts`](./source-serif.ts), see the last section). Both sit on
`<html>`, so every page has them. They are committed as real bytes (not LFS — see
[`.gitattributes`](./.gitattributes)) because `next build` reads them and the
production image builds hermetically under Nix.

## Why they are subset

The upstream variable TTFs are large, and `next/font` emits a
`<link rel=preload>` for _every_ `src` entry. On a cold visit the text therefore
painted in the fallback face for most of a second before swapping.

| Face         | Upstream `.ttf` | Subset `.woff2` |
| ------------ | --------------: | --------------: |
| Inter        |          854 KB |          239 KB |
| Inter Italic |          883 KB |          264 KB |

## Coverage

Latin-1, Latin Extended-A/B, combining marks, Vietnamese (`U+1EA0–1EF9` plus the
horned/barred letters — Quy Nhơn, Đà Nẵng and friends appear in copy), Greek,
punctuation, currency, letterlike, arrows, math operators, geometric shapes and
dingbats. Inter additionally carries Cyrillic (`U+0400–04FF`) for the Russian
text.

The ranges are not guesswork: **the analytics microfrontends are part of the
corpus.** Mounted in light DOM from `/mfe/analytics/`, they inherit these fonts
and set financial notation in Greek (`Δ`, `Σ`, `ρ`, `γ`) and mark rows with `✓` /
`★`, none of which appear anywhere in this repo's own sources. Scan EV-Estate/analytics
and the shipped bytes too, not just `app/`+`views/`, before narrowing anything:

```sh
python - <<'PY'
import glob, collections
c = collections.Counter()
for p in glob.glob('public/**/*', recursive=True) + glob.glob('{app,views,features,entities,shared,application}/**/*', recursive=True):
    try: t = open(p, encoding='utf-8').read()
    except Exception: continue
    c.update(ch for ch in t if ord(ch) > 0x7F)
print(''.join(sorted(c)))
PY
```

Inter keeps its `opsz` axis: browsers apply `font-optical-sizing: auto` by
default. `ℹ` is absent from Inter upstream but only ever goes to `console.log`.

## Regenerating

Upstream sources are the Google Fonts releases of
[Inter](https://github.com/googlefonts/inter/releases). Drop the two variable
TTFs in this folder, then:

```sh
pip install fonttools brotli

BASE='U+0000-00FF,U+0100-024F,U+0259,U+02B0-02FF,U+0300-036F,U+0370-03FF,U+1EA0-1EF9,U+2000-206F,U+2070-209F,U+20A0-20C0,U+2100-214F,U+2190-21FF,U+2200-22FF,U+25A0-25FF,U+2600-27BF,U+FEFF,U+FFFD'
FEAT='kern,liga,clig,calt,ccmp,locl,mark,mkmk,rlig,frac,numr,dnom,sups,subs,tnum,onum,lnum,pnum,case,salt,ss01,ss02,ss03'
sub() { python -m fontTools.subset "$1" --output-file="$2" --flavor=woff2 \
  --unicodes="$3" --layout-features="$FEAT" --name-IDs='*' --name-legacy \
  --notdef-outline --recalc-bounds --drop-tables+=DSIG; }

sub 'Inter-VariableFont_opsz,wght.ttf'        Inter-Variable.woff2        "$BASE,U+0400-04FF"
sub 'Inter-Italic-VariableFont_opsz,wght.ttf' Inter-Italic-Variable.woff2 "$BASE,U+0400-04FF"

rm -f *VariableFont*.ttf
```

Measure before you widen `BASE`, and drop anything that only ever appears in source comments (the
box-drawing rules, for one).

## Static cuts for the OG cards

`scripts/build-og.tsx` reads the TTFs in `scripts/og-fonts/`: satori takes
neither variable fonts nor woff2. Each is the `wght=400`, default `opsz`
instance of a `.woff2` here, subset to Latin and Vietnamese (plus Cyrillic for
Inter; `SourceSerif4-Regular-Cyrillic.ttf` carries it for the serif). Commands,
run in the `frontend/` folder with fonttools 4.69.1 and brotli 1.2.1:

```sh
LATIN='U+0000-024F,U+0300-036F,U+1EA0-1EF9,U+2000-206F,U+20A0-20C0,U+2100-214F,U+2190-21FF'
cut() { # source.woff2 output.ttf unicodes [axis=value...]
  fonttools varLib.instancer "application/styles/fonts/$1" wght=400 "${@:4}" -o cut.ttf
  pyftsubset cut.ttf --unicodes="$3" --no-hinting \
    --layout-features=kern,liga,ccmp,locl,mark,mkmk,lnum \
    --output-file="scripts/og-fonts/$2" && rm cut.ttf
}
cut Inter-Variable.woff2 Inter-Regular.ttf "$LATIN,U+0400-04FF" opsz=14
cut SourceSerif4-Variable.woff2 SourceSerif4-Regular.ttf "$LATIN" opsz=20
cut SourceSerif4-Cyrillic.woff2 SourceSerif4-Regular-Cyrillic.ttf 'U+0400-04FF' opsz=20
```

## Source Serif 4 (headings)

The upstream variable fonts are from
[google/fonts `ofl/sourceserif4`](https://github.com/google/fonts/tree/main/ofl/sourceserif4).
The roman has `wght` narrowed to 300–500, the italic is pinned at 300, and both
keep their `opsz` axis.

| File | Size | Coverage | Loaded |
| --- | --- | --- | --- |
| `SourceSerif4-Variable.woff2` | 170 KB | Latin and Vietnamese | preloaded |
| `SourceSerif4-Italic-Light.woff2` | 81 KB | Latin and Vietnamese | preloaded |
| `SourceSerif4-Cyrillic.woff2` | 96 KB | U+0400–04FF | on first Cyrillic text |
| `SourceSerif4-Italic-Light-Cyrillic.woff2` | 42 KB | U+0400–04FF | on first Cyrillic text |

"Latin" here is Latin-1, Latin Extended-A/B, combining marks, general
punctuation, currency signs, letterlike symbols, arrows, math operators and the
Greek letters of financial notation (Δ Σ γ μ ρ σ), as far as upstream has them.

Cyrillic is split off because one roman file with everything is 246 KB, and a
Latin-script visit would pay 96 KB for letters that it does not show.
[`./source-serif-cyrillic.css`](./source-serif-cyrillic.css) declares the
Cyrillic faces with a `unicode-range`.

Commands, run in a folder that holds the two upstream TTFs, with fonttools
4.69.1 and brotli 1.2.1:

```sh
python -m fontTools.varLib.instancer 'SourceSerif4[opsz,wght].ttf' wght=300:500 -o r.ttf
python -m fontTools.varLib.instancer 'SourceSerif4-Italic[opsz,wght].ttf' wght=300:300 -o i.ttf
FEAT='kern,liga,clig,calt,ccmp,locl,mark,mkmk,rlig,case,lnum,pnum'
LATIN='U+0000-00FF,U+0100-024F,U+0259,U+02B0-02FF,U+0300-036F,U+0394,U+03A3,U+03B3,U+03BC,U+03C1,U+03C3,U+1EA0-1EF9,U+2000-206F,U+2070-209F,U+20A0-20C0,U+2100-214F,U+2190-21FF,U+2200-22FF,U+25A0-25FF,U+2600-27BF,U+FEFF,U+FFFD'
CYR='U+0400-04FF'
sub() { python -m fontTools.subset "$1" --output-file="$2" --flavor=woff2 \
  --unicodes="$3" --layout-features="$FEAT" --name-IDs='*' --name-legacy \
  --notdef-outline --recalc-bounds --drop-tables+=DSIG; }
sub r.ttf SourceSerif4-Variable.woff2 "$LATIN"
sub r.ttf SourceSerif4-Cyrillic.woff2 "$CYR"
sub i.ttf SourceSerif4-Italic-Light.woff2 "$LATIN"
sub i.ttf SourceSerif4-Italic-Light-Cyrillic.woff2 "$CYR"
```
