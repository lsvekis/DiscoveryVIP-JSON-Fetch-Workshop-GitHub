from pathlib import Path
import zipfile
root=Path(__file__).resolve().parents[1];target=root/'downloads/json-fetch-workshop-source.zip';target.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(target,'w',zipfile.ZIP_DEFLATED)as z:
 for f in sorted(root.rglob('*')):
  if f.is_file() and 'downloads'not in f.relative_to(root).parts and '.git'not in f.parts and 'node_modules'not in f.parts and f.name!='.DS_Store':z.write(f,'json-fetch-workshop/'+f.relative_to(root).as_posix())
print(target)
