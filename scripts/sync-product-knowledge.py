"""Refresh the assistant's public source excerpts from the site components."""
import re, json
from pathlib import Path
sources=[]
for name,anchor,title in [('HeroSection','inicio','Apresentação'),('ProductSection','produto','Produto'),('DifferentialsSection','diferenciais','Diferenciais'),('MissionSection','missao','Nossos pilares')]:
    text=Path(f'src/components/{name}.tsx').read_text()
    excerpts=[]
    for match in re.finditer(r'<(?:p|h[234]|strong|span)\b[^>]*>(.*?)</(?:p|h[234]|strong|span)>',text,re.S):
        value=re.sub(r'<[^>]+>','',match[1])
        value=value.replace('&nbsp;',' ').strip()
        if '{' not in value:
            excerpts.append(re.sub(r'\s+',' ',value))
    excerpts += re.findall(r'(?:title|desc|description):\s*"([^"]+)"', text)
    sources.append({'title':title,'url':f'#{anchor}','excerpts':excerpts})
Path('supabase/functions/arece-questions/knowledge.json').write_text(json.dumps(sources,ensure_ascii=False,indent=2)+'\n')
