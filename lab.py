"""First events · local analysis of the bundled research snapshot."""
import csv
from functools import lru_cache
from pathlib import Path
ROOT = Path(__file__).resolve().parent
with (ROOT / 'data/pbc.csv').open() as f:
    PBC = [{k: v if k=='group' else float(v) for k,v in r.items()} for r in csv.DictReader(f)]

def events(group,year,masked,tolerance,minimum):
    rows = []
    for r in PBC:
        if r['group']!=group or r['masked']!=masked:
            continue
        gap = (r['scenario']-r['aj'])*100
        flag = ('Sparse' if r['risk']<minimum else
                'Review' if gap>=tolerance else 'Below margin')
        rows.append(dict(r,gap_pp=gap,flag=flag))
    rows.sort(key=lambda r:r['year'])
    crossings = [int(r['year']) for r in rows if r['flag']=='Review' and r['year']<=year]
    return dict(rows=rows,current=rows[year-1],first=crossings[0] if crossings else None,
                source='survival 3.8-6, pbc. Aggregate first-event sensitivity estimates only.')


OPTIONS = {
    "events": {
        "group": [
            "all",
            "trial"
        ],
        "year": [
            8,
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            9,
            10
        ],
        "masked": [
            100,
            75,
            50,
            25,
            0
        ],
        "tolerance": [
            1,
            0.5,
            2,
            3
        ],
        "minimum": [
            50,
            25,
            100
        ]
    }
}
RUNNERS = {"events": events}

@lru_cache(maxsize=24)
def run(project,query=()):
    opts = OPTIONS[project]
    if len(dict(query))!=len(query) or set(dict(query))-set(opts):
        raise ValueError('Unexpected or repeated control')
    values = {}
    for key,choices in opts.items():
        raw = dict(query).get(key,str(choices[0]))
        matches = [v for v in choices if str(v)==raw]
        if not matches:
            raise ValueError('Invalid value for '+key)
        values[key] = matches[0]
    result = RUNNERS[project](**values)
    return dict(result,project=project,parameters=values,version='2.0')
