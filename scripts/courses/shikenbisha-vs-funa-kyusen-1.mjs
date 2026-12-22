export default {
  id: 'shikenbisha-vs-funa-kyusen--1',
  title: '四間飛車対舟囲い急戦：５筋の歩を銀で取り返す',
  titleEn: 'Fourth-File Rook vs Boat Quick Attack: Recapture on the Fifth File',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'funa-kyusen',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '四間飛車と舟囲い急戦の基本形をもとに、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。５筋の接触と銀の取り返しはエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '後手は３二玉・３一銀・４一金・５二金の舟囲いを作り、もう一枚の銀を４四へ進める。先手は６八飛と２八玉を保ち、６七の銀で５六の歩を取り返す。後手銀の５五への進出も、先手銀５六の利きを読んで判断する。',
  goalLabel: '５筋は６七銀から５六で取り返す',
  ideas: [
    {
      ja: '相手の銀が、閉じている自分の角道の先に入ったら、道をふさいでいる歩を突きます。歩を一つ進めるだけの手が、銀取りになって手番を取れます。',
      en: 'When their silver steps onto the far end of your closed bishop line, push the pawn that closes it. A simple pawn move now attacks the silver and they must respond.',
    },
    {
      ja: '角の利きを歩で止められたら、その歩に自分の歩をぶつけます。取られれば線がまた開き、取り返す駒も前へ出るので、どちらに転んでも損がありません。',
      en: 'When they block your bishop with a pawn, push a pawn against the blocker. If they take, the line reopens and your recapturing piece comes forward, so both results suit you.',
    },
    {
      ja: '中央の攻めが止まると、相手は飛車の前の歩に切り替えてきます。歩で取り返して角を持ち場に残せば、角が見張っている限り飛車は出てこられません。',
      en: 'When their attack in the center stalls, expect them to switch to the pawn in front of their rook. Take it back with a pawn and leave the bishop at its post, because the rook cannot come out while the bishop watches.',
    },
  ],
  goalSfen: 'ln3gsnl/1r2g1kb1/p1pp1p1pp/5sp2/1p1P5/2P1S4/PPB2PPPP/3R2SK1/LN1G1G1NL w Pp 1',
  rootComment:
    '後手が舟囲いで玉を簡単に囲い、銀を中央へ出して急いで攻めてくる急戦に対する指し方です。先手は美濃に囲って銀を６七に置き、６五の歩で角を使い、５筋で歩を交換して銀を前へ出します。後手の銀がどの斜線に入るかと、ぶつかった歩を取り返す駒に注目してください。',
  rootCommentEn:
    'Gote uses the light Boat Castle and rushes a silver into the center. Sente builds a Mino, places a silver on 6g, activates the bishop with a pawn push to 6e and trades pawns on the fifth file to bring that silver forward. Notice which diagonal Gote’s silver steps onto and which piece recaptures each pawn.',
  line: {
    moves: '7g7f 3c3d 6g6f 8c8d 7i7h 8d8e 8h7g 7a6b 2h6h 5a4b 5i4h 4b3b 4h3h 5c5d 3h2h 6a5b 3i3h 6b5c 7h6g 5c4d 6f6e 5d5e 5g5f 5e5f 6g5f',
    asks: {
      6: '８五まで来た歩が、次は８六でぶつかってきます。その升に利きを足す手はどれですか？',
      18: '後手の銀が中央に出てきました。５筋から７筋までの歩をまとめて支える銀の位置はどこですか？',
      20: '後手の銀が、こちらの角の斜線上に入りました。その斜線を開いて圧力をかける手はどれですか？',
      22: '後手は歩で角の斜線を止めました。その歩に働きかけて、もう一度争点を作る手はどれですか？',
      24: '歩を取られましたが、取り返す駒は用意してあります。銀を前線へ出してください。',
    },
    asksEn: {
      6: 'Gote has advanced the rook’s pawn and wants to trade it next. How do you prepare for that?',
      18: 'Gote’s silver has entered the center. Where does your silver support the fifth to seventh files all at once?',
      20: 'Gote’s silver has stepped onto your bishop’s diagonal. Which move opens that line and puts pressure on it?',
      22: 'Gote has blocked your bishop with a pawn. Which move challenges that pawn and reopens the question?',
      24: 'Gote took your pawn, but a piece is ready to recapture. Bring your silver to the front.',
    },
    notes: {
      2: '▲６六歩で角交換を避け、囲う時間を作ります。',
      4: '▲７八銀は７七を支え、角がそこへ上がる準備になります。後で中央にも出られます。',
      6: '▲７七角で８六に利かせます。△８六歩▲同歩△同飛と来れば、角で飛車を取れます。',
      8: '▲６八飛で６六の歩を支えます。飛車が左へ回ったので、玉は右側へ囲えます。',
      11: '△３二玉まで寄っただけの舟囲いは、手数が短い代わりに横からの攻めに弱い囲いです。',
      14: '▲２八玉で、戦いの中心から玉を離しました。',
      16: '▲３八銀で美濃の骨格ができました。急戦が始まる前に、玉の横を守れています。',
      17: '△５三銀は、囲いに使わない銀を攻めに回す急戦の動きです。',
      18: '▲６七銀で５六、６六、７六に利かせます。後手がどの歩にぶつけても、銀で取り返せる形です。',
      19: '△４四銀は５五や３五へ出る手を見せますが、後手自身の角の前をふさぎました。',
      20: '▲６五歩で７七の角が４四の銀に当たります。銀が動けば、今度は２二の角まで届きます。',
      21: '△５五歩は角の利きを止め、５筋で前へ出る手です。',
      22: '▲５六歩とぶつけます。５五の歩がいなくなれば、角の斜線がまた４四まで通ります。',
      23: '△同歩で５五が空き、角が再び銀に当たりました。',
      24: '▲同銀で歩を取り返し、銀が５五へも利く位置に出ました。６七が空き、飛車も６五の歩を後ろから支えます。',
    },
    notesEn: {
      2: '▲6六歩 avoids the bishop trade and gains time to castle.',
      4: '▲7八銀 supports 7g for the bishop and can later move toward the center.',
      6: '▲7七角 covers 8f. After △8六歩 ▲同歩 △同飛, the bishop could take the rook.',
      8: '▲6八飛 supports the pawn on 6f and leaves the right side for the king.',
      11: '△3二玉 heads for the Boat Castle, which is quick to build but weak against attacks along the ranks.',
      14: '▲2八玉 takes the king away from the center of the fight.',
      16: '▲3八銀 sets up the Mino frame, so the king’s side is covered before the attack begins.',
      17: '△5三銀 sends the silver into attack instead of using it in the castle.',
      18: '▲6七銀 covers 5f, 6f and 7f, so the silver can recapture on any of them.',
      19: '△4四銀 looks toward 5e and 3e, but it stands in front of Gote’s own bishop.',
      20: '▲6五歩 lets the bishop on 7g attack the silver on 4d. If that silver moves away, the line reaches the bishop on 2b.',
      21: '△5五歩 blocks the bishop and gains space on the fifth file.',
      22: '▲5六歩 challenges the pawn. If it leaves 5e, the bishop’s line to 4d opens again.',
      23: '△同歩 clears 5e, so Sente’s bishop attacks the silver again.',
      24: '▲同銀 recaptures and reaches a post that covers 5e. It also clears 6g, so the rook now backs the pawn on 6e.',
    },
    comment:
      '先手銀は５六で歩を取り返しましたが、後手の舟囲いは残り、４四銀にも動く余地があります。銀５六が５五に利く一方、６五歩で開いた角道からの交換と８筋の反撃を次に比べます。',
    commentEn:
      'Sente’s silver has recaptured on 5f, but Gote’s Boat Castle is intact and the silver on 4d can still move. Next, compare exchanges along the open bishop line with Gote’s counterplay on the eighth file.',
    branches: [
      {
        kind: 'deviation',
        moves: '4d5e 5f5e',
        asks: {
          1: '銀でも角でも取れます。角交換を避け、前線の銀を使って取るにはどうしますか？',
        },
        asksEn: {
          1: 'The silver or the bishop can capture. How do you take while avoiding a bishop trade, using the piece at the front?',
        },
        notes: {
          0: '△５五銀はぶつかりに来た手ですが、５五は先手の銀と角が両方利いている場所です。',
          1: '▲同銀で銀を得しました。△同角と来ても、７七の角で取り返せます。',
        },
        notesEn: {
          0: '△5五銀 seeks contact, but both Sente’s silver and bishop cover that square.',
          1: '▲同銀 wins a silver. If △同角 follows, the bishop on 7g can recapture.',
        },
        punishNote: '△５五銀は、５六の銀に取られます。４四で待つか、引く手がありました。',
        punishNoteEn: 'The silver on 5f takes the silver on 5e. It could have waited on 4d or retreated.',
        comment: 'この変化は５五へ出た場合だけの取り返しです。後手が別の攻め筋を選べば評価をやり直します。',
        commentEn: 'This recapture applies only when the silver goes to 5e. If Gote chooses another plan, evaluate the position again.',
      },
      {
        kind: 'alt',
        moves: '8e8f 8g8f',
        asks: {
          1: '角を持ち場に残したまま、この歩を取り返す手はどれですか？',
        },
        asksEn: {
          1: 'Which recapture keeps your bishop at its post?',
        },
        notes: {
          0: '△８六歩は、中央から目をそらして飛車先を突破しようとする手です。',
          1: '▲同歩なら７七の角が動かず、８六の歩を守り続けます。',
        },
        notesEn: {
          0: '△8六歩 switches from the center to a breakthrough on the rook’s file.',
          1: '▲同歩 leaves the bishop on 7g, where it protects the pawn on 8f.',
        },
        branches: [
          {
            kind: 'deviation',
            moves: '8b8f 7g8f',
            asks: {
              1: '後手の飛車が前に出てきました。その升に利いている駒を探してください。',
            },
            asksEn: {
              1: 'Gote’s rook has come forward. Find the piece that covers its square.',
            },
            notes: {
              0: '△同飛と歩を取りましたが、８六には角の利きがあります。',
              1: '▲同角で飛車を取りました。▲７七角の受けが、最後まで効いていた結果です。',
            },
            notesEn: {
              0: '△同飛 takes the pawn, but Sente’s bishop covers 8f.',
              1: '▲同角 wins the rook. The defensive move ▲7七角 was still doing its job.',
            },
            punishNote: '△８六飛と歩を取ると、７七の角に飛車を取られます。',
            punishNoteEn: 'Taking the pawn with △8六飛 runs into the bishop on 7g, which takes the rook.',
            comment: '後手は飛車を渡して歩を取る収支となります。',
            commentEn: 'Gote has given up a rook for a pawn.',
          },
          {
            kind: 'alt',
            moves: '4d5c',
            notes: {
              0: '△５三銀と引けば、角のにらみ合いになります。飛車は８二に残り、８筋の圧力も続きます。',
            },
            notesEn: {
              0: '△5三銀 retreats and sets the bishops face to face, while the rook stays on 8b and keeps up the pressure.',
            },
            comment: '後手は銀を５三へ引いて飛車８二を残すこともできます。８六同飛は強制ではなく、歩と銀の新しい位置から次の接点を読みます。',
            commentEn:
              'Gote can also retreat the silver to 5c and keep the rook on 8b. Taking on 8f with the rook is not forced, so look for the next contact from the new pawn and silver positions.',
          },
        ],
      },
    ],
  },
}
