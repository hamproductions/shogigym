export default {
  id: 'ibisha-vs-sankenbisha--37kei',
  title: '三間飛車への３七桂：４五に攻めの足場を作る',
  titleEn: 'Right Knight vs Third File Rook: Build a Foothold on 4e',
  myStrategy: 'ibisha',
  opponentStrategy: 'sankenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '三間飛車に対する３七桂早仕掛けの標準的な配置と歩交換の考え方から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation: '先手は桂を３七、左の銀を４六に置き、４五の歩を攻めの足場にする。後手の銀は一度４四まで出たあと５三へ追い返され、５六に後手の歩が残っている。',
  goalLabel: '４五の歩を攻めの足場にする',
  ideas: [
    {
      ja: '桂を跳ねるときは、一手で支えられる場所に銀を用意しておきます。桂は後ろに戻れないので、相手は次にその桂を取りにきます。',
      en: 'When your knight is about to jump, have a silver ready where it can support the knight in one move. A knight cannot go back, so the opponent will try to win it next.',
    },
    {
      ja: '筋を開くと相手の角が働きそうなら、先に隣の歩を突き捨て、相手の歩を角の斜めの線に誘い込みます。自分の歩にふさがれた角は、筋が開いても働きません。',
      en: 'When opening a file would wake up the enemy bishop, first give up the pawn next to it to draw an enemy pawn onto the diagonal. Blocked by its own pawn, the bishop does little when the file opens.',
    },
    {
      ja: '銀を前へ出すマスは、相手の歩が利いていない所を選びます。その銀の後ろに自分の角がいるなら、次に銀が動くだけで角の道が開き、二つの狙いが同時に生まれます。',
      en: 'Advance your silver to a square no enemy pawn covers. If your bishop stands behind it on the same diagonal, the silver’s next move opens the bishop’s line and creates two threats together.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks1g2r1/ppp1s1bpp/3p2p2/5P1P1/2P1pSP2/PP1P2N1P/1BK1GS1R1/LN1G4L b 2p 1',
  rootComment:
    '相手は飛車を３筋へ動かす「三間飛車」です。先手は右の桂を３七へ跳ね、４筋を攻めます。桂が４五まで行けると、相手の角に当たります。ただし、桂は後ろに戻れません。跳ぶ前に筋を開け、跳んだあとを銀で支える。この順番を守れるかどうかが、この攻めの成否を決めます。',
  rootCommentEn:
    'Gote swings the rook to the third file, which is called Third File Rook. Sente jumps the right knight to 3g and attacks the fourth file. A knight on 4e hits Gote’s bishop, but a knight can never go back. Open the file before it jumps, and have a silver ready to support it afterwards. That order decides whether the attack works.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b3b 5i6h 3a4b 6h7h 5a6b 5g5f 6b7b 3g3f 4a5b 4i5h 7b8b 4g4f 6c6d 2i3g',
    notes: {
      0: '▲２六歩。飛車の前の歩を進め、相手の角を守りに使わせる準備をします。',
      2: '▲７六歩。角の道を開けます。後で中央の歩を取る時に、この角が働きます。',
      4: '▲２五歩。次に▲２四歩を見せると、相手は角を３三へ上げて守ります。',
      5: '△３三角で２四を守ります。この角は、桂が４五へ跳んだときの目標にもなります。',
      6: '▲４八銀は守りの銀です。５七と３七を支え、桂が跳ねたあとの穴も守ります。',
      7: '△３二飛で三間飛車です。',
      8: '▲６八玉。戦いになる右側から、早めに離れます。',
      10: '▲７八玉で右側の戦いから離れました。',
      12: '▲５六歩で中央を伸ばし、５七を銀のために空けます。この歩は後で５五への突き出しにも使います。',
      14: '▲３六歩で桂が跳ねる３七を空けます。',
      16: '▲５八金で中央を守ります。玉の横もこれで一枚堅くなりました。',
      18: '▲４六歩で、次の４五の歩突きを用意します。歩が交換されると、桂が４五へ跳べるようになります。',
      20: '▲３七桂で４五に利かせます。歩を取られても、桂が取り返しながら角に当たる狙いができました。',
    },
    notesEn: {
      0: '▲2六歩 pushes the pawn in front of the rook, a first step toward tying down Gote’s bishop.',
      2: '▲7六歩 opens the bishop’s diagonal. The bishop will help win a pawn in the center later.',
      4: '▲2五歩 threatens ▲2四歩, so Gote brings the bishop to 3c to defend.',
      5: '△3三角 guards 2d. It is also a target for a knight that reaches 4e.',
      6: '▲4八銀 is the defending silver. It supports 5g and 3g and guards the gap the knight will leave.',
      7: '△3二飛 is Third File Rook.',
      8: '▲6八玉 leaves the right side early, because that is where the fight will be.',
      10: '▲7八玉 keeps the king away from the fight on the right.',
      12: '▲5六歩 advances in the center, frees 5g for a silver, and later supplies the push to 5e.',
      14: '▲3六歩 vacates 3g for the knight.',
      16: '▲5八金 guards the center and adds a defender next to the king.',
      18: '▲4六歩 prepares the push to 4e. Once pawns are traded there, the knight can jump in.',
      20: '▲3七桂 covers 4e. If the pawn is captured, the knight recaptures with an attack on the bishop.',
    },
    asks: {
      18: '右の桂で攻めるには、跳んだ先で後手の角に迫れる筋を開く必要があります。その筋の歩を準備してください。',
      20: '仕掛けの筋に歩が進みました。その歩を支え、交換のあとに自分も前へ出られる駒を参加させてください。',
    },
    asksEn: {
      18: 'For the knight to threaten Gote’s bishop, one file must be opened for its landing. Prepare the pawn on that file.',
      20: 'The pawn for your attack has advanced. Bring in a piece that supports it and can jump forward after the exchange.',
    },
    branches: [
      {
        kind: 'main',
        moves: '3b2b 7i6h 7a7b 6h5g 5c5d',
        notes: {
          0: '△２二飛で先手の飛車先に飛車を合わせ、２筋の攻めに備えました。',
          1: '▲６八銀で左の銀も使います。桂だけでは攻めが続かないので、応援を送ります。',
          3: '▲５七銀で４六へ出られる位置に来ました。跳ねた桂を後で支える大切な駒です。',
        },
        notesEn: {
          0: '△2二飛 places the rook opposite Sente’s, prepared for play on the second file.',
          1: '▲6八銀 activates the left silver, since a knight alone cannot sustain an attack.',
          3: '▲5七銀 can reach 4f, where it will support the knight after its jump.',
        },
        branches: [
          {
            kind: 'main',
            moves: '5f5e 5d5e 4f4e',
            notes: {
              0: '▲５五歩と先に中央を突きます。△同歩なら、その歩が３三の角の前方の斜めの線に入り、４筋が開いても角の働きが抑えられます。',
              1: '△同歩で一歩得しましたが、歩が５五へつり出されました。',
              2: '▲４五歩とぶつけます。△同歩なら▲同桂が３三の角に当たり、攻めに勢いがつきます。',
            },
            notesEn: {
              0: '▲5五歩 comes first. After △同歩 Gote’s own pawn sits on the bishop’s forward diagonal and limits it when the fourth file opens.',
              1: '△同歩 wins a pawn, but it has been pulled out to 5e.',
              2: '▲4五歩 makes contact. If △同歩, ▲同桂 hits the bishop on 3c and the attack gains tempo.',
            },
            asks: {
              0: '４筋を攻める前に、相手の角の働きを弱めておきたいところです。相手の歩を角の道へ誘い出してください。',
              2: '後手の歩が中央へ出ました。桂が狙っているマスで、もう一か所、歩をぶつけてください。',
            },
            asksEn: {
              0: 'Before you attack the fourth file, make Gote’s bishop weaker. Lure one of Gote’s own pawns onto its diagonal.',
              2: 'Gote’s pawn has come to the center. Make a second point of contact on the file your knight is watching.',
            },
            branches: [
              {
                kind: 'main',
                moves: '4b5c 5g4f 5e5f 4e4d 5c4d P*4e 4d5c',
                notes: {
                  0: '△５三銀と歩を取らずに守り、桂が跳ねる隙を与えませんでした。先手は４四の取り込みなどを考えます。',
                  1: '▲４六銀。５五の歩に当てながら、桂が跳ぶ４五も支えます。',
                  2: '△５六歩と、当てられた歩が前へ逃げました。',
                  3: '▲４四歩と取り込みます。４筋が開き、桂の跳ぶ道ができました。',
                  4: '△同銀と取り返しました。銀が、３三の角の前に立っています。',
                  5: '▲４五歩と打って銀を追い返します。桂と銀の二枚が、この歩を支えています。',
                  6: '△５三銀と引きました。４五には、先手の歩が残っています。',
                },
                notesEn: {
                  0: '△5三銀 defends without capturing and gives the knight no opening. Sente can now consider capturing on 4d.',
                  1: '▲4六銀 attacks the pawn on 5e and supports 4e, where the knight wants to land.',
                  2: '△5六歩. The attacked pawn runs forward.',
                  3: '▲4四歩 captures and opens the fourth file for the knight.',
                  4: '△同銀 recaptures, and the silver now stands in front of its own bishop.',
                  5: '▲4五歩 is dropped to drive the silver back. Knight and silver both support this pawn.',
                  6: '△5三銀 retreats, and Sente’s pawn stays on 4e.',
                },
                asks: {
                  1: '相手は取らずに守りました。桂が跳ぶ先を支え、中央の歩にも当たる手を選んでください。',
                  3: 'ぶつけておいた歩が残っています。４筋を開いてください。',
                  5: '相手の銀が前に出てきました。桂と銀が利いているマスに、持っている歩を使ってください。',
                },
                asksEn: {
                  1: 'Gote defended instead of taking. Support the knight’s landing square and attack the central pawn at the same time.',
                  3: 'The pawn you pushed is still in contact. Open the fourth file.',
                  5: 'Gote’s silver has come forward. Use your pawn in hand on a square your knight and silver both cover.',
                },
                comment:
                  '相手の銀を追い返し、４五に攻めの足場ができました。角どうしが向かい合ったので、次は▲３三角成と交換し、取った角を打って３三の桂を狙います。',
                commentEn:
                  'Sente drove the silver back and has a foothold on 4e. The bishops now face each other, so the next plan is to trade with ▲3三角成 and drop the bishop to aim at the knight that recaptures on 3c.',
              },
              {
                kind: 'alt',
                slip: true,
                moves: '4d4e 3g4e',
                notes: {
                  0: '△同歩と取り、相手の歩が前へ出てきました。',
                  1: '▲同桂。歩を取り返しながら３三の角に当てます。桂が一番働く場所へ出ました。',
                },
                notesEn: {
                  0: '△同歩 captures, bringing Gote’s pawn forward.',
                  1: '▲同桂 takes the pawn back and attacks the bishop on 3c. The knight has reached its best square.',
                },
                asks: {
                  1: '４筋の歩を取られました。取り返す手が、そのまま攻めになる駒を使ってください。',
                },
                asksEn: {
                  1: 'Gote took your pawn. Recapture with the piece that attacks something as it lands.',
                },
                branches: [
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '3c2d 2e2d 2c2d 8h5e',
                    notes: {
                      0: '△２四角と逃げました。でもそこは、２五の歩の目の前です。',
                      1: '▲同歩で角を取りました。',
                      2: '△同歩と取り返します。',
                      3: '▲５五角。歩を取りながら、２二の飛車まで斜めににらみます。',
                    },
                    notesEn: {
                      0: '△2四角 runs, but it lands right in front of the pawn on 2e.',
                      1: '▲同歩 takes the bishop.',
                      2: '△同歩 recaptures.',
                      3: '▲5五角 takes a pawn and looks down the diagonal at the rook on 2b.',
                    },
                    asks: {
                      1: '相手の角が逃げた先を見てください。そこに届く駒はいませんか？',
                      3: '自分の角の道も開いています。途中の駒を取りながら、もっと大きな駒を狙ってください。',
                    },
                    asksEn: {
                      1: 'Look where the bishop went. Does one of your pieces reach it?',
                      3: 'Your own bishop’s road is open too. Take something on the way and aim at a bigger piece.',
                    },
                    comment: '角を歩一枚と交換し、飛車にも当たっています。飛車が逃げれば、次は桂と角で玉の横を攻めます。',
                    commentEn: 'Sente got a bishop for a pawn and is attacking the rook. If the rook runs, knight and bishops go after the king’s side.',
                  },
                  {
                    kind: 'alt',
                    moves: '3c4d 5g4f 4d6b',
                    notes: {
                      0: '△４四角と前へかわし、桂の目の前に立ちました。',
                      1: '▲４六銀で桂を守り、５五の歩にも当てます。５七に銀を用意しておいたので間に合いました。',
                      2: '△６二角と引きました。３五は見張っていますが、５五の歩を守る駒がなくなりました。',
                    },
                    notesEn: {
                      0: '△4四角 sidesteps forward, right in front of the knight.',
                      1: '▲4六銀 protects the knight and attacks the pawn on 5e. It is in time because the silver was ready on 5g.',
                      2: '△6二角 goes back. It still watches 3e, but the pawn on 5e has lost its defender.',
                    },
                    asks: {
                      1: '前へ出た桂は後ろに戻れません。桂を真後ろから支えながら、中央の歩にも当ててください。',
                    },
                    asksEn: {
                      1: 'Your knight cannot go back. Support it from directly behind and attack the central pawn with the same move.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '4f5e 5b6c 5e6d 6c6d 8h2b+',
                        notes: {
                          0: '▲５五銀で歩を取ります。このマスには、相手の歩が利いていません。',
                          1: '△６三金。次に狙われる６四の歩を守りましたが、２二の飛車には気づいていません。',
                          2: '▲６四銀。歩を取って金に当て、同時に８八の角の道を開けました。角は２二の飛車まで届いています。',
                          3: '△同金と銀を取りましたが、飛車への当たりが残っています。',
                          4: '▲２二角成で飛車を取りました。角は馬（成った角）になりました。',
                        },
                        notesEn: {
                          0: '▲5五銀 takes the pawn. No Gote pawn covers this square.',
                          1: '△6三金 guards the pawn on 6d but overlooks the rook on 2b.',
                          2: '▲6四銀 takes a pawn and attacks the gold while opening the bishop’s line from 8h all the way to the rook on 2b.',
                          3: '△同金 takes the silver, but the rook is still under attack.',
                          4: '▲2二角成 takes the rook, and the bishop becomes a horse, a promoted bishop.',
                        },
                        asks: {
                          0: '相手の角が下がり、守りのなくなった駒が一枚あります。銀の行き先はどこですか？',
                          2: '銀の後ろには自分の角がいます。その線の先に何がいるかを見て、銀を動かしてください。',
                          4: '銀は取られました。でも、開いた線がまだ残っています。',
                        },
                        asksEn: {
                          0: 'Gote’s bishop went back and left something undefended. Where should your silver go?',
                          2: 'Your bishop stands behind the silver. See what is at the far end of its line, then move the silver.',
                          4: 'They took the silver, but the open line is still there.',
                        },
                        comment: '銀を渡して飛車を取り、馬もできました。味方の駒を動かす前に、その後ろに何がいるかを見る習慣をつけます。',
                        commentEn: 'Sente gave a silver for a rook and has a horse. Before you move a piece, look at what stands behind it.',
                      },
                      {
                        kind: 'deviation',
                        moves: '4f3e 3d3e 3f3e',
                        notes: {
                          0: '▲３五銀と前へ出ましたが、歩の利きに入っています。',
                          1: '△同歩で銀を取られました。',
                          2: '▲同歩と取り返しても、銀と歩の交換です。',
                        },
                        notesEn: {
                          0: '▲3五銀 steps forward into the reach of a pawn.',
                          1: '△同歩 takes the silver.',
                          2: '▲同歩 recaptures only a pawn.',
                        },
                        punishNote:
                          '３五には３四の歩が利いています。△同歩で銀を取られ、取り返せるのは歩だけです。同じ銀でも、５五へ進めば安全に歩を取れました。',
                        punishNoteEn:
                          'The pawn on 3d covers 3e. △同歩 takes the silver, and Sente only gets a pawn back. Going to 5e instead would have won a pawn safely.',
                        comment: '銀を歩一枚と交換してしまいました。銀を進めるマスは、相手の歩が利いていない所から選びます。',
                        commentEn: 'Sente traded a silver for a pawn. Choose squares for your silver that no enemy pawn covers.',
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            kind: 'deviation',
            moves: '3g4e 4d4e 8h3c+ 2a3c 4f4e 3c4e',
            notes: {
              0: '▲４五桂。角に当たるので、つい跳びたくなります。',
              1: '△同歩で桂を取られました。',
              2: '▲３三角成。角の道が開いたので交換しますが、桂の損は消えません。',
              3: '△同桂。相手の桂が、４五の歩を守る場所に来ました。',
              4: '▲４五歩と歩を取り返します。',
              5: '△同桂。先手が跳びたかったマスに、相手の桂が立ちました。',
            },
            notesEn: {
              0: '▲4五桂 attacks the bishop, so the jump is tempting.',
              1: '△同歩 takes the knight.',
              2: '▲3三角成 uses the open diagonal to trade, but the knight is still lost.',
              3: '△同桂. Gote’s knight now protects the pawn on 4e.',
              4: '▲4五歩 takes the pawn back.',
              5: '△同桂. Gote’s knight now stands where Sente’s wanted to be.',
            },
            punishNote: '４五はまだ相手の歩が利いているマスです。△同歩で桂を取られます。先に４筋の歩を交換して、跳ぶ場所を作る必要がありました。',
            punishNoteEn:
              'Gote’s pawn still covers 4e, so △同歩 takes the knight. Sente first had to trade pawns on the fourth file to clear a landing square.',
            comment: '桂を歩と交換し、相手の桂だけが前へ出ました。桂を跳ねる前に、行き先に歩が利いていないかを必ず見ます。',
            commentEn:
              'Sente lost a knight for pawns, and only Gote’s knight is active. Before a knight jumps, always check whether a pawn covers its landing square.',
          },
          {
            kind: 'alt',
            moves: '4f4e 4d4e 5g6f 4b4c 3g4e',
            notes: {
              0: '▲４五歩とすぐ４筋から攻める手もあります。その代わり、角どうしが向かい合います。',
              1: '△同歩と取りました。４四が空き、角の道が通りました。',
              2: '▲６六銀で角の道を止めます。３三の角が残れば、桂が跳んだ時の的になります。',
              3: '△４三銀と守りを足しました。',
              4: '▲４五桂。歩を取り返しながら３三の角に当てます。',
            },
            notesEn: {
              0: '▲4五歩 at once is also possible, but then the bishops face each other.',
              1: '△同歩 takes, and the diagonal through 4d is open.',
              2: '▲6六銀 closes the diagonal. If the bishop stays on 3c, it remains a target for the knight.',
              3: '△4三銀 adds a defender.',
              4: '▲4五桂 takes the pawn back and attacks the bishop on 3c.',
            },
            asks: {
              2: '角を交換すると、桂の的がなくなります。交換を避ける銀の使い方を考えてください。',
              4: '準備ができました。取られた歩を、一番勢いのつく駒で取り返してください。',
            },
            asksEn: {
              2: 'A bishop trade would remove your knight’s target. Use your silver to avoid it.',
              4: 'You are ready. Take the pawn back with the piece that gains the most from it.',
            },
            comment: '桂が角に当たり、取られた歩も戻りました。桂はもう戻れないので、次は銀か歩で必ず支えます。',
            commentEn: 'The knight hits the bishop and the pawn is regained. The knight cannot go back, so support it next with a silver or a pawn.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '2c2d 2e2d 3c2d 2h2d',
        notes: {
          0: '△２四歩。飛車先を自分からぶつけてきました。２四は３三の角が守っているつもりです。',
          1: '▲同歩。角で取り返されても、２八の飛車がそのマスに利いています。',
          2: '△同角と取り返しました。この角を守る駒はいません。',
          3: '▲同飛で角を取りました。飛車も前へ出て、２一の桂や２三のマスを狙っています。',
        },
        notesEn: {
          0: '△2四歩 challenges on the rook’s file, trusting the bishop on 3c to guard 2d.',
          1: '▲同歩. If the bishop recaptures, Sente’s rook on 2h covers that square.',
          2: '△同角 recaptures, but nothing protects this bishop.',
          3: '▲同飛 takes the bishop. The rook is out too, aiming at the knight on 2a and the square 2c.',
        },
        asks: {
          1: '取ると、相手は大きな駒で取り返すしかありません。そのあとを読んでから決めてください。',
          3: '飛車の前がすっかり空きました。その先に何がいますか？',
        },
        asksEn: {
          1: 'If you take, only a big piece can take back. Look at what happens after that.',
          3: 'The road in front of your rook is clear. What stands at the end of it?',
        },
        comment: '角を歩一枚と交換しました。次は▲２一飛成で桂も取り、龍（成った飛車）を作ります。',
        commentEn: 'Sente got a bishop for a pawn. Next, ▲2一飛成 takes the knight too and makes a dragon, a promoted rook.',
      },
    ],
  },
}
