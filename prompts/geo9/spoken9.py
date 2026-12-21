import re
SP={'1869':'eighteen sixty nine','1879':'eighteen seventy nine','1882':'eighteen eighty two','1884':'eighteen eighty four',
'1884–85':'eighteen eighty four to eighty five','1914':'nineteen fourteen','1949':'nineteen forty nine','1453':'fourteen fifty three','26':'twenty six'}
PH=[('Gatun','{Gatun|gah toon}'),('Dardanelles','{Dardanelles|dar da nelz}'),('Bosporus','{Bosporus|bos por us}'),
('Constantinople','{Constantinople|con stan tin o pul}'),('Malacca','{Malacca|ma lacca}'),('Malaysia','{Malaysia|ma lay zha}'),
('Brahmaputra','{Brahmaputra|bra ma poo tra}'),('Meghna','{Meghna|meg na}'),('Xinjiang','{Xinjiang|shin jang}'),
('Tibetan','{Tibetan|ti bet an}'),('Bhutan','{Bhutan|boo tan}'),('polders','{polders|pol ders}'),('dikes','{dikes|dykes}'),
('Dutch','{Dutch|dutch}'),('Bolivia','{Bolivia|bo liv ee a}'),('Chile','{Chile|chi lee}'),('nitrate','{nitrate|nye trate}'),
('Istanbul','{Istanbul|is tan bool}'),('Ottoman','{Ottoman|ot oh man}'),('Byzantine','{Byzantine|biz an teen}'),
('Berlin','{Berlin|bur lin}'),('Himalayas','{Himalayas|him a lay as}'),('Panama','{Panama|pan a ma}'),('Netherlands','{Netherlands|neth er lands}'),
('Ganges','{Ganges|gan jeez}'),('Suez','{Suez|soo ez}'),('Manhattan','{Manhattan|man hat an}')]
CTA=["And if you want to understand geopolitics,","then this page is for you.","So follow along."]
def reels():
    R=[]
    for ln in open(__file__.rsplit('/',1)[0]+'/reels.txt'):
        ln=ln.strip()
        if ln.startswith('# '):R.append([])
        elif ln:R[-1].append(ln.split('|')[0])
    return [r+CTA for r in R]
def conv(line):
    parts=re.split(r'(\{[^}]*\})',line);out=[]
    for p in parts:
        if p.startswith('{'):out.append(p);continue
        out.append(re.sub(r"(?<![\w{|])(1884–85|\d+)(?![\w}|])",lambda m:'{%s|%s}'%(m.group(0),SP[m.group(0)]) if m.group(0) in SP else m.group(0),p))
    line=''.join(out)
    for k,v in PH:
        line=re.sub(r'(?<![{|\w])'+re.escape(k)+r'(?![\w}|])',lambda m:v,line)
    return line
