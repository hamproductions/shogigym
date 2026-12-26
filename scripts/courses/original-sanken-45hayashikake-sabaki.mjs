import centerPawn from './branches/sanken-center-pawn.mjs'

export default {
  id: 'sankenbisha-vs-45hayashikake--sabaki',
  title: '三間飛車の反撃：４筋を攻められたら５筋も突く',
  titleEn: 'Third File Rook Hits Back: Attacked on the Fourth File, Push the Fifth',
  myStrategy: 'sankenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '三間飛車への４五歩早仕掛けで５筋の歩を進め、大駒の交換と再投入を考える標準的な構想から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '後手の角が５五にいて、３三の銀を支えながら、２八の飛車と９九の香を同時に狙っている。先手の桂が４五へ跳ねて３七が空いたので、飛車までの道が通った。飛車が逃げれば香を取って馬を作る。',
  goalLabel: '５五の角で飛車と香を同時に狙う',
  ideas: [
    {
      ja: '歩がぶつかったら、囲いより先に答えます。角のいるマスを味方が何枚で支えているかを数え、足りていれば歩を取って平気です。',
      en: 'When pawns touch, answer before you go on castling. Count how many of your pieces support the bishop’s square. If there are enough, you can take the pawn without fear.',
    },
    {
      ja: '取り返せる駒がいくつもあるときは、その駒が動くと何の見張りが消えるかを比べます。飛車の前を守り続けられる駒で取ります。',
      en: 'When several pieces can recapture, compare what each one stops guarding once it moves. Take back with the piece that still keeps their rook out.',
    },
    {
      ja: '相手の桂が跳ねたら、桂がいたマスを見ます。そこから大事な駒まで斜めの道が開いていれば、角を打つチャンスです。',
      en: 'When their knight jumps, look at the square it left. If a diagonal to a big piece has opened there, you have a chance to drop a bishop.',
    },
    {
      ja: '駒を狙われたら、すぐに逃げません。先に、守りながら相手の飛車や角も狙える手を探します。',
      en: 'When a piece of yours is attacked, do not run at once. First look for a move that protects it and also threatens their rook or bishop.',
    },
  ],
  goalSfen: 'lns2g1nl/1k2g1r2/pppp2spp/6p2/4bN1P1/2P1p1P2/PP1P4P/2K1GS1R1/LNSG4L b BP2p 1',
  rootComment:
    '囲いが終わる前に、先手が４筋の歩をぶつけてきます。これを「早仕掛け」と呼びます。守るだけだと攻められ続けるので、歩を取って角の道を開き、中央の歩も進めます。最後は角一枚で二つの駒を同時に狙う「両取り」を決めます。',
  rootCommentEn:
    'Sente pushes the fourth-file pawn into Gote’s before the castles are finished. This is called an early attack. Only defending invites more of it, so Gote takes the pawn, opens the bishop’s line and pushes in the center too. The reward is a fork: one bishop that attacks two pieces at once.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c',
    notes: {
      1: '△３四歩。角の前を開けます。角はこのあと３三へ上がり、２筋を守ります。',
      3: '△４四歩。向かい合った角の道を歩で閉じ、囲う時間を作ります。先手は、あとでこの歩を攻めてきます。',
      4: '▲２五歩。次は▲２四歩とぶつけて、飛車を前へ出すつもりです。',
      5: '△３三角。角で２四を見張ります。飛車が出てきたら、角で取れます。',
    },
    notesEn: {
      1: '△3四歩 opens the way for the bishop. It will step up to 3c and guard the second file.',
      3: '△4四歩 closes the line between the bishops and buys time to castle. Sente will attack this pawn later.',
      4: '▲2五歩 prepares ▲2四歩, which would bring the rook forward.',
      5: '△3三角 watches 2d. If the rook comes out there, the bishop can take it.',
    },
    asks: {
      5: '先手は次に、飛車の前の歩をぶつけてきます。飛車が出てくるマスを、先に見張ってください。',
    },
    asksEn: {
      5: 'Next, Sente will push the pawn in front of the rook. Put a guard on the square the rook wants to reach.',
    },
    branches: [
      {
        kind: 'main',
        moves: '3i4h 8b3b 5i6h 3a4b 6h7h 5a6b 5g5f 5c5d 4i5h 6b7b 3g3f 6a5b 4g4f 7b8b 4f4e',
        notes: {
          1: '△３二飛。飛車を３筋へ移すので「三間飛車」と呼びます。角の真後ろに立ち、３三を支えます。',
          3: '△４二銀。３三を守る駒を増やします。角が交換されたら、この銀で取り返す予定です。',
          5: '△６二玉。飛車がいた側へ玉を動かします。攻められる２筋から遠くなります。',
          7: '△５四歩。先手が５五へ歩を進めても取れるようにします。この歩が、あとで反撃の先頭になります。',
          9: '△７二玉。玉をもう一つ奥へ進めます。中央で戦いが始まっても巻き込まれにくくなります。',
          10: '▲３六歩。桂が３七へ跳ねる道を作りました。攻めが近い合図です。',
          11: '△５二金。５三と４三を守る金です。中央が開いても、すぐには破られません。',
          13: '△８二玉。玉は戦いから遠い場所に着きました。まだ７一の銀が動いていないので、囲いは途中です。',
          14: '▲４五歩。囲いが完成する前の攻め、早仕掛けです。４四の歩が動けば、角の道が通ります。',
        },
        notesEn: {
          1: '△3二飛 moves the rook to the third file, so this is called Third File Rook. It stands right behind the bishop and supports 3c.',
          3: '△4二銀 adds a guard to 3c. If the bishops are traded, this silver is the piece that will recapture.',
          5: '△6二玉 takes the king toward the side the rook left, far from the second file.',
          7: '△5四歩 makes sure Gote can capture if a pawn comes to 5e. Later this pawn will lead the counterattack.',
          9: '△7二玉 takes one more step, so a fight in the center will not reach the king so easily.',
          10: '▲3六歩 clears 3g for the knight. It is a sign that the attack is near.',
          11: '△5二金 guards 5c and 4c, so the center does not collapse when it opens.',
          13: '△8二玉 brings the king far from the fight. The silver on 7a has not moved, so the castle is not finished.',
          14: '▲4五歩 is the early attack, before the castle is done. If the pawn on 4d moves, the bishops’ line opens.',
        },
        asks: {
          1: '角のいるマスは、これから戦いの中心になります。後ろから支え、反撃する筋も決めてください。',
        },
        asksEn: {
          1: 'Your bishop’s square will be the center of the fight. Support it from behind and choose the file for your counterattack.',
        },
        branches: [
          {
            kind: 'main',
            moves: '4d4e',
            notes: {
              0: '△同歩。３三で角を交換されたら、飛車と銀と桂のどれでも取り返せます。取り返した後、２四まで利くのはどの駒でしょう。',
            },
            notesEn: {
              0: '△同歩 takes the pawn. If the bishops trade on 3c, the rook, silver or knight can take back. Which of the three would also guard 2d?',
            },
            asks: {
              0: '囲いを仕上げる時間はありません。角のいるマスを何枚で支えているか数えて、ぶつかった歩に答えてください。',
            },
            asksEn: {
              0: 'There is no time to finish the castle. Count how many pieces support your bishop’s square, then answer the pawn.',
            },
            branches: [
              centerPawn,
              {
                kind: 'alt',
                moves: '8h3c+',
                notes: {
                  0: '▲３三角成。中央を突かず、すぐに角を交換してきました。',
                },
                notesEn: {
                  0: '▲3三角成 trades bishops at once, without the push in the center.',
                },
                branches: [
                  {
                    kind: 'main',
                    slip: [5],
                    moves: '4b3c 2e2d 2c2d 2i3g 3b4b 3g4e 4b4e',
                    notes: {
                      0: '△同銀。銀で取り返します。３三の銀が、角の代わりに２四を守ります。',
                      2: '△同歩。飛車が２四へ出てきたら、３三の銀で取れます。',
                      3: '▲３七桂。今度は４五の歩を取りにきました。',
                      4: '△４二飛。飛車を４五の歩の真後ろへ動かします。桂が歩を取ったら、飛車で取り返せます。',
                      6: '△同飛。飛車で桂を取ります。歩一枚と桂の交換なので、後手の得です。',
                    },
                    notesEn: {
                      0: '△同銀 recaptures with the silver. On 3c it guards 2d in place of the bishop.',
                      2: '△同歩. If the rook comes to 2d, the silver on 3c takes it.',
                      3: '▲3七桂 turns to the pawn on 4e.',
                      4: '△4二飛 puts the rook right behind the pawn on 4e. If the knight takes the pawn, the rook takes the knight.',
                      6: '△同飛 takes the knight. A knight for a pawn is a good trade.',
                    },
                    asks: {
                      0: '取り返せる駒は三つあります。動いたあとも２筋を守れるのはどれですか？',
                      4: '桂が、前に出た歩を取ろうとしています。その歩を真後ろから支えてください。',
                      6: '相手の桂が、支えのあるマスへ飛びこんできました。',
                    },
                    asksEn: {
                      0: 'Three pieces can recapture. Which one still guards the second file afterwards?',
                      4: 'The knight is about to take your advanced pawn. Support that pawn from directly behind.',
                      6: 'Their knight has jumped onto a square you support.',
                    },
                    comment: '桂を得しました。先手は角を持っているので、次は飛車を一度引いて、角で狙われない場所に置きます。',
                    commentEn: 'Gote has won a knight. Sente holds a bishop, so next bring the rook back to a square where a bishop drop cannot hit it.',
                  },
                  {
                    kind: 'deviation',
                    moves: '2a3c 2e2d 2c2d 2h2d',
                    punishNote:
                      '３三の桂が狙うのは２五と４五です。２四には２三の歩しか利いていません。▲２四歩△同歩▲同飛と進むと、先手は２三で飛車を成る狙いです。',
                    punishNoteEn:
                      'From 3c the knight attacks 2e and 4e. Only the pawn on 2c covers 2d. After ▲2四歩 △同歩 ▲同飛, Sente threatens to promote the rook on 2c.',
                    notes: {
                      2: '△同歩。放っておくと、２三で歩が成ってしまいます。',
                    },
                    notesEn: {
                      2: '△同歩. Left alone, the pawn would promote on 2c.',
                    },
                    comment: '取り返すときは、「この駒は取ったあと、どこを守るか」まで見ます。ここでは銀が正解でした。',
                    commentEn: 'When recapturing, also look at what the piece will guard afterwards. Here the silver was the right one.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'deviation',
            slip: [2],
            moves: '7a7b 4e4d 3c4d 8h4d',
            punishNote: '△７二銀と囲いを急ぐと、▲４四歩と取られて角に当たります。△同角と取り返しても、▲同角と角を取られます。',
            punishNoteEn:
              'Finishing the castle with △7二銀 is one move too late. ▲4四歩 takes the pawn and attacks the bishop, and after △同角 ▲同角 the bishop is lost.',
            notes: {
              1: '▲４四歩。歩を取りながら、３三の角に当てました。',
              2: '△同角。歩は取り返せますが、角が守りのないマスへ出ました。',
            },
            notesEn: {
              1: '▲4四歩 takes the pawn and attacks the bishop on 3c.',
              2: '△同角 takes back, but the bishop lands on a square nobody protects.',
            },
            comment: '歩がぶつかったら、囲いはいったん止めます。次の一手で自分の大きな駒に何が当たるかを、先に見てください。',
            commentEn: 'When pawns touch, stop castling for a moment. First see what the next capture would attack.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: [0, 2],
        moves: '2e2d 2c2d 2h2d 3c2d',
        notes: {
          0: '▲２四歩。準備をせずに、いきなり２筋を攻めてきました。',
          1: '△同歩。歩で取れば、角は３三に残って２四を見張り続けます。',
          2: '▲同飛。飛車が、角の見張っているマスへ出てきました。',
          3: '△同角。飛車をただで取りました。',
        },
        notesEn: {
          0: '▲2四歩 attacks the second file right away, with no preparation.',
          1: '△同歩 takes with the pawn, so the bishop stays on 3c and keeps watching 2d.',
          2: '▲同飛. The rook steps onto the square the bishop is watching.',
          3: '△同角 takes the rook for free.',
        },
        asks: {
          1: 'いきなり歩がぶつかりました。飛車が来るマスの見張りを残したまま取ってください。',
          3: '飛車が前へ出てきました。そのマスには、あなたの駒が利いていませんか？',
        },
        asksEn: {
          1: 'A pawn runs into yours at once. Take it, but keep a guard on the square the rook wants.',
          3: 'The rook has come forward. Does one of your pieces reach that square?',
        },
        comment: '飛車をまるごと得しました。▲４四角と１一の香を狙われたら、角を３三へ戻して道をふさぎます。次は持ち駒の飛車で攻めます。',
        commentEn:
          'Gote has won a whole rook. If ▲4四角 aims at the lance on 1a, bring the bishop back to 3c to close the line. Then attack with the rook in hand.',
      },
    ],
  },
}
