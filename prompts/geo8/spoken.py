import re
PH=[('B-2s','{B-2s|b twos}'),('B-2','{B-2|b two}'),('F-22','{F-22|f twenty two}'),('F-35','{F-35|f thirty five}'),
('1800s','{1800s|eighteen hundreds}'),('$31 billion','{$31 billion|thirty one billion dollars}'),
('Theodore','{Theodore|theo door}'),('Bretton','{Bretton|bret ton}'),('Jeddah','{Jeddah|jed ah}'),('Burj Khalifa','{Burj Khalifa|birch ka lee far}'),('dogfighting','{dogfighting|dog fighting}'),('radar-absorbing','{radar-absorbing|radar absorbing}'),("roof's","{roof's|roofs}"),
('double-decker','double decker')]
SP={'1':'one','1,500':'fifteen hundred','10,000':'ten thousand','12':'twelve','125':'one hundred twenty five','150':'one hundred fifty',
'16':'sixteen','165':'one hundred sixty five','1870':'eighteen seventy','1900':'nineteen hundred','1913':'nineteen thirteen','1944':'nineteen forty four',
'1953':'nineteen fifty three','2':'two','2006':'two thousand six','2018':'twenty eighteen','2025':'twenty twenty five','2028':'twenty twenty eight',
'21':'twenty one','270':'two hundred seventy','330':'three hundred thirty','35':'thirty five','4':'four','44':'forty four','5,000':'five thousand','65':'sixty five','93':'ninety three'}
CTA=["If you want to understand geopolitics,","then this page is for you,","so follow along."]
def reels():
    R=[]
    for ln in open(__file__.rsplit('/',1)[0]+'/reels.txt'):
        ln=ln.strip()
        if ln.startswith('# '):R.append([])
        elif ln:R[-1].append(ln.split('|')[0])
    return [r+CTA for r in R]
def conv(line):
    for k,v in PH:
        line=re.sub(r'(?<![{|\w])'+re.escape(k)+r'(?![\w}|])',lambda m:v,line)
    parts=re.split(r'(\{[^}]*\})',line);out=[]
    for p in parts:
        if p.startswith('{'):out.append(p);continue
        out.append(re.sub(r"(?<![\w-])\d+(?:[,.]\d+)*(?!\w)",lambda m:'{%s|%s}'%(m.group(0),SP[m.group(0)]),p))
    return ''.join(out)
