"""Host-side numerical checks. Run from project root."""
import sys
from pathlib import Path
from itertools import product


sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
import lab

for project,opt in lab.OPTIONS.items():
    count=0
    for values in product(*opt.values()):
        params=tuple((k,str(v)) for k,v in zip(opt,values))
        result=lab.run(project,params)
        r=result['current']
        assert r['year']==dict(zip(opt,values))['year']
        assert (r['flag']=='Sparse')==(r['risk']<result['parameters']['minimum'])
        assert r['aj']<=r['scenario']+1e-10<=r['km']+2e-10
        count+=1
    print(project,count,'control combinations passed')
