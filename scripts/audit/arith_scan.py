#!/usr/bin/env python3
"""Arabic-aware arithmetic reader for manhaaji data files.

Handles: Arabic-Indic digits, decimal separator U+066B (٫), thousands U+066C (٬)
and plain spaces inside numbers, × ÷ − √ ≈, and < > comparisons.
Every expression wrapped in LRO/PDF marks (U+202D ... U+202C) is extracted and
checked by evaluating both sides of '=' (or the truth of a comparison).

Usage: python3 arith_scan.py <datafile.js> [more.js ...]
"""
import json, re, sys, math, html

AR = '٠١٢٣٤٥٦٧٨٩'
TR = str.maketrans(AR, '0123456789')
PURE = re.compile(r'^[0-9+\-*/().^√]+$')

def norm(s: str) -> str:
    s = s.translate(TR)
    s = s.replace('\u066b', '.')          # ٫ decimal separator
    s = s.replace('\u066c', '')           # ٬ thousands separator
    s = s.replace('\u060c', '')           # ، arabic comma
    s = s.replace('\u00a0', '').replace('\u202f', '')
    s = s.replace('×', '*').replace('÷', '/')
    s = s.replace('−', '-').replace('–', '-').replace('—', '-')
    s = s.replace('^', '**')
    s = re.sub(r'\s+', '', s)
    s = re.sub(r'(?<=[0-9.])و(?=[0-9.])', '+', s)
    return s

def ev(e: str):
    """Evaluate a normalised arithmetic string, or None if not pure arithmetic."""
    if not e or not PURE.match(e):
        return None
    if '√' in e:
        e = re.sub(r'√(\d+(?:\.\d+)?)', r'math.sqrt(\1)', e)
    try:
        return eval(e, {'__builtins__': {}, 'math': math}, {})
    except Exception:
        return None

def strings(o):
    if isinstance(o, str):
        yield o
    elif isinstance(o, dict):
        for v in o.values():
            yield from strings(v)
    elif isinstance(o, list):
        for v in o:
            yield from strings(v)

def load(path):
    src = open(path, encoding='utf-8').read()
    body = src.split('=', 1)[1].strip().rstrip(';')
    return json.loads(body)

def scan(path):
    data = load(path)
    stats = dict(expr=0, eq=0, eq_ok=0, eq_bad=0, eq_na=0, cmp=0, cmp_ok=0, cmp_bad=0,
                 cmp_na=0, fill=0, bad=[], cmp_bad_list=[])

    def check(raw, ctx):
        if '؟' in raw or raw.endswith('=') or raw.endswith('+') or raw.endswith('-'):
            stats['fill'] += 1
            return
        raw = raw.lstrip('=').strip()
        if '=' in raw:
            stats['eq'] += 1
            lhs, rhs = raw.split('=', 1)
            a, b = ev(norm(lhs)), ev(norm(rhs))
            if a is None or b is None:
                stats['eq_na'] += 1
                stats['na'].append((raw, ctx))
            elif abs(a - b) < 1e-9:
                stats['eq_ok'] += 1
            else:
                stats['eq_bad'] += 1
                stats['bad'].append((raw, a, b, ctx))
        else:
            stats['cmp'] += 1
            n = norm(raw)
            mm = re.search(r'(\d+(?:\.\d+)?)\s*([<>])\s*(\d+(?:\.\d+)?)', n)
            if not mm:
                stats['cmp_na'] += 1
                stats['na'].append((raw, ctx))
                return
            a, b = float(mm.group(1)), float(mm.group(3))
            mm = re.match(r'^.*?(\d+(?:\.\d+)?)\s*([<>])\s*(\d+(?:\.\d+)?)', n)
            if a is None or b is None:
                stats['cmp_na'] += 1
                stats['na'].append((raw, ctx))
            elif (a < b) if mm.group(2) == '<' else (a > b):
                stats['cmp_ok'] += 1
            else:
                stats['cmp_bad'] += 1
                stats['cmp_bad_list'].append((raw, a, b, ctx))

    stats['na'] = []
    for s in strings(data):
        s = html.unescape(s)
        for m in re.finditer('\u202d(.*?)\u202c', s, re.S):
            span = m.group(1)
            stats['expr'] += 1
            ctx = re.sub('<[^>]+>', ' ', s)[max(0, m.start() - 45): m.end() + 45]
            tail = s[m.end(): m.end() + 10]
            tm = re.match(r'\s*و\s*([0-9\u0660-\u0669]+)', tail)
            extra = ('+' + tm.group(1)) if tm else ''
            for raw in re.split(r'[.\u060c\u061b]\s*', span):
                raw = raw.strip(' .,\u060c\u061b')
                if not raw or not re.search(r'[=<>]', raw):
                    continue
                before = (len(stats['bad']), stats['eq_bad'])
                check(raw, ctx)
                if extra and stats['eq_bad'] > before[1] and '=' in raw:
                    # retry with the addend that sits outside the marks
                    stats['eq_bad'] = before[1]
                    stats['bad'].pop()
                    stats['eq'] -= 1
                    check(raw + extra, ctx)
    return stats

if __name__ == '__main__':
    for p in sys.argv[1:]:
        st = scan(p)
        print('==', p)
        print('  LRO expressions:', st['expr'])
        print('  "=" checked: %d  ok: %d  wrong: %d  not-evaluable: %d' % (st['eq'], st['eq_ok'], st['eq_bad'], st['eq_na']))
        print('  comparisons checked: %d  ok: %d  wrong: %d  not-evaluable: %d' % (st['cmp'], st['cmp_ok'], st['cmp_bad'], st['cmp_na']))
        print('  fill-in-the-blank (skipped):', st['fill'])
        for raw, a, b, ctx in st['bad'][:14]:
            print('    WRONG %r  lhs=%r rhs=%r  ctx=%r' % (raw, a, b, ctx))
        for raw, a, b, ctx in st['cmp_bad_list'][:14]:
            print('    WRONG-CMP %r  lhs=%r rhs=%r  ctx=%r' % (raw, a, b, ctx))
        for raw, ctx in st['na'][:6]:
            print('    NA %r  ctx=%r' % (raw, ctx))
