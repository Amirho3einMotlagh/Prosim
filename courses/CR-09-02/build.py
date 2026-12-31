from pathlib import Path
r=Path(__file__).parent;s=r/'src';h=(s/'index.html').read_text();h=h.replace('<link rel="stylesheet" href="style.css">','<style>\n'+(s/'style.css').read_text()+'\n</style>')
for f in ['model.js','sources.js','content.js','app.js']:h=h.replace(f'<script src="{f}"></script>','<script>\n'+(s/f).read_text()+'\n</script>')
(r/'preview').mkdir(exist_ok=True)
(r/'preview'/'CR-09-02.html').write_text(h)
