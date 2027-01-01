import unittest
from lab import PBC,run
from server import app,ROUTES

class TestLab(unittest.TestCase):
    def test_data(self):
        self.assertEqual(len(PBC),100)
    def test_r_reference(self):
        r=run('events')['current']
        self.assertEqual(r['risk'],80)
        self.assertAlmostEqual(r['aj'],.4152135,places=6)
        self.assertAlmostEqual(r['km'],.431126,places=6)
        for g in ('trial','all'):
            previous=[0]*10
            for q in ('0','25','50','75','100'):
                rows=run('events',(('group',g),('masked',q)))['rows']
                self.assertEqual(len(rows),10)
                for r,b in zip(rows,previous):
                    self.assertTrue(b<=r['scenario']+1e-12 and 0<=r['aj']<=r['scenario']+1e-12<=r['km']+2e-12<=1)
                    self.assertLessEqual(r['lo'],r['hi'])
                    if q=='0': self.assertAlmostEqual(r['gap_pp'],0)
                    if q=='100': self.assertAlmostEqual(r['scenario'],r['km'])
                previous=[r['scenario'] for r in rows]
            self.assertEqual(rows[-1]['flag'],'Sparse')
    def test_boundaries(self):
        api = '/api/events'
        for route in ROUTES:
            self.assertTrue(route in ('/', '/map') or route.startswith('/events/'))
        for path,query,code in [(api,'',200),(api,'unknown=1',400),
                               (api,'group=bad',400),
                               (api,'group=all&group=all',400),
                               ('/health','',200),('/api/other','',404),
                               ('/other/poc','',404),('/../server.py','',404),
                               ('/app.js','',200),('/style.css','',200)]+[(p,'',200) for p in ROUTES]:
            app(dict(PATH_INFO=path,REQUEST_METHOD='GET',QUERY_STRING=query),
                lambda status,h:self.assertEqual(int(status[:3]),code))
