export default {
  id: 'shikenbisha-vs-bougin--sente',
  title: '先手四間飛車対棒銀：桂と金で取り返す',
  titleEn: 'Sente Fourth-File Rook vs Climbing Silver: Recapture with Knight and Gold',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'bougin',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '四間飛車と棒銀の一般的な駒組みを起点に、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。６筋の歩、角交換、飛車と金の取り返しはエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は６八飛・２八玉・３八銀で後手棒銀を迎え、７筋の歩に６五歩で対応する。角交換は８九桂を７七へ跳ねて取り返し、６六の飛車には６七金を添える。飛車が角に取られても６六金で取り返せる。',
  goalLabel: '７七桂で角を取り、６七金で飛車を支える',
  ideas: [
    {
      ja: '銀を連れた歩がぶつかってきたら、取る前に、取り返す銀がどこまで来るかを見ます。前へ呼び込むだけなら放っておき、別の場所で角道を開きます。',
      en: 'When a pawn backed by a silver makes contact, first see how far the silver comes if you take. If capturing only invites it forward, leave the pawn and open your bishop line elsewhere.',
    },
    {
      ja: '相手の銀が飛車の前へ二歩出たら、次は隣の筋で歩がぶつかります。その二手の間に、こちらは玉の横の金銀をそろえておきます。',
      en: 'When their silver has taken two steps in front of the rook, a pawn clash on the neighboring file is next. Use those two moves to finish the gold and silver beside your king.',
    },
    {
      ja: '飛車が角に狙われたら、逃げる手のほかに、取り返せる形にする手も考えます。玉が固く、取り返す駒が前へ働くなら、飛車と角の交換も怖くありません。',
      en: 'When a bishop attacks your rook, consider making it recapturable as well as moving it. If your king is safe and the recapture brings a piece forward, trading rook for bishop is nothing to fear.',
    },
    {
      ja: '相手が飛車を持ったら、前へ出た金の後ろを見ます。金は真後ろには利きますが、斜め後ろには利かないので、打たれて困るのはその斜めの升です。',
      en: 'When they have a rook in hand, look behind your advanced gold. A gold covers the square straight behind it but not the diagonal ones, so those are where a drop would hurt.',
    },
  ],
  goalSfen: 'ln1g1gsnl/1r3k3/p2ppp1pp/1s4p2/2pP5/1PPG5/P1N1PPPPP/6SK1/L1SG3NL w 2BPr 1',
  rootComment:
    '後手が銀を８四へ繰り出し、７筋から攻めてくる棒銀に対する先手四間飛車の指し方です。先手は攻めを正面から受けず、角道を開いて角を交換し、桂と金で取り返しながら駒をさばきます。交換のたびに、次に何が当たっているかと、取り返す駒があるかを確かめてください。',
  rootCommentEn:
    'Gote brings a silver to 8d and attacks along the seventh file. Sente’s Fourth File Rook does not simply absorb the attack: it opens the diagonal, trades bishops and activates pieces through recaptures by the knight and gold. After every exchange, check what is under attack next and which piece can recapture.',
  line: {
    moves:
      '7g7f 8c8d 6g6f 3c3d 2h6h 8d8e 8h7g 5a4b 5i4h 7c7d 4h3h 7a7b 3h2h 7b8c 3i3h 8e8f 8g8f 8c8d 4i5h 7d7e 6f6e 2b7g+ 8i7g B*5e B*6f 5e6f 6h6f B*2b 5h6g 2b6f 6g6f',
    asks: {
      6: '後手の飛車先の歩が迫ってきました。８筋の歩交換を受ける手はどれですか？',
      16: '歩でも角でも取り返せます。角を持ち場に残し、飛車の前に壁を保つにはどちらで取りますか？',
      18: '後手の銀が出てきました。７筋で戦いが始まる前に、玉の横を固める手はどれですか？',
      20: 'ここで歩を取り合うと、後手の銀が前へ出てきます。７筋には構わず、角を働かせて反撃する手はどれですか？',
      24: '角に桂を狙われています。その斜線を遮り、飛車に守ってもらえる場所で角をぶつけてください。',
      28: '飛車が角に狙われました。逃げる代わりに、取られても取り返せる形を作る手はどれですか？',
      30: '飛車を取られましたが、準備は済んでいます。どの手で取り返しますか？',
    },
    asksEn: {
      6: 'Gote’s rook pawn has come close. Which move prepares for the pawn trade on the eighth file?',
      16: 'A pawn or the bishop can recapture. Which one keeps the bishop at its post and a wall in front of Gote’s rook?',
      18: 'Gote’s silver has come forward. Which move strengthens the side of your king before the fight on the seventh file begins?',
      20: 'Trading pawns here would help Gote’s silver advance. Which counterattack ignores the seventh file and activates your bishop?',
      24: 'A bishop is attacking your knight. Block its line with your own bishop, on a square your rook protects.',
      28: 'The bishop is attacking your rook. Instead of running away, which move makes sure you can recapture?',
      30: 'The rook has been taken, but you prepared for this. How do you recapture?',
    },
    notes: {
      2: '▲６六歩で角道を閉じ、角交換をこちらの望む時まで遅らせます。',
      4: '▲６八飛で６六の歩を後ろから支えます。後でこの歩を突けば、角と飛車が同時に働きます。',
      6: '▲７七角で８六に利かせ、△８六歩からの交換に備えます。',
      12: '▲２八玉で、攻められる７筋と８筋から玉を遠ざけました。',
      13: '△８三銀は、飛車の前へ銀を出す棒銀の準備です。',
      14: '▲３八銀で玉の横に銀を置き、美濃囲いの形を作ります。',
      15: '△８六歩は歩を交換して８四を空け、銀の通り道を作る手です。',
      16: '▲同歩で角は７七に残り、８筋には自分の歩の壁ができます。',
      17: '△８四銀の次の狙いは△７五歩です。▲同歩なら△同銀と、銀が調子よく進みます。',
      18: '▲５八金で美濃囲いが完成します。この後に大駒の交換が続くので、横からの攻めに先に備えておきます。',
      19: '△７五歩が棒銀の仕掛けです。▲同歩△同銀となれば、銀が前線に出てきます。',
      20: '▲６五歩で角道が通り、２二の角に当たります。後手が△７五歩の交換だけを期待していたところへ、角交換を突きつけました。',
      21: '△７七角成と後手から交換しました。馬は飛車にも当たるので、すぐ取り返します。',
      22: '▲同桂で角を手にし、桂も自然に前へ出ました。８九にいた桂が攻めに参加できます。',
      23: '△５五角は７七の桂を狙う打ち込みです。反対側の斜線では３七の歩もにらみ、玉の近くを狙っています。',
      24: '▲６六角で桂への斜線を遮り、５五の角に当て返します。６八の飛車が守っているので、交換になっても取り返せます。',
      26: '▲同飛で角を手に戻し、飛車も前へ出ました。ただし、角の打ち込みには狙われやすい位置です。',
      27: '△２二角は、３三、４四、５五を通って６六の飛車を狙います。',
      28: '▲６七金で飛車を支えます。飛車を渡しても、角を取り返しながら金が前へ出られます。',
      30: '▲同金で角を取り返しました。飛車一枚と角一枚の交換で、先手は角を二枚とも持ち駒にしています。',
    },
    notesEn: {
      2: '▲6六歩 closes the diagonal and postpones the bishop trade until it suits Sente.',
      4: '▲6八飛 backs the pawn on 6f. When that pawn advances later, both the bishop and rook will come to life.',
      6: '▲7七角 covers 8f and prepares for the trade that △8六歩 would start.',
      12: '▲2八玉 takes the king far from the seventh and eighth files, where Gote will attack.',
      13: '△8三銀 prepares Climbing Silver by bringing the silver out in front of the rook.',
      14: '▲3八銀 places the silver beside the king and forms the Mino shape.',
      15: '△8六歩 trades a pawn to open the way through 8d for the silver.',
      16: '▲同歩 leaves the bishop on 7g and keeps a pawn wall on the eighth file.',
      17: '△8四銀 prepares △7五歩. After ▲同歩 △同銀 the silver would advance with tempo.',
      18: '▲5八金 connects the golds and completes the Mino, so the king is better prepared for exchanges of major pieces.',
      19: '△7五歩 is the Climbing Silver break. After ▲同歩 △同銀 the silver would reach the front line.',
      20: '▲6五歩 opens the line and attacks the bishop on 2b, forcing a decision about a bishop trade before Gote can continue on the seventh file.',
      21: '△7七角成 makes the trade. The horse also attacks the rook, so Sente must recapture at once.',
      22: '▲同桂 gains a bishop and develops the knight from 8i with the same move.',
      23: '△5五角 attacks the knight on 7g. Its other diagonal points at the pawn on 3g, close to the king.',
      24: '▲6六角 blocks the attack on the knight and attacks the bishop on 5e in return. The rook on 6h protects it, so a trade can be answered.',
      26: '▲同飛 regains a bishop and advances the rook, although the rook is now exposed to a bishop drop.',
      27: '△2二角 attacks the rook on 6f through 3c, 4d and 5e.',
      28: '▲6七金 supports the rook. Sente may give up the rook, but will take a bishop and bring the gold forward in return.',
      30: '▲同金 recaptures the bishop. A rook has been exchanged for a bishop, and Sente now holds both bishops in hand.',
    },
    comment:
      '先手は７筋の歩に６五歩と反応して角の斜線を開き、桂で角を取り返しました。６六飛を角に狙われても６七金で支えられますが、飛車と角の交換後は後手にも飛車の持ち駒があります。交換の途中だけで形勢を決めないでください。',
    commentEn:
      'Sente answered the seventh-file pawn with ▲6五歩, opened the bishop’s line and recaptured with the knight. The rook on 6f could be supported by the gold when the bishop attacked it. After the exchange Gote holds a rook, so do not judge the position from the middle of the trade.',
    branches: [
      {
        kind: 'deviation',
        moves: 'R*6g 6f6g',
        asks: {
          1: '後手の飛車が打ち込まれ、金や桂に当たっています。慌てて逃げる前に、その飛車を取れる駒を探してください。',
        },
        asksEn: {
          1: 'A rook has been dropped among your pieces, hitting the gold and the knight. Before defending, look for a piece that can take it.',
        },
        notes: {
          0: '△６七飛は金の裏へ回る打ち込みですが、金が一つ下がれる場所です。',
          1: '▲同金で飛車を取ります。金は真後ろへも動けるので、背後の升も守っています。',
        },
        notesEn: {
          0: '△6七飛 drops the rook behind the gold, on a square the gold can still step back to.',
          1: '▲同金 captures the rook. A gold can move straight back, so it also guards the square behind it.',
        },
        punishNote: '△６七飛と打ち込んでも、６六の金に取られます。空いている升でも、利いている駒を確かめてから打ちましょう。',
        punishNoteEn: 'The gold on 6f takes the rook dropped on 6g. Even when a square is empty, check which pieces cover it before dropping.',
        comment: '飛車を持っただけでは空き升への打ち込みが成立しません。６六金の後ろの利きを数えます。',
        commentEn: 'Holding a rook does not make every empty square a good place to drop it. Count the squares the gold on 6f covers behind itself.',
      },
      {
        kind: 'alt',
        moves: '8b7b',
        notes: {
          0: '△７二飛は７筋へ飛車を回し、△７六歩からの攻めを支える手です。',
        },
        notesEn: {
          0: '△7二飛 moves the rook to the seventh file to support an attack starting with △7六歩.',
        },
        comment: '棒銀が残っていても、飛車の配置を変えれば次の接点も変わります。先手は持ち角の打ち込みと６六金の安全を改めて調べます。',
        commentEn:
          'Even with the silver still in place, moving the rook changes the next point of contact. Sente should look again at bishop drops and at the safety of the gold on 6f.',
      },
    ],
  },
}
