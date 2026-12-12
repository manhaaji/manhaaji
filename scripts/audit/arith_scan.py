#!/usr/bin/env python3
"""Arabic-aware arithmetic reader + sign inventory for manhaaji data files.

Three jobs, all on the data file (the data is the reference; the render is only
the shape):

  1) EQUATIONS    every "a = b" is evaluated on both sides, including chains
                  ("(24 + 6) + 17 = 30 + 17 = 47").
  2) COMPARISONS  every "a < b" / "a > b", including chains ("١٢ < ١٦ < ٣٦"),
                  roots (√ ∛), fractions ("2/18 < 3/18"), negative numbers
                  ("-9 < 2") and sums on either side ("3 + 7 > 7"), AND
                  comparisons stored in BLOCK FIELDS
                  ({"t":"compare","left":7,"right":6,"sym":">"}), so a sign
                  that lives in a field is never invisible to the audit.
  3) INVENTORY    count of < > = + − × ÷ √ per block type (t), from text and
                  from symbol fields, so a report can say which block type
                  carries the sign.

Reader handles: Arabic-Indic digits, ٫ decimal separator, ٬ thousands
separator, thousands groups separated by spaces (١٤ ١٠٨), √ ∛, × ÷ −, ≤ ≥, and
strips LRO/PDF marks and HTML tags before reading.

A side carrying a variable (4x, 2ⁿ, x, س) is reported NOT-EVALUABLE, never
WRONG: the tool does not solve algebra, and an alarm it cannot prove is noise.

Usage:
    python3 arith_scan.py <datafile.js> [more.js ...]
    python3 arith_scan.py --inventory-only <datafile.js> ...

Exit status: 1 if anything evaluated wrong, else 0.
"""
import json
import html
import math
import re
import sys
import warnings
from collections import Counter, defaultdict

AR = '٠١٢٣٤٥٦٧٨٩'
TR = str.maketrans(AR, '0123456789')
BIDI = '\u200e\u200f\u202a\u202b\u202c\u202d\u202e\u2066\u2067\u2068\u2069'
TAGS = re.compile(r'<[^>]+>')
SYMBOL_FIELDS = ('sym', 'op', 'sign', 'operator', 'rel')
SIDE_FIELDS = (('left', 'right'), ('a', 'b'), ('x', 'y'), ('l', 'r'),
               ('first', 'second'), ('lhs', 'rhs'), ('n1', 'n2'))
RELS = '<>=≤≥'
CMP_OPS = '<>≤≥'
INV_CHARS = ('<', '>', '=', '+', '−', '×', '÷', '√', '≤', '≥')
NUM = r'(?:\d{1,3}(?: \d{3})+|\d+(?:\.\d+)?)'
OPERAND = (r'(?<![\w.])[-]?(?:[√∛]\s*)?' + NUM +
           r'(?:\s*/\s*(?:[√∛]\s*)?' + NUM + r')*')
EXPR = OPERAND + r'(?:\s*[+\-*/]\s*' + OPERAND + r')*'
CMP_CHAIN_RE = re.compile(r'(' + EXPR + r'(?:\s*[' + CMP_OPS + r']\s*' + EXPR + r')+)')
CMP_SPLIT_RE = re.compile(r'\s*([' + CMP_OPS + r'])\s*')
BLANKS = ('؟', '□', '⬜', '_')
VAR_RE = re.compile(r'(?<![\w.])[A-Za-zء-ي]\s*$')


# ---------------------------------------------------------------- reading ----

def clean(s: str) -> str:
    """Strip tags, unescape entities, drop bidi marks, unify digits/operators."""
    s = TAGS.sub(' ', s)
    s = html.unescape(s)
    for ch in BIDI:
        s = s.replace(ch, '')
    s = s.translate(TR)
    s = s.replace('\u066b', '.').replace('\u066c', '')
    s = s.replace('\u00a0', ' ').replace('\u202f', ' ')
    s = s.replace('×', '*').replace('÷', '/')
    s = s.replace('−', '-').replace('–', '-').replace('—', '-')
    return s


def to_python(e: str) -> str:
    """Normalise one arithmetic side into a python expression."""
    e = e.replace(' ', '')
    e = re.sub(r'√(\d+(?:\.\d+)?)', r'math.sqrt(\1)', e)
    e = re.sub(r'∛(\d+(?:\.\d+)?)', r'((\1)**(1/3))', e)
    return e


def ev(e: str):
    """Evaluate one arithmetic side, or None when it is not pure arithmetic."""
    if not e:
        return None
    if not re.match(r'^[\d+\-*/().√∛\s]+$', e):
        return None
    with warnings.catch_warnings():
        warnings.simplefilter('ignore')
        try:
            return eval(to_python(e), {'__builtins__': {}, 'math': math}, {})
        except Exception:
            return None


def num_of(v):
    """Read a numeric value out of a field (int, float, Arabic-digit string)."""
    if isinstance(v, bool):
        return None
    if isinstance(v, (int, float)):
        return float(v)
    if isinstance(v, str):
        s = clean(v).strip()
        if not s:
            return None
        try:
            return float(s.replace(' ', ''))
        except ValueError:
            return None
    return None


def holds(a: float, op: str, b: float) -> bool:
    return {'<': a < b, '>': a > b, '≤': a <= b, '≥': a >= b, '=': a == b}[op]


# ---------------------------------------------------------------- tokens -----

def tokens(s):
    """Split cleaned text into (kind, text, glued) tokens.

    kind: num | op | par | rel | word. glued means no space before the token,
    which is how a variable is spotted: "4x" is glued, "٩ حيوانات" is not.
    """
    out, i, n = [], 0, len(s)
    glued = False
    while i < n:
        c = s[i]
        if c.isspace():
            glued = False
            i += 1
            continue
        if c in '√∛':
            j = i + 1
            while j < n and s[j].isspace():
                j += 1
            m = re.compile(NUM).match(s, j)
            if m:
                out.append(('num', c + m.group(0), glued))
                i = m.end()
                glued = False
                continue
            out.append(('word', c, glued))
            i += 1
            glued = False
            continue
        if c.isdigit():
            m = re.compile(NUM).match(s, i)
            if m:
                out.append(('num', m.group(0), glued))
                i = m.end()
                glued = False
                continue
            out.append(('word', c, glued))
            i += 1
            glued = False
            continue
        if c in '+-*/':
            out.append(('op', c, glued))
            i += 1
            glued = False
            continue
        if c in '()':
            out.append(('par', c, glued))
            i += 1
            glued = False
            continue
        if c in RELS:
            out.append(('rel', c, glued))
            i += 1
            glued = False
            continue
        j = i
        while (j < n and not s[j].isspace() and s[j] not in '+-*/()' + RELS + '√∛'
               and not s[j].isdigit()):
            j += 1
        if j == i:
            j = i + 1
        out.append(('word', s[i:j], glued))
        glued = True
        i = j
    return out


def segments(s):
    """Split tokens on relation symbols. Returns (segments, rels)."""
    segs, rels, cur = [], [], []
    for kind, txt, glued in tokens(s):
        if kind == 'rel':
            segs.append(cur)
            rels.append(txt)
            cur = []
        else:
            cur.append((kind, txt, glued))
    segs.append(cur)
    return segs, rels


def eval_segment(seg):
    """-> (status, value, trailing_word) with status in value|na|fill.

    A blank marker (؟ □ _) makes the side a fill-in. A trailing word is prose
    after a complete expression ("٩ حيوانات"). A word glued to a number, or a
    lone letter, is a variable, so the side is algebra and NOT evaluated.
    """
    if any(k == 'word' and t in BLANKS for k, t, _ in seg):
        return 'fill', None, False
    seg = list(seg)
    trailing = False
    while seg and seg[-1][0] == 'word':
        kind, txt, glued = seg[-1]
        if glued or (len(txt) == 1 and txt.isalpha()):
            return 'na', None, True
        seg = seg[:-1]
        trailing = True
    if not seg:
        return 'fill', None, trailing
    if any(k == 'word' for k, _, _ in seg):
        i = 0
        while i < len(seg) and seg[i][0] == 'word':
            i += 1
        rest = seg[i:]
        if rest and any(k in ('op', 'par') for k, _, _ in rest) and \
                not any(k == 'word' for k, _, _ in rest):
            seg = rest
        else:
            return 'na', None, trailing
    if seg[-1][0] == 'op' or seg[0][0] == 'op':
        return 'fill', None, trailing
    v = ev(''.join(t for _, t, _ in seg))
    return ('value', v, trailing) if v is not None else ('na', None, trailing)


# ---------------------------------------------------------------- walking ----

def load(path):
    src = open(path, encoding='utf-8').read()
    body = src.split('=', 1)[1].strip().rstrip(';')
    return json.loads(body)


def walk(o, btype=''):
    """Yield (block_type, string) for every string in the tree."""
    if isinstance(o, dict):
        t = o.get('t', btype)
        for v in o.values():
            yield from walk(v, t)
    elif isinstance(o, list):
        for v in o:
            yield from walk(v, btype)
    elif isinstance(o, str):
        yield btype, o


def walk_dicts(o, btype=''):
    """Yield (block_type, dict) for every dict in the tree."""
    if isinstance(o, dict):
        t = o.get('t', btype)
        yield t, o
        for v in o.values():
            yield from walk_dicts(v, t)
    elif isinstance(o, list):
        for v in o:
            yield from walk_dicts(v, btype)


def ctx_of(s, start, end, pad=45):
    return s[max(0, start - pad): end + pad].replace('\n', ' ')


# ------------------------------------------------------------------ scan -----

def scan(path):
    data = load(path)
    st = dict(eq=0, eq_ok=0, eq_bad=0, eq_na=0, fill=0, bad=[], na=[],
              cmp=0, cmp_ok=0, cmp_bad=0, cmp_na=0, cmp_bad_list=[], cmp_na_list=[],
              fcmp=0, fcmp_ok=0, fcmp_bad=0, fcmp_bad_list=[],
              cmp_blocks=0, cmp_blocks_nosign=0, cmp_blocks_nosign_list=[],
              inv=Counter(), inv_by_type=defaultdict(Counter), inv_fields=Counter())

    for btype, raw in walk(data):
        s = clean(raw)
        if 'http' in s or 'www.' in s:
            continue  # links are not content

        for ch in INV_CHARS:
            n = s.count(ch)
            if n:
                st['inv'][ch] += n
                st['inv_by_type'][btype][ch] += n

        # equations, with chains and parentheses
        segs, rels = segments(s)
        for i, op in enumerate(rels):
            if op != '=':
                continue
            ls, a, lt = eval_segment(segs[i])
            rs, b, rt = eval_segment(segs[i + 1])
            if 'fill' in (ls, rs):
                st['fill'] += 1
                continue
            if 'na' in (ls, rs) or (lt and rt):
                # a unit statement ("1 سم = 10 مم") is not a wrong sum
                st['eq_na'] += 1
                st['na'].append((' = '.join(
                    [' '.join(t for _, t, _ in segs[i]),
                     ' '.join(t for _, t, _ in segs[i + 1])]), s[:140]))
                continue
            st['eq'] += 1
            if abs(a - b) < 1e-9:
                st['eq_ok'] += 1
            else:
                st['eq_bad'] += 1
                st['bad'].append(('%r = %r' % (a, b), a, b, s[:140]))

        # comparisons in text, including chains, roots, fractions, negatives
        for m in CMP_CHAIN_RE.finditer(s):
            chain = m.group(1)
            parts = CMP_SPLIT_RE.split(chain)
            vals = [ev(p) for p in parts[0::2]]
            ops = parts[1::2]
            if any(v is None for v in vals):
                st['cmp_na'] += 1
                st['cmp_na_list'].append((chain, ctx_of(s, m.start(), m.end())))
                continue
            for k, op in enumerate(ops):
                st['cmp'] += 1
                if holds(vals[k], op, vals[k + 1]):
                    st['cmp_ok'] += 1
                else:
                    st['cmp_bad'] += 1
                    st['cmp_bad_list'].append(
                        (chain, vals[k], op, vals[k + 1], ctx_of(s, m.start(), m.end())))

    # comparisons held in block fields (compare.sym and friends)
    for btype, d in walk_dicts(data):
        is_cmp_block = d.get('t') == 'compare'
        if is_cmp_block:
            st['cmp_blocks'] += 1
        sym = None
        for k in SYMBOL_FIELDS:
            v = d.get(k)
            if isinstance(v, str) and v.strip() in ('<', '>', '=', '≤', '≥'):
                sym = v.strip()
                st['inv_fields'][sym] += 1
                st['inv_by_type'][btype][sym] += 1
                break
        if sym is None:
            if is_cmp_block:
                st['cmp_blocks_nosign'] += 1
                st['cmp_blocks_nosign_list'].append(json.dumps(d, ensure_ascii=False)[:160])
            continue
        sides = None
        for k1, k2 in SIDE_FIELDS:
            if k1 in d and k2 in d:
                a, b = num_of(d[k1]), num_of(d[k2])
                if a is not None and b is not None:
                    sides = (a, b, k1, k2)
                    break
        if sides is None:
            continue
        a, b, k1, k2 = sides
        st['fcmp'] += 1
        if holds(a, sym, b):
            st['fcmp_ok'] += 1
        else:
            st['fcmp_bad'] += 1
            st['fcmp_bad_list'].append((sym, k1, a, k2, b, btype,
                                        json.dumps(d, ensure_ascii=False)[:160]))
    return st


def report(path, st, inventory_only=False):
    print('==', path)
    if not inventory_only:
        print('  EQUATIONS   checked: %d  ok: %d  wrong: %d  not-evaluable: %d  fill-in: %d'
              % (st['eq'], st['eq_ok'], st['eq_bad'], st['eq_na'], st['fill']))
        print('  COMPARISONS text    checked: %d  ok: %d  wrong: %d  not-evaluable: %d'
              % (st['cmp'], st['cmp_ok'], st['cmp_bad'], st['cmp_na']))
        print('  COMPARISONS fields  checked: %d  ok: %d  wrong: %d   (compare blocks: %d, without a sign: %d)'
              % (st['fcmp'], st['fcmp_ok'], st['fcmp_bad'], st['cmp_blocks'], st['cmp_blocks_nosign']))
        for raw, a, b, c in st['bad'][:14]:
            print('    WRONG-EQ  %r  lhs=%r rhs=%r  ctx=%r' % (raw, a, b, c))
        for chain, a, op, b, c in st['cmp_bad_list'][:14]:
            print('    WRONG-CMP %r  %r %s %r  ctx=%r' % (chain, a, op, b, c))
        for sym, k1, a, k2, b, bt, raw in st['fcmp_bad_list'][:14]:
            print('    WRONG-FIELD %s %s=%r %s=%r  [%s] %s' % (sym, k1, a, k2, b, bt, raw))
        for raw, c in st['na'][:4]:
            print('    NA-EQ     %r  ctx=%r' % (raw, c))
        for raw, c in st['cmp_na_list'][:4]:
            print('    NA-CMP    %r  ctx=%r' % (raw, c))
        for raw in st['cmp_blocks_nosign_list'][:4]:
            print('    NO-SIGN compare block (printed page decides): %s' % raw)
    total = sum(st['inv'].values())
    print('  SIGN INVENTORY  text: %d  fields: %d' % (total, sum(st['inv_fields'].values())))
    if total or st['inv_fields']:
        print('    %-14s %s' % ('all text', '  '.join('%s=%d' % (k, v) for k, v in st['inv'].most_common())))
        if st['inv_fields']:
            print('    %-14s %s' % ('all fields',
                                    '  '.join('%s=%d' % (k, v) for k, v in st['inv_fields'].most_common())))
        for bt, c in sorted(st['inv_by_type'].items(), key=lambda kv: -sum(kv[1].values())):
            print('    %-14s %s' % (bt or '(no block)', '  '.join('%s=%d' % (k, v) for k, v in c.most_common())))


def main(argv):
    inventory_only = '--inventory-only' in argv
    paths = [a for a in argv if not a.startswith('-')]
    if not paths:
        print(__doc__)
        return 2
    bad = 0
    for p in paths:
        st = scan(p)
        report(p, st, inventory_only)
        bad += st['eq_bad'] + st['cmp_bad'] + st['fcmp_bad']
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
