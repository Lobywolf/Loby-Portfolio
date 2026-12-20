# Genera en/index.html (versión en inglés) a partir de index.html.
# Uso: python3 tools/build_en.py index.html en/index.html
# Las traducciones están en tools/en_dict.py; si agregas texto nuevo en index.html, agrégalo ahí.
# El script avisa qué textos quedaron sin traducir.
import sys,re,html
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from en_dict import tr
src,out=sys.argv[1],sys.argv[2]
s=open(src).read()
ATTRS=('alt','aria-label','title','placeholder','content','data-guide-unit','aria-valuetext')
def t_attr(m):
    k,q,v=m.group(1),m.group(2),m.group(3)
    raw=html.unescape(v); r=tr(raw)
    if r is None: return m.group(0)
    return f'{k}={q}{html.escape(r,quote=True)}{q}'
attr_re=re.compile(r'\b('+'|'.join(ATTRS)+r')=(")([^"]*)"')
parts=re.split(r'(<[^>]+>)',s)
out_parts=[]; skip=0; miss=set()
for p in parts:
    if p.startswith('<'):
        low=p.lower()
        if re.match(r'<(script|style)\b',low): skip+=1
        elif re.match(r'</(script|style)\b',low): skip-=1
        p=attr_re.sub(t_attr,p)
        out_parts.append(p)
    else:
        if skip or not p.strip(): out_parts.append(p); continue
        lead=p[:len(p)-len(p.lstrip())]; trail=p[len(p.rstrip()):]
        core=p.strip(); raw=html.unescape(core)
        r=tr(raw)
        if r is None: miss.add(raw); out_parts.append(p)
        else: out_parts.append(lead+html.escape(r,quote=False)+trail)
s=''.join(out_parts)
s=s.replace('<html lang="es"','<html lang="en"')
# paths
s=re.sub(r'(src|href)="(img/|docs/|Style\.css|Script\.js|casos/)',r'\1="../\2',s)
s=re.sub(r'srcset="([^"]+)"',lambda m:'srcset="'+re.sub(r'(^|, )img/',r'\1../img/',m.group(1))+'"',s)
s=s.replace('href="../docs/CV-Franco-Caro-Lobos.pdf"','href="../docs/CV-Franco-Caro-Lobos-EN.pdf"')
s=s.replace('<link rel="canonical" href="https://lobywolf.github.io/Loby-Portfolio/">','<link rel="canonical" href="https://lobywolf.github.io/Loby-Portfolio/en/">')
s=s.replace('?subject=Solicitud%20de%20t%C3%ADtulo%20y%20certificaciones','?subject=Degree%20and%20certifications%20request')
# language switch
s=s.replace('data-lang-switch href="en/" hreflang="en" lang="en" aria-label="View in English" title="English">EN<','data-lang-switch href="../" hreflang="es" lang="es" aria-label="Ver en español" title="Español">ES<')
s=s.replace('<link rel="alternate" hreflang="en" href="https://lobywolf.github.io/Loby-Portfolio/en/">','<link rel="alternate" hreflang="en" href="https://lobywolf.github.io/Loby-Portfolio/en/">')
open(out,'w').write(s)
print('untranslated text:',sorted(miss))
