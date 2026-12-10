import json, itertools, random, base64, math, io
import numpy as np
from PIL import Image
n=7
P=lambda a,b:n*a+b; INF=lambda m:n*n+m; V=n*n+n
cartes=[]
for m in range(n):
    for c in range(n): cartes.append([P(x,(m*x+c)%n) for x in range(n)]+[INF(m)])
for c in range(n): cartes.append([P(c,y) for y in range(n)]+[V])
cartes.append([INF(m) for m in range(n)]+[V])
assert all(len(set(a)&set(b))==1 for a,b in itertools.combinations(cartes,2))
M=np.zeros((57,57),int)
for i,c in enumerate(cartes): M[i,c]=1
# --- attribution des niveaux (1=D,2=I,3=A ; 19 de chaque) aux 57 points : on maximise l'écart des cartes à la moyenne (cartes très faciles / très difficiles)
rng=np.random.default_rng(3); best=None
for essai in range(30):
    lv=np.array([1]*19+[2]*19+[3]*19); rng.shuffle(lv)
    obj=((M@lv-16)**2).sum()
    for it in range(15000):
        a,b=rng.integers(0,57,2)
        if lv[a]==lv[b]: continue
        lv[a],lv[b]=lv[b],lv[a]; o=((M@lv-16)**2).sum()
        if o>=obj: obj=o
        else: lv[a],lv[b]=lv[b],lv[a]
    if best is None or obj>best[0]: best=(obj,lv.copy())
lv=best[1]
score=M@lv                                  # difficulté d'une carte = somme des niveaux de ses 8 icônes (8 à 24)
compo=[(int(((lv[c]==1)).sum()),int((lv[c]==2).sum()),int((lv[c]==3).sum())) for c in cartes]
ordre=sorted(range(57),key=lambda i:(score[i],compo[i][2],-compo[i][0]))
classes={'Débutant':ordre[:19],'Intermédiaire':ordre[19:38],'Avancé':ordre[38:]}
# --- attribution des vraies icônes
items=json.load(open('/home/claude/icons/items.json',encoding='utf-8'))
par={1:[i for i in items if i['level']=='D'],2:[i for i in items if i['level']=='I'],3:[i for i in items if i['level']=='A']}
random.Random(5).shuffle(par[1]);random.Random(6).shuffle(par[2]);random.Random(7).shuffle(par[3])
pt2item={}; cpt={1:0,2:0,3:0}
for p in range(57): pt2item[p]=par[lv[p]][cpt[lv[p]]]; cpt[lv[p]]+=1
assert len({i['id'] for i in pt2item.values()})==57
# --- stats
print("score min/max :",score.min(),score.max())
for nom,idx in classes.items():
    pur=np.mean([max(compo[i])/8 for i in idx]); print(nom,len(idx),"cartes | score moyen",round(score[idx].mean(),1),"| composition moyenne D/I/A:",*[round(np.mean([compo[i][k] for i in idx]),1) for k in range(3)])
# --- JSON
json.dump({nom:[{"carte":i+1,"icones":[pt2item[s]['id'] for s in cartes[i]],"composition":dict(zip("DIA",compo[i]))} for i in idx] for nom,idx in classes.items()},open('cartes57_par_niveau.json','w'),ensure_ascii=False,indent=1)
# --- rendu
def img(id_):
    im=Image.open(f'/home/claude/svg/{id_}.png').convert('RGB').resize((240,240),Image.LANCZOS)
    b=io.BytesIO(); im.save(b,'JPEG',quality=90); return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
IM={i['id']:img(i['id']) for i in items}
col={'Débutant':'#3cb371','Intermédiaire':'#ffb454','Avancé':'#e5484d'}
rnd=random.Random(7); D=300; secs=[]
for nom,idx in classes.items():
    html=[]
    for i in idx:
        s=cartes[i][:]; rnd.shuffle(s); parts=[(s[0],D/2,D/2,rnd.randint(70,80))]; off=rnd.uniform(0,360)
        for j,sym in enumerate(s[1:]):
            a=math.radians(off+j*360/7); r=96+rnd.randint(-4,4); parts.append((sym,D/2+r*math.cos(a),D/2+r*math.sin(a),rnd.randint(54,64)))
        ims=''.join(f'<img src="{IM[pt2item[sym]["id"]]}" style="left:{x-sz/2:.1f}px;top:{y-sz/2:.1f}px;width:{sz}px;height:{sz}px;transform:rotate({rnd.randint(0,359)}deg)">' for sym,x,y,sz in parts)
        d,ii,a_=compo[i]; html.append(f'<div class="carte" style="border-color:{col[nom]}">{ims}<span>n°{i+1} · D{d} I{ii} A{a_}</span></div>')
    secs.append(f'<h2 style="color:{col[nom]}">{nom} — 19 cartes</h2><div class="grille">{"".join(html)}</div>')
open('palette57_niveaux.html','w',encoding='utf-8').write(f'''<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>57 cartes par niveau</title>
<style>body{{margin:0;background:#0b1220;color:#e7ecf7;font-family:system-ui,sans-serif;padding:24px}}h1{{font-size:20px;margin:0 0 4px}}h2{{font-size:17px;margin:28px 0 10px}}p{{margin:0;color:#98a6c3}}
.grille{{display:grid;grid-template-columns:repeat(10,{D}px);gap:16px}}.carte{{position:relative;width:{D}px;height:{D}px;border-radius:50%;background:#fff;border:5px solid;box-sizing:border-box;overflow:hidden}}
.carte img{{position:absolute;mix-blend-mode:multiply}}.carte span{{position:absolute;left:0;right:0;bottom:6px;text-align:center;font:700 11px ui-monospace,monospace;color:#6b7a99}}</style></head>
<body><h1>Paquet complet de 57 cartes classées par niveau</h1><p>Niveau d'une carte = difficulté de ses 8 icônes (D = débutant, I = intermédiaire, A = avancé ; D3 I3 A2 = 3 icônes débutant, 3 intermédiaire, 2 avancé). Les 19 cartes les plus faciles forment le niveau Débutant, les 19 les plus difficiles le niveau Avancé.</p>{"".join(secs)}</body></html>''')
