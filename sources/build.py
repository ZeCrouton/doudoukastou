# Assemble le jeu en un seul fichier.   python build.py          -> ../index.html (version finale)
#                                         python build.py essai    -> essai.html (avec les boutons d'essai : tout débloquer, voir une scène)
import os, re, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
lit = lambda n: open(n, encoding='utf-8').read()
essai = 'essai' in sys.argv
code = "<script>\n'use strict';\nconst $ = (id) => document.getElementById(id);\n" + '\n'.join(lit('base/' + n) for n in ['aboiements.js', 'outils.js', 'robe.js', 'chien.js'])
code += '\n' + '\n'.join(lit(n) for n in ['types1.js', 'types2.js', 'types3.js', 'types4.js', 'types5.js', 'types6.js', 'sim.js', 'niveaux.js', 'vue.js', 'laine.js', 'vase.js', 'decor.js', 'garderobe.js', 'accueil.js', 'appli.js', 'depart.js']) + '\n</script>'
code = code.replace('/*HUMOUR*/', lit('humour.js') + lit('musique.js') + lit('gags.js') + lit('pepe.js'))
p = lit('page.html')
if not essai:
    p = re.sub(r'<!--ESSAI-->.*?<!--/ESSAI-->', '', p, flags=re.S)
p = p.replace('/*FONTS*/', lit('base/polices.css')).replace('<!--SCRIPTS-->', lit('base/three.html') + '\n' + code)
open('essai.html' if essai else '../index.html', 'w', encoding='utf-8', newline='\n').write(p)
print('essai.html' if essai else 'index.html', len(p) // 1024, 'Ko')
