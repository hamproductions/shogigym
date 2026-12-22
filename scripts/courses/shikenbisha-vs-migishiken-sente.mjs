export default {
  id: 'shikenbisha-vs-migishiken--sente',
  title: '四間飛車対右四間飛車：６筋を飛車で支える',
  titleEn: 'Fourth-File Rook vs Right Fourth-File Rook: Support the Sixth File with the Rook',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'migishiken',
  mySide: 'sente',
  userSide: 'sente',
  source: '基本形をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '先手は四間飛車を６八へ寄せ、玉２八・銀３八・金５八を整えた。後手の右四間飛車は６二で歩６四の後ろにいる。６筋の歩をぶつける前に、６五を取る駒と角７七の働きを双方で数える。',
  goalLabel: '６筋を動かす前の配置',
  ideas: [
    {
      ja: '相手の飛車が一筋に力を集めてきたら、相手の角道を見ます。開いていれば角交換つきの仕掛けが近く、閉じたら少し遠のくので、その間に囲いを仕上げます。',
      en: 'When their rook gathers force on one file, look at their bishop line. If it is open, a break with a bishop trade is close; if they close it, you have time to finish your castle.',
    },
    {
      ja: '角交換が避けられない戦型では、二枚の駒で取り返せる場所に角を置きます。交換の後、争っている歩を次に支えられるほうの駒で取れます。',
      en: 'When a bishop trade is likely, place your bishop where two pieces can recapture. After the trade you can choose the one that goes on to support the contested pawn.',
    },
    {
      ja: '狙われた歩の真後ろに飛車を置いておくと、歩がなくなったとき、飛車どうしが向かい合います。支えのない升へ先に出たほうが飛車を取られるので、待つ側が有利です。',
      en: 'Keep your rook straight behind the pawn under attack, so that the rooks face each other once the pawns disappear. The one that steps onto an unprotected square first is lost, so patience pays.',
    },
  ],
  goalSfen: 'ln4knl/2srg1gb1/p3ps1p1/1ppp1pp1p/9/2PPP2PP/PPB2PP2/2SRG1SK1/LN1G3NL b - 1',
  rootComment:
    '後手が飛車を６二に置き、６筋の歩を集中して攻める右四間飛車に対する指し方です。先手は飛車を６八に寄せて６六の歩を支え、美濃に囲ってから仕掛けを待ちます。６五で歩がぶつかると角道も開くので、飛車と角の両方の交換を数えておくのが大切です。',
  rootCommentEn:
    'Gote places the rook on 6b and concentrates on the sixth file: the Right Fourth File Rook. Sente brings the rook to 6h to support the pawn on 6f, builds a Mino and waits for the break. A pawn contact on 6e also opens the bishop diagonal, so count both the rook exchange and the bishop exchange.',
  line: {
    moves: '7g7f 3c3d 6g6f 6c6d 2h4h 8b6b 4h6h 6a5b 5i4h 7a7b 4h3h 5a4b 3h2h 3a3b 3i3h 8c8d 7i7h 7c7d 8h7g',
    asks: {
      2: '角の斜線が通じ合っています。角交換を避けて駒組みを進めるには、どの手で閉じますか？',
      6: '後手は飛車を６筋に構え、歩と一緒に攻めてくる形です。狙われる自分の歩を後ろから支える手はどれですか？',
      14: '玉は奥に収まりました。その横を守る美濃囲いの銀はどう上がりますか？',
      18: '仕掛けられると角交換になりそうです。交換されても銀や桂で取り返せるように、角の位置を決めてください。',
    },
    asksEn: {
      2: 'The bishops face each other. Which move closes the line so that you can build your position without a trade?',
      6: 'Gote has lined up rook and pawn on the sixth file. Which move supports your targeted pawn from behind?',
      14: 'The king has reached its corner. How does the Mino silver come up to guard its side?',
      18: 'A break may lead to a bishop trade. Choose a post for the bishop where the silver or knight can recapture.',
    },
    notes: {
      2: '▲６六歩で角交換を避けます。ただし、この歩は右四間飛車の攻めの目標になるので、支えが必要です。',
      3: '△６四歩は、６五で歩をぶつけるための準備です。',
      4: '▲４八飛は、後手の飛車の行き先を見てから持ち場を決める待ち方です。',
      5: '△６二飛で右四間飛車です。歩、飛車、角の力を６六へ集める狙いが見えます。',
      6: '▲６八飛で６六の歩を支えます。歩と飛車を取り合う形になっても、縦の利きで取り返せます。',
      8: '▲４八玉。戦いになる６筋から玉を離します。',
      12: '▲２八玉で、６筋から遠い美濃の玉の位置に着きました。',
      14: '▲３八銀で玉の横を守ります。６筋で飛車を交換しても、すぐには玉に響かない形を目指します。',
      16: '▲７八銀で６七と７七に利かせます。６筋の受けと角交換の備えを兼ねた手です。',
      18: '▲７七角なら、交換されても▲同銀か▲同桂と取り返せます。６六の歩も守っています。',
    },
    notesEn: {
      2: '▲6六歩 avoids the bishop trade. The pawn will also be the target of the Right Fourth File Rook, so it needs support.',
      3: '△6四歩 prepares a pawn contact on 6e.',
      4: '▲4八飛 waits to see where Gote’s rook goes before choosing its own post.',
      5: '△6二飛 is the Right Fourth File Rook. The pawn, rook and bishop will all aim at 6f.',
      6: '▲6八飛 supports the pawn on 6f. If captures follow on this file, the rook can recapture.',
      8: '▲4八玉 moves the king away from the coming fight on the sixth file.',
      12: '▲2八玉 reaches the Mino king square, far from the sixth file.',
      14: '▲3八銀 guards the king’s side, so that a rook exchange on the sixth file will not hit the king at once.',
      16: '▲7八銀 covers 6g and 7g, helping both on the sixth file and in a bishop trade.',
      18: 'With ▲7七角, a trade can be answered by ▲同銀 or ▲同桂. The bishop also guards the pawn on 6f.',
    },
    branches: [
      {
        kind: 'main',
        moves: '4b3a 1g1f 1c1d 2g2f 4c4d 4i5h 3b4c 5g5f 4a3b',
        asks: {
          1: '後手はまだ仕掛けず、玉を動かしました。こちらも玉の逃げ道を用意する手はどれですか？',
          5: '後手が角道を閉じ、仕掛けは少し遠のきました。この間に美濃囲いを仕上げてください。',
        },
        asksEn: {
          1: 'Gote delays the break and moves the king. Which move gives your own king an escape route?',
          5: 'Gote has closed the bishop line, so the break is a little further away. Use the time to complete your Mino.',
        },
        notes: {
          0: '△３一玉は、仕掛ける前に玉を６筋から遠ざける手です。',
          1: '▲１六歩で玉に端の逃げ道を作ります。６筋の受けは整っているので、囲いに手を回せます。',
          3: '▲２六歩は玉の頭に余裕を作り、将来の銀冠への組み替えも見ています。',
          4: '△４四歩で後手の角道が閉じました。６五で歩がぶつかっても、すぐには角交換になりません。',
          5: '▲５八金で４九の位置から金を寄せ、玉の横を厚くしました。',
          6: '△４三銀で４四の歩を守り、中央にも出られる位置に立ちます。',
          7: '▲５六歩で５五に利かせ、中央で相手の駒が楽に動けないようにします。',
          8: '△３二金で玉を固めました。後手の攻めも守りも整い、次の仕掛けに備える段階です。',
        },
        notesEn: {
          0: '△3一玉 takes the king further from the sixth file before starting a fight.',
          1: '▲1六歩 gives the king an escape along the edge. The sixth file is already covered, so there is time for the castle.',
          3: '▲2六歩 gains space above the king and keeps a later Silver Crown possible.',
          4: '△4四歩 shuts Gote’s bishop line, so a contact on 6e no longer leads directly to a bishop trade.',
          5: '▲5八金 brings the gold over from 4i and thickens the king’s side.',
          6: '△4三銀 guards the pawn on 4d and can head for the center.',
          7: '▲5六歩 covers 5e and limits Gote’s freedom in the center.',
          8: '△3二金 strengthens the king. Gote’s setup is complete, so expect the break next.',
        },
        comment:
          '先手の飛車６八は６筋に残り、後手は玉と銀を整えました。互いに歩を持たないまま６筋の接触を待つ形で、どちらかが仕掛ければ盤上の利きを数え直します。',
        commentEn:
          'Sente’s rook stays on 6h while Gote improves the king and silver. Neither side holds a pawn yet and both wait for contact on the sixth file. When someone breaks, recount the attackers and defenders on the board.',
      },
      {
        kind: 'alt',
        moves: '6d6e 6f6e',
        asks: {
          1: '後手が早くも仕掛けてきました。飛車と角の支えがあることを確かめて、この歩に応じてください。',
        },
        asksEn: {
          1: 'Gote breaks early. Check the support from your rook and bishop, then answer the pawn.',
        },
        notes: {
          0: '△６五歩は、６六の歩を争点にして飛車と角を同時に働かせる仕掛けです。',
          1: '▲同歩と取ります。６八の飛車が６五を支え、７七の角は２二の角に当たり始めました。',
        },
        notesEn: {
          0: '△6五歩 attacks the pawn on 6f and tries to activate the rook and bishop together.',
          1: '▲同歩 captures. The rook on 6h supports 6e, and the bishop on 7g now attacks the one on 2b.',
        },
        comment: '歩の接触と後続の取り返しを分けて読みます。後手は角交換を選ぶことも、飛車で取ることもできますが、結果は同じではありません。',
        commentEn: 'Read the pawn contact separately from the recaptures that follow. Gote can trade bishops or take with the rook, and the results differ.',
        branches: [
          {
            kind: 'main',
            moves: '2b7g+ 7h7g',
            asks: {
              1: '銀でも桂でも取り返せます。取った後に６五の歩を支えに行きやすいのはどちらですか？',
            },
            asksEn: {
              1: 'The silver or the knight can recapture. Which one is better placed afterwards to support the pawn on 6e?',
            },
            notes: {
              0: '△７七角成と交換します。馬は７八の銀や６八の飛車に当たるので、すぐ取り返します。',
              1: '▲同銀なら、次に▲６六銀と上がって６五の歩を守れます。６八の飛車の利きもそのまま残りました。',
            },
            notesEn: {
              0: '△7七角成 trades bishops. The horse attacks the silver on 7h and the rook on 6h, so recapture at once.',
              1: 'After ▲同銀 the silver can continue to 6f and protect the pawn on 6e. The rook on 6h still covers the file.',
            },
            comment: '後手は角交換を選びました。双方が角を持つため、６筋の歩をすぐ飛車で取るかどうかは打ち込みも含めて判断します。',
            commentEn:
              'Gote chose the bishop trade. Both sides now hold a bishop, so check possible drops before deciding whether to take the sixth-file pawn with a rook.',
          },
          {
            kind: 'deviation',
            moves: '6b6e 6h6e',
            asks: {
              1: '後手の飛車が歩を取りに出てきました。６筋の縦の利きを見て応じてください。',
            },
            asksEn: {
              1: 'Gote’s rook came out to take the pawn. Look along the sixth file and respond.',
            },
            notes: {
              0: '△同飛は角交換を省いて歩を取る手ですが、飛車を守る駒がありません。',
              1: '▲同飛で飛車を丸ごと得しました。相手の歩を誘ったのではなく、６八の飛車が筋を守り続けていた成果です。',
            },
            notesEn: {
              0: '△同飛 takes the pawn without trading bishops first, but nothing protects the rook.',
              1: '▲同飛 wins a whole rook. The rook on 6h had been guarding the file all along.',
            },
            punishNote: '△６五飛と歩を取ると、６八の飛車がまっすぐ届いて、飛車を取られます。',
            punishNoteEn: '△6五飛 takes a pawn, but the rook on 6h reaches straight up the file and takes the rook.',
            comment: '先手飛車が後手飛車を取る変化です。後手の角は残っているので、ここだけで勝敗は決まりません。',
            commentEn: 'Sente’s rook captures Gote’s rook. Gote’s bishop is still on the board, so the game is not decided by this alone.',
          },
        ],
      },
    ],
  },
}
