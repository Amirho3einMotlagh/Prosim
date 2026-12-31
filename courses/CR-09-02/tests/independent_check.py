"""Second calculation path using Decimal SI/engineering-unit closed forms, not JS bisection."""
from decimal import Decimal as D, getcontext
from pathlib import Path
import json, subprocess
getcontext().prec=40
r=Path(__file__).resolve().parents[1]; results=[]
def record(name,a,b,t):
 a,b,t=map(D,map(str,(a,b,t)));results.append(dict(test=name,expected=float(a),actual=float(b),abs_error=float(abs(a-b)),tolerance=float(t),passed=abs(a-b)<=t))
for c in json.loads((r/'validation/reference-cases.json').read_text()):
 p=c['input'];a=D(str(p['a']))+D(str(p['k']));b=D(str(p.get('b',0)));d=D(str(p['s']))-D(str(p['h0']));q=(-b+(b*b-4*a*d).sqrt())/(2*a);h=D(str(p['s']))+D(str(p['k']))*q*q;record(c['id']+' analytic flow',c['expectedQ'],q,c['tolQ']);
 if c['expectedH'] is not None:record(c['id']+' analytic head',c['expectedH'],h,c['tolH'])
q=(D(30)/(D('.003')+D(16)/D(3600))).sqrt();h=D(12)+D(16)*(q/D(60))**2;pw=D(998)*D('9.80665')*(q/D(3600))*h
j=json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(require('./src/model.js').lab(require('./src/model.js').defaults)))"],cwd=r));record('baseline Q',q,D(str(j['q']))*D(3600),'1e-8');record('baseline H',h,j['h'],'1e-9');record('baseline hydraulic power',pw,j['power'],'1e-6')
# Separate closed-form power comparison: same duty, static head and pipe loss
q=D(50);hp=D(42)-D('.003')*q*q;hs=D(12)+D(12)*(q/D(60))**2;rr=((hs+D('.003')*q*q)/D(42)).sqrt();j=json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(require('./src/model.js').compareAt(50)))"],cwd=r));record('matched speed percent',rr*100,j['speed'],'1e-9');record('matched valve head',hp-hs,j['extraValve'],'1e-9');record('matched speed head',hs,j['speedHead'],'1e-9');report={'total':len(results),'passed':sum(x['passed'] for x in results),'rows':results};(r/'validation/independent-results.json').write_text(json.dumps(report,indent=2));print(report['passed'], '/',report['total']);assert all(x['passed'] for x in results)
