export default {
  id: 'yagura--gote',
  title: '後手矢倉：３筋の接触と持ち歩の守り',
  titleEn: 'Gote Yagura: Third-File Contact and a Defensive Pawn',
  myStrategy: 'yagura',
  opponentStrategy: 'yagura',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '後手矢倉の24手の基本配置、角６四と銀による３筋の取り返しを新ペタショック定跡（MIT）の収録候補と照合。入城後の比較、角交換と持ち歩の役割を独立した短い段階に分け、解説を新しく執筆。',
  goalFormation:
    '24手で後手の金３二・５二、銀３三、角３一、玉４一を整える。その後は金４三を経て玉が３二・２二へ入り、角６四による対抗、銀３四での取り返し、角交換後の３五歩打の働きを読む。',
  goalLabel: '相手銀の前進を合法手と利きで区別する',
  ideas: [
    {
      ja: '相手の右銀が歩のすぐ後ろまで上がったら、次はその筋の歩を突き、銀が続いて出てきます。歩がぶつかる前の数手で、玉を囲いに入れておきます。',
      en: 'When the opponent’s right silver moves up behind its pawn, a push on that file is next, with the silver following. Use the few moves before contact to get your king into the castle.',
    },
    {
      ja: '歩をぶつけられても、すぐ損をしないなら取らずに、攻めの中心の銀へ遠くから角を向けます。主役の駒が動きにくくなると、攻め全体が遅れます。',
      en: 'When a pawn contact costs you nothing yet, leave it and aim your bishop from afar at the silver leading the attack. Once the leading piece is tied up, the whole attack slows down.',
    },
    {
      ja: '進んできた歩が自分の駒に当たり、二枚の駒で取れるなら、当たりになった駒で取ります。逃げる手がいらなくなり、残りの囲いも崩れません。',
      en: 'When an enemy pawn attacks one of your pieces and two of them can take it, use the one under attack. You save the move it needed to escape, and the rest of the castle stays in place.',
    },
  ],
  goalSfen: 'ln3kbnl/1r1sg1g2/p2p2spp/1pp1ppp2/9/2PPP1P2/PPSG1P1PP/2G2S1R1/LNBK3NL b - 1',
  rootComment:
    '先手と同じ矢倉に組み、玉を２二へ入れて先手の攻めを受け止める戦い方です。先手は３筋の歩をぶつけ、銀を前へ出して攻めてきます。角と持ち歩を使って、その銀が前へ出る升を押さえられるかに注目してください。',
  rootCommentEn:
    'Gote builds the same Yagura as Sente, brings the king to 2b, and absorbs the attack. Sente will strike on the third file and try to push a silver forward. Watch for ways to use Gote’s bishop and a pawn in hand to control the square that silver needs.',
  line: {
    moves: '7g7f 8c8d 6g6f 3c3d 7i6h 7a6b 5g5f 5c5d 6i7h 3a4b 3i4h 4a3b 4i5h 5a4a 5h6g 7c7d 6h7g 6a5b 8h7i 4b3c 5i6i 2b3a 3g3f 4c4d',
    notes: {
      3: '△３四歩で角道を開き、６六の歩に角を利かせます。先手に守りの一手を考えさせます。',
      9: '△４二銀は３三へ上がる準備です。３三の銀は２筋と４筋の両方を受けられます。',
      11: '△３二金で２三と２二の角を守ります。矢倉ではこの金が玉の横の守りになります。',
      13: '△４一玉と囲いへ近づきます。３二に金がいるので、玉はその先へ進むのに少し工夫が必要です。',
      17: '△５二金で二枚目の金を寄せ、４三へ上がる準備をします。',
      19: '△３三銀で２四を守り、飛車先の歩交換を簡単には許しません。角道は止まりますが、角は次に３一から使えます。',
      21: '△３一角で２二を空け、角を６四へ出る斜線に乗せます。入城と反撃を兼ねた引き方です。',
      23: '△４四歩で４筋を伸ばし、金が４三へ上がったときの前の壁を作ります。',
    },
    notesEn: {
      3: '△3四歩 opens the bishop onto the pawn on 6f, giving Sente something to defend.',
      9: '△4二銀 heads for 3c, where the silver covers both the second and fourth files.',
      11: '△3二金 protects 2c and the bishop on 2b. In the finished castle it guards the king’s side.',
      13: '△4一玉 moves toward the castle. The gold on 3b still stands across the king’s route.',
      17: '△5二金 brings over the second gold and heads toward 4c.',
      19: '△3三銀 guards 2d and makes a trade on the rook’s file harder. It shuts the bishop in, but the bishop can be used from 3a.',
      21: '△3一角 vacates 2b and puts the bishop on the diagonal to 6d. The retreat serves both castling and counterplay.',
      23: '△4四歩 extends the fourth file and gives a gold on 4c a pawn in front of it.',
    },
    asks: {
      11: '飛車先の２三は、先手の飛車が狙う場所です。角の横に立って、玉が来るまで守れる駒を用意してください。',
      19: '先手は飛車と角で２四や１三の方向を見ています。角道は閉じても構わないので、２筋の守りの要を据えてください。',
      21: '銀で斜線がふさがった駒が、玉の入る場所に残っています。働く斜線へ移しながら、そこを空けてください。',
    },
    asksEn: {
      11: 'Sente’s rook aims down the file at 2c. Post a defender beside your bishop before the king arrives.',
      19: 'Sente’s rook and bishop both look toward your right-hand corner. You can afford to close your own diagonal. Put the key defender of the second file in place.',
      21: 'The silver has blocked a piece that sits on your king’s future square. Clear that square and give the piece a working diagonal.',
    },
    comment:
      '後手は金３二・５二、銀３三、角３一、玉４一です。まだ玉２二の完成形ではありません。金３二を動かしてから玉の道を空ける段階と、先手の歩への対応を別に確認します。',
    commentEn:
      'Gote has golds on 3b and 5b, silver 3c, bishop 3a and king 4a. The king has not reached 2b. Distinguish moving gold 3b to clear the king’s route from responding to Sente’s pawn contact.',
    branches: [
      {
        kind: 'alt',
        moves: '4h3g 3b4c 9g9f 4a3b 2g2f 3b2b 3f3e 3a6d 3e3d 3c3d 7i4f 6d4f 4g4f P*3e',
        notes: {
          0: '▲３七銀で、先手は３筋の歩を突いて銀を前へ出す準備をしています。',
          1: '△４三金で３二を空けます。金は４四の歩と３三の銀を支えるので、守りの働きも残ります。',
          3: '△３二玉と、空いた升を通ります。',
          5: '△２二玉で入城しました。先手が３筋から動く前に間に合ったことが大切です。',
          6: '▲３五歩は３筋の歩をぶつける仕掛けです。後手は取らずに角を活用する余裕があります。',
          7: '△６四角は５五と４六を通して３七の銀に当たります。先手の角が４六へ出てくれば、角どうしの交換にもなります。',
          8: '▲３四歩と取り込み、３三の銀に当ててきました。',
          9: '△同銀と、当たりになっていた銀で取り返します。金は４三に残り、歩は一枚ずつ持ち合いになりました。',
          10: '▲４六角は銀への当たりを消し、角の交換を求める手です。',
          11: '△同角と応じます。放っておけば先に６四の角を取られるため、こちらから取って歩で取り返させます。',
          12: '▲同歩で角は一枚ずつ持ち合いです。４七の歩が前へ出て、先手陣には角を打てる隙間もできました。',
          13: '△３五歩で３六に利きを作ります。▲３六銀なら△同歩と取れます。元の３筋の歩は取られているので二歩にもなりません。',
        },
        notesEn: {
          0: '▲3七銀 prepares a pawn push on the third file, with the silver following behind.',
          1: '△4三金 opens 3b. From its new square the gold still supports the pawn on 4d and the silver on 3c.',
          3: '△3二玉 passes through the vacated square.',
          5: '△2二玉 completes the castle, just before Sente opens the third file.',
          6: '▲3五歩 starts the fight on the third file. Gote has time to improve the bishop instead of capturing.',
          7: '△6四角 attacks the silver on 3g through 5e and 4f. If Sente’s bishop comes to 4f, the bishops can be traded.',
          8: '▲3四歩 captures and attacks the silver on 3c.',
          9: '△同銀 uses the attacked silver itself. The gold stays on 4c, and each side has one pawn in hand.',
          10: '▲4六角 shields the silver on 3g and offers a bishop trade.',
          11: '△同角 accepts. Otherwise Sente could capture on 6d first; taking here makes Sente recapture with a pawn.',
          12: '▲同歩 leaves each side with a bishop in hand. The pawn has left 4g, which loosens Sente’s camp.',
          13: '△3五歩 controls 3f, so ▲3六銀 loses the silver to △同歩. The original third-file pawn is gone, so this is not two pawns on one file.',
        },
        asks: {
          1: '玉は４一、目的地は２二です。通り道に立っている駒を、守りを弱めない場所へ動かしてください。',
          7: '後ろに引いた角を使う好機です。仕掛けの主役になる先手の銀に、遠くから狙いをつけてください。',
          9: '取り込まれた歩が守りの銀に当たっています。取り返せる駒は二枚あります。金の壁を崩さない方はどちらですか？',
          13: '先手の銀は、次に一つ前へ出て飛車と協力しようとしています。持ち歩一枚で、その升を取れる場所にしてください。',
        },
        asksEn: {
          1: 'Your king is on 4a and wants to reach 2b. Move the piece standing in its path without weakening the castle.',
          7: 'This is the moment for your withdrawn bishop. Aim it from a distance at the silver that is meant to lead Sente’s attack.',
          9: 'The captured pawn now attacks your silver. Two pieces can take it back. Which one leaves the gold wall intact?',
          13: 'Sente’s silver wants to step forward and work with the rook. Use one pawn in hand to make that step cost a piece.',
        },
        comment:
          '後手銀３四、歩３五、玉２二を確認します。先手銀３七は３六へ動くこと自体はできますが、その升を後手歩が守っています。歩打ちを「銀が動けなくなる手」とせず、進んだ後に何で取れるかを読みます。',
        commentEn:
          'Locate Gote’s silver on 3d, pawn on 3e and king on 2b. Sente’s silver on 3g can legally move to 3f, but Gote’s pawn controls that square. Read the subsequent capture rather than describing the pawn drop as making the silver move illegal.',
        branches: [
          {
            kind: 'main',
            moves: '6i7i 6c6d 7i8h 1c1d',
            notes: {
              1: '△６四歩で６三を空け、６二の銀が使えるようになります。守りに回った右側とは別に、中央の駒も働かせます。',
              3: '△１四歩で玉の逃げ道を１三に作ります。端から攻められたときの余裕にもなります。',
            },
            notesEn: {
              1: '△6四歩 frees 6c for the silver on 6b. The right side is defending, so the center pieces need work too.',
              3: '△1四歩 gives the king an escape square on 1c and some breathing space on the edge.',
            },
            asks: {
              1: '相手の銀は止まりました。今のうちに、動いていない左の銀が前へ出る升を作ってください。',
            },
            asksEn: {
              1: 'Sente’s silver is held back. Use the time to make room for your undeveloped left silver to advance.',
            },
            comment:
              '先手は角と歩一枚、後手は角を持ちます。後手は銀３四と歩３五を残しながら６筋も進め、先手玉は８八へ入りました。角を持っただけで有利とはせず、次の打ち場所と銀の進路を実際の空升から探す区切りです。',
            commentEn:
              'Sente holds a bishop and one pawn; Gote holds a bishop. Gote retains silver 3d and pawn 3e while advancing on the sixth file; Sente’s king has reached 8h. Holding a bishop alone establishes no advantage. Use the actual empty squares to examine its next drop and the silver’s routes.',
          },
          {
            kind: 'deviation',
            moves: '3g3f 3e3f',
            comment:
              '▲３六銀は合法ですが、この配置では△同歩で銀を取られます。飛車２八は３六へ斜めに取り返せません。銀の移動を禁じる規則があるのではなく、歩の利きに進んだ結果です。',
            commentEn:
              '▲3六銀 is legal, but △同歩 captures it here. Rook 2h cannot recapture diagonally on 3f. The move is punished by the pawn’s control, not prohibited by a movement rule.',
          },
        ],
      },
    ],
  },
}
