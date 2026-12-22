#!/usr/bin/env python3
"""Read-only local smoke check. This never runs a workflow or reads signed-in data."""
from datetime import datetime, timezone
from http.client import HTTPConnection
import json

def read(path):
    connection=HTTPConnection('127.0.0.1',80,timeout=3)
    try:
        connection.request('GET',path,headers={'Host':'nextlife.localhost','Accept':'application/json'})
        r=connection.getresponse()
        body=r.read(65536)
        try: result=json.loads(body)
        except ValueError: result={}
        return r.status,result
    except OSError as e:
        return None,{'reason':type(e).__name__}
    finally: connection.close()

checks={
    'nextlife-registry':('/api/modules',200),
    'nextdesign-version':('/assets/frontend-version.json',200),
    'nextid-discovery':('/id/realms/nextlife/.well-known/openid-configuration',200),
    'nextrole-health':('/api/nextrole/health',200),
    'nextrole-anonymous-denial':('/api/nextrole/summary',401),
    'nextai-health':('/api/nextai/health',200),
    'nextai-anonymous-denial':('/api/nextai/agents/available',401),
    'nextdeveloper-health':('/api/nextdeveloper/health',200),
    'nextdeveloper-anonymous-denial':('/api/nextdeveloper/summary',401),
    'nextsupport-health':('/api/nextsupport/health',200),
}
observations={}
for name,(path,expected) in checks.items():
    status,result=read(path)
    entry={'path':path,'status':status,'expected':expected,
           'outcome':'not-observed' if status is None else 'match' if status==expected else 'different'}
    if name=='nextlife-registry' and status==200:
        entry['modules']=[m['id'] for m in result.get('modules',[]) if isinstance(m,dict) and isinstance(m.get('id'),str)]
    if name=='nextdesign-version' and status==200:
        entry['revision']=result.get('revision')
    if name=='nextid-discovery' and status==200:
        entry['issuerMatches']=result.get('issuer')=='http://nextlife.localhost/id/realms/nextlife'
    if status is None: entry['reason']=result.get('reason')
    observations[name]=entry
print(json.dumps({'checkedAt':datetime.now(timezone.utc).isoformat(),
                  'scope':'Local HTTP availability and anonymous access only; not a workflow or signed-in integration test.',
                  'checks':observations}, ensure_ascii=False,indent=2))
