export default {
  id: 'shikenbisha-vs-anaguma--fujii',
  title: '藤井システム：居玉で端と右桂を準備する',
  titleEn: 'Fujii System: Prepare the Edge and Right Knight with the King at Home',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '四間飛車と居飛車穴熊の基本形から独自に構成。序盤の候補手はやねうら王の新ペタショック定跡（MIT、https://github.com/yaneurao/YaneuraOu）を参照し、以後の手順と分岐は合法手とエンジンで検証。解説は書き下ろし。',
  goalFormation:
    '先手は玉を５九に置いたまま飛車６八・銀４七・桂３七・端歩１五をそろえた。後手玉は２二、香は１二で、１一への潜入はまだ済んでいない。先手角８八の斜線は３三の後手角で止まり、端攻めも直ちに成立するとは限らない。８筋の歩交換を読み、玉の移動か攻撃準備かを選ぶ。',
  goalLabel: '居玉のまま右銀・右桂・端歩を準備',
  ideas: [
    {
      ja: '玉を囲わずに攻めの準備をするときは、角道を閉じたままにします。早く角交換になると、玉の周りに打ち込まれる隙が多く残っているからです。',
      en: 'When you prepare an attack with your king still at home, keep the bishop line closed. An early bishop trade would leave too many squares around the king open to drops.',
    },
    {
      ja: '相手の玉が隅へ向かって角の近くに来たら、桂の次の一跳ねと自分の角の利きを、同じ升に重ねます。その升にいる相手の角は、二枚に狙われて守りにくくなります。',
      en: 'When their king walks toward the corner behind its bishop, aim your knight’s next jump and your own bishop at the same square. The bishop standing there now faces two attackers.',
    },
    {
      ja: '攻めを一手休む前に、相手の飛車の前の歩を見ます。角が離れて守りの薄い場所にいると、その歩の交換だけで飛車と角に狙われます。',
      en: 'Before you play a quiet move, look at the pawn in front of their rook. If your bishop is thinly defended over there, one pawn trade lets their rook and bishop attack it together.',
    },
    {
      ja: '端の歩がぶつかっても、香をすぐに走らせないでください。後ろに支えの駒がなければ、相手の香に取られるだけなので、先に桂などの利きを足します。',
      en: 'When the edge pawns clash, do not send the lance in at once. With nothing supporting it, their lance simply takes it, so add a knight or another attacker first.',
    },
  ],
  goalSfen: 'ln3gsn1/1r2g2kl/p1pps1bpp/4p1p2/1p1P1p2P/2P1PPP2/PP1S1SNP1/1B1R5/LN1GKG2L b - 1',
  rootComment:
    '藤井システムは、居飛車が穴熊に囲う前に攻めの形を作る四間飛車です。玉を５九に置いたまま、右の銀と桂、端の歩を先に進め、後手玉が隅へ近づいたところを狙います。玉を囲っていないので、８筋から後手の飛車が出てくる手と、角が向かい合う瞬間には特に注意してください。',
  rootCommentEn:
    'The Fujii System is a Fourth File Rook that builds an attack before the static-rook side can finish an Anaguma. The king stays on 5i while the right silver, right knight and edge pawn advance toward the corner Gote’s king is heading for. Because Sente’s king is uncastled, watch for Gote’s rook on the eighth file and for moments when the bishops face each other.',
  line: {
    moves: '7g7f 3c3d 2h6h 8c8d 6g6f 8d8e 4g4f 7a6b 1g1f 5a4b 3i4h 2b3c 3g3f 4b3b 4h4g 6a5b 2i3g 3b2b 1f1e 1a1b 7i7h 4c4d 5g5f 5c5d 7h6g 6b5c 6f6e 4d4e',
    asks: {
      4: '角交換になると、囲っていない玉が危なくなります。角道を閉じて交換を防ぐ手はどれですか？',
      12: '右の桂を攻めに使いたいところです。跳ねる場所を先に作る手はどれですか？',
      16: '次の一跳ねで３三の角を狙えるように、攻め駒を一枚前へ出してください。',
      18: '後手の玉が隅へ近づいてきました。その隅に向けて、攻めの足がかりを伸ばす手はどれですか？',
      24: '後手は中央の歩を伸ばし、銀も出てきそうです。６筋の歩を銀で支える手はどれですか？',
      26: '攻めの準備がそろいました。閉じていた角を４四の歩まで働かせる手はどれですか？',
    },
    asksEn: {
      4: 'A bishop trade would be risky for your uncastled king. Which move closes the diagonal?',
      12: 'You want to use the right knight in the attack. Which move first makes a square for it?',
      16: 'Bring an attacker forward so that its next jump can hit the bishop on 3c.',
      18: 'Gote’s king is nearing the corner. Which move extends your foothold toward that corner?',
      24: 'Gote is expanding in the center and a silver may follow. Which silver move supports your sixth-file pawn?',
      26: 'Your attack is ready. Which move opens the bishop so that it bears on the pawn on 4d?',
    },
    notes: {
      2: '▲６八飛。飛車を左で使い、右の銀と桂は穴熊を攻めるために残します。',
      4: '▲６六歩で角交換を避けます。居玉のまま駒組みを進めるための大切な備えです。',
      6: '▲４六歩で４七を空け、右の銀の進路を作ります。',
      8: '▲１六歩は、後手玉が隅へ向かったときに端を攻めるための早めの準備です。',
      10: '▲４八銀。玉を囲う前に、攻めに使う銀を動かします。',
      11: '△３三角で２二を空け、玉が隅へ向かう道ができました。同時に、３三の角は桂の標的になります。',
      12: '▲３六歩で、桂が跳ねる３七を空けました。',
      14: '▲４七銀で中央と右側を同時に支えます。居玉の守りも、この銀が一部を引き受けます。',
      16: '▲３七桂で、▲２五桂や▲４五桂と跳ねて３三の角に当てる準備ができました。',
      17: '△２二玉。穴熊まであと数手ですが、角と玉が近くに並び、攻めの目標がまとまっています。',
      18: '▲１五歩と伸ばし、端の位を取りました。後手玉が隅に入っても、端から攻める手が残ります。',
      19: '△１二香は、１一に玉を入れるための準備です。',
      20: '▲７八銀。左の銀も動かし、６筋の歩を支えに行きます。',
      21: '△４四歩は角道を止め、桂が４五へ跳んだときに取れるようにする受けです。',
      22: '▲５六歩で５五に利かせ、後手の歩や銀が中央へ出にくくします。',
      24: '▲６七銀で６六と５六の歩を守ります。飛車の縦の利きは止まりますが、中央が堅くなり居玉でも戦いやすくなります。',
      26: '▲６五歩で８八の角が４四の歩に当たりました。桂が跳べば３三にも利き、角と桂の攻めが重なります。',
      27: '△４五歩は比較のための弱い応手です。▲同桂と歩を取られ、３三の角と５三の銀の両方に当たってしまいます。',
    },
    notesEn: {
      2: '▲6八飛 uses the rook on the left and keeps the right silver and knight for attacking the castle.',
      4: '▲6六歩 avoids a bishop trade, an important precaution while the king stays at home.',
      6: '▲4六歩 clears 4g for the right silver.',
      8: '▲1六歩 is an early preparation for edge play in case Gote’s king heads for the corner.',
      10: '▲4八銀 moves the attacking silver before castling.',
      11: '△3三角 clears 2b for the king, but the bishop on 3c also becomes a target for a knight.',
      12: '▲3六歩 clears 3g for the knight.',
      14: '▲4七銀 supports the center and the right side, and also helps protect the uncastled king.',
      16: '▲3七桂 prepares to hit the bishop on 3c with ▲2五桂 or ▲4五桂.',
      17: '△2二玉 is a few moves from the Anaguma, but the king and bishop now stand close together as targets.',
      18: '▲1五歩 gains space on the edge. Even if the king enters the corner, Sente keeps an edge attack.',
      19: '△1二香 clears 1a for the king.',
      20: '▲7八銀 starts the left silver toward the sixth-file pawn.',
      21: '△4四歩 blocks the diagonal and can capture a knight that jumps to 4e.',
      22: '▲5六歩 covers 5e and slows Gote’s advance in the center.',
      24: '▲6七銀 guards 6f and 5f. It blocks the rook’s file for now, but a solid center makes the uncastled king easier to defend.',
      26: '▲6五歩 lets the bishop on 8h attack the pawn on 4d. Once the knight jumps, bishop and knight will work together against 3c.',
      27: '△4五歩 is a weak reply shown for comparison. ▲同桂 takes the pawn and attacks both the bishop on 3c and the silver on 5c.',
    },
    comment:
      '先手玉５九のまま右銀４七・桂３七・端歩１五を用意しました。後手玉は２二、香は１二で、穴熊は未完成です。角の利きは後手角３三で止まり、後手８五歩と飛車８二があるので、攻めを急ぐ前に８筋の接触を計算します。',
    commentEn:
      'Sente has prepared the silver on 4g, knight on 3g and edge pawn on 1e with the king still on 5i. Gote’s king is on 2b and the Anaguma is unfinished. Gote’s pawn on 8e and rook on 8b are still active, so calculate the eighth-file contact before attacking.',
    branches: [
      {
        kind: 'alt',
        moves: '2g2f 8e8f 8g8f 8b8f',
        asks: {
          2: '後手が８筋で反撃してきました。と金を作られないように、どう応じますか？',
        },
        asksEn: {
          2: 'Gote strikes back on the eighth file. How do you respond so that no pawn promotes there?',
        },
        notes: {
          0: '▲２六歩と一手緩めると、後手に反撃の時間を与えます。',
          1: '△８六歩で飛車を使いに来ました。放っておけば△８七歩成です。',
          2: '▲同歩でひとまず成り込みを防ぎます。',
          3: '△同飛で飛車が前へ出て、８八の角を飛車と３三の角の二枚で狙っています。守っているのは６八の飛車だけなので、急いで受ける必要があります。',
        },
        notesEn: {
          0: '▲2六歩 is slow and gives Gote time to counterattack.',
          1: '△8六歩 activates the rook. If ignored, △8七歩成 follows.',
          2: '▲同歩 stops the promotion for now.',
          3: '△同飛 brings the rook out. The rook and the bishop on 3c now both attack the bishop on 8h, which only the rook on 6h defends, so Sente must respond quickly.',
        },
        comment: '８筋の歩交換は後手の飛車を８六へ進めます。先手玉が居玉である以上、端の攻めだけを見てこの飛車を放置してはいけません。',
        commentEn: 'The eighth-file exchange brings Gote’s rook to 8f. With the king still at home, do not look only at the edge attack and ignore that rook.',
      },
      {
        kind: 'alt',
        moves: '1e1d 1c1d',
        notes: {
          0: '▲１四歩は端から攻める手ですが、▲４五桂の両取りを後回しにしています。',
          1: '△同歩で１三が空き、後手の香も前へ利くようになりました。',
        },
        notesEn: {
          0: '▲1四歩 attacks on the edge but postpones the fork with ▲4五桂.',
          1: '△同歩 clears 1c, so Gote’s lance now bears forward.',
        },
        branches: [
          {
            kind: 'deviation',
            moves: '1i1d 1b1d',
            notes: {
              0: '▲同香は、１二の香の利きに飛び込む手です。',
              1: '△同香で先手は香を失いました。端を攻めるには、香を支える駒が必要です。',
            },
            notesEn: {
              0: '▲同香 steps into the range of the lance on 1b.',
              1: '△同香 wins the lance. An edge attack needs a piece supporting the lance.',
            },
            punishNote: '▲１四香と歩を取ると、後手の香に取り返されて香を失います。端の歩がぶつかっただけなら、まだ損はしていませんでした。',
            punishNoteEn: '▲1四香 takes a pawn, but Gote’s lance recaptures and the lance is lost. The clash of edge pawns alone had not cost anything yet.',
            comment: '端歩の接触だけでは香は失われません。支えのない１四同香が、後手の香に取られる原因です。',
            commentEn: 'The edge pawn contact by itself did not lose the lance. Recapturing on 1d without support did.',
          },
          {
            kind: 'alt',
            moves: '3g4e',
            notes: {
              0: '▲４五桂で３三の角と５三の銀を同時に狙います。８八の角も３三まで利いています。',
            },
            notesEn: {
              0: '▲4五桂 attacks the bishop on 3c and the silver on 5c together, and the bishop on 8h also reaches 3c.',
            },
            comment: '先手桂が４五の歩を取り、３三角と５三銀へ利かす比較手です。香１九は残りますが、端の歩を渡した損と後手の応手は改めて読みます。',
            commentEn:
              'The knight takes the pawn on 4e and attacks both 3c and 5c. The lance on 1i is still there, but count the cost of the edge pawn and Gote’s replies again.',
          },
        ],
      },
    ],
  },
}
