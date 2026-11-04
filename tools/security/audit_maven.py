"""Query OSV for resolved Maven JSON dependency trees (no suppression or reachability assumptions).

Generate each tree using maven-dependency-plugin:3.11.0:tree -DoutputType=json.
Exit 0: complete scan with no matches; 1: findings; 2: incomplete/error.
Only public dependency coordinates/versions are sent to api.osv.dev, never source or credentials.
This checks application/test dependencies, not Maven plugin classpaths or container/JDK packages.
"""
import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
import json
from pathlib import Path
import sys
import urllib.request


def request(route, payload=None):
    data=None if payload is None else json.dumps(payload).encode()
    req=urllib.request.Request('https://api.osv.dev/v1/'+route, data=data,
                               headers={'Content-Type':'application/json','User-Agent':'ShopEase-dependency-audit/1'})
    with urllib.request.urlopen(req, timeout=60) as response:
        return json.load(response)


def inventory(directory):
    packages={}
    files=sorted(Path(directory).glob('*.json'))
    expected={'service-common','auth-service','product-service','order-service','payment-service',
              'notification-service','recommendation-service','discovery-server','api-gateway','backend'}
    if {file.stem for file in files}!=expected:
        raise ValueError('Expected ten non-empty module trees; refusing a partial scan')
    for file in files:
        root=json.loads(file.read_text(encoding='utf-8-sig'))
        artifact='ecommerce-system' if file.stem=='backend' else file.stem
        if root.get('groupId')!='com.ecommerce' or root.get('artifactId')!=artifact:
            raise ValueError('Module identity does not match tree filename: '+file.name)
        if not root.get('children'):
            raise ValueError('Empty dependency tree: '+file.name)
        def walk(node):
            group,artifact,version=(node.get(key) for key in ['groupId','artifactId','version'])
            if not all([group,artifact,version]):
                raise ValueError('Unresolved coordinate in '+file.name)
            if group!='com.ecommerce':
                key=(group+':'+artifact,version)
                usage=packages.setdefault(key,{})
                usage.setdefault(file.stem,set()).add(node.get('scope','compile'))
            for child in node.get('children',[]):
                walk(child)
        walk(root)
    return [{'name':name,'version':version,'modules':{module:sorted(scopes) for module,scopes in uses.items()}}
            for (name,version),uses in sorted(packages.items())]


def scan(packages):
    matches={}
    for start in range(0,len(packages),100):
        selected=packages[start:start+100]
        pending=[(row,{'package':{'name':row['name'],'ecosystem':'Maven'},'version':row['version']}) for row in selected]
        while pending:
            response=request('querybatch',{'queries':[query for _,query in pending]})
            results=response.get('results')
            if not isinstance(results,list) or len(results)!=len(pending):
                raise ValueError('Incomplete OSV batch response')
            more=[]
            for (row,query),result in zip(pending,results):
                if result.get('error'):
                    raise ValueError('OSV error for '+row['name'])
                for vuln in result.get('vulns',[]):
                    affected=matches.setdefault(vuln['id'],[])
                    if row not in affected:
                        affected.append(row)
                if result.get('next_page_token'):
                    more.append((row,query|{'page_token':result['next_page_token']}))
            pending=more
    def describe(item):
        identifier,affected=item
        record=request('vulns/'+identifier)
        return {'id':identifier,'packages':affected,'advisory':record}
    with ThreadPoolExecutor(max_workers=6) as pool:
        return list(pool.map(describe,sorted(matches.items())))


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--trees',required=True)
    parser.add_argument('--output',required=True)
    args=parser.parse_args()
    output=Path(args.output);output.parent.mkdir(parents=True,exist_ok=True)
    report={'checkedAt':datetime.now(timezone.utc).isoformat(),'complete':False,'source':'https://api.osv.dev/v1/'}
    try:
        packages=inventory(args.trees)
        report|={'packages':packages,'packageVersions':len(packages),'moduleCount':10}
        findings=scan(packages)
        report|={'complete':True,'findings':findings,'advisoryCount':len(findings),
                 'withdrawnCount':sum(bool(f['advisory'].get('withdrawn')) for f in findings)}
        output.write_text(json.dumps(report,indent=2),encoding='utf-8')
        print(f"COMPLETE: {len(packages)} public package versions across ten modules; {len(findings)} advisory matches (no suppressions).")
        return 1 if findings else 0
    except Exception as error:
        report['error']=str(error)
        output.write_text(json.dumps(report,indent=2),encoding='utf-8')
        print('INCOMPLETE: '+str(error),file=sys.stderr)
        return 2


if __name__=='__main__':
    sys.exit(main())
