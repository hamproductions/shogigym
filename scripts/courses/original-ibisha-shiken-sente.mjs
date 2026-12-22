export default {
  id: 'ibisha-vs-shikenbisha--sente',
  title: '４六銀左：二枚の銀を取り違えない急戦',
  titleEn: 'Left Silver on 4f: Track the Two Silvers Separately',
  myStrategy: 'ibisha',
  opponentStrategy: 'shikenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '四間飛車への４六銀左急戦の標準的な左銀の経路と３筋の接触から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '先手の左銀が７九・６八・５七・４六と進み、右銀は４八に残る。飛車２八と歩３五を置き、後手飛車３二・銀４三への応手を読む。比較枝では角と飛車の交換を最後の取り返しまで数える。',
  goalLabel: '左銀４六と３筋の接触を確認する',
  ideas: [
    {
      ja: '相手の飛車打ちで駒が狙われたら、逃げながら相手の駒に当てる手を探します。相手も逃げるのに一手使うので、次は自分から攻められます。',
      en: 'When a rook drop attacks one of your pieces, look for a move that escapes and attacks something at the same time. They must spend a move running too, so you get to start the next attack.',
    },
    {
      ja: '銀が歩に当たったら、前へ逃げる前に、行き先に別の歩が利いていないかを見ます。銀を歩と交換するより、一手かけて引くほうがずっと安く済みます。',
      en: 'When a pawn attacks your silver, check whether another pawn covers the square before you run forward. Spending a move on a retreat is far cheaper than losing a silver for a pawn.',
    },
    {
      ja: '歩を取り込んで角を引かせたら、その角が守っていた筋をすぐ攻めます。守りが戻るまで、飛車の前に利いているのは歩だけです。',
      en: 'When your advancing pawn drives a bishop back, strike at once on the file that bishop was guarding. Until help arrives, only a pawn stands in your rook’s way.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks1g1r2/ppp2sbpp/3pppp2/6PP1/2P1PS3/PP1P1P2P/1BKGGS1R1/LN5NL b - 1',
  rootComment:
    '四間飛車に対して、７九の左銀を５七から４六へ進め、３筋から攻める急戦です。玉は７八に置いて簡単に囲い、右銀は４八に残して守りに使います。後手は３筋に銀と飛車を集めて受けるので、歩を交換したあとに誰が３四を守っているかを確かめてください。',
  rootCommentEn:
    'This is a quick attack on Fourth File Rook: the left silver travels from 7i through 5g to 4f and strikes on the third file. The king sits on 7h in a light castle, and the right silver stays on 4h for defense. Gote gathers a silver and rook to hold the third file; after each trade, check who guards 3d.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b4b 5g5f 3a3b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 6i6h 6c6d 3g3f 3b4c 5g4f 5c5d 3f3e 4b3b',
    notes: {
      3: '△４四歩で後手は角道を止め、角交換を避けました。',
      5: '△３三角で２四を守り、飛車先の歩交換を防いでいます。',
      6: '▲４八銀は右銀です。この戦法では守りに残り、５七や３七を支えます。',
      7: '△４二飛で四間飛車が決まりました。後手の飛車は４筋からの反撃を狙います。',
      8: '▲５六歩で５七を空けます。左銀が中央へ出る通り道になります。',
      10: '▲６八玉と、戦いの起こる右側から離れます。７八まで行けば、短い手数で最低限の囲いになります。',
      12: '▲７八玉で舟囲いの玉の位置に着きました。角を８八に残したままにできます。',
      14: '▲５八金で中央を守り、玉の横にも近づけます。急戦なので囲いに手をかけすぎません。',
      16: '▲６八銀で左銀を動かします。玉のそばで眠っていた銀が、これから攻めの主役になります。',
      18: '▲５七銀で中央に出ました。４六にも６六にも進める位置です。',
      20: '▲６八金で玉の横を固めます。左銀が出ていった跡を金で埋めました。',
      22: '▲３六歩で３筋の攻めを準備します。次に３五で歩をぶつけられます。',
      23: '△４三銀で３四の歩を守り、先手の攻めに備えました。',
      24: '▲４六銀で３五に利かせます。歩がぶつかったあと、銀が前へ出て攻めをつなげます。後手の銀が４三へ上がったので、銀を先に出せます。△４五歩と突かれても、角を換えてから▲５五銀と中央へ出られます。後手の銀が３二にいるうちは、▲３五歩の突き捨てが先です。',
      25: '△５四歩は先手の銀や歩が５五へ出るのを防ぐ手です。',
      26: '▲３五歩とぶつけます。△同歩なら▲同銀と前へ出て、３三の角の頭を攻められます。',
      27: '△３二飛で戦いの筋に飛車を回し、取り合いに備えました。後手の飛車が先手の狙いを受け止めます。',
    },
    notesEn: {
      3: '△4四歩 closes Gote’s diagonal and avoids a bishop trade.',
      5: '△3三角 guards 2d and prevents a trade on the second file.',
      6: '▲4八銀 is the right silver. In this plan it stays home and supports 5g and 3g.',
      7: '△4二飛 settles on Fourth File Rook, planning counterplay down that file.',
      8: '▲5六歩 frees 5g, the route the left silver will take to the center.',
      10: '▲6八玉 moves away from the coming fight. Reaching 7h gives a basic castle in few moves.',
      12: '▲7八玉 reaches the Boat Castle position, with the bishop still on 8h.',
      14: '▲5八金 guards the center near the king. A quick attack cannot spend too many moves on the castle.',
      16: '▲6八銀 sets the left silver in motion. It was idle beside the king and will now lead the attack.',
      18: '▲5七銀 reaches the center, from which it can go to 4f or 6f.',
      20: '▲6八金 closes the king’s side, filling the gap left by the silver.',
      22: '▲3六歩 prepares the attack on the third file, with contact on 3e to follow.',
      23: '△4三銀 protects the pawn on 3d.',
      24: '▲4六銀 bears on 3e. After the pawns meet, the silver can step forward and keep the attack going. The silver can go first because Gote’s silver has moved up to 4c: if △4五歩, trade bishops and step into the center with ▲5五銀. While Gote’s silver is still on 3b, throw in ▲3五歩 first.',
      25: '△5四歩 keeps Sente’s silver and pawns out of 5e.',
      26: '▲3五歩 makes contact. If △同歩, ▲同銀 advances and presses the bishop on 3c.',
      27: '△3二飛 brings the rook to the contested file to back up the defense.',
    },
    asks: {
      10: '攻めは右側から始める予定です。その前に、玉をどちらへ動かし始めますか？',
      16: '囲いはできました。右の銀を守りに残したまま、攻めの主役になる駒を動かし始めてください。',
      24: '３筋の仕掛けを後ろから支えられるように、中央まで来た駒をもう一歩進めてください。',
      26: '銀の応援がそろいました。後手の角の頭に近い筋から仕掛けてください。',
    },
    asksEn: {
      10: 'Your attack will come on the right. In which direction should the king set off first?',
      16: 'The castle is ready. Keep the right silver home as a defender and start moving the piece that will lead the attack.',
      24: 'Advance the piece you brought to the center one more step, so it supports a push on the third file.',
      26: 'The silver’s support is in place. Open the attack on the file in front of Gote’s bishop.',
    },
    comment:
      '左銀４六、右銀４八、飛車２八が先手の配置です。後手銀４三は３四を守ります。歩３五で接触しただけでは、銀で３四を取れるわけではありません。銀の動ける升と歩のいる升を分けて見ます。',
    commentEn:
      'Sente has the left silver on 4f, right silver on 4h and rook on 2h. Gote’s silver on 4c guards 3d. Contact with the pawn on 3e does not let Sente’s silver immediately capture on 3d. Distinguish the silver’s movement squares from the pawn’s square.',
    branches: [
      {
        kind: 'alt',
        moves: '3e3d 4c3d 2h3h',
        notes: {
          0: '▲３四歩と取り込み、３三の角に当てます。',
          1: '△同銀で角取りを消し、銀が前へ出ました。３筋はこの銀が受け持っています。',
          2: '▲３八飛で３四の銀に当て、３筋の攻めに飛車を加えます。後手の銀が動けば、後ろの角と飛車まで見通せます。',
        },
        notesEn: {
          0: '▲3四歩 captures and attacks the bishop on 3c.',
          1: '△同銀 removes the threat, and the silver takes charge of the third file.',
          2: '▲3八飛 attacks the silver on 3d and adds the rook to the third-file attack. If the silver moves, the line reaches the bishop and rook behind it.',
        },
        asks: {
          2: '前へ出てきた後手の銀が、３筋の守りの中心です。二枚の攻め駒が同じ場所に働くように、大駒の位置を直してください。',
        },
        asksEn: {
          2: 'Gote’s advanced silver is now the center of the defense. Reposition a major piece so it works on the same file.',
        },
        comment:
          '双方に歩が一枚ずつ入りました。先手銀４六、後手銀３四、双方の飛車の位置を確認します。後手の４五歩は銀４六への当たりにもなるので、次の攻めだけでなく相手の接触も読みます。',
        commentEn:
          'Both sides hold one pawn. Locate Sente’s silver on 4f, Gote’s silver on 3d and both rooks. Gote’s possible △4五歩 would attack the silver on 4f, so read Gote’s contact as well as Sente’s next attacking move.',
      },
      {
        kind: 'alt',
        moves: '3e3d 4c3d 2h3h 3d2e 1g1f 4d4e 8h3c+ 3b3c 3h3c+ 2a3c',
        notes: {
          3: '△２五銀と歩を取りながら逃げましたが、銀が３筋を離れたので飛車の利きが３三の角まで通りました。',
          4: '▲１六歩で２五の銀に当てます。端の歩で銀の行き先を聞く手です。',
          5: '△４五歩で角道を通し、４六の銀にも当ててきました。',
          6: '▲３三角成と角から取ります。飛車で取り返されたら、後ろの飛車でその飛車を取れます。',
          8: '▲同飛成で後手の飛車を取り、交換が続きます。',
          9: '△同桂で龍を取られました。飛車と角を一枚ずつ取り合った計算になります。',
        },
        notesEn: {
          3: '△2五銀 escapes with a pawn, but leaving the third file exposes the bishop on 3c to Sente’s rook.',
          4: '▲1六歩 attacks the silver on 2e with the edge pawn.',
          5: '△4五歩 opens the bishops’ diagonal and attacks the silver on 4f.',
          6: '▲3三角成 captures with the bishop first. If the rook recaptures, Sente’s rook behind takes that rook.',
          8: '▲同飛成 takes Gote’s rook as the exchanges continue.',
          9: '△同桂 takes the dragon. Each side has captured a rook and a bishop.',
        },
        asks: {
          6: '角道が開き、後手の角には飛車と角の両方が利いています。取り返しの続きを読んで、先に取る駒を決めてください。',
        },
        asksEn: {
          6: 'The diagonal is open, and both your rook and bishop bear on Gote’s bishop. Read the recaptures and decide which one takes first.',
        },
        comment:
          '角と飛車の交換を最後まで数えました。双方が飛車と角を持ち、先手は歩一枚、後手は歩二枚です。銀４六は歩４五に狙われていますが、５五へ出ると歩５四に取られます。',
        commentEn:
          'Count both major-piece exchanges through their final recaptures. Both sides hold a rook and bishop; Sente holds one pawn and Gote two. Pawn 4e attacks silver 4f, but advancing to 5e would put it under pawn 5d.',
        branches: [
          {
            kind: 'alt',
            moves: '4f5g',
            notes: {
              0: '▲５七銀と引いて、４五の歩の当たりから銀を守ります。５八と６八の金が支えているので、中央も固まります。',
            },
            notesEn: {
              0: '▲5七銀 retreats from the pawn on 4e. The golds on 5h and 6h support the silver, so the center is solid as well.',
            },
            comment: '同じ引く手でも、金とつながる５七がよい場所です。大駒を持ち合ったので、まず損をしない形に戻します。',
            commentEn:
              'Among the retreats, 5g is the good square because it connects with the golds. With major pieces in hand, first return to a shape that loses nothing.',
            branches: [
              {
                kind: 'alt',
                moves: 'R*2h',
                notes: {
                  0: '△２八飛と打ち、２九の桂を取って竜を作ろうとしています。',
                },
                notesEn: {
                  0: '△2八飛 drops the rook, aiming to take the knight on 2i and promote.',
                },
                comment:
                  '飛車を打たれて怖く見えますが、狙われているのは２九の桂です。駒が狙われたら、ただ逃げる前に「逃げながら相手の駒に当てられないか」を探します。',
                commentEn:
                  'The rook drop looks scary, but its target is the knight on 2i. When a piece is attacked, look for a way to escape and attack something with the same move.',
                branches: [
                  {
                    moves: '2i1g 2e3d R*3a',
                    notes: {
                      0: '▲１七桂。桂を助けながら、２五の銀に当てます。１七の桂は１九の香が守っています。',
                      1: '△３四銀。後手は銀を引いて守るので、先手に攻める番が回ってきました。',
                      2: '▲３一飛。相手陣の一番下の段から、１一の香、６一の金、３三の桂に同時に当てます。△２九飛成と入られても、▲３三飛成と桂を取り返せます。',
                    },
                    notesEn: {
                      0: '▲1七桂 saves the knight and attacks the silver on 2e. The lance on 1i protects the knight on 1g.',
                      1: '△3四銀. Gote spends a move retreating the silver, so it is Sente’s turn to attack.',
                      2: '▲3一飛 attacks the lance on 1a, the gold on 6a and the knight on 3c at once from the back rank. If △2九飛成, Sente takes the knight with ▲3三飛成.',
                    },
                    asks: {
                      0: '２八の飛車が桂を狙っています。桂を助けながら、後手の駒にも当てる手はどれですか？',
                      2: '後手が銀を引き、あなたの番です。持ち駒の飛車を相手陣のどこに打てば、いくつもの駒に同時に当たりますか？',
                    },
                    asksEn: {
                      0: 'The rook on 2h is after your knight. Which move saves the knight and attacks one of Gote’s pieces as well?',
                      2: 'Gote has retreated the silver, and it is your turn. Where in Gote’s camp does a rook drop attack several pieces at once?',
                    },
                    comment:
                      '逃げながら当てると、相手も一手使って逃げるので、次の攻めは自分から始められます。形勢はほぼ互角で、ここからは互いの陣地に入った飛車の働きを比べる戦いです。',
                    commentEn:
                      'Escape with a threat and Gote must spend a move too, so Sente starts the next attack. The position is about even, and the fight is now about whose rook does more in the other camp.',
                  },
                  {
                    kind: 'deviation',
                    moves: 'R*3a 2h2i+',
                    notes: {
                      0: '▲３一飛。攻めの形は同じですが、桂を助ける前に打ちました。',
                      1: '△２九飛成。桂を取って竜ができ、２五の銀も残っています。',
                    },
                    notesEn: {
                      0: '▲3一飛. The attacking drop is the same, but the knight has not been saved first.',
                      1: '△2九飛成 takes the knight and makes a dragon, while the silver stays on 2e.',
                    },
                    punishNote: '先に▲３一飛と打つと、△２九飛成と桂を取られて竜を作られます。',
                    punishNoteEn: 'Dropping the rook first lets △2九飛成 take the knight and make a dragon.',
                    comment: 'よい攻めも、順番を間違えると損になります。相手の狙いを消しながら得をする一手があるなら、そちらが先です。',
                    commentEn: 'A good attack in the wrong order loses material. If one move stops the opponent’s threat and gains something, play that first.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'deviation',
            moves: '4f3g P*3f',
            notes: {
              0: '▲３七銀も歩の当たりからは外れますが、金から離れた場所です。',
              1: '△３六歩。もう一度、歩で銀に当てられました。',
            },
            notesEn: {
              0: '▲3七銀 also leaves the pawn’s attack, but it stands away from the golds.',
              1: '△3六歩. A second pawn attacks the silver again.',
            },
            punishNote: '▲３七銀と引くと、△３六歩とまた歩で追われます。銀が引かされるうえに、３六に後手の拠点が残ります。',
            punishNoteEn: 'After ▲3七銀, another pawn chases the silver with △3六歩. It has to retreat again, and Gote keeps a strong pawn on 3f.',
            comment: '引く場所を選ぶときは、次にまた歩で当てられないかまで見ます。５七なら二枚の金とつながり、中央の守りにもなります。',
            commentEn:
              'When choosing a retreat, check whether a pawn can attack the piece again there. On 5g the silver connects with both golds and helps guard the center.',
          },
          {
            kind: 'deviation',
            moves: '4f5e 5d5e',
            punishNote: '▲５五銀は歩の目の前に出る手です。△同歩と取られ、銀が歩に負けてしまいます。',
            punishNoteEn: '▲5五銀 steps right in front of a pawn. △同歩 takes it, and Sente loses a silver to a pawn.',
            comment:
              '歩に狙われて前へ逃げたら、別の歩に取られました。急いで動かすときほど、行き先に相手の歩が利いていないかを先に見ます。▲同歩と取り返しても、戻ってくるのは歩だけです。',
            commentEn:
              'The silver ran forward from one pawn and was taken by another. The more hurried the move, the more important it is to check whether an enemy pawn covers the destination. Recapturing with ▲同歩 brings back only a pawn.',
            branches: [
              {
                kind: 'deviation',
                moves: '5f5e',
                punishNote: '歩を取り返しても銀は戻りません。５六の歩が前へ動いたので、今度は５七に歩を打たれる隙ができます。',
                punishNoteEn: 'Winning back a pawn does not bring back the silver. With the pawn gone from 5f, Gote can now drop one on 5g.',
                comment: '損をした直後は、すぐに何かを取り返したくなります。その一手で新しい隙ができないかを、先に確かめてください。',
                commentEn: 'Right after a loss it is tempting to grab something back. First check whether that move opens a new hole in Sente’s camp.',
                branches: [
                  {
                    kind: 'deviation',
                    moves: 'B*4f',
                    comment: '△４六角打も失敗です。歩４五の支えがあっても、▲同歩で角を取れます。後手が歩で取り返しても角と歩の交換になります。',
                    commentEn:
                      '△4六角打 is also a mistake. Protection from pawn 4e does not stop ▲同歩 from taking the bishop. Gote’s pawn recapture would exchange a bishop for a pawn.',
                    branches: [
                      {
                        kind: 'alt',
                        moves: '4g4f 4e4f',
                        comment: '角打ちを歩で取り、後手の歩が取り返しました。持ち駒を使う前に、相手の歩による捕獲も確認します。',
                        commentEn:
                          'Sente’s pawn captures the dropped bishop and Gote’s pawn recaptures. Before dropping a piece, check captures by enemy pawns as well.',
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: 'alt',
        moves: '3e3d 3c2b 2e2d 2c2d 2h2d',
        notes: {
          0: '▲３四歩で歩を取ったあと、角の応手を比べます。',
          1: '△２二角と引き、角の利きが先手の飛車先から外れました。',
          2: '▲２四歩で飛車先を開きます。角が３三にいた間はできなかった攻めです。',
          3: 'この枝では△同歩で取り返します。',
          4: '▲同飛で飛車が前線に出ました。３四の歩と合わせて、２二の角を狙っています。',
        },
        notesEn: {
          0: 'After ▲3四歩 captures the pawn, compare a bishop reply.',
          1: '△2二角 withdraws, and the bishop no longer covers the second file.',
          2: '▲2四歩 opens the rook’s file, which was impossible while the bishop stood on 3c.',
          3: 'This branch selects △同歩.',
          4: '▲同飛 brings the rook to the front, where it bears on the bishop on 2b alongside the pawn on 3d.',
        },
        asks: {
          2: '角が引いたことで、守りの利きが一つ消えました。飛車が待っている筋から攻めてください。',
        },
        asksEn: {
          2: 'The bishop’s retreat has removed a guard. Strike on the file where your rook is waiting.',
        },
        comment:
          '飛車２四、先手歩３四、後手角２二の位置を確認します。先手の持ち駒は歩二枚、後手は歩一枚です。角の移動で消えた守りを、具体的な歩交換につなげました。',
        commentEn:
          'Locate rook 2d, Sente’s pawn on 3d and Gote’s bishop on 2b. Sente holds two pawns and Gote one. The pawn exchange demonstrates the consequence of the bishop leaving its defensive diagonal.',
      },
    ],
  },
}
