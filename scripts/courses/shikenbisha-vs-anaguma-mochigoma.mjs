export default {
  id: 'shikenbisha-vs-anaguma--mochigoma',
  title: '四間飛車対穴熊：交換で得た歩を使う',
  titleEn: 'Fourth-File Rook vs Anaguma: Spend the Pawn Gained in the Trade',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha-anaguma',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '四間飛車と居飛車穴熊の基本形から、序盤はやねうら王の新ペタショック定跡（MIT）を参照し、その後の交換と持ち駒の使い方はエンジンで検証して独自に構成。解説は書き下ろし。',
  goalFormation:
    '先手は２八玉・３八銀・４八金で玉を守り、６八飛から６筋で歩を交換。後手は１一玉・１二香・２二銀の穴熊を作る。双方が角を交換した後、先手の飛車が取った歩を６四に打つ。後手の角打ちと８筋の歩も同時に読む。',
  goalLabel: '６筋の歩交換から歩打ちへ',
  ideas: [
    {
      ja: '取り返せる歩があっても、角どうしが向かい合っていたら先に角を交換します。相手はすぐ応じるしかないので、歩は次の手でも取り返せます。',
      en: 'When you could retake a pawn but the bishops are facing each other, trade the bishops first. They have to answer at once, so the pawn will still be there on the next move.',
    },
    {
      ja: '飛車の筋から自分の歩が消えて、持ち歩ができたら、守りの銀や金の少し手前に打ちます。次に成る手が狙いになり、安い一枚で高い駒を動かせます。',
      en: 'When your own pawn is gone from the rook’s file and you hold one, drop it just short of their silver and gold. It threatens to promote, so your cheapest piece makes expensive ones move.',
    },
    {
      ja: '片側で攻めているときほど、反対側で相手の飛車の前の歩を見ます。角を交換すると、その筋を守っていた駒が減るので、次はそこを突いてきます。',
      en: 'While you attack on one side, keep an eye on the pawn in front of their rook on the other. Trading your bishop removed a guard from that file, so that push is what comes next.',
    },
  ],
  goalSfen: 'ln5nk/1r1sg2sl/p1p1ppgpp/3P2p2/1p1R5/2P1P2P1/PP3PP1P/2S2GSK1/LN1G3NL w Bbp 1',
  rootComment:
    '後手が穴熊を完成させた後に、先手四間飛車が６筋から仕掛ける指し方です。角を交換して６五の歩を飛車で取り返し、手に入れた歩を６四に打って、と金作りの足がかりにします。前に出た飛車は角の打ち込みに狙われやすいので、逃げ場所も一緒に考えてください。',
  rootCommentEn:
    'After Gote completes an Anaguma, Sente’s Fourth File Rook breaks on the sixth file. Trade the bishops, regain the pawn on 6e with the rook and use the pawn in hand on 6d as a base for a promoted pawn. The advanced rook is exposed to bishop drops, so plan its retreat as well.',
  line: {
    moves:
      '7g7f 3c3d 6g6f 8c8d 7i7h 8d8e 8h7g 2b3c 2h6h 1a1b 5i4h 5a4b 4h3h 4b3b 3h2h 3b2b 3i3h 2b1a 4i5h 3a2b 5h4h 4a3b 2g2f 6a5b 5g5f 6c6d 6f6e 6d6e 7g3c+ 3b3c 6h6e 7a6b P*6d',
    asks: {
      6: '８筋に歩が迫っています。歩の交換を受け、角も使いやすくする手はどれですか？',
      26: '後手が６筋の歩を突き、争点ができました。飛車と角を同時に働かせる仕掛けはどれですか？',
      28: 'すぐ歩を取り返すと、角を先に交換されます。その前に入れておく手はどれですか？',
      30: '角交換が済みました。攻めの邪魔になる歩を取り、飛車を前へ出してください。',
      32: '歩が一枚手に入りました。と金を作る足がかりになる打ち場所はどこですか？',
    },
    asksEn: {
      6: 'A pawn is closing in on the eighth file. Which move covers the trade and gives the bishop a useful post?',
      26: 'Gote’s pawn move has created a contact point on the sixth file. Which break activates your rook and bishop together?',
      28: 'If you retake the pawn at once, Gote gets to trade bishops first. Which move should you insert before that?',
      30: 'The bishops are off. Capture the pawn in your way and bring the rook forward.',
      32: 'You now have a pawn in hand. Where can you drop it as a base for making a promoted pawn?',
    },
    notes: {
      2: '▲６六歩で角交換を避けます。この歩が、後で穴熊への仕掛けに使われます。',
      6: '▲７七角で８六を守ります。同じ斜線の先には３三の角がいて、後の交換も見据えています。',
      8: '▲６八飛で６六の歩を支えます。歩が進めば、飛車がそのまま攻めに加わります。',
      9: '△１二香は、玉を１一へ入れる穴熊の準備です。',
      14: '▲２八玉で囲いを急ぎます。穴熊は堅いので、大駒を交換する前に自玉も整えておきます。',
      17: '△１一玉。２二に銀が入れば、玉の入口がふさがります。',
      18: '▲５八金で玉の側へ金を寄せます。',
      20: '▲４八金で３八の銀と並び、玉の横を固めます。左の金を６九に残したので、飛車を打ち込まれる場所には注意が必要です。',
      22: '▲２六歩で玉の上に余裕を作ります。',
      23: '△５二金で、後手の穴熊は金銀が玉の近くにそろいました。角は３三で６筋の方向をにらんでいます。',
      25: '△６四歩は６筋で争点を作る手です。ここで先手に仕掛けの機会が来ました。',
      26: '▲６五歩とぶつけます。６六が空いて角が向かい合い、歩の後ろでは飛車も利いています。',
      28: '▲３三角成で先に交換します。相手の駒を３三へ引き寄せ、穴熊の並びを少し崩せます。',
      29: '△同金で取り返すと、玉のそばから金が一枚離れました。',
      30: '▲同飛で歩を取り返しました。持ち角と歩が手に入りましたが、飛車は角で狙われやすい場所にいます。',
      31: '△６二銀は６三を守り、６筋からの突破を止める手です。',
      32: '▲６四歩で、次の▲６三歩成を狙います。成れば６二の銀や５二の金に当たり、飛車も後ろから支えています。',
    },
    notesEn: {
      2: '▲6六歩 avoids a bishop trade. The same pawn will later start the attack on the Anaguma.',
      6: '▲7七角 guards 8f. It also faces the bishop on 3c along the diagonal, ready for a later trade.',
      8: '▲6八飛 supports the pawn on 6f. When it advances, the rook joins the attack.',
      9: '△1二香 prepares an Anaguma with the king on 1a.',
      14: '▲2八玉 hurries the castle. Since the Anaguma is solid, Sente’s king must also be ready before major pieces are traded.',
      17: '△1一玉. Once a silver reaches 2b, the entrance to the king is closed.',
      18: '▲5八金 brings a gold toward the king.',
      20: '▲4八金 lines up with the silver on 3h to firm up the king’s side. The left gold is still on 6i, so watch for rook drops there.',
      22: '▲2六歩 gains space above the king.',
      23: '△5二金 completes Gote’s setup, with the bishop on 3c pointing toward the sixth file.',
      25: '△6四歩 creates a contact point on the sixth file and gives Sente a chance to break.',
      26: '▲6五歩 makes contact. The bishops now face each other through 6f, and the rook stands behind the pawn.',
      28: '▲3三角成 trades first. The recapture pulls a piece to 3c and slightly disturbs the castle.',
      29: '△同金 recaptures and takes a gold one step away from the king.',
      30: '▲同飛 regains the pawn. Sente now holds a bishop and a pawn, but the rook is exposed to a bishop drop.',
      31: '△6二銀 guards 6c and blocks a breakthrough on the sixth file.',
      32: '▲6四歩 threatens ▲6三歩成, which would hit the silver on 6b and gold on 5b with the rook behind it.',
    },
    comment:
      '交換後の持ち歩は６四に使えます。しかし６三への成り込みだけを読むと、持ち角を５四に打たれる筋や８筋の突破を見落とします。穴熊を崩す前に、攻めと受けの手数を比べます。',
    commentEn:
      'The pawn gained in the exchange has found a use on 6d. Do not look only at the promotion on 6c: Gote can drop a bishop on 5d or break through on the eighth file. Compare the speed of attack and defense before trying to dismantle the Anaguma.',
    branches: [
      {
        kind: 'alt',
        moves: 'B*5d 6e6h',
        asks: {
          1: '飛車が角に狙われました。打った歩を後ろから支え続けられる、自陣の定位置はどこですか？',
        },
        asksEn: {
          1: 'The bishop attacks your rook. Which home post lets it keep supporting the dropped pawn from behind?',
        },
        notes: {
          0: '△５四角は６五の飛車に当て、７六の歩も斜線の先に見ています。',
          1: '▲６八飛と引けば角の利きから外れ、縦の利きで６四の歩も支えられます。',
        },
        notesEn: {
          0: '△5四角 attacks the rook on 6e and also looks at the pawn on 7f behind it.',
          1: '▲6八飛 leaves the bishop’s reach and still supports the pawn on 6d along the file.',
        },
        comment: '後手にも角の持ち駒があります。歩打ちのほうが先手飛車への角打ちより速いかを確認します。',
        commentEn: 'Gote holds a bishop too. Check whether Sente’s pawn drop is really faster than the bishop drop against the rook.',
      },
      {
        kind: 'alt',
        moves: '8e8f 8g8f 8b8f',
        asks: {
          1: '後手は別の筋で飛車を働かせに来ました。と金を作られないように、どう応じますか？',
        },
        asksEn: {
          1: 'Gote is activating the rook on another file. How do you respond so that no pawn promotes there?',
        },
        notes: {
          0: '△８六歩で反撃です。放っておけば△８七歩成と成り込まれます。',
          1: '▲同歩で、と金を防ぎます。歩も一枚増えました。',
          2: '△同飛で後手の飛車も前に出ました。７六の歩に横から当たっているので、攻め合いの速さを比べる局面です。',
        },
        notesEn: {
          0: '△8六歩 is the counterattack. If ignored, △8七歩成 follows.',
          1: '▲同歩 prevents the promotion and gains another pawn.',
          2: '△同飛 brings Gote’s rook forward too. It attacks the pawn on 7f from the side, so compare the speed of both attacks.',
        },
        comment: '６筋の歩打ちと同時に８筋の接点を数えます。歩を取っても飛車が取り返すため、局面全体の手数で判断します。',
        commentEn:
          'Count the eighth-file contact together with Sente’s pawn drop on the sixth file. Gote’s rook recaptures after Sente takes the pawn, so judge the position by the tempo of the whole board.',
      },
    ],
  },
}
