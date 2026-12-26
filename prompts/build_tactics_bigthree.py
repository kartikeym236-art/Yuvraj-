"""Manipulation tactics as 2x2 grids in the 'What the Big Three Agreed' style (same format as build_doomsday_bigthree.py). No CTA added."""
import re, pathlib
STYLE=re.sub(r'"\s*\n\s*"',"",re.search(r'STYLE = \("(.*?)"\)\n',open("prompts/bigthree/scenes.py").read(),re.S)[1])
GRID=re.search(r'^GRID="(.*?)"$',open("prompts/build_doomsday_bigthree.py").read(),re.M)[1]
P=["Top-left","Top-right","Bottom-left","Bottom-right"]
C={"THE GUY":"young man with big curly black hair, teal-grey button-up shirt with rolled sleeves, black jeans","THE SLY MAN":"slim man with slicked-back dark hair and a thin moustache, dark purple three-piece suit, gold bow tie, always the same outfit","THE OLD INVENTOR":"older man from the 1700s, bald on top with long grey hair at the sides, small round glasses, long brown coat, white neck scarf","THE RIVAL":"tall thin man from the 1700s, curled white wig, dark blue coat with gold buttons, white neck scarf"}
T='''Four manipulation tactics|HOOK: THE GUY hangs from puppet strings on a small theatre stage with a shocked face, giant hands of THE SLY MAN above holding the wooden control bars, four face-down cards glowing on the stage floor.
that work on smart people,|THE GUY in a graduation cap sitting proudly on a tall stack of books in a grand old library, not noticing thin puppet strings tied to his wrists and ankles.
and I'm already using the fourth one on you right now.|Close-up of THE SLY MAN leaning toward the viewer over a dark poker table with a sly grin, holding four cards face down in one hand, a finger on his lips.
Number one, the fake choice.~1|THE GUY standing in a long hotel corridor in front of two doors, one red and one blue, a big brass number "1" on the wall between them, a glimpse of the same single room behind both.
Do you want to do it today or tomorrow?~today~tomorrow|THE SLY MAN at a shop counter holding up two paper cards, one reading "today" and one reading "tomorrow", THE GUY in front of him looking from one card to the other.
You feel in control because you get to choose,|THE GUY proudly turning a toy steering wheel in the back seat of a car, while THE SLY MAN calmly drives with the real steering wheel in front.
but you never get to choose no.|THE GUY in a dark corridor pulling hard at a third door that is wrapped in heavy chains and a padlock, two other doors standing wide open beside him.
Number two, the giant ask.~2|THE GUY looking up in fear at a gigantic open hand in a purple sleeve reaching down between city skyscrapers, a street sign beside him showing the number "2".
They ask you for $500,~$500|THE SLY MAN at an office desk sliding a long paper bill across to THE GUY, the bill showing a big "$500", a desk lamp shining on it.
you say no,|Close-up of THE GUY with firmly crossed arms and shut eyes, shaking his head and turning away, THE SLY MAN behind him shrugging with a hidden smile.
then they ask for 50,~$50|THE SLY MAN on his knees with big pleading eyes, holding up a very small paper note reading "$50" to THE GUY, a big crumpled bill lying on the floor behind.
so you think you've won,|THE GUY in a boxing ring with both arms raised like a champion, confetti falling, a cheering crowd, while he hands a banknote to THE SLY MAN at the ropes.
but 50 was their plan all along.~$50|THE SLY MAN in a dim secret office with his feet on the desk, pointing at a big plan board behind him where only "$50" is circled in red, a pile of banknotes beside him.
Number three, the small favor.~3|Close-up of two hands passing one small old leather book between them over a candle-lit wooden table, the number "3" in gold on the book cover.
Benjamin Franklin had a rival|THE OLD INVENTOR and THE RIVAL standing face to face in a candle-lit 1700s assembly hall, glaring at each other, men in wigs watching from wooden benches.
that he couldn't stand.|THE OLD INVENTOR and THE RIVAL sitting at opposite ends of a very long dinner table with their backs turned to each other, both frowning, candles and untouched food between them.
So he asked him to borrow a book,|THE OLD INVENTOR politely pointing at a rare old book on a high shelf in a grand private library, THE RIVAL beside him with raised eyebrows and a hand on the ladder.
and they became friends for life,|THE OLD INVENTOR and THE RIVAL laughing together in armchairs by a warm fireplace, clinking two cups, an old book lying on the small table between them.
because your brain says,|A cute pink cartoon brain with little arms and glasses sitting at a control desk inside a round room full of levers and screens, speaking into a microphone.
if I'm helping him, I must like him.|THE GUY helping a neighbour carry a heavy sofa up a staircase, a red heart glowing above his own head as he looks at his arm muscles and then at the neighbour with a puzzled smile.
And number four,~4|A dark theatre stage with closed red curtains and one spotlight on a tall easel holding a card with the number "4", the silhouettes of the audience in front.
the one I've been using on you this whole time,|THE SLY MAN stepping out from behind a red stage curtain with a small bow, holding a wooden puppet control bar whose strings run straight toward the viewer.
flattery.|THE SLY MAN kneeling and holding out a golden trophy and a bunch of roses to THE GUY, who blushes with both hands on his cheeks, sparkles all around.
I told you at the beginning|THE GUY on a sofa with a phone in his hand, looking up at a big old wall clock whose hands are spinning backwards, a trail of glowing light curling around it.
that this video was for smart people,|THE SLY MAN at the door of a fancy private club lifting a velvet rope, a small golden graduation cap symbol above the door, THE GUY walking in with his chin held high.
and you're still here.|THE GUY sitting all alone in the middle of an empty cinema, happily eating popcorn and staring at the viewer, rows of empty red seats around him.
Because remember, nobody manipulates you|THE GUY in front of a bathroom mirror staring in shock at the puppet strings on his own wrists, THE SLY MAN reflected in the mirror behind him.
by being smarter than you.|THE GUY and THE SLY MAN playing chess in a quiet park, THE SLY MAN scratching his head over the board, a book beside him held upside down.
They do it by making you feel smart.|THE SLY MAN placing a big golden crown on the head of THE GUY, who sits on a throne with closed eyes and a proud smile, thin strings running from the crown to the hand of THE SLY MAN.
So follow me|THE SLY MAN walking down a lamp-lit night street playing a golden flute, looking back at the viewer with a smile, a line of people with phones following him.
today or tomorrow.~today~tomorrow|THE SLY MAN winking at the viewer and holding up two paper cards again, one reading "today" and one reading "tomorrow", a red door and a blue door behind him.
Merry Christmas.|THE GUY and THE SLY MAN in red Santa hats beside a big glowing Christmas tree in a cosy living room, waving at the viewer, snow falling outside the window, presents on the floor.'''
OA=re.search(r'OA="""(.*?)"""',open("prompts/build_tactics_doomsday.py").read(),re.S)[1]
S=[]
for l in T.split("\n"):
    a,d=l.split("|"); a,*lab=a.split("~"); S.append((a,lab,d)); assert all(f'"{x}"' in d for x in lab) and d.count('"')==2*len(lab),a
assert " ".join(x[0] for x in S).split()==OA.split(); assert len(S)==32,len(S)
o=["# Manipulation Tactics, Big Three style: 2x2 grid prompts (8 grids, 32 scenes)","","One box = one square image with four scenes. Order: top-left, top-right, bottom-left, bottom-right.",""]
for g in range(0,32,4):
    q=S[g:g+4]; body=" ".join(x[2] for x in q)
    pan=" ".join(f"{P[i]} panel: {d} "+("The only text in this panel is "+" and ".join(f'"{x}"' for x in lab)+"." if lab else "No text in this panel.") for i,(_,lab,d) in enumerate(q))
    ch=" ".join(f"{k}: {v}." for k,v in C.items() if k in body)
    assert not re.search(r"Franklin|stick",body+ch)
    o+=[f'### {g//4+1}. "{" / ".join(x[0] for x in q)}"',"","```text",f"{STYLE} {GRID} {pan} {ch}".strip(),"```",""]
f=pathlib.Path("prompts/manipulation_tactics/manipulation_tactics_bigthree_grid_prompts.md"); f.write_text("\n".join(o))
print(len(S),max(len(x) for x in o))
