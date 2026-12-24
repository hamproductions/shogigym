export default {
  id: 'fujii-system--anaguma-3',
  title: '藤井システム対穴熊：銀で取り返しながら前へ出る',
  titleEn: 'Fujii System vs Anaguma: Take Back with the Silver and Move Up',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha-anaguma',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '藤井システムと居飛車穴熊の基本形から、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。４筋の銀の応酬はエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は玉を５九に残し、６八飛・５八金・５六銀を作る。後手が１一玉・１二香・２二銀と穴熊へ進む間に、先手は４筋の歩を交換したあと銀で４五を取り返す。３四歩も取れる場合、２三歩には後手銀の取り返しがある。',
  goalLabel: '４筋の銀の取り返し',
  ideas: [
    {
      ja: '歩をぶつける前に、取り返す銀をそのマスに利かせておきます。順番を守ると、交換が終わったときに銀が一段前へ進んでいます。',
      en: 'Before you make pawn contact, have a silver covering that square. In that order, the exchange ends with your silver one step further forward.',
    },
    {
      ja: '歩がぶつかった直後に相手が囲いの手を指したら、前線に守りのない駒が残っていないか探します。玉のふたを急ぐほど、前の歩は置き去りになります。',
      en: 'When they answer a pawn clash with a castle move, search the front line for something undefended. The more they hurry to close the lid, the more pawns they leave behind.',
    },
    {
      ja: '銀が角のような大きな駒に当たったら、近くの歩を取りに進まないでください。銀はそこにいるときが一番働いていて、一歩先では歩一枚と引き換えに取られます。',
      en: 'When your silver is attacking something as big as a bishop, do not wander off for one more pawn. It is worth the most where it stands; one step further it is lost for a pawn.',
    },
  ],
  goalSfen: 'lnsg3nk/1r4gsl/p1ppp1bpp/6S2/1p7/2PP5/PPB1P1PPP/2SRG4/LN1GK2NL b 2Pp 1',
  rootComment:
    '玉を囲わない「居玉」で戦う藤井システムです。右の銀を５六まで出して４筋で歩を交換する攻め方です。後手が玉を隅に囲う「穴熊」を固める間に、銀が歩を取り返しながら前線へ進み、３四の歩まで狙います。前へ出た銀が取られない場所と、欲張って進むと取り返される場所の境目を見極めてください。',
  rootCommentEn:
    'In this Fujii System attack, the right silver goes to 5f and supports a pawn exchange on the fourth file. While Gote strengthens the Anaguma, the silver recaptures its way to the front and also reaches the pawn on 3d. Learn to see the line between squares where the silver is safe and squares where one greedy step gets it captured.',
  line: {
    moves: '7g7f 3c3d 6g6f 8c8d 2h6h 8d8e 8h7g 2b3c 7i7h 1a1b 3i4h 5a4b 4g4f 4b3b 4h4g 3b2b 4i5h 2b1a 4g5f 4c4d 4f4e 4d4e 5f4e',
    asks: {
      6: '８筋の歩が迫っています。攻めに専念できるように、先に受けておく手はどれですか？',
      14: '右の銀を攻めの中心に使います。４筋の歩が空けた場所へ進めてください。',
      18: '４五で歩を交換したときに取り返せるように、利きを先に用意する手はどれですか？',
      20: '取り返す準備はできています。４筋で戦いを始めてください。',
      22: '歩を取り返しながら、攻め駒を前線へ出す手はどれですか？',
    },
    asksEn: {
      6: 'The eighth-file pawn is close. Which move defends in advance so that you can concentrate on attacking?',
      14: 'The right silver will lead the attack. Take it to the square the fourth-file pawn vacated.',
      18: 'You plan a pawn exchange on 4e. Which move prepares the recapture there?',
      20: 'The recapture is ready. Start the fight on the fourth file.',
      22: 'Which move regains the pawn and brings your attacker to the front?',
    },
    notes: {
      0: '▲７六歩で角道を開け、角が上がる７七も空けます。',
      2: '▲６六歩で角交換を避け、居玉のまま戦う準備をします。',
      4: '▲６八飛で６筋の歩を支えます。右側の銀は攻めのために残しました。',
      6: '▲７七角で８六に利かせ、飛車先の交換に備えます。',
      8: '▲７八銀で７七の角と８七を支えます。左側はこの形で待ち、右側から攻めます。',
      10: '▲４八銀で攻めの銀を動かし始めます。',
      12: '▲４六歩で４七を空けます。銀が上がる道と、４五で歩をぶつける準備が同時にできます。',
      14: '▲４七銀。ここから５六や３六へ出られ、相手の動きに合わせて攻める場所を選べます。',
      16: '▲５八金で５七と４七を守ります。銀が前へ出た後も、居玉の前に守りが残ります。',
      17: '△１一玉。後手は囲いに手をかけているので、４筋の守りはまだ手薄です。',
      18: '▲５六銀で４五に利かせます。▲４五歩と突いて取られても、銀で取り返しながら前へ出られます。',
      19: '△４四歩は先手の銀の前進を止める手ですが、４筋で歩をぶつけられるようになり、３三の角道も自分で止めました。',
      20: '▲４五歩とぶつけます。△同歩なら▲同銀と、銀が一歩前へ進みます。',
      21: '△同歩で角道が開き、６六の歩に当たりました。６六は角と飛車で守れています。',
      22: '▲同銀で歩を取り返し、次に３四の歩を狙います。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s diagonal and empties 7g, where the bishop will stand.',
      2: '▲6六歩 avoids a bishop trade while the king stays at home.',
      4: '▲6八飛 supports the sixth-file pawn and leaves the right silver for attack.',
      6: '▲7七角 covers 8f against the rook-pawn trade.',
      8: '▲7八銀 supports the bishop on 7g and the pawn on 8g. The left side waits like this while the right side attacks.',
      10: '▲4八銀 gets the attacking silver moving.',
      12: '▲4六歩 empties 4g. It clears the silver’s path and prepares pawn contact on 4e at the same time.',
      14: '▲4七銀 can continue to 5f or 3f, so Sente can choose the point of attack.',
      16: '▲5八金 guards 5g and 4g, so the king at home keeps a defender when the silver goes forward.',
      17: '△1一玉. Gote is spending moves on the castle, so the fourth file is still thinly defended.',
      18: '▲5六銀 covers 4e. If a pawn is captured there, the silver recaptures and advances at the same time.',
      19: '△4四歩 stops Sente’s silver from stepping forward but creates a contact point and blocks Gote’s own bishop.',
      20: '▲4五歩 makes contact. After △同歩 ▲同銀 the silver moves forward.',
      21: '△同歩 reopens the bishop’s line to 6f, which Sente’s bishop and rook protect.',
      22: '▲同銀 regains the pawn and next aims at the one on 3d.',
    },
    branches: [
      {
        kind: 'main',
        moves: '3a2b 4e3d',
        notes: {
          0: '△２二銀と穴熊の入口を固めましたが、前線の歩の守りは増えていません。',
          1: '▲３四銀で歩を得し、３三の角にも銀が当たりました。角は銀と桂に守られているので、すぐ取れば銀と角の交換です。',
        },
        notesEn: {
          0: '△2二銀 strengthens the castle but adds nothing to the defense of the front.',
          1: '▲3四銀 wins a pawn and attacks the bishop on 3c. The silver and knight protect that bishop, so taking it would trade a silver for a bishop.',
        },
        asks: {
          1: '後手は囲いを急ぎました。前に出た銀が狙っている、守りのない駒を探してください。',
        },
        asksEn: {
          1: 'Gote spent a move on the castle. Look for an undefended target within your silver’s reach.',
        },
        branches: [
          {
            kind: 'main',
            slip: true,
            moves: '4a3b',
            notes: {
              0: '△３二金で３三と２三の守りを増やしました。',
            },
            notesEn: {
              0: '△3二金 adds protection to 3c and 2c.',
            },
            comment:
              '銀が歩を取り返しながら３四まで進みました。ここから先は、取り返されるマスとされないマスがあります。次の一手で何と何が交換になるかを数えます。',
            commentEn:
              'The silver has worked its way forward to 3d, taking pawns as it went. From here, some squares are safe and some are not. Count what would be exchanged before you choose the next move.',
            branches: [
              {
                kind: 'deviation',
                moves: '3d2c+ 2b2c',
                punishNote: '２三には銀と金が利いています。▲２三銀成は△同銀で、歩一枚と引き換えに銀を失います。',
                punishNoteEn: 'A silver and a gold both cover 2c. After ▲2三銀成 △同銀, Sente has given up a silver for one pawn.',
                notes: {
                  0: '▲２三銀成は、銀と金の両方が利いている場所へ飛び込む手です。',
                  1: '△同銀で、先手は歩一枚のために銀を失いました。３三の角と交換できる位置にいた銀なので、損はさらに大きく見えます。',
                },
                notesEn: {
                  0: '▲2三銀成 jumps onto a square covered by both a silver and a gold.',
                  1: '△同銀 wins a silver for one pawn, and that silver had been in position to trade itself for the bishop on 3c.',
                },
                comment: '２三の歩は、ただでは取れません。進む前に、そのマスに利いている相手の駒を数えます。',
                commentEn: 'The pawn on 2c is not free. Before you step forward, count the enemy pieces that cover the square.',
              },
              {
                kind: 'main',
                moves: '3d3c+ 3b3c 1g1f',
                asks: {
                  0: '後手は囲いを固めましたが、当たっている駒は動いていません。前に出た銀の一番得な使い道はどれですか？',
                },
                asksEn: {
                  0: 'Gote strengthened the castle but left the attacked piece where it was. What is the most profitable use of your advanced silver?',
                },
                notes: {
                  0: '▲３三銀成で角を取ります。銀は取り返されますが、銀と角の交換なら先手の得です。',
                  1: '△同金と取り返しました。玉のそばにいた金が、一つ前へ引き出されています。',
                  2: '▲１六歩。後手は銀を持ったので、△２八銀と桂と香を狙う手があります。１七を空けておけば、桂を逃がせます。',
                },
                notesEn: {
                  0: '▲3三銀成 takes the bishop. The silver will be recaptured, but a silver for a bishop is a good trade for Sente.',
                  1: '△同金 recaptures, and the gold beside the king has been pulled one step forward.',
                  2: '▲1六歩. Gote now holds a silver, and a drop on 2h would attack the knight and the lance. With 1g free, the knight has a way out.',
                },
                comment:
                  '先手は歩二枚と角を得て、銀を渡しました。得をした後は、相手が手に入れた駒をどこに打つかを先に考えます。攻めを急がなくても、持ち駒の角はこれから好きな場所で使えます。',
                commentEn:
                  'Sente has gained two pawns and a bishop and given up a silver. After winning material, first ask where the opponent will drop the piece they received. There is no hurry to attack: the bishop in hand can be used wherever it works best.',
              },
              {
                kind: 'deviation',
                moves: '6f6e 3c7g+ 7h7g P*3c',
                punishNote: '▲６五歩と角道を開けると、狙っていた角に△７七角成と先に取られます。銀と角の得な交換はもうできません。',
                punishNoteEn:
                  'After ▲6五歩 opens the diagonal, the bishop under attack takes first with △7七角成. The profitable trade of silver for bishop is gone.',
                notes: {
                  0: '▲６五歩は角と銀の二枚で３三を攻める手に見えますが、相手の角の道も開けています。',
                  1: '△７七角成。逃げ場に困っていた角が、先手の角と交換できました。',
                  2: '▲同銀と取り返します。角どうしの交換になり、銀で角を得する機会はなくなりました。',
                  3: '△３三歩打。狙う相手がいなくなった銀は、歩に追われて下がることになります。',
                },
                notesEn: {
                  0: '▲6五歩 seems to attack 3c with bishop and silver together, but it also opens the line for Gote’s bishop.',
                  1: '△7七角成. The bishop that was in trouble trades itself for Sente’s bishop.',
                  2: '▲同銀 recaptures. The bishops are simply traded, and the chance to win one with the silver is gone.',
                  3: '△3三歩打. The silver has lost its target, and now a pawn drives it back.',
                },
                comment: '取れる駒があるときは、攻める駒を増やすより先に取ります。一手待つと、相手はその駒を逃がすか、交換に使えます。',
                commentEn:
                  'When a piece can be taken at a profit, take it before adding more attackers. One move later the opponent can save that piece or trade it.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: true,
            moves: '3c6f 6h6f 8b4b P*4c 4b8b 6f6c+',
            notes: {
              0: '△６六角と、銀に当てられた角で歩を取ってきました。６六には角と飛車が利いています。',
              1: '▲同飛で角を取ります。飛車が前へ出て、６筋がまっすぐ通りました。',
              2: '△４二飛と回り、４筋から成り込みを狙っています。',
              3: '▲４三歩打で飛車の道を止めます。△同飛なら▲同銀不成と、３四の銀で取れます。',
              5: '▲６三飛成と歩を取り、龍を作りました。',
            },
            notesEn: {
              0: '△6六角 uses the attacked bishop to grab a pawn, but Sente’s bishop and rook both cover 6f.',
              1: '▲同飛 takes the bishop. The rook comes forward and the sixth file is open ahead of it.',
              2: '△4二飛 swings over and aims to break in on the fourth file.',
              3: '▲4三歩打 blocks the rook. If △同飛, the silver on 3d can capture it.',
              5: '▲6三飛成 takes a pawn and makes a dragon.',
            },
            asks: {
              1: '取り返せる駒は二枚あります。次に敵陣へ入りやすくなるのは、どちらで取る手ですか？',
              3: '後手の飛車が、開いた筋から入ろうとしています。前へ出た銀に守られる場所で、道をふさいでください。',
              5: '後手の飛車は引きました。今度は自分の攻め駒の前が開いているかを見てください。',
            },
            asksEn: {
              1: 'Two pieces can recapture. Which one makes it easier to break into the enemy camp next?',
              3: 'Gote’s rook wants to enter along an open file. Block it on a square your advanced silver protects.',
              5: 'Gote’s rook has gone back. Now see whether the way is open for your own attacker.',
            },
            comment: '角を取り、龍もできました。当たっている角で歩を取るのは最後のひと暴れです。守りの数を確かめて、落ち着いて取り返します。',
            commentEn: 'Sente has won a bishop and made a dragon. Taking a pawn with a doomed bishop is a last swing. Check your guards and recapture calmly.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: 'P*4d 4e3d 4a3b 3d3c+ 2a3c 6f6e 6a5b 7g4d',
        notes: {
          0: '△４四歩打で銀を追い返そうとしました。その歩が、３三の角の道を自分で止めています。',
          1: '▲３四銀と、歩を取りながら前へかわします。今度は銀が３三の角に当たりました。',
          2: '△３二金と守りを足しましたが、角はまだ動いていません。',
          3: '▲３三銀成で角を取ります。取り返されても、銀と角の交換です。',
          5: '▲６五歩で角道を開け、４四の歩に狙いをつけます。',
          7: '▲４四角と歩を取り、角が中央へ飛び出しました。３三の桂にも当たっています。',
        },
        notesEn: {
          0: '△4四歩打 tries to drive the silver back, but the pawn also blocks Gote’s own bishop.',
          1: '▲3四銀 dodges forward and takes a pawn. Now the silver attacks the bishop on 3c.',
          2: '△3二金 adds a guard, but the bishop has not moved.',
          3: '▲3三銀成 takes the bishop. Even after the recapture, Sente has a bishop for a silver.',
          5: '▲6五歩 opens the diagonal and aims at the pawn on 4d.',
          7: '▲4四角 takes the pawn and brings the bishop to the center, where it attacks the knight on 3c.',
        },
        asks: {
          1: '銀に歩を当てられました。下がる前に、前へ逃げて得をする道がないか探してください。',
          3: '後手は守りの枚数を増やしました。交換したときに、どちらが得をするか数えてください。',
          5: '後手が打った歩は、守りの駒を失っています。眠っている自分の駒で狙えるようにしてください。',
        },
        asksEn: {
          1: 'A pawn attacks your silver. Before you retreat, look for a way to escape forward with a gain.',
          3: 'Gote added a defender. Count who gains if the pieces are exchanged.',
          5: 'The pawn Gote dropped has lost its support. Let a sleeping piece of yours aim at it.',
        },
        comment: '銀一枚を渡して、角と歩を手に入れました。次は手持ちの角を打つ場所を探します。居玉なので、受けも一手入れておくと安心です。',
        commentEn:
          'Sente gave up one silver and won a bishop and some pawns. Next, look for a place to drop the bishop in hand, and spend a move on defense since the king is still at home.',
      },
    ],
  },
}
