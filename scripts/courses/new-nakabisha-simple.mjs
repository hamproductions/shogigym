const rookInTheCenter = [
  {
    kind: 'main',
    moves: '5a4b 7i6h 4b3b 5i4h 6a5b 4h3h',
    notes: {
      1: '▲６八銀と、中央へ向かう銀を動かします。',
      3: '▲４八玉と右へ動きます。飛車がいなくなった右側に玉を囲います。',
      5: '▲３八玉と、もう一つ離します。中央の戦いから遠くなりました。',
    },
    notesEn: {
      1: '▲6八銀 starts the silver toward the center.',
      3: '▲4八玉 goes right, into the space the rook left.',
      5: '▲3八玉 takes one more step away from the center fight.',
    },
    branches: [
      {
        kind: 'main',
        moves: '3a4b 6h5g 7c7d 5g5f 2b3a 5e5d',
        notes: {
          1: '▲５七銀と中央に進めます。',
          3: '▲５六銀と出ます。飛車・銀・歩が真ん中にそろいました。',
          4: '△３一角と角を引きました。１一までの斜めの道から、角がいなくなりました。',
          5: '▲５四歩と突きます。じゃまをしていた歩がどいて、７七の角の道が１一まで通りました。',
        },
        notesEn: {
          1: '▲5七銀 moves into the center.',
          3: '▲5六銀 comes out. Rook, silver and pawn are lined up in the middle.',
          4: '△3一角 pulls the bishop back, off the long diagonal to 1a.',
          5: '▲5四歩 steps out of the way. The bishop on 7g now sees all the way to 1a.',
        },
        asks: {
          3: '中央の攻めに、もう一枚加えたいところです。伸ばした歩を後ろから支えてください。',
          5: '相手の角が場所を変えました。７七の角から右上へ、線をたどってください。じゃまをしている駒はどれですか。',
        },
        asksEn: {
          3: 'You want one more piece in the center attack. Support the advanced pawn from behind.',
          5: 'Their bishop has moved. Follow the diagonal from your bishop on 7g. Which piece is in the way?',
        },
        branches: [
          {
            kind: 'main',
            slip: true,
            moves: '5c5d',
            notes: { 0: '△同歩と、自然に取りました。でも、角の道は開いたままです。' },
            notesEn: { 0: '△同歩 takes, as most players would. But the bishop’s road is still open.' },
            branches: [
              {
                kind: 'main',
                moves: '7g1a+ 4b3c 6i7h 3c2b 1a1b 8e8f 8g8f 8b8f',
                notes: {
                  0: '▲１一角成と飛び込みます。香を取り、馬（成った角）もできました。',
                  1: '△３三銀と、馬の帰り道をふさぎました。',
                  2: '▲７八金と上がり、角がいなくなった８筋を守ります。',
                  3: '△２二銀と馬に当ててきました。',
                  4: '▲１二馬と一つ下がってかわします。',
                  5: '△８六歩と、８筋から攻めてきました。',
                  6: '▲同歩と取ります。',
                  7: '△同飛と、飛車が前へ出てきました。',
                },
                notesEn: {
                  0: '▲1一角成 dives in, takes the lance and becomes a horse, a promoted bishop.',
                  1: '△3三銀 blocks the horse’s way home.',
                  2: '▲7八金 guards the eighth file, which the bishop has left.',
                  3: '△2二銀 attacks the horse.',
                  4: '▲1二馬 steps back one square.',
                  5: '△8六歩 attacks on the eighth file.',
                  6: '▲同歩 takes.',
                  7: '△同飛 brings the rook forward.',
                },
                asks: {
                  0: '歩が一枚動いて、長い道が開きました。走れる駒を走らせてください。',
                  2: '攻めは成功しました。今度は、角が守っていた場所が空いています。',
                },
                asksEn: {
                  0: 'One pawn moved and a long road opened. Send the piece that can use it.',
                  2: 'The attack worked. Now look at the place your bishop used to guard.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: 'P*8h',
                    notes: { 0: '▲８八歩と低く打って飛車を止めます。香を得したまま受け切れます。' },
                    notesEn: { 0: '▲8八歩 stops the rook with a low drop. Sente keeps the extra lance and holds.' },
                    asks: { 0: '飛車が目の前まで来ました。安い駒で、成り込みを止めてください。' },
                    asksEn: { 0: 'The rook has come right up to you. Stop it from promoting with something cheap.' },
                    comment: '香を得して馬ができ、先手が優勢です。持ち駒の香を５筋に打つと、飛車と一緒に中央を攻められます。',
                    commentEn:
                      'Sente won a lance and made a horse, and is clearly better. Drop the lance on the fifth file to attack the center together with the rook.',
                  },
                  {
                    kind: 'alt',
                    moves: 'P*8g 8f7f L*7g 7f5f 5h5f',
                    notes: {
                      0: '▲８七歩と打って、飛車を追い返す手もあります。',
                      1: '△７六飛と、歩を取って横へ逃げました。',
                      2: '▲７七香と打ちます。飛車は、どこへ動いても取られてしまいます。',
                      3: '△５六飛と、取られる前に銀を取りました。',
                      4: '▲同飛と飛車を取り返します。銀と飛車の交換で、先手の大きな得です。',
                    },
                    notesEn: {
                      0: '▲8七歩 is also good. It chases the rook away.',
                      1: '△7六飛 runs sideways and takes a pawn.',
                      2: '▲7七香 drops the lance right behind the rook. Wherever the rook goes, it can be taken.',
                      3: '△5六飛 takes a silver before the rook falls.',
                      4: '▲同飛 takes the rook. Sente gave a silver for it, a big gain.',
                    },
                    asks: { 2: '飛車が歩を取って逃げました。まわりのマスを見て、逃げ道のない飛車をつかまえてください。' },
                    asksEn: { 2: 'The rook ran sideways and took a pawn. Look at the squares around it, and catch a rook with nowhere to go.' },
                    comment: '取った香が、すぐに飛車をつかまえました。次は持ち駒の飛車を敵陣へ打ち込みます。',
                    commentEn: 'The captured lance went straight to work and caught the rook. Next, drop the rook in hand into Gote’s camp.',
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '5f4e 3a2b',
                notes: {
                  0: '▲４五銀と、銀を進めることを急ぎました。',
                  1: '△２二角と戻られ、開いた道がまたふさがりました。',
                },
                notesEn: {
                  0: '▲4五銀 hurries the silver forward instead.',
                  1: '△2二角 returns, and the open road is blocked again.',
                },
                punishNote: '角が成れるのは今だけです。一手待つと、相手の角が斜めの道に戻ってきます。',
                punishNoteEn: 'The bishop can promote only now. Wait one move, and their bishop comes back to the diagonal.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '4b3c 5d5c+ 6b5c 3h2h',
            notes: {
              0: '△３三銀と上がり、角の道を銀でふさぎました。後手の一番よい受けです。',
              1: '▲５三歩成と、取られる前に歩を交換します。',
              2: '△同銀と取りました。',
              3: '▲２八玉と囲いを進めます。角が成れないときは、急がずに形を整えます。',
            },
            notesEn: {
              0: '△3三銀 blocks the bishop’s road with a silver. This is Gote’s best defense.',
              1: '▲5三歩成 trades the pawn before it can be taken.',
              2: '△同銀 takes.',
              3: '▲2八玉 goes on with the castle. When the bishop cannot promote, there is no need to hurry.',
            },
            asks: {
              1: '角の道はふさがれ、中央では次に後手から取られます。その前に、あなたから交換してください。',
              3: '角の道はふさがれました。急いで攻める手がないとき、どこに手をかけますか。',
            },
            asksEn: {
              1: 'Your bishop’s road is closed, and Gote is about to take in the center. Make the trade yourself first.',
              3: 'The bishop’s road is closed. When there is no quick attack, where is a move well spent?',
            },
            comment: '５筋の歩を交換し、形勢はほぼ互角です。玉を囲い終えたら、５六の銀を４五へ出して攻めを続けます。',
            commentEn: 'The center pawns are traded and the game is about even. Once the king is castled, bring the silver from 5f to 4e and keep attacking.',
          },
          {
            kind: 'alt',
            moves: '4c4d 5d5c+ 6b5c P*5d 5c6d 7g4d 3a2b 4d2b+',
            notes: {
              0: '△４四歩と突いて、角の道を止めました。',
              1: '▲５三歩成と取り込み、中央の守りを崩します。',
              2: '△同銀右と、６二の銀で取りました。',
              3: '▲５四歩と打って銀を追います。',
              4: '△６四銀と逃げました。４四の歩を守る駒が減りました。',
              5: '▲４四角と歩を取ります。角がまた前へ出られました。',
              6: '△２二角とぶつけてきました。',
              7: '▲同角成と王手で交換します。一歩得で、５四の歩も敵陣の前に残りました。',
            },
            notesEn: {
              0: '△4四歩 closes the bishop’s line.',
              1: '▲5三歩成 breaks into the center.',
              2: '△同銀右 takes with the silver from 6b.',
              3: '▲5四歩 chases the silver.',
              4: '△6四銀 runs, leaving 4d with one defender less.',
              5: '▲4四角 takes the pawn, and the bishop is out in front again.',
              6: '△2二角 offers a trade.',
              7: '▲同角成 trades with check. Sente is a pawn up, and the pawn on 5d stays at Gote’s door.',
            },
            asks: {
              1: '角の道は止められましたが、中央はまだぶつかっています。先に敵陣へ踏み込んで、守りを崩してください。',
              5: '銀が追われて動きました。守られていない歩が残っています。',
            },
            asksEn: {
              1: 'Your bishop is blocked, but the center is still in contact. Step into the enemy camp first and break up the defense.',
              5: 'The silver was chased away. A pawn has been left without protection.',
            },
            comment: '一歩得で、５四の歩が後手の金と銀をじゃましています。飛車と銀で中央から攻め続けます。',
            commentEn: 'Sente is a pawn ahead, and the pawn on 5d cramps Gote’s golds and silvers. Keep attacking the center with rook and silver.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '2b3c 6h5g 3b2b 5g5f 4a3b',
        notes: {
          0: '△３三角と上がり、角を斜めの道に残しました。',
          1: '▲５七銀と中央に進めます。',
          3: '▲５六銀と、いつもの形を作ります。',
          4: '△３二金と玉を固めました。角はまだ７七の角と向かい合っています。',
        },
        notesEn: {
          0: '△3三角 keeps the bishop on the long diagonal.',
          1: '▲5七銀 moves into the center.',
          3: '▲5六銀 builds the usual shape.',
          4: '△3二金 firms up the king. The bishops still face each other.',
        },
        asks: {
          1: '相手の角は斜めの道に残りました。中央を急がず、攻めに使う駒を歩の後ろへ近づけてください。',
        },
        asksEn: {
          1: 'Gote’s bishop stays on the long diagonal. Do not rush the center. Bring an attacker up behind your pawn there.',
        },
        branches: [
          {
            kind: 'main',
            moves: '5f4e 5c5d 5e5d',
            notes: {
              0: '▲４五銀と出て、３四の歩を狙います。５四へは、まだ突きません。',
              1: '△５四歩と、後手から中央を突いてきました。',
              2: '▲同歩と取ります。５四の歩が後手の陣地に食い込みました。',
            },
            notesEn: {
              0: '▲4五銀 comes out and aims at the pawn on 3d. Sente does not push to 5d yet.',
              1: '△5四歩 is Gote’s own push in the center.',
              2: '▲同歩 takes, and this pawn now digs into Gote’s position.',
            },
            asks: { 0: '相手の角が、あなたの角と向かい合っています。中央を突く代わりに、別の目標を探してください。' },
            asksEn: { 0: 'Their bishop faces yours. Instead of pushing in the center, find another target.' },
            comment: '３四の歩取りが残り、５四の歩も働いています。先手が指しやすい形です。',
            commentEn: 'Sente still threatens the pawn on 3d, and the pawn on 5d is strong. Sente has the easier game.',
          },
          {
            kind: 'deviation',
            moves: '5e5d 5c5d 7g3c+ 2a3c',
            notes: {
              0: '▲５四歩と突きました。しかし、後手の角が向かい側にいます。',
              1: '△同歩と取られました。道の途中に後手の角がいるので、１一までは行けません。',
              2: '▲３三角成と角を取りました。',
              3: '△同桂と取り返されました。角の交換になっただけで、馬は残りません。',
            },
            notesEn: {
              0: '▲5四歩 pushes, but Gote’s bishop is right across from Sente’s.',
              1: '△同歩 takes. Gote’s bishop stands in the way, so there is no road to 1a.',
              2: '▲3三角成 takes the bishop.',
              3: '△同桂 takes back. It was only a trade, and no horse is left on the board.',
            },
            punishNote: '角が向かい合ったまま歩を突いても、角は成り込めません。歩を一枚損し、８六を守っていた角もいなくなります。',
            punishNoteEn:
              'While the bishops face each other, this push does not let yours promote. You lose a pawn, and the bishop that guarded 8f is gone too.',
            comment: '歩を一枚取られ、８筋の守りも弱くなりました。相手の角が斜めの道にいる間は、５四へ突きません。',
            commentEn: 'Sente has lost a pawn, and the eighth file is weaker. While Gote’s bishop is on that diagonal, do not push to 5d.',
          },
        ],
      },
    ],
  },
  {
    kind: 'alt',
    slip: true,
    moves: '2b5e 7g5e 8e8f 8g8f 8b8f P*8h',
    notes: {
      0: '△５五角と、角で中央の歩を取ってきました。',
      1: '▲同角と取り返します。５五の歩は、角と飛車の二枚で守っていました。歩一枚で角が手に入ります。',
      2: '△８六歩と、角がいなくなった８筋を攻めてきました。',
      3: '▲同歩と取ります。',
      4: '△同飛と、飛車が前へ出てきました。',
      5: '▲８八歩と低く打ちます。８七も守れるので、飛車は成れません。',
    },
    notesEn: {
      0: '△5五角 takes the center pawn with the bishop.',
      1: '▲同角 takes back. The bishop and the rook both guarded the pawn on 5e, so Sente wins a bishop for one pawn.',
      2: '△8六歩 attacks the eighth file, which the bishop has left.',
      3: '▲同歩 takes.',
      4: '△同飛 brings the rook forward.',
      5: '▲8八歩 is a low drop. It also guards 8g, so the rook cannot promote.',
    },
    asks: {
      1: '飛車を真ん中に残したまま、取り返してください。',
      5: '角を得した直後です。飛車が成れるマスを、安い駒で守ってください。',
    },
    asksEn: {
      1: 'Take back, and keep your rook on the center file.',
      5: 'You have just won a bishop. Now guard the squares where the rook could promote, with something cheap.',
    },
    comment: '角をまるごと得しました。二枚で守っている歩は、角で取られても怖くありません。玉を囲ってから、持ち駒の角を使います。',
    commentEn: 'Sente is a whole bishop ahead. A pawn with two guards has nothing to fear from a bishop. Castle first, then use the bishop in hand.',
  },
]

const centerPawn = [
  {
    kind: 'main',
    moves: '7a6b 2h5h',
    notes: {
      1: '▲５八飛と真ん中に回ります。歩の後ろから飛車が押します。',
    },
    notesEn: {
      1: '▲5八飛 swings to the center, pushing from behind the pawn.',
    },
    asks: { 1: '真ん中の歩が五段目まで進みました。後ろから一番強い駒で支えてください。' },
    asksEn: { 1: 'Your center pawn has reached the fifth rank. Put your strongest piece behind it.' },
    branches: rookInTheCenter,
  },
  {
    kind: 'alt',
    slip: [0, 2],
    moves: '8e8f 8g8f 8b8f 7g8f',
    notes: {
      0: '△８六歩と、早くも歩をぶつけてきました。',
      1: '▲同歩と取ります。角が８六を守っているので、あわてる必要はありません。',
      2: '△同飛と、飛車で取ってきました。これは見落としです。',
      3: '▲同角と飛車をただで取ります。',
    },
    notesEn: {
      0: '△8六歩 makes contact early.',
      1: '▲同歩 takes. The bishop guards 8f, so there is nothing to fear.',
      2: '△同飛 takes with the rook. Gote has missed something.',
      3: '▲同角 takes the rook for nothing.',
    },
    asks: {
      1: '取れる駒は二枚あります。後手の飛車が続いて来ても困らないように、安いほうで応じてください。',
      3: '相手の飛車が前へ出てきました。そのマスに利いている駒はありませんか。',
    },
    asksEn: {
      1: 'Two of your pieces can take. Use the cheaper one, so that you are ready if Gote’s rook follows.',
      3: 'Their rook has come forward. Does one of your pieces cover that square?',
    },
    comment: '飛車をまるごと得しました。７七に角を置いた効果です。玉を囲ってから、取った飛車を打ち込みます。',
    commentEn: 'Sente has won a whole rook, thanks to the bishop on 7g. Castle first, then drop the rook into Gote’s camp.',
  },
]

export default {
  id: 'nakabisha-vs-ibisha--center-break',
  title: '先手中飛車：５筋の一突きで角を成る',
  titleEn: 'Sente Central Rook: One Center Push Opens the Bishop',
  myStrategy: 'nakabisha',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '7手目までは新ペタショック定跡（やねうら王、MIT、https://github.com/yaneurao/YaneuraOu）の候補手を参照。その先の駒組みと５筋の攻めはこのアプリ用に組み立ててエンジンで検証。最善で受けられるとほぼ互角。説明はすべて書き下ろし。',
  goalFormation: '飛５八、銀５六、玉３八。５四の歩突きから角が１一へ成り、香を取った形。',
  goalLabel: '中央を突いて角を成る',
  ideas: [
    {
      ja: '自分の歩が角の道をふさいでいたら、その歩を突くだけで角の攻めになります。歩を取られても、角の道が通ります。',
      en: 'If your own pawn blocks your bishop, pushing it is an attack in itself. Even if the pawn is taken, the line is open.',
    },
    {
      ja: '突く前に、斜めの線の先を見ます。相手の角が向かい側にいれば待ち、いなくなったら突きます。',
      en: 'Before you push, look along the diagonal. If their bishop faces yours, wait. Once it has left, push.',
    },
    {
      ja: '中飛車では、銀を５六まで進めてから攻めます。飛車・銀・歩が中央にそろい、攻めが続きます。',
      en: 'In Central Rook, bring a silver to 5f before you attack. With rook, silver and pawn in the center, the attack keeps going.',
    },
  ],
  goalSfen: 'ln3gbn1/3sg1ks+B/p2p1p1pp/2p1p1p2/9/1rP1S4/P2P1PPPP/1PG1R1K2/LN3GSNL w L2p 1',
  rootComment:
    '中飛車は、飛車を真ん中の筋に置く作戦です。覚える攻めは一つだけ、５五の歩を５四へ突く手です。いつ突くとうまくいき、いつ突くと失敗するかを、相手の角の場所で見分けます。',
  rootCommentEn:
    'Central Rook puts the rook on the middle file. There is one attack to learn: pushing the pawn from 5e to 5d. The position of Gote’s bishop tells you when it works and when it fails.',
  line: {
    moves: '5g5f',
    notes: {
      0: '▲５六歩と、真ん中の歩から始めます。飛車を中央に置く合図です。',
    },
    notesEn: {
      0: '▲5六歩 starts with the center pawn, a sign that the rook will go there.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8c8d 7g7f',
        notes: {
          1: '▲７六歩で角の道を開けます。',
        },
        notesEn: {
          1: '▲7六歩 opens the bishop’s line.',
        },
        branches: [
          {
            kind: 'main',
            moves: '8d8e 8h7g 3c3d 5f5e',
            notes: {
              0: '△８五歩と、次に△８六歩を狙ってきました。',
              1: '▲７七角と上がり、８六を守ります。この角は、あとで１一まで走ります。',
              3: '▲５五歩と伸ばします。中央を広く取り、角どうしの交換も防ぎます。',
            },
            notesEn: {
              0: '△8五歩 plans to push on to 8f.',
              1: '▲7七角 guards 8f. Later this bishop will run all the way to 1a.',
              3: '▲5五歩 takes space in the center and also stops a bishop trade.',
            },
            asks: { 1: '相手の歩が８筋を進んできました。８六を守りながら、まだ働いていない大きな駒を使ってください。' },
            asksEn: { 1: 'Their pawn is coming down the eighth file. Guard 8f with a big piece that is not working yet.' },
            branches: centerPawn,
          },
          {
            kind: 'alt',
            moves: '3c3d 5f5e 8d8e 8h7g',
            notes: {
              0: '△３四歩と、角の道を開けてきました。角どうしが向かい合います。',
              1: '▲５五歩と伸ばします。歩が角と角のあいだに入り、角の交換を防ぎます。',
              2: '△８五歩と、次に△８六歩を狙ってきました。',
              3: '▲７七角と上がり、８六を守ります。順番は違っても、いつもの形に戻りました。',
            },
            notesEn: {
              0: '△3四歩 opens the bishop’s line, and the two bishops face each other.',
              1: '▲5五歩 puts a pawn between the two bishops and stops the trade.',
              2: '△8五歩 plans to push on to 8f.',
              3: '▲7七角 guards 8f. The order was different, but this is the usual shape again.',
            },
            asks: {
              1: '角どうしが向かい合いました。間に歩を一枚はさんで、交換を止めてください。',
              3: '８筋の歩が伸びてきました。次に進みたいマスを見張ってください。',
            },
            asksEn: {
              1: 'The bishops face each other. Put a pawn between them and stop the trade.',
              3: 'The eighth-file pawn is coming. Guard the square it wants next.',
            },
            branches: centerPawn,
          },
        ],
      },
      {
        kind: 'alt',
        moves: '3c3d 2h5h 8c8d 7g7f 8d8e 8h7g',
        notes: {
          0: '△３四歩と、角の道から開けてきました。',
          1: '▲５八飛と、先に飛車を真ん中へ回します。▲７六歩も指せますが、角を交換されて５七へ角を打たれる形になります。飛車が先なら、その心配がありません。',
          2: '△８四歩と、飛車の前の歩も突いてきました。',
          3: '▲７六歩と角の道を開けます。飛車が５七を守っているので、もう安心です。',
          4: '△８五歩と、次に△８六歩を狙ってきました。',
          5: '▲７七角と上がり、８六を守ります。',
        },
        notesEn: {
          0: '△3四歩 opens the bishop’s line first.',
          1: '▲5八飛 swings the rook to the center first. ▲7六歩 is playable too, but then Gote can trade bishops and drop one on 5g. With the rook there first, Sente avoids that.',
          2: '△8四歩 also starts the pawn in front of the rook.',
          3: '▲7六歩 opens the bishop’s line. The rook guards 5g now, so this is safe.',
          4: '△8五歩 plans to push on to 8f.',
          5: '▲7七角 guards 8f.',
        },
        asks: {
          1: '相手の角の道が開きました。あなたの角の道を開ける前に、突いた歩を後ろから支えてください。',
          5: '８筋の歩が伸びてきました。次に進みたいマスを見張ってください。',
        },
        asksEn: {
          1: 'Their bishop line is open. Before you open yours, give the pawn you pushed support from behind.',
          5: 'The eighth-file pawn is coming. Guard the square it wants next.',
        },
        branches: [
          {
            kind: 'main',
            moves: '7a6b 5f5e',
            notes: {
              0: '△６二銀と、角を交換せずに銀を上げました。',
              1: '▲５五歩と伸ばします。角と角のあいだに歩が入り、いつもの形に戻りました。',
            },
            notesEn: {
              0: '△6二銀 raises a silver instead of trading bishops.',
              1: '▲5五歩 puts a pawn between the bishops. This is the usual shape again.',
            },
            asks: {
              1: '角どうしが向かい合いました。間に歩を一枚はさんで、交換を止めてください。',
            },
            asksEn: {
              1: 'The bishops face each other. Put a pawn between them and stop the trade.',
            },
            branches: rookInTheCenter,
          },
          {
            kind: 'alt',
            moves: '2b7g+ 8i7g 4a4b 6i7h',
            notes: {
              0: '△同角成と、王手で角を交換してきました。',
              1: '▲同桂と取り返します。桂が前へ出て、６五へ跳ぶ手も楽しみです。',
              2: '△４二金と、金を玉のそばへ寄せました。',
              3: '▲７八金と上がり、桂を支えて、角を打たれる場所も減らします。',
            },
            notesEn: {
              0: '△同角成 trades bishops with check.',
              1: '▲同桂 takes back. The knight comes forward and may jump to 6e later.',
              2: '△4二金 brings a gold next to the king.',
              3: '▲7八金 supports the knight and leaves fewer squares for a bishop drop.',
            },
            asks: {
              1: '角を取られました。まだ動いていない駒で取り返してください。',
              3: 'おたがいに角を持っています。守りのない桂を支え、打ち込まれる場所を減らしてください。',
            },
            asksEn: {
              1: 'They took your bishop. Take back with a piece that has not moved yet.',
              3: 'Both sides hold a bishop now. Support the knight and leave fewer squares for a drop.',
            },
            comment: '角は一枚ずつ持ち駒になり、形勢はほぼ互角です。角を打たれるすき間を作らないように、玉を右へ囲います。',
            commentEn: 'Each side has a bishop in hand and the game is about even. Castle on the right without leaving gaps for a drop.',
          },
        ],
      },
    ],
  },
}
