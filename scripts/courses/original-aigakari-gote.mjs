export default {
  id: 'aigakari--gote',
  title: '後手相掛かり：浮き飛車の横道と大駒交換',
  titleEn: 'Gote Aigakari: Lateral Rook Routes and Major-Piece Exchanges',
  myStrategy: 'aigakari',
  opponentStrategy: 'aigakari',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '相掛かりの標準的な歩交換、浮き飛車、角交換の考え方から独立して構成。序盤の候補手は新ペタショック定跡（MIT）で照合し、解説はこのアプリのために書き下ろし。',
  goalFormation:
    '後手飛車は８四、先手飛車は２八。先手が浮き飛車を引いてから８筋の歩を交換する。角交換後、３四の後手歩が飛車の横道をふさぐ位置と、その歩が進んだあとの飛車交換を比べる。',
  goalLabel: '飛車の横道にある歩を確かめる',
  ideas: [
    {
      ja: '相手の銀が上がり始めたら、二手先に立ちたい升を読み、歩を突いてそこへ利かせます。歩に取られる升には銀が立てず、攻めは遠回りになります。',
      en: 'When the opponent’s silver starts climbing, work out where it wants to stand two moves from now and push a pawn that covers that square. A silver cannot stop where a pawn takes it, so the attack has to go the long way round.',
    },
    {
      ja: '前に出ていた相手の飛車が元の位置まで引いたら、待っていた歩交換をすぐ実行します。横からの利きが消えた直後なら、邪魔されずに飛車を前へ出せます。',
      en: 'When the opponent’s advanced rook drops back home, make the pawn trade you have been holding back. Its sideways reach has just vanished, so nothing disturbs your rook as it comes forward.',
    },
    {
      ja: '角を持っていて相手の飛車が前へ出たら、飛車と浮いた駒の両方に当たる打ち場所を探します。逃げられるのは片方だけなので、残ったほうを、道をふさがれる前にすぐ取ります。',
      en: 'When you hold a bishop and the opponent’s rook comes forward, look for a drop that hits both the rook and a loose piece. Only one of them can run, so take the other at once, before the line is closed.',
    },
  ],
  goalSfen: 'ln1gk2nl/3s2gs1/p1pppp1pp/1r4p2/9/2P6/PP1PPPP1P/2G4R1/LNS1KGSNL b BPbp 1',
  rootComment:
    '後手から相掛かりを受けて立ち、歩を交換したあと飛車を８四に浮かせて使います。四段目の飛車は横にも動けますが、自分の歩が道をふさぐことがあります。角交換のあとは、先手の飛車に当たる角打ちと、３筋の歩を突いて横道を開ける手を探してください。',
  rootCommentEn:
    'Gote meets Aigakari by trading the rook pawn, then stationing the rook on 8d. A rook on the fourth rank can swing sideways, though Gote’s own pawns may block it. After the bishop trade, look for bishop drops that hit Sente’s rook and for third-file pawn pushes that open the rank.',
  line: {
    moves: '2g2f 4a3b 6i7h 8c8d 2f2e 8d8e 2e2d 2c2d 2h2d P*2c 2d2f 3c3d 2f2h 8e8f 8g8f 8b8f P*8g 8f8d 7g7f 7a6b 8h2b+ 3a2b',
    notes: {
      1: '△３二金で２三を守ります。先手が先に歩を交換しても、飛車が成り込めない形です。',
      2: '▲７八金も８七を守る同じ考えの手です。',
      5: '△８五歩で飛車先の歩を伸ばし、８六での交換を用意します。',
      7: '△同歩と取り、持ち歩を一枚手に入れます。',
      8: '▲同飛で先手の飛車が前へ出て、２二の角に当たりました。',
      9: '△２三歩で２筋を閉じ、飛車に当てます。３二の金が歩を守っています。',
      10: '▲２六飛と浮いた飛車は、横に８六まで利いています。今８筋の歩を交換すると、先手の飛車が関わってきます。',
      11: '△３四歩で角道を開きます。交換を急がず、先手の飛車の動きを見ました。',
      12: '▲２八飛と引いたので、六段目への横の利きがなくなりました。',
      13: '△８六歩で歩を交換しにいきます。飛車が引いた直後を選んだので、邪魔をされません。',
      15: '△同飛で歩を取り返し、８八の角に当てます。',
      16: '▲８七歩で角を守り、飛車を追ってきました。',
      17: '△８四飛と浮いて構えます。四段目の歩が動けば、２四まで横に使えるようになります。',
      18: '▲７六歩で角道が開き、角交換ができる形になりました。',
      20: '▲２二角成と先手から交換してきました。',
      21: '△同銀と取ります。金は３二に残り、眠っていた銀が前へ出ました。双方が角を持ちます。',
    },
    notesEn: {
      1: '△3二金 guards 2c, so an early pawn trade will not let Sente’s rook break in.',
      2: '▲7八金 guards 8g for the same reason.',
      5: '△8五歩 extends the rook’s pawn and prepares a trade on 8f.',
      7: '△同歩 captures and gains a pawn in hand.',
      8: '▲同飛 brings Sente’s rook forward, and it attacks the bishop on 2b.',
      9: '△2三歩 closes the file and attacks the rook. The gold on 3b protects the pawn.',
      10: '▲2六飛 bears sideways as far as 8f, so an eighth-file trade now would involve Sente’s rook.',
      11: '△3四歩 opens the bishop’s diagonal and waits to see where Sente’s rook settles.',
      12: '▲2八飛 retreats, and its control along the sixth rank disappears.',
      13: '△8六歩 offers the trade. Choosing the moment right after the rook’s retreat means nothing interferes.',
      15: '△同飛 regains the pawn and attacks the bishop on 8h.',
      16: '▲8七歩 shields the bishop and chases the rook.',
      17: '△8四飛 keeps the rook afloat. Once the pawn on the fourth rank moves, it can swing as far as 2d.',
      18: '▲7六歩 opens the diagonal, making a bishop trade possible.',
      20: '▲2二角成 has Sente make the trade.',
      21: '△同銀 keeps the gold on 3b and develops the silver. Each side now holds a bishop.',
    },
    asks: {
      1: '先手は飛車先を伸ばそうとしています。自分の歩を伸ばす前に、２三を守る駒を用意してください。',
      9: '飛車が角に当たっています。取ったばかりの駒を使って、２筋を閉じながら飛車を追ってください。',
      13: '先手の飛車の横利きが消えました。待っていた歩交換を、今実行してください。',
      17: '飛車が追われました。元の場所まで戻さず、横にも動ける活動的な位置へ引いてください。',
      21: '馬は二枚の駒で取れます。２三を守る金を動かさずに取り返し、もう一枚の駒を活用してください。',
    },
    asksEn: {
      1: 'Sente is getting ready to advance the rook’s pawn. Prepare a guard for 2c before you push your own.',
      9: 'The rook attacks your bishop. Use what you just captured to close the file and chase the rook.',
      13: 'Sente’s rook no longer covers the sixth rank. Carry out the pawn trade you were waiting for.',
      17: 'Your rook is being chased. Instead of going all the way back, retreat to an active post where it can also move sideways.',
      21: 'Two pieces can take the horse. Recapture without disturbing the gold that guards 2c, and develop another piece.',
    },
    comment:
      '飛車８四と飛車２八、後手銀２二を確認します。角は双方の持ち駒です。８四飛から２四へは３四の自分の歩がふさぐため、今すぐ動けません。次の枝では先手が飛車を再び浮いたあと、角を打つ例と横道を開ける例を比べます。',
    commentEn:
      'Locate the rooks on 8d and 2h and Gote’s silver on 2b. Both bishops are now in hand. Gote’s own pawn on 3d blocks the route from 8d to 2d. The branches let Sente float the rook again before comparing a bishop drop with clearing the lateral route.',
    branches: [
      {
        kind: 'alt',
        moves: '2h2f B*4d 2f2h',
        notes: {
          0: '▲２六飛と浮きました。飛車が前に出ると、角で狙われる斜線も増えます。',
          1: '△４四角は２六の飛車に当たり、反対側の斜線は９九の香まで通っています。▲７六歩で７七が空いているためです。',
          2: '▲２八飛と逃げましたが、香への斜線は残ったままです。',
        },
        notesEn: {
          0: '▲2六飛 lifts the rook. A rook that comes forward is exposed to more diagonals.',
          1: '△4四角 attacks the rook on 2f, and its other diagonal runs all the way to the lance on 9i because ▲7六歩 vacated 7g.',
          2: '▲2八飛 saves the rook but leaves the diagonal to the lance open.',
        },
        asks: {
          1: '先手の飛車が斜めに狙いやすい場所へ出ました。反対方向の奥にいる駒も同時に狙えるように、持ち駒を打ってください。',
        },
        asksEn: {
          1: 'Sente’s rook has moved onto a square a bishop can target. Where can you drop one so that it also aims at a piece deep in Sente’s camp in the opposite direction?',
        },
        comment:
          '▲２八飛と引いた後は、角４四から５五・６六・７七・８八を通る斜線を確認します。先手の香９九まで道が通っています。玉を動かす前に、この捕獲と比較します。',
        commentEn: 'After ▲2八飛, trace bishop 4d’s diagonal through 5e, 6f, 7g and 8h to the lance on 9i. Compare that capture before selecting a king move.',
        branches: [
          {
            kind: 'alt',
            moves: '4d9i+',
            notes: {
              0: '△９九角成で香を取り、馬を作ります。８九の桂にも当たっています。',
            },
            notesEn: {
              0: '△9九角成 takes the lance, makes a horse and attacks the knight on 8i.',
            },
            comment:
              '△９九角成で香を取り、馬を作ります。後手の持ち駒は香と歩、先手は角と歩です。先手には銀７九を８八へ動かして馬を狙う手などもあるため、香を取れたことから勝ちや強制手順までは断定しません。',
            commentEn:
              '△9九角成 captures the lance and promotes. Gote holds a lance and pawn; Sente holds a bishop and pawn. Sente can later use moves such as silver 7i to 8h against the horse, so the lance capture establishes neither a forced line nor a win.',
          },
          {
            kind: 'deviation',
            moves: '5a4b',
            comment:
              '△４二玉は合法ですが、今取れる香９九を△角成で取る機会を見送る弱い選択です。先手が銀７九を８八へ出すなど角道へ対応する前に、駒取りを確認します。',
            commentEn:
              '△4二玉 is legal but weaker because it misses the available lance capture with bishop promotion on 9i. Check that capture before Sente can respond to the diagonal, for example by developing silver 7i to 8h.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '2h2f 3d3e 5i6h 8d2d 2f2d 2c2d',
        notes: {
          0: '▲２六飛と浮き、横の利きも使おうとしています。',
          1: '△３五歩で四段目が２四まで通りました。歩は前へ出て３六も押さえています。',
          2: '▲６八玉と囲いに向かいました。飛車どうしの対決には備えていない手です。',
          3: '△２四飛とぶつけます。２三の歩が守っているので、取られても歩で飛車を取り返せます。',
          4: '▲同飛と応じ、飛車交換になります。',
          5: '△同歩で飛車を取り返しました。大駒を持ち合ったので、次は互いの陣地の隙が勝負になります。',
        },
        notesEn: {
          0: '▲2六飛 lifts the rook to use its sideways range as well.',
          1: '△3五歩 opens the fourth rank as far as 2d. The advanced pawn also controls 3f.',
          2: '▲6八玉 heads for a castle without preparing for a clash of rooks.',
          3: '△2四飛 offers the trade. The pawn on 2c protects the rook and recaptures if Sente takes.',
          4: '▲同飛 accepts the rook trade.',
          5: '△同歩 regains the rook. With the major pieces in hand, gaps in each camp now decide matters.',
        },
        asks: {
          1: '８四の飛車を右側でも使いたいのに、四段目に自分の駒がいます。横の道を開けてください。',
          3: '横の道が開きました。歩に守られた場所で、先手の飛車に交換を迫ってください。',
        },
        asksEn: {
          1: 'You want your rook on 8d to work on the right side too, but one of your own pieces stands on the rank. Clear the way.',
          3: 'The rank is open. Challenge Sente’s rook to a trade on a square protected by your pawn.',
        },
        comment:
          '角に続いて飛車も持ち駒になりました。後手歩２四と３五、先手玉６八を確認します。大駒を交換したあとは、持ち駒を打つ場所と自玉への王手を改めて調べます。',
        commentEn:
          'The rooks have joined the bishops in hand. Locate Gote’s pawns on 2d and 3e and Sente’s king on 6h. After major-piece exchanges, inspect drop squares and checks against Gote’s king afresh.',
      },
      {
        kind: 'alt',
        moves: '3i3h 3d3e 3h2g 9c9d',
        notes: {
          0: '▲３八銀は、銀を２七から３六へ出す攻めの準備です。',
          1: '△３五歩で３六に利かせます。銀が３六へ出れば歩で取れます。',
          2: '▲２七銀と進みましたが、次に３六へは出られません。',
          3: '△９四歩と待ち、先手の出方を見ます。３六を押さえてあるので慌てる必要がありません。',
        },
        notesEn: {
          0: '▲3八銀 prepares to bring the silver through 2g to 3f.',
          1: '△3五歩 controls 3f, so a silver arriving there can be taken by the pawn.',
          2: '▲2七銀 advances, but 3f is no longer available to it.',
          3: '△9四歩 waits for Sente’s plan. With 3f under control there is no hurry.',
        },
        asks: {
          1: '先手の銀は２七を通って３六へ出たがっています。その足場を先に押さえてください。',
        },
        asksEn: {
          1: 'Sente’s silver wants to travel through 2g to 3f. Take away its foothold first.',
        },
        comment: '歩３五が３六を守る配置です。次は先手がこの升へ銀を進める失敗を比較します。',
        commentEn: 'Pawn 3e controls 3f. Next compare Sente’s mistake of advancing the silver onto that square.',
        branches: [
          {
            kind: 'deviation',
            moves: '2g3f 3e3f 3g3f',
            comment:
              '３五歩は銀の３六への進出を制限しました。先手は角と歩二枚、後手は角・銀・歩を持ちます。銀が２七から２六へ進むなど、３六を避ける別の選択もあります。歩を突けば銀の全進路を止められるという意味ではありません。',
            commentEn:
              'The pawn on 3e restricted the silver’s entry to 3f. Sente holds a bishop and two pawns; Gote holds a bishop, silver and pawn. Sente could choose another route, such as 2g to 2f. The pawn does not stop every possible silver advance.',
          },
        ],
      },
    ],
  },
}
