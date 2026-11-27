"""Scan d'opportunites YouTube — repere les termes ou des petites
chaines rankent avec beaucoup de vues (demande > offre).

Usage:
  python3 scripts/yt_scan.py "terme 1" "terme 2" ...

Score: une etoile = video >30k vues sur une chaine <50k subs.
Lit YOUTUBE_API_KEY depuis .env.local (ou env).
"""

import json, urllib.request, urllib.parse, os, time, sys

KEY = os.environ.get('YOUTUBE_API_KEY')
if not KEY:
    env = open(os.path.join(os.path.dirname(__file__), '..', '.env.local')).read()
    KEY = [l.split('"')[1] for l in env.splitlines() if l.startswith('YOUTUBE_API_KEY')][0]

TERMS = sys.argv[1:]

def get(url):
    return json.load(urllib.request.urlopen(url))

for term in TERMS:
    q = urllib.parse.quote(term)
    s = get(f'https://www.googleapis.com/youtube/v3/search?part=snippet&q={q}&type=video&maxResults=10&order=viewCount&key={KEY}')
    ids = [i['id']['videoId'] for i in s['items']]
    chans = [i['snippet']['channelId'] for i in s['items']]
    vs = get(f"https://www.googleapis.com/youtube/v3/videos?part=statistics,snippet&id={','.join(ids)}&key={KEY}")['items']
    cs = get(f"https://www.googleapis.com/youtube/v3/channels?part=statistics&id={','.join(set(chans))}&key={KEY}")['items']
    subs = {c['id']: int(c['statistics'].get('subscriberCount', 0)) for c in cs}
    opp = 0; rows=[]
    for i, v in zip(s['items'], vs):
        views = int(v['statistics'].get('viewCount', 0))
        sub = subs.get(v['snippet']['channelId'], 0)
        date = v['snippet']['publishedAt'][:10]
        flag = '★' if views > 30000 and sub < 50000 else ''
        if flag: opp += 1
        rows.append(f"   {flag} {views:>9,} vues | {sub:>10,} subs | {date} | {i['snippet']['title'][:58]}")
    print(f"\n=== {term}  (opportunités: {opp}/10) ===")
    print('\n'.join(rows))
    time.sleep(0.2)
