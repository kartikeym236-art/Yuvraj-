# reels.txt lines -> per-reel script lines with {display|spoken} numbers
import re
SP={'G42':'G forty two','5,500':'five thousand five hundred','2027':'twenty twenty seven','38':'thirty eight','40%':'forty percent',
'9':'nine','1960':'nineteen sixty','48':'forty eight','740,000':'seven hundred forty thousand','80%':'eighty percent','10':'ten',
'19%':'nineteen percent','1917':'nineteen seventeen','7%':'seven percent','1949':'nineteen forty nine','1978':'nineteen seventy eight',
'35%':'thirty five percent','23%':'twenty three percent','19':'nineteen','1.6':'one point six'}
CTA=["If you want to understand geopolitics,","then this page is for you,","so follow along."]
def reels():
    R=[];
    for ln in open(__file__.rsplit('/',1)[0]+'/reels.txt'):
        ln=ln.strip()
        if ln.startswith('# '):R.append([])
        elif ln:R[-1].append(ln.split('|')[0])
    return [r+CTA for r in R]
def conv(line):
    return re.sub(r"[A-Z]*\d+(?:[,.]\d+)*%?",lambda m:'{%s|%s}'%(m.group(0),SP[m.group(0)]) if m.group(0) in SP else m.group(0),line)
W={'ADGM':'a d g m','BNP':'b n p','Brevan':'bray van','EQT':'e q t','JPMorgan':'j p morgan','KKR':'k k r',
'Twenty-five':'twenty five','UBS':'u b s',"Ahmedabad's":'ahmed a bobs','super-state':'super state'}
_c=conv
def conv(line):
    line=_c(line)
    line=re.sub(r"El Niño",'{El Niño|el knee no}',line)
    for k,v in W.items():line=re.sub(r'(?<![{|\w])'+re.escape(k)+r'(?![\w}])','{%s|%s}'%(k,v),line)
    return line
