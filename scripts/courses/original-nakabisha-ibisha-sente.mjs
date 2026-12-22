export default {
  id: 'nakabisha-vs-ibisha--sente',
  title: '先手中飛車：飛車を引いてから角を交換する',
  titleEn: 'Sente Central Rook: Pull the Rook Back, Then Trade Bishops',
  myStrategy: 'nakabisha',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '角道を止めた先手中飛車と、居飛車穴熊に対する角交換と５筋・６筋の歩の使い方から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '先手は玉２八・銀３八の美濃に構え、飛車を５九へ引いてから６五歩で角を交換し、桂を７七へ使う。後手は玉１一の穴熊。５筋の歩を交換して歩を持ち、６四歩で銀をつり出して７一角を狙う。',
  goalLabel: '飛車を引いて、角を持ち合う戦いに備える',
  ideas: [
    {
      ja: '角道を開ける前に、角を交換したあと自陣のどこへ打たれると困るかを探します。飛車を一番下の段へ引いておけば、奥へ打たれた角を取れるので、戦いを始めやすくなります。',
      en: 'Before you open the bishop line, find where a dropped bishop would hurt your camp after a trade. With your rook back on the last rank it can take a bishop dropped there, and you can start the fight with less to fear.',
    },
    {
      ja: '飛車の筋で歩を交換したら、飛車は元の段まで引きます。相手は手に入れた歩を打って受けるので、こちらだけ歩が一枚手元に残ります。その一枚が次の攻めの道具です。',
      en: 'After a pawn trade on your rook’s file, bring the rook back to where it was. They spend their pawn to close the file and you keep yours in hand, ready for the next attack.',
    },
    {
      ja: '守りの銀の前へ歩を突き捨てると、取った銀は元の升を離れます。その後ろに空いた斜線へ角を打ち、飛車に当てながら馬を作れないかを探します。',
      en: 'Push a pawn at a defending silver and give it up: the silver that captures has left its square. Look for a bishop drop on the diagonal it opened, hitting the rook and coming back as a horse.',
    },
  ],
  goalSfen: 'ln4gnk/1r4gsl/p1ppsp1pp/4p1p2/1p1P5/P1P1PP2P/1PNS2PP1/2G3SK1/L3RG1NL b Bb 1',
  rootComment:
    '角道を止めた先手中飛車で、玉を２八の美濃に収めてから動く作戦です。後手は堅い穴熊に組むので、駒組みだけで終わらせず、６筋の歩を突いて角交換を迫ります。角を持ち合うと自陣への打ち込みが心配になるため、先に飛車を一番下の段へ引いておくのが大切な準備です。',
  rootCommentEn:
    'This is Sente’s Central Rook with the bishop diagonal closed: the king settles in a Mino on 2h before the fight starts. Gote builds a solid Anaguma, so instead of only castling, Sente pushes the sixth-file pawn and offers a bishop trade. With bishops in hand, drops into Sente’s camp become a worry, so the key preparation is to pull the rook back to the last rank first.',
  line: {
    moves:
      '5g5f 8c8d 7g7f 8d8e 8h7g 3c3d 6g6f 7a6b 2h5h 5c5d 7i6h 5a4b 5i4h 4b3b 4h3h 2b3c 3h2h 1a1b 3i3h 3b2b 6h6g 2b1a 6i7h 3a2b 1g1f 4a3a 9g9f 6a5b 4g4f 5b4b 5h5i 4b3b 6f6e 6b5c 7g3c+ 2b3c 8i7g 3c2b',
    notes: {
      0: '▲５六歩。中央の歩を先に進め、後で飛車を５筋に置いたときに押し上げる力を作ります。',
      4: '▲７七角。８六に角が利き、後手が△８六歩と来ても取り返せます。飛車を守りに残さずに済むので、中央へ回せます。',
      6: '▲６六歩。角の斜線を閉じて、すぐの角交換を避けます。囲う時間ができ、６七に銀の場所も空きますが、角の攻めはしばらく止まります。',
      8: '▲５八飛。５六の歩を後ろから押し、玉が右へ移る場所も空けます。',
      10: '▲６八銀。角７七を支えながら、６七から６六へ出る銀の準備です。',
      15: '△３三角。６六の歩に当てています。先手の角がこの歩を守っているので、まだ取れません。',
      16: '▲２八玉。戦いになる中央と左側から玉を遠ざけました。',
      18: '▲３八銀。玉の横をふさぎ、４九の金とつながります。金を攻めに動かさなくても美濃の骨組みができます。',
      20: '▲６七銀。６六の歩を角と銀の二枚で支え、次に銀が中央へ出る用意をします。',
      21: '△１一玉。穴熊に入りました。玉は遠く堅くなりますが、周りを固めるまで手数がかかります。',
      22: '▲７八金。角７七を支えます。後で角道を開けて角交換になっても、金か桂で取り返せます。',
      24: '▲１六歩。２八の玉に１七の逃げ場所を作ります。',
      30: '▲５九飛。次に角道を開くと、角交換が起こります。そのとき怖いのは自陣への角打ちなので、飛車を先に一番下へ引き、△６九角と打たれても取れるようにします。戦いを始める前に、打たれて困る場所を消しておきます。',
      32: '▲６五歩で角道を開け、角交換を迫ります。７七は金と桂が守っているので、△７七角成と来られても取り返せます。',
      33: '△５三銀と中央を厚くしました。角の交換は先手に任せた形です。',
      34: '▲３三角成と先手から交換します。飛車を５九へ引いてあるので、角を打ち込まれる隙が少なく、戦いを起こせます。',
      35: '△同銀と取り返したので、穴熊の入口をふさいでいた銀が動きました。',
      36: '▲７七桂。角がいた升へ桂を跳ね、６五の歩を支えます。働いていなかった桂が一手で攻めに加わりました。',
      37: '△２二銀と戻り、玉のふたを閉め直します。後手はここに一手を使いました。',
    },
    notesEn: {
      0: '▲5六歩 advances the central pawn first, so that a rook placed on the fifth file later has something to push.',
      4: '▲7七角 covers 8f, so △8六歩 can be recaptured. The rook is not needed for defense and is free to go to the center.',
      6: '▲6六歩 closes the diagonal and avoids an immediate bishop exchange. It buys time to castle and clears 6g for a silver, at the cost of shutting in the bishop for now.',
      8: '▲5八飛 backs the pawn on 5f and leaves the right side open for the king.',
      10: '▲6八銀 supports the bishop on 7g and starts the silver’s route through 6g to 6f.',
      15: '△3三角 attacks the pawn on 6f. Sente’s bishop guards it, so it cannot be taken safely yet.',
      16: '▲2八玉 takes the king away from the center and left, where the fighting will be.',
      18: '▲3八銀 shields the king’s side and links with the gold on 4i, giving the frame of a Mino castle.',
      20: '▲6七銀 gives the pawn on 6f a second defender and prepares to use the silver in the center.',
      21: '△1一玉 enters the Anaguma. The king is distant and solid there, but closing it up costs moves.',
      22: '▲7八金 supports the bishop on 7g. If the diagonal opens later and bishops are traded, a gold or knight can recapture.',
      24: '▲1六歩 gives the king on 2h an escape square on 1g.',
      30: '▲5九飛. Opening the diagonal next will allow a bishop trade, and then a bishop drop in Sente’s camp is the danger. With the rook on the back rank, a drop on 6i can simply be taken. Remove the bad drop squares before starting the fight.',
      32: '▲6五歩 opens the diagonal and offers a bishop trade. The gold and knight guard 7g, so △7七角成 can be recaptured.',
      33: '△5三銀 thickens the center and leaves the bishop trade to Sente.',
      34: '▲3三角成. Sente makes the trade. With the rook back on 5i there are few holes for a bishop drop, so the fight can start.',
      35: '△同銀 recaptures, and the silver that closed the Anaguma has moved.',
      36: '▲7七桂 jumps to the square the bishop left and supports the pawn on 6e. An idle knight has joined the attack in one move.',
      37: '△2二銀 goes back to close the castle again, which costs Gote a move.',
    },
    asks: {
      4: '後手の歩が８五まで伸び、次は８六での歩交換が見えます。飛車を使わずに８六を守るには、どう指しますか？',
      6: '角どうしがにらみ合い、いつでも交換できる状態です。先に玉を囲いたいとき、どの手で斜線を閉じますか？',
      8: '突いておいた中央の歩に、後ろから押す力を与えます。同時に、右側を玉のために空ける手はどれですか？',
      18: '玉は目的の升に着きましたが、すぐ横が空いています。美濃囲いの骨組みを作る手はどれですか？',
      32: '飛車を引いて、角を打ち込まれる隙を消しました。閉じていた角道を開けて、戦いを始める手はどれですか？',
      36: '角がいた升が空きました。まだ働いていない駒を使い、伸ばした６五の歩を後ろから支える手はどれですか？',
    },
    asksEn: {
      4: 'Gote’s pawn has reached 8e and a trade on 8f is coming. How do you guard 8f without using the rook?',
      6: 'The bishops face each other and can be traded at any time. You want to castle first, so which move closes the diagonal?',
      8: 'Give the advanced central pawn some power behind it. Which move does that and also frees the right side for your king?',
      18: 'The king has reached its square, but the space beside it is empty. Which move gives you the frame of a Mino castle?',
      32: 'With the rook pulled back, there is little room for a bishop drop. Which move opens the closed diagonal and starts the fight?',
      36: 'The bishop has left its square. Which move brings in an idle piece and supports the pawn you advanced to 6e?',
    },
    comment:
      '角を持ち合い、先手は桂も前へ出ました。後手の穴熊は固いままですが、５三の銀は飛車と角の攻めを一枚で受けています。次は５筋の歩を交換して、攻めに使う歩を手に入れます。',
    commentEn:
      'Both sides hold a bishop, and Sente’s knight has come into play. The Anaguma is still solid, but the silver on 5c has to hold off both rook and bishop by itself. Next, Sente trades pawns on the fifth file to gain one for the attack.',
    branches: [
      {
        kind: 'main',
        moves: '5f5e 5d5e 5i5e P*5d 5e5i',
        notes: {
          0: '▲５五歩とぶつけます。飛車が後ろから押しているので、取られても取り返せます。',
          2: '▲同飛で歩を取り返し、一歩を手に入れました。',
          3: '△５四歩打。後手は手に入れた歩を使って、５筋を閉じました。',
          4: '▲５九飛と一番下の段へ戻ります。中央に残ると角や銀を打たれて追われるので、先に安全な場所へ引き、自陣も守ります。',
        },
        notesEn: {
          0: '▲5五歩 makes contact. The rook pushes from behind, so the pawn can be regained.',
          2: '▲同飛 regains the pawn and puts one in hand.',
          3: '△5四歩打. Gote spends the captured pawn to close the file.',
          4: '▲5九飛 returns to the last rank. In the center the rook would be chased by a dropped bishop or silver, so it goes back to safety and guards the camp again.',
        },
        asks: {
          0: '攻めに使う歩がまだ手元にありません。飛車の力を生かして、歩を一枚手に入れる手はどれですか？',
        },
        asksEn: {
          0: 'You have no pawn in hand for the attack yet. Which move uses the power of your rook to gain one?',
        },
        comment: '先手だけが歩を一枚持っています。後手の次の一手が守りに働くかどうかを見て、攻めるか、形を良くするかを決めます。',
        commentEn:
          'Only Sente has a pawn in hand now. See whether Gote’s next move helps the defense, then decide between attacking and improving the position.',
        branches: [
          {
            kind: 'alt',
            moves: '9c9d 6e6d 5c6d B*7a 8b7b 7a2f+',
            notes: {
              0: '△９四歩。後手は戦いから離れた端に手を使い、中央の守りは銀一枚のままです。',
              1: '▲６四歩。取られるとわかっている歩を突き、５三の銀を呼び出します。',
              2: '△同銀と取り、銀が５三を離れました。７一から２六まで続く斜線が空いています。',
              3: '▲７一角打で飛車に当てます。角は次に２六へ成って戻れるので、敵陣に取り残されません。',
              4: '△７二飛と角に当て返しましたが、角の退路は開いたままです。',
              5: '▲２六角成。馬は玉のそばで守りに働き、遠くの敵陣にもにらみを利かせます。',
            },
            notesEn: {
              0: '△9四歩. Gote spends a move on the edge, away from the fight, so a single silver still guards the center.',
              1: '▲6四歩 gives up a pawn on purpose to call the silver away from 5c.',
              2: '△同銀 captures, and the silver has left 5c. The diagonal from 7a to 2f is now open.',
              3: '▲7一角打 attacks the rook. The bishop can come back to 2f as a horse, so it will not be stranded.',
              4: '△7二飛 attacks the bishop in return, but its way out is still open.',
              5: '▲2六角成. The horse guards Sente’s king and still looks far into Gote’s camp.',
            },
            asks: {
              1: '後手は端に手を使いました。中央を守っている銀を、持ち場から離れさせる手はどれですか？',
              3: '銀が動いて、その後ろの斜線が空きました。飛車に当てながら、後で馬になって戻れる打ち場所はどこですか？',
            },
            asksEn: {
              1: 'Gote spent a move on the edge. Which move pulls the silver that guards the center away from its post?',
              3: 'The silver has moved and opened a diagonal behind it. Where can you drop the bishop so that it attacks the rook and can come back as a horse?',
            },
            comment: '歩を一枚渡して銀を動かし、角を馬に変えました。後手が中央を固めていればこの攻めは急がず、銀が一枚で守っているときに狙います。',
            commentEn:
              'Sente gave one pawn to move the silver and turned the bishop into a horse. If Gote had strengthened the center there would be no hurry; this idea works while the silver is guarding alone.',
          },
          {
            kind: 'alt',
            moves: '3b4b 1f1e',
            notes: {
              0: '△４二金寄。金を近づけて、銀が動いた後の中央を守っています。▲６四歩には△同歩と取る余裕ができました。',
              1: '▲１五歩。相手が受けたときは攻めを急がず、玉の逃げ道を広げながら穴熊の端にも圧力をかけます。',
            },
            notesEn: {
              0: '△4二金寄 brings a gold closer to guard the center once the silver moves. Gote can now answer ▲6四歩 calmly with △同歩.',
              1: '▲1五歩. When the opponent defends, do not rush. This gives the king more room and puts pressure on the edge of the Anaguma.',
            },
            comment: '同じ形に見えても、守りの金が一枚近づくだけで攻めの効果は変わります。相手の一手が何を守ったかを見てから、攻める手と待つ手を選びます。',
            commentEn:
              'The position looks the same, but one gold closer to the center changes what an attack achieves. See what the opponent’s move protects before choosing between attacking and waiting.',
          },
        ],
      },
    ],
  },
}
