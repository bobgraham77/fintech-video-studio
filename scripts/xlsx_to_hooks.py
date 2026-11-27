#!/usr/bin/env python3
"""Convert General Viral Hooks List.xlsx -> content/hooks.json"""
import json, re, sys
import openpyxl

SRC = sys.argv[1] if len(sys.argv) > 1 else '/Users/bob/Desktop/General Viral Hooks List.xlsx'
OUT = '/Users/bob/Desktop/Programmation/fintech-video-studio/content/hooks.json'

wb = openpyxl.load_workbook(SRC, read_only=True)

# canonical display names + order
ORDER = ['Storytelling', 'Educational', 'Comparision', 'Myth', 'Authority',
         'Day in the Life', 'Random', 'General']
DISPLAY = {'Comparision': 'Comparison'}

def clean_hook(h):
    if not h or not isinstance(h, str):
        return None
    h = h.strip().strip('"').strip()
    # drop rows that are link fragments / junk (no letters)
    if len(h) < 10 or not re.search(r'[a-zA-Z]{3,}', h):
        return None
    return h

def clean_link(l):
    if not l or not isinstance(l, str):
        return None
    l = l.strip().replace(' ', '')
    return l if l.startswith('http') else None

categories = []
for name in ORDER:
    ws = wb[name]
    rows = list(ws.iter_rows(values_only=True))
    seen, hooks = set(), []
    if name == 'General':
        # cols: video link | hook | type | views | likes
        for r in rows[1:]:
            h = clean_hook(r[1] if len(r) > 1 else None)
            if not h or h.lower() in seen:
                continue
            seen.add(h.lower())
            entry = {'t': h}
            typ = (r[2] or '').strip() if len(r) > 2 and r[2] else ''
            if typ:
                entry['type'] = typ
            link = clean_link(r[0])
            if link:
                entry['inspo'] = link
            hooks.append(entry)
    else:
        for r in rows[1:]:
            if not r:
                continue
            h = clean_hook(r[0])
            if not h or h.lower() in seen:
                continue
            seen.add(h.lower())
            entry = {'t': h}
            link = clean_link(r[1] if len(r) > 1 else None)
            if link:
                entry['inspo'] = link
            hooks.append(entry)
    categories.append({'name': DISPLAY.get(name, name), 'hooks': hooks})
    print(f"{name}: {len(hooks)} hooks")

total = sum(len(c['hooks']) for c in categories)
json.dump({'total': total, 'categories': categories},
          open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"TOTAL: {total} -> {OUT}")
