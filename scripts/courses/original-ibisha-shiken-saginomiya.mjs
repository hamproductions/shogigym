export default {
  id: 'ibisha-vs-shikenbisha--saginomiya',
  title: '鷺宮定跡：飛車と左の銀で３筋を破る',
  titleEn: 'Saginomiya vs Fourth File Rook: Rook and Left Silver on the Third File',
  myStrategy: 'ibisha',
  opponentStrategy: 'shikenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '鷺宮定跡の３八飛・３五歩と左銀の進出という標準的な構想から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、角二枚を得たあとの攻め、相手の別の応手、失敗例はエンジンで検証した。説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '飛車を３八、左の銀を４六から３五へ運び、３筋に力を集めた。打たれた角を銀で取り、３筋を歩で破って桂も手に入れた。飛車を交換したあと、守りのない後手陣の奥へ飛車を打ち込んでいる。',
  goalLabel: '角を二枚手に入れ、後手陣の奥へ飛車を打つ',
  ideas: [
    {
      ja: '歩が銀に当たると同時に角道も開いたら、銀を逃がす前に角を交換します。相手は取り返すのに一手使うので、そのあとで銀を得な場所へ動かせます。',
      en: 'When a pawn hits your silver and opens the bishops’ diagonal at the same time, trade bishops before you save the silver. The opponent spends a move recapturing, and then your silver can step away with a gain.',
    },
    {
      ja: '相手が角を持っていたら、銀を動かす前に、その銀がどのマスを見張っているかを確かめます。見張りの消えたマスに角を打たれると、二つの駒を同時に狙われます。',
      en: 'When the opponent has a bishop in hand, check which squares your silver is watching before you move it. A bishop dropped on a square it no longer watches can attack two pieces at once.',
    },
    {
      ja: '桂は、真正面にいる駒を取れません。相手の桂のすぐ前に歩を打つと、桂を取れるだけでなく、そこから敵陣へ成り込めます。',
      en: 'A knight cannot capture the piece right in front of it. Drop a pawn there: it threatens to take the knight and to promote at the same time.',
    },
    {
      ja: 'ただに見える歩を取る前に、二つ先の斜めに相手の桂がいないかを見ます。桂は離れたマスを守るので、いちばん見落としやすい守り駒です。',
      en: 'Before you take a pawn that looks free, check for a knight two ranks behind it and one file over. Knights guard from a distance, so they are the easiest defenders to miss.',
    },
  ],
  goalSfen: 'ln1g2R1l/1ks1g4/ppp3spp/3pp4/5p1P1/2P1P4/PP1P1P2P/2KGGS3/LN5NL w 2BNrs2p 1',
  rootComment:
    '後手は飛車を４筋へ動かす「四間飛車」です。２筋は後手の角が守っているので、先手は飛車を３八へ移し、左の銀も運んで、二枚の力を３筋に集めます。後手は途中で歩を突いて銀に当て、角の道まで開けてきます。銀と角のどちらを先に動かすかが、このコースの山場です。',
  rootCommentEn:
    'Gote plays Fourth File Rook, which means the rook moves to the fourth file. Gote’s bishop guards the second file, so Sente moves the rook to 3h, brings up the left silver and gathers both on the third file. Along the way Gote pushes a pawn that hits the silver and opens the bishops’ diagonal. Whether to move the silver or the bishop first is the key moment of this course.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b4b 5g5f 3a3b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 6i6h 6c6d 3g3f 5c5d 2h3h 3b4c 3f3e',
    notes: {
      0: '▲２六歩。飛車の前の歩を進めます。相手が２筋を守りに来れば、別の筋が手薄になります。',
      2: '▲７六歩で角の道を開けます。このコースでは、この角をいつ交換するかが大事になります。',
      3: '△４四歩で角の道が閉じました。今はどちらからも角を交換できません。',
      4: '▲２五歩。次に２四で歩をぶつける手を見せます。後手は受けなければなりません。',
      5: '△３三角で２四を守りました。２筋が堅いので、先手は隣の３筋へ攻めを移します。',
      6: '▲４八銀。あとで飛車が横へ動くと右側が空くので、この銀を留守番に残します。',
      7: '△４二飛。飛車を４筋へ動かす四間飛車です。',
      8: '▲５六歩。左の銀が５七へ上がれるように、場所を空けます。',
      9: '△３二銀。次に４三へ上がって、前の歩を守るつもりです。',
      10: '▲６八玉。攻めるのは盤の右側なので、玉は左へ歩かせます。',
      12: '▲７八玉。攻める場所から玉が離れました。',
      14: '▲５八金。銀が前へ出たあとの中央を、金で守っておきます。',
      15: '△８二玉。後手の玉は、戦いからいちばん遠い所に入りました。',
      16: '▲６八銀。攻めに使う左の銀を動かし始めます。',
      17: '△７二銀で、銀が玉の横に付きました。これは「美濃囲い」という形です。',
      18: '▲５七銀。次に４六へ出ると、飛車と同じ３筋を狙えます。',
      20: '▲６八金。玉の横に金が二枚並びました。急ぐ攻めなので、囲いはこれで十分です。',
      22: '▲３六歩。攻める筋の歩を進めて、ぶつける準備をします。',
      24: '▲３八飛。３筋の歩を、飛車が後ろから押す形です。歩がなくなれば、すぐ飛車が働きます。',
      25: '△４三銀。３四の歩を銀で守りました。',
      26: '▲３五歩。飛車の後押しがある筋で、歩をぶつけます。',
    },
    notesEn: {
      0: '▲2六歩 advances the pawn in front of the rook. If Gote gathers defenders on the second file, another file becomes thin.',
      2: '▲7六歩 opens the bishop’s diagonal. When to trade this bishop will be the big question of this course.',
      3: '△4四歩 closes the diagonal. For now neither side can trade bishops.',
      4: '▲2五歩 shows the threat of a pawn exchange on 2d, and Gote has to answer it.',
      5: '△3三角 guards 2d. The second file is solid, so Sente will switch to the third file next to it.',
      6: '▲4八銀 stays home as a guard. Once the rook moves sideways, the right side needs it.',
      7: '△4二飛 moves the rook to the fourth file. This is Fourth File Rook.',
      8: '▲5六歩 makes room for the left silver to step up to 5g.',
      9: '△3二銀 plans to step up to 4c and guard the pawns in front.',
      10: '▲6八玉. The attack will be on the right, so the king walks to the left.',
      12: '▲7八玉. The king is now away from the side where Sente attacks.',
      14: '▲5八金 guards the center for the time when the silver has gone forward.',
      15: '△8二玉. Gote’s king has reached the place farthest from the fight.',
      16: '▲6八銀 starts the left silver on its way to the attack.',
      17: '△7二銀 puts a silver beside the king. This shape is called the Mino castle.',
      18: '▲5七銀 is ready to go to 4f and aim at the third file together with the rook.',
      20: '▲6八金. Two golds stand next to the king. That is enough castle for a quick attack.',
      22: '▲3六歩 advances the pawn on the file Sente will attack, ready to make contact.',
      24: '▲3八飛 puts the rook behind the third-file pawn. Once that pawn is gone, the rook acts at once.',
      25: '△4三銀 guards the pawn on 3d.',
      26: '▲3五歩 makes contact on the file the rook supports.',
    },
    asks: {
      18: 'このあと戦う筋へ、左から動かし始めた攻めの駒を送ります。前に空けておいた場所を使ってください。',
      24: '２筋は角に守られています。いちばん強い攻め駒を、これから戦いを起こす筋の後ろへ移してください。',
      26: '飛車の応援が入りました。その力が働くように、戦いを始めてください。',
    },
    asksEn: {
      18: 'Send the attacker you started moving on the left toward the file where you will fight. Use the square you emptied earlier.',
      24: 'The bishop guards the second file. Move your strongest attacker behind the file where you will start the fight.',
      26: 'Your rook is in support. Start the fight so that its power counts.',
    },
    branches: [
      {
        kind: 'main',
        moves: '3d3e 5g4f',
        asks: { 1: '飛車だけで歩を取り返すと、あとが続きません。同じ場所を狙う駒を、もう一枚増やしてください。' },
        asksEn: { 1: 'Taking back with the rook alone leaves no follow-up. Bring a second attacker to bear on the same square.' },
        notes: {
          0: '△同歩で歩を取りました。この歩には、もう３八の飛車が当たっています。',
          1: '▲４六銀。３五の歩を、飛車と銀の二枚で狙います。銀で取れれば、飛車を後ろに残して攻められます。',
        },
        notesEn: {
          0: '△同歩 takes the pawn, but the rook on 3h already attacks it there.',
          1: '▲4六銀. Rook and silver now both aim at the pawn on 3e. If the silver takes it, the rook stays behind in support.',
        },
        branches: [
          {
            kind: 'main',
            moves: '4d4e',
            notes: { 0: '△４五歩。銀に当てながら、角の道も開けてきました。一手で二つの狙いを持つ、うるさい反撃です。' },
            notesEn: { 0: '△4五歩 hits the silver and opens the bishop’s diagonal at the same time. One move, two threats.' },
            branches: [
              {
                kind: 'main',
                moves: '8h3c+ 2a3c',
                asks: { 0: '銀が歩に狙われ、角どうしも向かい合いました。相手に一手使わせるには、どちらから動きますか？' },
                asksEn: { 0: 'A pawn attacks your silver, and the bishops face each other. Which one do you move first so that Gote has to spend a move?' },
                notes: {
                  0: '▲３三角成。先に角を交換します。後手は取り返すしかなく、銀を取る時間がありません。',
                  1: '△同桂と取り返しました。先手はここで、狙われている銀を動かします。',
                },
                notesEn: {
                  0: '▲3三角成 trades bishops first. Gote has to recapture and has no time to take the silver.',
                  1: '△同桂 recaptures. Now Sente can deal with the attacked silver.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '4f3e',
                    asks: { 0: '歩に狙われた駒がまだ残っています。逃げるだけでなく、渡した歩を取り返し、飛車とも力を合わせられる場所へ動かしてください。' },
                    asksEn: {
                      0: 'One of your pieces is still under attack. Do not only run: move it where it wins your pawn back and works together with the rook.',
                    },
                    notes: { 0: '▲３五銀。逃げながら歩を取り返しました。後ろの飛車が支えていて、４四と２四も見張っています。' },
                    notesEn: { 0: '▲3五銀 escapes and wins the pawn back. The rook supports it, and it watches 4d and 2d.' },
                    branches: [
                      {
                        kind: 'main',
                        slip: true,
                        moves: 'B*4d 3e4d 4c4d P*3d 4b3b 3d3c+ 3b3c 3h3c+ 4d3c R*3a',
                        asks: {
                          1: '打たれた角は、あなたの駒と当たり合っています。取り返されることも計算して、得になる手を選んでください。',
                          3: '３筋に銀がいなくなり、飛車の前が空きました。真正面を取れない駒を、いちばん安い駒で攻めてください。',
                          7: 'と金が飛車に取られました。取り返して、強い駒どうしの交換にしてください。',
                          9: 'いちばん強い駒が手に入りました。破ったばかりの筋の一番奥に、守りのいない場所があります。',
                        },
                        asksEn: {
                          1: 'The dropped bishop and one of your pieces attack each other. Count the recapture too, and choose the profitable move.',
                          3: 'The silvers have left the third file, and your rook has an open road. Use your cheapest piece against the one that cannot capture straight ahead.',
                          7: 'A rook took your tokin. Take back, so that the strong pieces are traded.',
                          9: 'You now hold the strongest piece. At the far end of the file you just broke open, nobody is on guard.',
                        },
                        notes: {
                          0: '△４四角。持ち駒の角で銀に当ててきました。でも、そこは先手の銀が進める場所です。',
                          1: '▲同銀。角をそのまま取ります。銀を取り返されても、銀一枚で角が手に入ります。',
                          2: '△同銀。先手は角を二枚持ちました。後手の銀も３筋の守りから離れています。',
                          3: '▲３四歩。桂の目の前に打ちます。桂は真正面の駒を取れないので、次は桂を取って成れます。',
                          4: '△３二飛。飛車を回して、３筋を守りに来ました。',
                          5: '▲３三歩成。桂を取って、と金を作りました。と金は金と同じ動きをします。',
                          6: '△同飛と取るしかありません。',
                          7: '▲同飛成。と金を取った飛車を、こちらの飛車で取ります。',
                          8: '△同銀。飛車どうしが交換になりました。',
                          9: '▲３一飛。守りのいない一番奥に打ちます。１一の香と６一の金を、横から狙っています。',
                        },
                        notesEn: {
                          0: '△4四角 drops the bishop to attack the silver. But the silver can move to that very square.',
                          1: '▲同銀 takes the bishop. Even after the recapture, Sente has a bishop for a silver.',
                          2: '△同銀. Sente now holds two bishops, and Gote’s silver has left the defense of the third file.',
                          3: '▲3四歩 is dropped right in front of the knight. A knight cannot capture straight ahead, so next this pawn takes it and promotes.',
                          4: '△3二飛 brings the rook over to defend the third file.',
                          5: '▲3三歩成 takes the knight and makes a tokin, a promoted pawn that moves like a gold.',
                          6: '△同飛 has to take.',
                          7: '▲同飛成. Sente’s rook takes the rook that captured the tokin.',
                          8: '△同銀. The rooks have been traded.',
                          9: '▲3一飛 lands on the back rank, where nobody defends. It attacks the lance on 1a and the gold on 6a from the side.',
                        },
                        comment:
                          '先手は角二枚と桂を持ち、飛車も敵陣に入りました。取った駒の数で大きく得をしています。後手も飛車を持っているので、次は香を取りながら、自陣に打たれる飛車に気をつけます。',
                        commentEn:
                          'Sente holds two bishops and a knight, and the rook is inside Gote’s camp. That is a big gain. Gote has a rook in hand too, so take the lance next and watch for a rook drop in Sente’s own camp.',
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: 'P*3d 3e3d 4c3d 3h3d',
                        asks: {
                          1: '前へ出た駒に、歩を当てられました。飛車が後ろに控えています。下がらずに得をする手はありますか？',
                          3: '銀が取られました。応援の駒の出番です。',
                        },
                        asksEn: {
                          1: 'A pawn attacks the piece you brought forward. Your rook waits right behind it. Can you gain something without stepping back?',
                          3: 'Your silver was taken. Now your support comes into play.',
                        },
                        notes: {
                          0: '△３四歩。歩を打って、銀を追い返しに来ました。',
                          1: '▲同銀。引かずに歩を取り、銀どうしをぶつけます。後ろの飛車が支えています。',
                          2: '△同銀と取りました。',
                          3: '▲同飛。銀を取り返し、歩も一枚得しました。次は守りのない３三の桂を取って、龍（成った飛車）を作る狙いです。',
                        },
                        notesEn: {
                          0: '△3四歩 is dropped to push the silver back.',
                          1: '▲同銀 takes the pawn instead of retreating and offers a silver trade. The rook stands behind it.',
                          2: '△同銀 accepts.',
                          3: '▲同飛 regains the silver and is a pawn ahead. Next it wants to take the unguarded knight on 3c and make a dragon.',
                        },
                        comment:
                          '銀を交換し、歩を一枚得しました。△４三金と飛車に当てられたら、▲３六飛と引けば安全です。３筋の歩が消えたので、次の攻めも同じ筋から続けられます。',
                        commentEn:
                          'Silvers are traded and Sente is a pawn ahead. If Gote attacks the rook with △4三金, ▲3六飛 is safe. With no pawns left on the third file, the next attack can come down the same file.',
                      },
                      {
                        kind: 'alt',
                        moves: '3c2e',
                        notes: { 0: '△２五桂。歩を取りながら跳ねました。桂がいた３三が、ぽっかり空いています。' },
                        notesEn: { 0: '△2五桂 jumps out and takes a pawn, leaving an empty hole on 3c behind it.' },
                        branches: [
                          {
                            kind: 'main',
                            moves: 'P*3d 4b3b B*3c',
                            asks: {
                              0: '桂を追いかけたくなりますが、銀には見張りの仕事があります。桂のいた穴の手前に、攻めの足場を作ってください。',
                              2: '歩の足場ができ、その先が空いています。守りの付いた形で、強い駒を打ち込んでください。',
                            },
                            asksEn: {
                              0: 'It is tempting to chase the knight, but your silver has watching to do. Build a foothold just in front of the hole the knight left.',
                              2: 'Your pawn is a foothold, and the square beyond it is empty. Drop a strong piece where that pawn protects it.',
                            },
                            notes: {
                              0: '▲３四歩。３五の銀が支える歩です。空いた３三へ駒を打ち込む足場になります。',
                              1: '△３二飛。３筋を守りながら、３四の歩も狙ってきました。',
                              2: '▲３三角。３四の歩に守られながら、１一の香を狙います。△同飛なら▲同歩成で飛車が取れます。',
                            },
                            notesEn: {
                              0: '▲3四歩 is supported by the silver on 3e. It is a foothold for a drop on the empty square 3c.',
                              1: '△3二飛 defends the third file and aims at the pawn on 3d.',
                              2: '▲3三角 is protected by the pawn on 3d and aims at the lance on 1a. If △同飛, ▲同歩成 wins the rook.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                slip: true,
                                moves: '3b3c 3d3c+',
                                notes: {
                                  0: '△同飛。飛車で角を取ってきました。',
                                  1: '▲同歩成。足場の歩で飛車を取り、と金まで作りました。角一枚で飛車が手に入っています。',
                                },
                                notesEn: {
                                  0: '△同飛 takes the bishop with the rook.',
                                  1: '▲同歩成. The foothold pawn takes the rook and becomes a tokin. Sente got a rook for a bishop.',
                                },
                                asks: { 1: '打ち込んだ駒が取られました。このために用意しておいた足場を使ってください。' },
                                asksEn: { 1: 'Your dropped piece was taken. Use the foothold you prepared for exactly this.' },
                                comment: 'と金が４三の銀にも当たっています。次は▲４三とと銀を取り、持ち駒の飛車を後手陣へ打ち込みます。',
                                commentEn: 'The tokin also attacks the silver on 4c. Next, take it with ▲4三と and drop the rook into Gote’s camp.',
                              },
                              {
                                kind: 'alt',
                                moves: '1a1b 3c1e+',
                                notes: {
                                  0: '△１二香で角の狙いから逃げました。',
                                  1: '▲１五角成。敵陣から出る手でも成れます。馬（成った角）になって、隣の２五の桂に当てました。',
                                },
                                notesEn: {
                                  0: '△1二香 steps out of the bishop’s line.',
                                  1: '▲1五角成. A move that starts inside the enemy camp can promote too. The new horse attacks the knight next to it on 2e.',
                                },
                                asks: { 1: '香には逃げられました。敵陣から出る手でも成れることを使い、前へ出すぎた桂を狙ってください。' },
                                asksEn: {
                                  1: 'The lance escaped. A move that leaves the enemy camp can also promote: use that to go after the knight that came too far.',
                                },
                                comment: '馬ができ、次に桂を取れます。馬は自陣の近くに引くと、守りにも強い駒です。',
                                commentEn: 'Sente has a horse and can take the knight next. A horse near home is also a strong defender.',
                              },
                              {
                                kind: 'alt',
                                slip: true,
                                moves: '7c7d 3c1a+',
                                notes: {
                                  0: '△７四歩。香が狙われているのに、別の場所を指しました。',
                                  1: '▲１一角成。香を取って馬を作ります。相手が受けなければ、狙いをそのまま実行します。',
                                },
                                notesEn: {
                                  0: '△7四歩 plays elsewhere although the lance is under attack.',
                                  1: '▲1一角成 takes the lance and makes a horse. When a threat is ignored, carry it out.',
                                },
                                comment: '香を一枚得し、馬もできました。次は馬を中央へ戻し、攻めと守りの両方に使います。',
                                commentEn: 'Sente won a lance and made a horse. Next, bring the horse back toward the center, where it attacks and defends.',
                                asks: { 1: '狙っていた駒を、後手は助けませんでした。狙いをそのまま実行してください。' },
                                asksEn: { 1: 'Gote did nothing about the piece you were aiming at. Carry out your threat.' },
                              },
                            ],
                          },
                          {
                            kind: 'deviation',
                            moves: '3e2f B*4d 2f2e 4d9i+',
                            notes: {
                              0: '▲２六銀。桂を取りに行きました。でも銀が３五を離れたので、４四を見張る駒がいません。',
                              1: '△４四角。見張りの消えた場所に角を打たれました。２六の銀と９九の香が、一度に狙われています。',
                              2: '▲２五銀。桂を取りながら逃げましたが、一手で二つは助けられません。',
                              3: '△９九角成。香を取られ、馬が玉の近くに入りました。',
                            },
                            notesEn: {
                              0: '▲2六銀 goes after the knight. But once the silver leaves 3e, nobody watches 4d.',
                              1: '△4四角. Gote drops the bishop on the unwatched square. It attacks the silver on 2f and the lance on 9i together.',
                              2: '▲2五銀 escapes and wins the knight, but one move cannot save two pieces.',
                              3: '△9九角成 takes the lance, and a horse has entered near Sente’s king.',
                            },
                            punishNote: '▲２六銀と引くと４四の見張りがいなくなり、△４四角で銀と香を同時に狙われます。',
                            punishNoteEn: 'When the silver drops back, nobody watches 4d, and △4四角 attacks the silver and the lance together.',
                            comment: '桂が取れそうでも、銀が今どこを守っているかを先に考えます。▲３四歩なら、銀は見張りを続けたまま攻められました。',
                            commentEn:
                              'Even with a knight on offer, Sente should first ask what the silver is guarding now. With ▲3四歩 the silver would have kept watching while Sente attacked.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '4f4e 3c4e',
                    punishNote: '▲４五銀と歩を取ると、△同桂で銀をただで取られます。３三の桂は、二つ先の４五を守っていました。',
                    punishNoteEn: 'Taking the pawn with ▲4五銀 loses the silver to △同桂. The knight on 3c was guarding 4e, two ranks ahead.',
                    notes: { 1: '△同桂。銀を取られました。桂は次に、５七や３七へ成り込む手も見せています。' },
                    notesEn: { 1: '△同桂 takes the silver, and the knight can jump on to 5g or 3g next and promote.' },
                    comment: '角を取り返した桂は、前より強い場所にいます。歩を取る前に、動いたばかりの駒がどこへ利くかを見ます。',
                    commentEn:
                      'The knight that recaptured the bishop now stands on a stronger square. Before taking a pawn, see what the piece that just moved is guarding.',
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '4f5g 3c8h+ 7h8h',
                punishNote: '▲５七銀と逃げるだけだと、△８八角成で先に角を交換されます。渡した歩は返ってこず、攻めの銀も戻ってしまいました。',
                punishNoteEn: 'Only running with ▲5七銀 lets Gote trade first with △8八角成. The pawn is not won back, and the attacking silver has gone home.',
                notes: { 1: '△８八角成。角の交換は、後手の都合のよいときに始まりました。', 2: '▲同玉。玉まで二枚の金から離れてしまいました。' },
                notesEn: { 1: '△8八角成. The bishop trade starts when it suits Gote.', 2: '▲同玉. Even the king has been pulled away from its two golds.' },
                comment: '銀が狙われたら、逃げる前に角を見ます。こちらから角を交換すれば、銀は歩を取りながら前へ出られました。',
                commentEn:
                  'When the silver is attacked, look at the bishops before running. If Sente trades first, the silver gets to move forward and take a pawn.',
              },
            ],
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '7c7d 3e3d 4c3d 3h3d',
        asks: {
          1: '後手はぶつかった歩を放っておきました。先に取ると、後手の大事な駒に何が起きるか見てください。',
          3: '銀が前へ出てきました。その銀を守る駒がいるか、確かめてください。',
        },
        asksEn: {
          1: 'Gote left the pawns in contact and played elsewhere. If you take first, what happens to one of Gote’s strong pieces?',
          3: 'The silver has come forward. Check whether anything protects it.',
        },
        notes: {
          0: '△７四歩。ぶつかった歩を放っておいて、別の場所を指しました。',
          1: '▲３四歩。歩を取りながら、すぐ前の３三の角に当てます。放っておけば角が取れます。',
          2: '△同銀。角は助けましたが、銀が飛車の正面へ出てきました。',
          3: '▲同飛。この銀を守る駒はありません。銀をただで取りました。',
        },
        notesEn: {
          0: '△7四歩 ignores the contact and plays elsewhere.',
          1: '▲3四歩 takes a pawn and attacks the bishop right in front of it on 3c. If ignored, it wins the bishop.',
          2: '△同銀 saves the bishop, but the silver has stepped right in front of the rook.',
          3: '▲同飛. Nothing protects this silver, so Sente takes it for free.',
        },
        comment: '銀を丸ごと得しました。角を△２二角と逃がすほうが、後手は粘れました。次は飛車を３八へ戻しておき、取った銀を攻めに使います。',
        commentEn:
          'Sente has won a whole silver. Moving the bishop away with △2二角 was a tougher defense. Next, take the rook back to 3h and use the extra silver in the attack.',
      },
    ],
  },
}
