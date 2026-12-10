# Paquets Dobble à 4 icônes/carte : plan projectif d'ordre n=3 -> 13 cartes, 13 icônes (maximum possible avec 4 icônes par carte)
import json, itertools, random, base64, math, io
from PIL import Image
n=3
cartes=[list(range(n+1))]
for i in range(n): cartes.append([0]+[n+1+i*n+k for k in range(n)])
for j in range(1,n+1):
    for k in range(n): cartes.append([j]+[n+1+i*n+((j-1)*i+k)%n for i in range(n)])
assert len(cartes)==13 and all(len(set(c))==4 for c in cartes)
assert all(len(set(a)&set(b))==1 for a,b in itertools.combinations(cartes,2))
items=json.load(open('/home/claude/icons/items.json',encoding='utf-8'))
rnd=random.Random(11)
niveaux=[('D','Débutant','#3cb371'),('I','Intermédiaire','#ffb454'),('A','Avancé','#e5484d')]
def img(id_):
    im=Image.open(f'/home/claude/svg/{id_}.png').convert('RGB').resize((260,260),Image.LANCZOS)
    b=io.BytesIO(); im.save(b,'JPEG',quality=90); return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
D=240; sections=[]; out={}
for code,nom,col in niveaux:
    pool=[i for i in items if i['level']==code]            # 19 icônes du niveau
    choix=rnd.sample(pool,13); reste=[i['en'] for i in pool if i not in choix]
    out[nom]={"cartes":[[choix[s]['id'] for s in c] for c in cartes],"icones_non_utilisees":reste}
    html=[]
    for k,c in enumerate(cartes):
        s=c[:]; rnd.shuffle(s); off=rnd.uniform(0,360); ims=''
        for j,sym in enumerate(s):
            a=math.radians(off+j*90); r=rnd.randint(54,62); sz=rnd.randint(84,98)
            x=D/2+r*math.cos(a); y=D/2+r*math.sin(a)
            ims+=f'<img src="{img(choix[sym]["id"])}" style="left:{x-sz/2:.1f}px;top:{y-sz/2:.1f}px;width:{sz}px;height:{sz}px;transform:rotate({rnd.randint(0,359)}deg)">'
        html.append(f'<div class="carte" style="border-color:{col}">{ims}<span>{code}{k+1}</span></div>')
    sections.append(f'<h2 style="color:{col}">{nom} — 13 cartes · 4 icônes · 13 mots</h2><div class="grille">{"".join(html)}</div><p class="r">Mots non utilisés dans ce tirage (tirés au sort à une autre partie) : {", ".join(reste)}</p>')
json.dump(out,open('cartes_4icones.json','w'),ensure_ascii=False,indent=1)
open('palette13.html','w',encoding='utf-8').write(f'''<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Paquets Dobble – 4 icônes par carte</title>
<style>body{{margin:0;background:#0b1220;color:#e7ecf7;font-family:system-ui,sans-serif;padding:24px}}h1{{font-size:20px;margin:0 0 4px}}h2{{font-size:16px;margin:26px 0 10px}}p{{margin:0 0 8px;color:#98a6c3}}.r{{font-size:13px;margin-top:10px}}
.grille{{display:grid;grid-template-columns:repeat(7,{D}px);gap:14px}}
.carte{{position:relative;width:{D}px;height:{D}px;border-radius:50%;background:#fff;border:4px solid;box-sizing:border-box;overflow:hidden}}
.carte img{{position:absolute;mix-blend-mode:multiply}}.carte span{{position:absolute;left:0;right:0;bottom:4px;text-align:center;font:700 10px ui-monospace,monospace;color:#98a6c3}}</style></head>
<body><h1>Paquets de 13 cartes · 4 icônes par carte</h1><p>Deux cartes quelconques d'un même paquet ont exactement 1 icône en commun (78 paires vérifiées par paquet).</p>{"".join(sections)}</body></html>''')
print("OK, 3 paquets vérifiés (78 paires chacun)")
