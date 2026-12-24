"""Optionaler lokaler Linkcheck. Internetverbindung nötig. Keine Inhalte werden geändert."""
import csv, urllib.request, concurrent.futures
from pathlib import Path
rows=list(csv.DictReader((Path(__file__).parent/'EXTERNE-EMPFEHLUNGEN.csv').open(encoding='utf-8-sig'),delimiter=';'))
def check(r):
 url=r['Originalseite']
 try:
  with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'AcademiaBerlin-Linkcheck/1.0'},method='GET'),timeout=15) as result:
   return f'{result.status} {r["Name"]}: {url}'
 except Exception as e:return f'BITTE MANUELL PRÜFEN {r["Name"]}: {url} ({e})'
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
 for msg in pool.map(check,rows): print(msg)
print('Hinweis: Termine und Teilnahmevoraussetzungen müssen auch inhaltlich geprüft werden.')
