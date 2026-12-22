export default {
  id: 'shikenbisha-vs-kakugawari-bougin--gote',
  title: '後手四間飛車対角交換棒銀：４筋から飛車を使う',
  titleEn: 'Gote Fourth-File Rook vs Bishop-Exchange Climbing Silver: Using the Fourth File',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'bougin',
  mySide: 'gote',
  userSide: 'gote',
  source: '角交換棒銀と四間飛車の基本形をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '角交換後、先手銀は３八・２七を経て２六へ出た。後手は４筋の歩を４六まで進め、先手の歩で取り返されたところを４二飛で取る。先手の歩打ちに飛車は７六へ横移動して歩を取り、２二銀は３三へ進んだ。先手は銀２六と角の持ち駒を残すので、後手も攻めを決めつけず次の２筋を読む。',
  goalLabel: '銀２六と飛車７六の対抗',
  ideas: [
    {
      ja: '相手が片側で銀に何手も使っていたら、反対に手がかかっていない筋を探して歩をぶつけます。攻めの準備が終わる前に、守りの遅れた場所で戦いを始められます。',
      en: 'When they spend several moves on a silver on one wing, find a file they have not looked after and make contact there. You start the fight where they are late, before their attack is ready.',
    },
    {
      ja: '飛車が歩で追われたら、下がる前に横を見ます。同じ段に守られていない歩があれば、逃げる手がそのまま駒得になります。',
      en: 'When a pawn chases your rook, look sideways before you retreat. If an unprotected pawn stands on the same rank, your escape also wins material.',
    },
    {
      ja: '自分の飛車が十分に働いたら、次の一手は相手の狙いを消すのに使います。銀と歩が前に出た筋は必ず突いてくるので、銀を一枚上げて待ちます。',
      en: 'Once your rook is active, spend the next move on stopping their plan. A file where their silver and pawn have both advanced will be attacked, so raise a silver there and wait.',
    },
    {
      ja: '打たれた駒が飛車に当たったら、逃げる前に、その駒の置かれた升に自分の利きがないか確かめます。慌てて打った駒は、ただで取れることがあります。',
      en: 'When a dropped piece attacks your rook, first check whether you control the square it landed on. A hasty drop can sometimes be captured for nothing.',
    },
  ],
  goalSfen: 'lnsg1g1nl/2k6/1ppp2spp/p3p1p2/7P1/P1r4S1/1P1PPPP1P/1S1KG2R1/LN1G3NL b Bb2p 1',
  rootComment:
    '先手が早々に角を交換し、銀を２筋から繰り出してくる角交換棒銀への指し方です。先手が銀に手数をかけている間に、後手四間飛車は４筋の歩を交換して飛車を前へ出し、横に働かせます。双方が持ち角を使えるので、打ち込まれたときに取れる駒があるかも確かめてください。',
  rootCommentEn:
    'Sente trades bishops early and then brings a silver up the second file. While Sente spends moves on the silver, Gote’s Fourth File Rook trades the fourth-file pawn, brings the rook forward and uses it along the rank. Both sides hold a bishop, so whenever one is dropped, check whether it can simply be captured.',
  line: {
    moves: '7g7f 3c3d 2g2f 8b4b 8h2b+ 3a2b 3i3h 9c9d 9g9f 4c4d 2f2e 5a6b 3h2g 5c5d 2g2f 4d4e 4i5h 6b7b 7i8h 4e4f 4g4f 4b4f',
    asks: {
      5: '銀でも飛車でも馬を取り返せます。飛車を攻めの筋に残しておくには、どちらで取りますか？',
      9: '角が盤上から消え、歩で角道をふさぐ心配はなくなりました。飛車を働かせる準備になる手はどれですか？',
      11: '先手の攻めは２筋から来ます。玉を反対側へ逃がし始める手はどれですか？',
      19: '先手は銀と金に手をかけ、４筋の備えが遅れています。ここで仕掛ける手はどれですか？',
      21: '歩を取り返しながら、前に出た銀へ横から当たりをつけてください。',
    },
    asksEn: {
      5: 'The silver or the rook can recapture the horse. Which one leaves your rook on its attacking file?',
      9: 'With the bishops off the board, a pawn can no longer block your diagonal. Which move prepares to activate the rook?',
      11: 'Sente’s attack will come on the second file. Which move starts the king toward the other side?',
      19: 'Sente has spent moves on silver and gold and is slow on the fourth file. Which move opens the fight there?',
      21: 'Regain the pawn and hit the advanced silver from the side at the same time.',
    },
    notes: {
      3: '△４二飛と、角道を閉じずに飛車を振ります。角交換になってもよい構えです。',
      4: '▲２二角成と先手から交換しました。手持ちの角で隙を狙い合う戦いになります。',
      5: '△同銀で馬を取り、飛車は４二に残ります。銀は２三と３三を守る位置にも付きました。',
      9: '△４四歩は、飛車の前の歩を伸ばして４筋で交換する準備です。',
      10: '▲２五歩で、銀が出る２六を空けました。',
      11: '△６二玉で、棒銀が来る右辺から玉を離します。',
      14: '▲２六銀で、次に▲１五銀や▲３五銀と出る準備ができました。その間、中央の守りは手薄です。',
      15: '△４五歩と伸ばし、銀が３五へ来る前に４筋で先に動く用意をします。',
      17: '△７二玉でもう一歩離れ、飛車が動いた後の横からの攻めにも備えます。',
      18: '▲８八銀は、角がいなくなった左側の守りです。４筋にはまだ手が回っていません。',
      19: '△４六歩とぶつけます。▲同歩なら△同飛と、一気に飛車を前へ出せます。',
      21: '△同飛で２六の銀と７六の歩に横から当てます。銀は２八の飛車に守られていますが、７六の歩には守りがありません。',
    },
    notesEn: {
      3: '△4二飛 swings the rook without closing the diagonal, accepting a bishop trade.',
      4: '▲2二角成 trades at once. Both sides will now look for squares to drop a bishop.',
      5: '△同銀 takes the horse and leaves the rook on 4b. The silver also guards 2c and 3c.',
      9: '△4四歩 advances the pawn in front of the rook to prepare an exchange on the file.',
      10: '▲2五歩 clears 2f for the silver.',
      11: '△6二玉 moves the king away from the side Climbing Silver will attack.',
      14: '▲2六銀 is ready for ▲1五銀 or ▲3五銀, but the center has been left thin.',
      15: '△4五歩 advances so that Gote can act on the fourth file before the silver attacks.',
      17: '△7二玉 steps further away and prepares for attacks along the ranks after the rook leaves.',
      18: '▲8八銀 covers the left side after the bishop trade, leaving the fourth file for later.',
      19: '△4六歩 makes contact. After ▲同歩 △同飛 the rook comes forward at once.',
      21: '△同飛 attacks the silver on 2f and the pawn on 7f along the rank. The rook on 2h protects the silver, but nothing protects the pawn.',
    },
    branches: [
      {
        kind: 'main',
        moves: 'P*4g 4f7f 5i6h 2b3c',
        asks: {
          1: '歩で飛車を追われました。下がらずに、横へ動いて歩を得する手はどれですか？',
          3: '飛車は働きました。次は先手の▲２四歩に備える番です。２四へ利かせる手はどれですか？',
        },
        asksEn: {
          1: 'A pawn chases your rook. Which sideways move avoids it and wins a pawn?',
          3: 'Your rook is active. Now prepare for ▲2四歩. Which move adds control of 2d?',
        },
        notes: {
          0: '▲４七歩で飛車を追い、４筋の突破を防ぎます。先手は持ち歩を使い切りました。',
          1: '△７六飛で歩を得し、９六の歩にも横から当てます。追われた手を、駒得しながらかわしました。',
          2: '▲６八玉は、近づいた飛車に対して玉と金の連結を保つ手です。',
          3: '△３三銀で２四に利かせ、棒銀の突破口を守ります。飛車の攻めと自陣の受けが両立しました。',
        },
        notesEn: {
          0: '▲4七歩 chases the rook and closes the fourth file, using up Sente’s pawn in hand.',
          1: '△7六飛 wins a pawn and attacks the pawn on 9f along the rank, so the retreat gains something.',
          2: '▲6八玉 keeps the king and golds connected against the nearby rook.',
          3: '△3三銀 covers 2d, the point Climbing Silver wants to break. Gote now has an active rook and a sound defense.',
        },
        comment:
          '歩打ちから飛車を７六へ活用しましたが、先手は２六銀と持ち角で反撃できます。後手は７六飛の横利きだけを成果とせず、２筋に歩がぶつかった際の取り方と玉７二の安全を次に比べます。',
        commentEn:
          'The pawn drop let Gote bring the rook to 7f, but Sente can still fight back with the silver on 2f and the bishop in hand. Next, compare the captures if pawns meet on the second file and check the safety of the king on 7b.',
      },
      {
        kind: 'deviation',
        moves: 'B*6d 6c6d',
        asks: {
          1: '角が飛車に当たっています。飛車を逃がす前に、その角が置かれた場所を見てください。',
        },
        asksEn: {
          1: 'A bishop attacks your rook. Before moving the rook, look at the square where that bishop landed.',
        },
        notes: {
          0: '▲６四角打は飛車４六を狙いますが、後手歩６三の利きへ角を打つ間違いです。',
          1: '△同歩で角を取れます。飛車を逃がす前に、攻めてきた駒を取れるかを確認します。',
        },
        notesEn: {
          0: '▲6四角 attacks rook 4f but mistakenly drops the bishop onto a square controlled by Gote’s pawn on 6c.',
          1: '△同歩 captures the bishop. Before retreating a rook, check whether its attacker can be captured.',
        },
        comment: '角６四の当たりだけを見て飛車を逃がす必要はありません。この図では△同歩で角を取り、先手に盤上の駒で直ちに取り返されません。',
        commentEn: 'The bishop attack does not require a rook retreat here. △同歩 captures the bishop without an immediate recapture by a Sente board piece.',
      },
    ],
  },
}
