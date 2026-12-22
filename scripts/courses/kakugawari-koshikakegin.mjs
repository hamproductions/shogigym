export default {
  id: 'kakugawari--koshikakegin',
  title: '角換わり腰掛け銀：５六銀と歩の支えを先に作る',
  titleEn: 'Bishop Exchange Reclining Silver: Establish the Silver on 5f',
  myStrategy: 'koshikakegin',
  opponentStrategy: 'kakugawari',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '角換わりと腰掛け銀の基本配置をもとに、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。銀５六以降の歩交換と角打ちの例は合法手とエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は右銀を３八・４七から５六へ進め、５七歩が背後から銀を支える。玉６八・金７八と銀７七を置き、２五歩と２八飛を残した。後手も角を持つため、銀を動かす際は角打ちの升と支える歩を一緒に数える。',
  goalLabel: '銀５六と歩５七を保ち、２筋の交換を選ぶ',
  ideas: [
    {
      ja: '角を持ち合ったら、相手はあなたの陣の空いた升に打つ機会を待っています。仕掛ける前に金を玉の横へ寄せ、打てる隙間を減らしておきます。',
      en: 'Once both sides hold a bishop, the opponent is waiting for an empty square in your camp to drop one. Bring a gold beside your king before you attack, so that fewer squares are open.',
    },
    {
      ja: '守られた角があなたの銀の利きに打たれたら、逃げる前に取れないか考えます。銀を取り返されても、渡したのは角より安い駒です。',
      en: 'When a protected bishop is dropped within your silver’s reach, think about taking it before you move away. Even if the silver is recaptured, you have paid with the cheaper piece.',
    },
    {
      ja: '飛車先の歩を交換し、相手が歩を打って筋を閉じたら、飛車は深く引いて構いません。相手の歩は盤上に戻り、あなたの歩は攻めに使えるまま手に残ります。',
      en: 'When the rook’s pawn is traded and the opponent drops a pawn to shut the file, you can pull the rook all the way back. Their pawn is spent, while yours stays in hand for the attack.',
    },
  ],
  goalSfen: 'ln5nl/1r2gkgs1/3spp1pp/p1pp2p2/1p5P1/2PPSPP2/PPS1P3P/2GK3R1/LN3G1NL b Bb 1',
  rootComment:
    '角を交換したあと、右の銀を５六に据えて中央の歩を後押しする戦い方です。銀の通り道を歩で開けてから運び、玉と金を整えたあとに桂を攻めへ加えます。双方が角を持っているので、駒が動いて空いた升に角を打たれないかを毎回確かめてください。',
  rootCommentEn:
    'After the bishop trade, place the right silver on 5f, where it backs Sente’s pawns in the center. Open its path with a pawn move, settle the king and gold, then add the knight. Both sides hold a bishop, so check every vacated square for a possible drop.',
  line: {
    moves: '7g7f 3c3d 2g2f 8c8d 2f2e 2b8h+ 7i8h 3a2b 8h7g 4a3b 3i3h 8d8e 4g4f 5a4b 3h4g 7a6b 4g5f 6c6d 5i6h 6a5b 6i7h 7c7d 6g6f 6b6c 3g3f 9c9d',
    notes: {
      5: '△８八角成と後手から角を交換しました。馬を取り返さないと香や桂を取られます。',
      6: '▲同銀で角を持ち合いました。飛車は２筋に残り、銀は次に７七へ上がれます。',
      7: '△２二銀で角のいた場所を埋め、２三を守ります。',
      8: '▲７七銀で８六を守り、８筋の歩交換を防ぎます。',
      9: '△３二金で２三の守りを増やし、２筋の歩交換に備えました。',
      10: '▲３八銀で右の銀を起こします。中央の５六まで運ぶのが目標です。',
      12: '▲４六歩で４七を空けます。この歩は後で４五へ進む攻めの足場にもなります。',
      14: '▲４七銀と、空いた升を通ります。次に５六へ出られます。',
      16: '▲５六銀が腰掛け銀の形です。５七の歩が後ろから守り、銀は４五と６五での歩の攻防を支えます。',
      18: '▲６八玉で飛車のいる右側から離れます。戦いは２筋から４筋で起こるので、左側が安全です。',
      19: '△５二金で中央を固め、角の打ち込みに備えています。',
      20: '▲７八金で玉の横を固め、７七の銀と８七も支えます。角を打ち込まれる場所を減らす手です。',
      22: '▲６六歩で６五を守り、後手の桂や銀が出てくるのを抑えます。',
      23: '△６三銀で後手も銀を中央へ近づけました。',
      24: '▲３六歩で３七を空けます。桂が跳ねれば、銀と二枚で４五を狙えます。',
      25: '△９四歩は端の逃げ道を作りながら、先手の仕掛けを待つ手です。',
    },
    notesEn: {
      5: '△8八角成 trades bishops. If Sente leaves the horse, it takes the lance or knight.',
      6: '▲同銀 leaves a bishop in each hand. The rook stays on its file and the silver can go to 7g next.',
      7: '△2二銀 fills the bishop’s old square and guards 2c.',
      8: '▲7七銀 covers 8f and prevents a pawn trade on the eighth file.',
      9: '△3二金 adds a defender to 2c against a trade on the second file.',
      10: '▲3八銀 activates the right silver. Its goal is 5f in the center.',
      12: '▲4六歩 vacates 4g. Later the pawn can also advance to 4e in the attack.',
      14: '▲4七銀 passes through the vacated square, one step from 5f.',
      16: '▲5六銀 is the reclining silver. The pawn on 5g protects it, and it supports pawn play on 4e and 6e.',
      18: '▲6八玉 leaves the rook’s side. The fight will come between the second and fourth files, so the left is safer.',
      19: '△5二金 firms up the center against bishop drops.',
      20: '▲7八金 closes the king’s side and supports the silver on 7g and the pawn on 8g, leaving fewer holes for a drop.',
      22: '▲6六歩 covers 6e against Gote’s silver or knight.',
      23: '△6三銀 brings Gote’s silver toward the center too.',
      24: '▲3六歩 opens 3g. With the knight there, silver and knight both bear on 4e.',
      25: '△9四歩 gives the edge some room and waits for Sente to act.',
    },
    asks: {
      6: '馬を取れる駒は二枚あります。飛車を２筋に残し、囲いの駒を前へ出す取り方はどちらですか？',
      8: '角がいなくなり、８筋を守る駒が足りません。後手の歩が８五まで来る前に、８六を守ってください。',
      12: '右の銀を中央へ運びたいのに、途中の升に自分の歩がいます。先に道を開けてください。',
      16: '銀を中央の持ち場に着けます。後ろの歩に支えられ、４五と６五の両方に利く場所を選んでください。',
      20: '角を持ち合っているので、隙間のある左側が気になります。玉の横を固め、８七も守ってください。',
      24: '守りと銀の配置は終わりました。残っている右の駒を攻めに加えるため、跳ねる場所を用意してください。',
    },
    asksEn: {
      6: 'Two pieces can take the horse. Which one leaves the rook on its file and brings a castle piece forward?',
      8: 'With the bishop gone, the eighth file lacks a defender. Cover 8f before Gote’s pawn reaches 8e.',
      12: 'You want the right silver in the center, but your own pawn stands on its route. Clear the way first.',
      16: 'Bring the silver to its central post: supported by a pawn from behind, and covering both 4e and 6e.',
      20: 'With bishops in hand, the gaps on your left matter. Close the king’s side and protect 8g.',
      24: 'The defense and the silver are in place. Prepare a landing square for the piece on the right that has not moved yet.',
    },
    comment:
      '攻めの銀が中央に座り、玉と金も整いました。すぐ２筋の歩を交換する手と、桂を加えてから攻める手があります。後手も角を持っているので、次の枝でそれぞれの注意点を確かめてください。',
    commentEn:
      'The silver holds the center and the king and gold are settled. Sente can trade pawns on the second file now or add the knight first. Gote has a bishop in hand as well; the branches show what to watch for.',
    branches: [
      {
        kind: 'alt',
        moves: '2i3g',
        notes: {
          0: '▲３七桂で４五に銀と桂の二枚が利きます。次に４五の歩を突く攻めが強くなりました。',
        },
        notesEn: {
          0: '▲3七桂 puts silver and knight on 4e, which strengthens a push there.',
        },
        branches: [
          {
            kind: 'deviation',
            moves: 'B*6e 5f6e 6d6e',
            punishNote: '△６五角は歩に支えられていますが、先手の銀に取られます。歩で銀を取り返しても、角と銀の交換で後手の損です。',
            punishNoteEn: '△6五角 is backed by a pawn, but Sente’s silver still takes it. Gote gets the silver back and has traded a bishop for it.',
            notes: {
              0: '△６五角は５六の銀を狙う打ち込みですが、その銀の利きに入っています。６四の歩だけでは角を守りきれません。',
              1: '▲同銀と取ります。銀を歩で取り返されても、角と銀の交換なので先手が得をします。',
              2: '△同歩で銀を取り返しましたが、先手は角を二枚持ちました。',
            },
            notesEn: {
              0: '△6五角 attacks the silver on 5f but lands within its reach. The pawn on 6d can only recapture after the bishop is lost.',
              1: '▲同銀 captures. Even when the pawn takes the silver, Sente has won a bishop for a silver.',
              2: '△同歩 regains a silver, but Sente now holds two bishops.',
            },
            asks: {
              1: '打たれた角は守られていますが、取ると損になるでしょうか？駒の価値を比べて応じてください。',
            },
            asksEn: {
              1: 'The dropped bishop is protected. Is capturing it still worthwhile? Compare the values and respond.',
            },
            comment: '守られた駒でも、価値の低い駒で取れるなら交換は得になります。後手は角を失い、銀を得ただけです。',
            commentEn: 'A protected piece is still worth taking when the capturing piece is cheaper. Gote has traded a bishop for a silver.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '2e2d 2c2d 2h2d P*2c 2d2h',
        notes: {
          0: '▲２四歩で飛車先の歩を交換します。飛車の利きを通し、持ち歩を作る狙いです。',
          2: '▲同飛で歩を取り返します。飛車は３四の歩にも当たっています。',
          3: '△２三歩で飛車を追い、２筋を閉じました。後手は手に入れた歩をここで使っています。',
          4: '▲２八飛と深く引き、自陣の守りにも利かせます。後手は歩を使い、先手は歩を持っているので、この交換は先手に得が残りました。',
        },
        notesEn: {
          0: '▲2四歩 trades the rook’s pawn to open the file and gain a pawn in hand.',
          2: '▲同飛 regains the pawn, and the rook also attacks the pawn on 3d.',
          3: '△2三歩 chases the rook and closes the file. Gote has spent the pawn it gained.',
          4: '▲2八飛 returns deep, where it also guards Sente’s camp. Gote spent its pawn while Sente still holds one.',
        },
        asks: {
          4: '飛車が歩に当たっています。中央の銀と玉の形を乱さず、角の打ち込みにも強い位置へ戻してください。',
        },
        asksEn: {
          4: 'A pawn attacks your rook. Bring it back to a post that keeps your setup intact and is solid against bishop drops.',
        },
        comment: '歩を持っているのは先手だけになりました。この歩は、４五で戦いが始まったあとの継ぎ歩や受けに使えます。',
        commentEn: 'Only Sente has a pawn in hand now. It can serve as a follow-up or a defensive drop once the fight on 4e begins.',
      },
    ],
  },
}
