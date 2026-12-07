#!/usr/bin/env python3
"""Preview by default. --apply creates issues using the authenticated GitHub CLI."""
import argparse,json,re,subprocess,sys
from pathlib import Path
root=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--repo',required=True,help='OWNER/REPO')
parser.add_argument('--ids',default='01,02,03,04,05',help='Comma-separated issue IDs')
parser.add_argument('--apply',action='store_true',help='Actually publish issues; otherwise only preview')
args=parser.parse_args()
if not re.fullmatch(r'[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+',args.repo):parser.error('Use OWNER/REPO')
index=json.loads((root/'community/issues.json').read_text())
requested=list(dict.fromkeys(x.strip().zfill(2) for x in args.ids.split(',')))
byid={x['id']:x for x in index}
if any(x not in byid for x in requested):parser.error('Unknown issue ID')
items=[byid[x] for x in requested]
for item in items:
 path=root/'community'/item['body_file']
 if not path.is_file():parser.error('Missing issue body')
 print(f"{item['id']}: {item['title']} [{item['label']}]")
if not args.apply:
 print('Preview only. No GitHub requests or changes were made. Add --apply to publish.');sys.exit(0)
def gh(*parts):
 return subprocess.run(['gh',*parts],check=True,text=True,capture_output=True).stdout
try:
 # Paginate all existing issues; closed issues also prevent accidental duplicates.
 raw=gh('api',f'repos/{args.repo}/issues?state=all&per_page=100','--paginate','--slurp')
 pages=json.loads(raw);existing=[issue for page in pages for issue in page]
 labels=json.loads(gh('label','list','--repo',args.repo,'--limit','1000','--json','name'))
 known={label['name'] for label in labels}
 for label in sorted({item['label'] for item in items}):
  if label not in known:
   gh('label','create',label,'--repo',args.repo,'--color','7057ff' if label=='good first issue' else '008672','--description','Scoped contribution opportunity')
 for item in items:
  marker=f"<!-- adhd-flow-starter:{item['id']} -->"
  match=next((issue for issue in existing if marker in (issue.get('body') or '')),None)
  if match:print('Already exists:',match['html_url']);continue
  url=gh('issue','create','--repo',args.repo,'--title',item['title'],'--body-file',str(root/'community'/item['body_file']),'--label',item['label']).strip()
  print('Created:',url)
except (subprocess.CalledProcessError,FileNotFoundError,json.JSONDecodeError) as error:
 print('Stopped. Check gh authentication, permissions and repository state before retrying. Some earlier issues may already have been created.',file=sys.stderr)
 sys.exit(1)
