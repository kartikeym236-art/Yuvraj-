"""The Godfather Movie Explained: 2x2 grids in the Big Three style. The title is a spoken line with its own scene. The user's follow line is the last grid."""
import sys; sys.path.insert(0,"prompts")
from bigthree_grids import build
T=" ".join("""The Godfather Movie Explained.
The movie begins in 1945, at the wedding of Don Vito Corleone's daughter, Connie. Vito is the head of the Corleone crime family, and people come to him seeking favors, knowing that refusing the Godfather is never easy.
His youngest son, Michael, arrives with his girlfriend Kay and makes one thing clear: unlike his father and brothers, he wants to live a normal life.
But everything changes when a drug lord named Sollozzo approaches Vito with a business proposal. He wants the Corleone family to support his narcotics operation. Vito refuses, and soon after, gunmen attempt to assassinate him.
Vito survives, but his eldest son Sonny takes control of the family. Meanwhile, Michael visits his father in the hospital and discovers that enemies have removed his bodyguards, leaving him completely vulnerable.
When a corrupt police captain attacks Michael, he realizes that staying out of the family business is no longer an option.
He volunteers to eliminate Sollozzo and the police captain. During a carefully planned meeting at a restaurant, Michael pulls out a hidden gun and kills them both.
Now a wanted man, Michael escapes to Sicily, where he falls in love with a beautiful woman named Apollonia and marries her.
Back in America, the Mafia war becomes increasingly brutal. Sonny is betrayed by Connie's abusive husband, Carlo, and murdered in an ambush.
Soon after, Michael loses Apollonia when a car bomb intended for him explodes.
Heartbroken, Michael eventually returns to America and marries Kay, promising to make the family business completely legitimate.
Meanwhile, Vito negotiates peace between the rival Mafia families. But before dying, he reveals to Michael that Barzini was secretly responsible for the war and warns him that a traitor will eventually arrange a meeting to kill him.
After Vito dies, Michael becomes the new Don.
He discovers that even his trusted associate Tessio has betrayed him. But instead of confronting his enemies immediately, Michael waits for the perfect opportunity.
During his nephew's baptism, Michael becomes the child's godfather while his men simultaneously eliminate the heads of the rival Mafia families.
He then confronts Carlo, extracts a confession about Sonny's murder, and has him killed.
Finally, Connie accuses Michael of murdering her husband. Kay asks him directly whether it's true, but Michael denies everything.
In the final scene, Michael's associates approach him, kiss his hand and address him as Don Corleone.
As Kay watches, the office door slowly closes in her face.
The man who once wanted nothing to do with his family's criminal empire has become its most ruthless leader.
And that is how Michael Corleone becomes the Godfather.
If you want the explanation of godfather Movie part 2, then follow and I'll make it""".split())
C={"THE OLD BOSS":"heavy-set old man with slicked-back grey hair and a thin grey moustache, black tuxedo, black bow tie, one red rose on the lapel",
"THE YOUNG SOLDIER":"slim young man with short neat black side-parted hair, clean-shaven, plain olive-brown 1940s army uniform",
"THE YOUNGEST SON":"slim young man with short neat black side-parted hair, clean-shaven, black three-piece suit, white shirt, dark tie",
"THE ELDEST SON":"broad-shouldered man with short curly dark brown hair, white shirt with rolled sleeves, dark braces",
"THE GIRLFRIEND":"woman with shoulder-length auburn hair, dusty red 1940s dress with a white collar",
"THE SISTER":"young woman with dark brown curly hair pinned up, small gold earrings",
"THE DRUG LORD":"lean man with wavy dark hair and thick eyebrows, dark brown pinstripe suit, brown hat",
"THE CAPTAIN":"big man with white hair and a red angry face, plain dark blue 1940s police uniform and cap",
"THE BRIDE":"young woman with long dark brown wavy hair and big dark eyes, simple white village dress",
"THE HUSBAND":"slim man with slicked-back light brown hair, cream suit, loud orange shirt",
"THE RIVAL BOSS":"elderly man with silver hair and a thin silver moustache, grey suit, long black overcoat, black hat",
"THE OLD FRIEND":"tall thin older man with a long face, thin dark hair, brown suit and brown hat",
"THE GUY":"young man with big curly black hair, teal-grey button-up shirt with rolled sleeves, black jeans"}
R='''The Godfather Movie Explained.|HOOK: THE OLD BOSS sitting in a big leather chair in a very dark office, half of his face in shadow, one hand raised and a grey cat on his lap, thin light coming through the window blinds.
The movie begins in 1945,~1945|A 1940s New York street with rounded black cars and men in hats, a paper wall calendar hanging in a barber shop window that reads "1945".
at the wedding of Don Vito Corleone's daughter, Connie.|THE SISTER in a big white wedding dress and veil dancing in the middle of a sunny garden party, strings of paper lanterns, long tables of food and a small band playing.
Vito is the head of the Corleone crime family,|THE OLD BOSS standing in front of a big stone mansion, a long row of men in dark suits and hats standing behind him on both sides like a wall.
and people come to him seeking favors,|A nervous baker holding his hat in both hands in a dark wood-panelled office, bowing in front of the desk of THE OLD BOSS, more people waiting in line at the door.
knowing that refusing the Godfather is never easy.|A sweating man in a suit staring at a paper on a table, a pen being offered to him by a hand with a gold ring, two huge men in hats standing right behind his chair.
His youngest son, Michael, arrives with his girlfriend Kay|THE YOUNG SOLDIER and THE GIRLFRIEND walking arm in arm through a garden gate into a bright wedding party, guests turning their heads to look at them.
and makes one thing clear:|THE YOUNG SOLDIER at a small garden table, leaning towards THE GIRLFRIEND and speaking seriously, one hand flat on the white tablecloth, the party blurred behind them.
unlike his father and brothers, he wants to live a normal life.|THE YOUNG SOLDIER looking through a window at a small cosy house with a white fence and a swing, while a dark room full of men in black suits sits behind his back.
But everything changes when a drug lord named Sollozzo|THE DRUG LORD stepping out of a long black car at night in the rain, his face half hidden under his hat, a street lamp shining behind him.
approaches Vito with a business proposal.|THE DRUG LORD sitting in a dark office and leaning over the desk with a sly smile, sliding a closed leather folder towards THE OLD BOSS.
He wants the Corleone family to support his narcotics operation.|Stacks of wooden crates filled with plain white packages being unloaded from a ship at a foggy night harbour, THE DRUG LORD pointing the way with a gloved hand.
Vito refuses,|THE OLD BOSS in his office calmly pushing a leather folder back across the desk with two fingers and shaking his head, THE DRUG LORD frowning.
and soon after, gunmen attempt to assassinate him.|THE OLD BOSS at a street fruit stand in the evening, turning around in alarm, oranges rolling across the road, the long shadows of two men in hats falling over him.
Vito survives,|THE OLD BOSS lying in a white hospital bed with a bandage on his shoulder, his eyes just opening, morning light falling through the window.
but his eldest son Sonny takes control of the family.|THE ELDEST SON slamming his fist on a big wooden desk in a dark office, shouting orders, a group of men in suits listening, an empty leather chair behind him.
Meanwhile, Michael visits his father in the hospital|THE YOUNGEST SON walking alone down a long dim hospital corridor at night with a bunch of flowers in his hand, a single lamp glowing at the end.
and discovers that enemies have removed his bodyguards,|THE YOUNGEST SON standing in a hospital corridor in shock, three empty chairs next to a door, a half-eaten sandwich and a cup still steaming on the floor.
leaving him completely vulnerable.|THE OLD BOSS asleep and tiny in a hospital bed in the middle of a huge dark room, the door wide open, the shadow of a man in a hat stretching across the floor.
When a corrupt police captain attacks Michael,|THE CAPTAIN swinging his fist at THE YOUNGEST SON on the steps in front of a hospital at night, two policemen holding him by the arms, his hat flying off.
he realizes that staying out of the family business is no longer an option.|THE YOUNGEST SON with a bruised cheek looking at himself in a mirror, behind his reflection the dark figures of his whole family in black suits.
He volunteers to eliminate Sollozzo and the police captain.|THE YOUNGEST SON sitting calmly in an armchair with crossed legs in the middle of a dark office, THE ELDEST SON and other men in suits around him staring in disbelief.
During a carefully planned meeting at a restaurant,|THE YOUNGEST SON, THE DRUG LORD and THE CAPTAIN sitting at a small round table in a quiet old Italian restaurant, wine glasses and pasta in front of them, everyone tense.
Michael pulls out a hidden gun|Close-up of the hand of THE YOUNGEST SON reaching behind an old wall-mounted water tank in a small tiled bathroom, taking out a small object wrapped in cloth.
and kills them both.|An overturned restaurant table with a broken wine glass and red wine spilled over a white tablecloth, two empty fallen chairs, THE YOUNGEST SON walking out of the door in the background.
Now a wanted man,~WANTED|A brick wall at night covered with posters showing a drawing of the face of THE YOUNGEST SON under the word "WANTED", a policeman with a torch walking past.
Michael escapes to Sicily,|THE YOUNGEST SON in a flat cap and a simple brown waistcoat walking along a dusty road between golden hills and olive trees, an old stone village on the hilltop.
where he falls in love with a beautiful woman named Apollonia|THE BRIDE picking flowers on a sunny hillside and looking back, THE YOUNGEST SON in a flat cap standing completely frozen on the path, his hand on his heart.
and marries her.|THE BRIDE with a white veil and THE YOUNGEST SON walking out of a small stone village church, villagers throwing rice, a brass band and hills behind them.
Back in America, the Mafia war becomes increasingly brutal.|A dark 1940s city street at night with burning cars, broken shop windows and men in hats running through the smoke, newspapers blowing in the wind.
Sonny is betrayed by Connie's abusive husband, Carlo,|THE HUSBAND whispering into a telephone in a dark hallway with a guilty look, THE SISTER crying alone on a chair in the bright room behind him.
and murdered in an ambush.|An empty black 1940s car standing at a lonely toll booth on a country road, its door open and its windows cracked, a hat lying on the ground, grey sky.
Soon after, Michael loses Apollonia|THE BRIDE sitting behind the wheel of an old car in a sunny stone courtyard, smiling and waving, THE YOUNGEST SON on the steps stretching out his hand in sudden panic.
when a car bomb intended for him explodes.|A big orange fireball rising above the walls of an old stone villa, birds flying away from the olive trees, a white veil drifting down through the smoke.
Heartbroken, Michael eventually returns to America|THE YOUNGEST SON standing alone at the rail of a ship in a long black coat, his face empty and cold, a grey New York skyline in the fog ahead.
and marries Kay,|THE YOUNGEST SON putting a ring on the finger of THE GIRLFRIEND under autumn trees, golden leaves falling, she smiles and his face stays serious.
promising to make the family business completely legitimate.|THE YOUNGEST SON showing THE GIRLFRIEND a clean bright drawing of a hotel and a factory, while with his other hand behind his back he hides a black mask.
Meanwhile, Vito negotiates peace between the rival Mafia families.|THE OLD BOSS standing at the end of a very long table in a grand meeting room, both arms open, older men in suits sitting on both sides and listening.
But before dying, he reveals to Michael|THE OLD BOSS, now tired, in a loose shirt and an old hat, sitting in a sunny garden with THE YOUNGEST SON and leaning close to speak in his ear.
that Barzini was secretly responsible for the war|THE RIVAL BOSS standing in the dark above a chessboard with small figures of men in hats, moving two pieces against each other with thin strings.
and warns him that a traitor will eventually arrange|A group of men in dark suits shaking hands around a table, one of them hiding a small knife behind his back, his face in shadow.
a meeting to kill him.|An empty chair at a table in a dark room under one hanging lamp, a red target drawn on the back of the chair, shadows of men in hats waiting around it.
After Vito dies,|An old hat lying on the ground between green tomato plants in a sunny garden, a fallen orange beside it, a little boy standing further back.
Michael becomes the new Don.|THE YOUNGEST SON slowly sitting down in the big leather chair of a dark office, light through the blinds across his cold face, men in suits lowering their heads.
He discovers that even his trusted associate Tessio has betrayed him.|THE OLD FRIEND at a rainy cemetery bending down to whisper to THE YOUNGEST SON, a snake-shaped shadow behind him on a gravestone without writing.
But instead of confronting his enemies immediately,|THE YOUNGEST SON shaking hands with THE RIVAL BOSS and smiling politely, his other hand closed in a tight fist behind his back.
Michael waits for the perfect opportunity.|THE YOUNGEST SON sitting completely still in a dark office next to a big grandfather clock, his fingertips pressed together, his eyes on the clock.
During his nephew's baptism, Michael becomes the child's godfather|THE YOUNGEST SON in a grand candle-lit church holding a candle, a priest pouring water over a baby in a long white gown held by THE GIRLFRIEND.
while his men simultaneously eliminate|Four men in long coats and hats walking through four different doors at the same moment, seen side by side in one dark hallway, their faces in shadow.
the heads of the rival Mafia families.|A long meeting table with five big leather chairs, all empty and knocked over, hats and burning cigars left behind, one broken lamp swinging above.
He then confronts Carlo,|THE YOUNGEST SON in a long black coat standing in the doorway of a living room, THE HUSBAND jumping up from the sofa with a pale frightened face.
extracts a confession about Sonny's murder,|THE HUSBAND sitting on a chair, crying and covering his face with his hands, THE YOUNGEST SON leaning over him with one hand on the back of the chair.
and has him killed.|A black car driving away down a dark road at night, seen from behind, its windscreen cracked, one brown shoe lying on the gravel in the foreground.
Finally, Connie accuses Michael of murdering her husband.|THE SISTER in a black dress shouting and pointing at THE YOUNGEST SON in his office, tears on her face, papers flying off the desk.
Kay asks him directly whether it's true,|THE GIRLFRIEND standing close in front of THE YOUNGEST SON in a dark office, looking up into his eyes with a worried face, both hands on his jacket.
but Michael denies everything.|Close-up of THE YOUNGEST SON calmly shaking his head with a straight face, his large dark shadow on the wall behind him nodding.
In the final scene, Michael's associates approach him,|Three older men in dark suits and hats in their hands walking slowly across a dark office towards THE YOUNGEST SON, who stands in front of his desk.
kiss his hand and address him as Don Corleone.|An older man in a dark suit bowing deeply to kiss a ring on the hand of THE YOUNGEST SON, who looks straight ahead without a smile.
As Kay watches,|THE GIRLFRIEND standing alone in a bright hallway, looking through an open door into a dark office, her face slowly turning sad.
the office door slowly closes in her face.|Seen from the dark office, a heavy wooden door almost closed, only a thin strip of light left with half of the sad face of THE GIRLFRIEND in it.
The man who once wanted nothing to do with his family's criminal empire|THE YOUNG SOLDIER standing on a sunny path at a fork in the road, turning his back on a gigantic dark mansion with thunderclouds above it.
has become its most ruthless leader.|THE YOUNGEST SON sitting on a high dark throne made of leather chairs and black cars, rows of men in hats standing below him in the mist.
And that is how Michael Corleone|THE YOUNGEST SON in a black tuxedo in front of a tall mirror, fixing one red rose to his lapel, an old portrait of THE OLD BOSS on the wall beside him.
becomes the Godfather.|THE YOUNGEST SON sitting in a big leather chair in a very dark office, half of his face in shadow, one hand raised and a red rose on his lapel, a long line of people waiting at the door.
If you want the explanation|THE GUY sitting in an old empty cinema with a bucket of popcorn, turning around in his seat towards the viewer with a friendly curious smile, the light of the projector behind him.
of godfather Movie part 2,~PART 2|THE GUY proudly holding up a big round metal film reel can with a paper label that reads "PART 2", a red rose lying on top of it, a dark office with window blinds behind him.
then follow~FOLLOW|THE GUY pointing with both hands at one giant rounded red button on a wall that reads "FOLLOW", a big smile on his face, warm light around the button.
and I'll make it|THE GUY working happily at a wooden desk at night, drawing film scenes on many sheets of paper, a warm desk lamp, a film projector and a cup of coffee beside him.'''
build("godfather_explained","The Godfather Movie Explained",R,C,T,r"Godfather|Vito|Corleone|Michael|Sonny|Connie|\bKay\b|Carlo|Barzini|Tessio|Sollozzo|Apollonia|stick")
