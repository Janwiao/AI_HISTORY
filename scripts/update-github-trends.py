"""Build a public AI Note snapshot from GitHub Search. Run from any directory."""
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import urlencode
import json
import re
import subprocess
import time

TARGET = Path(__file__).resolve().parents[1] / 'data/github-trends.json'
TOPICS = ('ai-agent', 'coding-agent', 'llm', 'image-generation', 'mcp')

def search(topic, count, qualifier=''):
    q = f'topic:{topic} archived:false fork:false {qualifier}'.strip()
    url = 'https://api.github.com/search/repositories?' + urlencode(
        dict(q=q, sort='stars', order='desc', per_page=count))
    req = ['curl', '-fsSL', '--max-time', '25', '-H', 'Accept: application/vnd.github+json']
    for delay in (0, 3):
        if delay:
            time.sleep(delay)
        res = subprocess.run([*req, url], capture_output=True, check=False)
        if res.returncode == 0:
            data = json.loads(res.stdout)
            if not data.get('incomplete_results') and data.get('items'):
                return data['items']
    raise RuntimeError(f'Incomplete GitHub results for {q}; previous snapshot preserved')

def main():
    now = datetime.now(timezone(timedelta(hours=8)))
    day = now.date().isoformat()
    old = json.loads(TARGET.read_text()) if TARGET.exists() else {'history': {}}
    if day in old['history']:
        print(f'{day} snapshot already present; no change')
        return
    since = (now.date() - timedelta(days=30)).isoformat()
    repos = {}
    for topic in TOPICS:
        for rows in (search(topic, 10), search(topic, 6, f'created:>={since} stars:>=20')):
            for r in rows:
                name = r['full_name']
                if not re.fullmatch(r'[\w.-]+/[\w.-]+', name, re.ASCII):
                    continue
                entry = repos.setdefault(r['id'], dict(id=r['id'], name=name,
                    description=(r.get('description') or '')[:180], stars=r['stargazers_count'],
                    created=r['created_at'][:10], language=r.get('language'), topics=[]))
                if topic not in entry['topics']:
                    entry['topics'].append(topic)
                entry['stars'] = r['stargazers_count']
    cutoff = (now.date() - timedelta(days=35)).isoformat()
    history = {d: stars for d, stars in old['history'].items() if d >= cutoff}
    history[day] = {str(id_): r['stars'] for id_, r in repos.items()}
    payload = dict(day=day, collected_at=now.isoformat(timespec='seconds'),
                   recent_since=since, repos=sorted(repos.values(), key=lambda r: r['name'].lower()),
                   history=history)
    tmp = TARGET.with_suffix('.json.tmp')
    tmp.write_text(json.dumps(payload, ensure_ascii=False, separators=(',', ':'))+'\n')
    tmp.replace(TARGET)
    print(f'{day} snapshot: {len(repos)} repositories across {len(TOPICS)} topics')

if __name__ == '__main__':
    main()
