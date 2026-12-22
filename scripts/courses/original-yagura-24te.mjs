export default {
  id: 'yagura--24te',
  title: '矢倉24手組：骨組みと玉の移動を分ける',
  titleEn: 'The 24-Ply Yagura Framework: Structure Before King Entry',
  myStrategy: 'yagura',
  opponentStrategy: 'yagura',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '標準的な矢倉24手組の配置と駒の経路を新ペタショック定跡（MIT）で照合。駒組み、玉の入城、大駒の配置、７筋の接触を独立して観察する手順と説明を新しく構成。',
  goalFormation:
    '24手で金７八・６七、銀７七、角７九、玉６九の矢倉の骨組みを作る。別の枝で角５七を経て玉が７九・８八へ入り、桂３七・飛車２九の配置と７筋の歩交換を読む。',
  goalLabel: '骨組みができても玉はまだ６九',
  ideas: [
    {
      ja: '角が玉の入る場所をふさいでいたら、引いて反対側の斜線に乗せ替えます。玉の場所を空ける手と、角の新しい働き場所を作る手を一度に済ませられます。',
      en: 'When your bishop sits where your king wants to go, pull it back onto the diagonal that faces the other side. One retreat frees the king’s square and gives the bishop new work.',
    },
    {
      ja: '相手の角が向きを変えたら、新しい斜線をたどり、最初に当たる自分の歩を探します。次はその歩にほかの駒も集まってくるので、今のうちに守りを数えます。',
      en: 'When the opponent’s bishop changes diagonal, follow the new line to the first pawn of yours it meets. Other pieces will join the attack on that pawn, so count its guards now.',
    },
    {
      ja: '桂が跳ねて一番下の段が空いたら、飛車をそこまで引きます。打ち込みを横の利きで防ぎながら、縦の攻めはそのまま残せます。',
      en: 'When your knight has jumped and left the back rank thin, drop the rook down to it. It guards sideways against drops and still attacks along its file.',
    },
  ],
  goalSfen: 'ln3kbnl/1r1sg1g2/p2p2spp/1pp1ppp2/9/2PPP1P2/PPSG1P1PP/2G2S1R1/LNBK3NL b - 1',
  rootComment:
    '金銀を左に集め、玉を８八へ入れてから右の飛車と桂で攻める戦い方です。相手も同じように固めてくるので、先に組み上げることより、駒を動かす順番で道をふさがないことが大切です。角がどこにいると玉の邪魔になるかを見ながら進めてください。',
  rootCommentEn:
    'Gather the golds and silver on the left, bring the king to 8h, then attack with the rook and knight on the right. Gote builds the same wall, so the order of moves matters: a piece in the wrong place blocks its own king. Keep asking where Sente’s bishop stands in the king’s way.',
  line: {
    moves: '7g7f 8c8d 6g6f 3c3d 7i6h 7a6b 5g5f 5c5d 6i7h 3a4b 3i4h 4a3b 4i5h 5a4a 5h6g 7c7d 6h7g 6a5b 8h7i 4b3c 5i6i 2b3a 3g3f 4c4d',
    notes: {
      2: '▲６六歩で角道を止め、角交換を避けます。これで落ち着いて囲えますが、角の働きは一時的に弱くなるので、後で７九へ引いて使い直します。',
      3: '△３四歩で後手の角は６六の歩に当たります。先手はこの歩を守る金を後で用意します。',
      4: '▲６八銀は７七へ上がる準備です。７七の銀は８六と６六の両方に利き、矢倉の壁の中心になります。',
      8: '▲７八金で８七を守ります。この金は玉が８八に入ったあとも隣で守り続けます。',
      11: '△３二金は２三を守る手で、後手も先手と同じ形を目指しています。',
      14: '▲６七金で６六の歩を守り、７八の金の利きにも入ります。この金を取られても、もう一枚の金で取り返せます。',
      16: '▲７七銀で金銀三枚の壁ができました。８六への利きがあるので、８筋の歩を突かれても受けられます。',
      18: '▲７九角で８八を空け、角を右側の斜線へ向けます。ただし７九も玉の通り道なので、角はもう一度動く必要があります。',
      20: '▲６九玉で一歩入城に近づきます。７九の角がどくまで、玉はここで待ちます。',
      21: '△３一角も２二を空ける手です。後手玉は２二へ向かいます。',
      22: '▲３六歩で３七を空け、銀や桂が出る道を作ります。囲いのあとに攻める準備です。',
    },
    notesEn: {
      2: '▲6六歩 closes the diagonal and avoids a bishop trade. It buys time for the castle, but the bishop loses scope and will be rerouted through 7i later.',
      3: '△3四歩 points Gote’s bishop at the pawn on 6f. Sente will bring a gold to support that pawn.',
      4: '▲6八銀 heads for 7g. A silver there covers both 8f and 6f and forms the center of the Yagura wall.',
      8: '▲7八金 guards 8g. The same gold stays beside the king once it reaches 8h.',
      11: '△3二金 guards 2c. Gote is aiming for the same structure.',
      14: '▲6七金 protects the pawn on 6f and stands within reach of the gold on 7h, which can recapture there.',
      16: '▲7七銀 completes the wall of two golds and a silver. It covers 8f against a push on the eighth file.',
      18: '▲7九角 vacates 8h and turns the bishop toward the right side. But 7i is on the king’s route as well, so the bishop has to move once more.',
      20: '▲6九玉 brings the king a step closer. It waits here until the bishop leaves 7i.',
      21: '△3一角 likewise clears 2b, where Gote’s king is headed.',
      22: '▲3六歩 opens 3g for the silver or knight, preparing the attack that follows the castle.',
    },
    asks: {
      2: '後手が３筋の歩を突くと、角どうしが向かい合います。交換を避けて、じっくり囲う将棋にするための一手はどれですか？',
      4: '後手の飛車先の歩は、やがて８筋へ伸びてきます。金の入る７八を空けたまま、８六を守る駒を前へ運び始めてください。',
      8: '８七の歩には、まだ味方の駒が利いていません。飛車先の歩交換に備えて、守りを一枚足してください。',
      14: '右から寄せてきた金の定位置を決めます。後手の角ににらまれている歩を、後ろから支えてください。',
      18: '玉を入れたい８八には、まだ別の駒がいます。前の斜線は自分の駒で止まっているその駒を、働く場所へ移してください。',
    },
    asksEn: {
      2: 'If Gote pushes the third-file pawn, the bishops will face each other. Which move avoids the trade and keeps the game slow enough to build a castle?',
      4: 'Gote’s rook pawn will soon advance on the eighth file. Start bringing up a defender for 8f, and leave 7h free for a gold.',
      8: 'Nothing guards the pawn on 8g yet. Add a defender before Gote can trade pawns on the rook’s file.',
      14: 'Settle the gold that came over from the right. Use it to back up the pawn that Gote’s bishop is eyeing.',
      18: 'Another piece still occupies 8h, the king’s future home, and its forward diagonal is blocked by your own men. Move it somewhere more useful.',
    },
    comment:
      '24手で金７八・６七、銀７七、角７九、玉６九です。これがこのコースの骨組みの区切りです。金銀がそろうことと、玉が８八へ入ることは同時ではありません。',
    commentEn:
      'At 24 plies the golds are on 7h and 6g, the silver on 7g, bishop on 7i and king on 6i. This is the framework checkpoint. Arranging the generals and bringing the king to 8h are separate stages.',
    branches: [
      {
        kind: 'alt',
        moves: '9g9f 3b4c 4g4f 9c9d 7i5g 4a3b 6i7i 3b2b 7i8h',
        notes: {
          4: '▲５七角で７九を空けます。今は４六と６六の自分の歩で角道が止まっていますが、玉が通れることを優先します。',
          5: '後手も玉を２二へ運んでいます。先に攻められる心配がないうちに、先手も入城を済ませます。',
          6: '▲７九玉。角がどいた升を通り、次に８八へ入ります。',
          8: '▲８八玉で入城が完了しました。７八・６七の金と７七の銀が、横と前からの攻めを受け止めます。',
        },
        notesEn: {
          4: '▲5七角 clears 7i. Sente’s own pawns on 4f and 6f still block the bishop, but opening the king’s road comes first.',
          5: 'Gote is also walking toward 2b. Sente finishes castling before the pieces make contact.',
          6: '▲7九玉 uses the vacated square; 8h is next.',
          8: '▲8八玉 completes the castle. The golds on 7h and 6g and the silver on 7g shield the king from the front and side.',
        },
        asks: {
          4: '玉は６九で足止めされています。攻めにも使える形で、８八への通り道を開けてください。',
        },
        asksEn: {
          4: 'Your king is stuck on 6i. Open its path to 8h while keeping the piece you move useful.',
        },
        comment:
          '玉８八、金７八・６七、銀７七を盤上で指して確かめます。角を５七へ置いただけで３五や６五へ利くとは数えません。間にいる自分の歩も、角道を遮る駒です。',
        commentEn:
          'Locate king 8h, golds 7h and 6g, and silver 7g. Bishop 5g does not yet control 3e or 6e: Sente’s own intervening pawns block its diagonals too.',
        branches: [
          {
            kind: 'alt',
            moves: '1c1d 2i3g 6b7c 2h2i 7d7e 7f7e 3a7e 2g2f 7c7d 2f2e 7e6d',
            notes: {
              1: '▲３七桂は４五や２五へ跳ぶ準備です。同時に２九が空き、飛車を下段へ引けるようになります。',
              3: '▲２九飛は下段を横に守りながら、２筋への縦の利きも残します。３七の桂も飛車の邪魔をしていません。',
              4: '△７五歩は７筋の歩をぶつけ、三段目の銀が前へ出る場所を作る手です。',
              5: '▲同歩と取ると、後手は角で取り返して持ち歩を作れます。先手も歩を一枚手に入れます。',
              6: '△同角で、３一の角が一気に前線へ出ました。角は６六の歩にも当たっていますが、６七の金と７七の銀が守っています。',
              8: '△７四銀で角の後ろを支え、銀も７筋の攻めに加わります。',
              9: '▲２五歩で飛車先を伸ばし、２四で歩をぶつける準備をします。',
              10: '△６四角と引き、今度は４六の歩に狙いをつけます。角の向きが変わるたびに、守る駒を確かめてください。',
            },
            notesEn: {
              1: '▲3七桂 prepares jumps to 4e or 2e. It also vacates 2i, so the rook can drop to the back rank.',
              3: '▲2九飛 guards the back rank sideways and still bears down the second file. The knight on 3g no longer blocks it.',
              4: '△7五歩 offers a pawn trade that will open 7d for the silver on 7c.',
              5: 'After ▲同歩 Gote recaptures with the bishop. Each side gains a pawn in hand.',
              6: '△同角 swings the bishop from 3a to the front. It eyes the pawn on 6f, which the gold on 6g and the silver on 7g defend.',
              8: '△7四銀 supports the bishop and joins the play on the seventh file.',
              9: '▲2五歩 extends the rook’s pawn and prepares contact on 2d.',
              10: '△6四角 retreats and now targets the pawn on 4f. Recheck Sente’s defenders each time the bishop changes direction.',
            },
            asks: {
              1: '玉の守りは済みました。右側で眠っている駒を起こし、攻めに参加させてください。',
              3: '桂が跳ねて下段ががら空きになりました。２筋の攻めを残したまま、角の打ち込みなどに備える一手はどれですか？',
            },
            asksEn: {
              1: 'The king is safe. Wake up an idle piece on the right and bring it into the attack.',
              3: 'The knight’s jump leaves the back rank open. Which move covers it against drops and still keeps the pressure on the second file?',
            },
            comment:
              '先手は玉の入城後に桂３七と飛車２九を配置し、双方が７筋の歩を一枚ずつ持ちました。後手角６四と銀７四も残っています。先手だけが攻めの準備をするわけではなく、相手の接触で歩の位置や持ち駒が変わるところまで読みます。',
            commentEn:
              'After completing king entry, Sente arranges knight 3g and rook 2i. Each side has obtained one pawn from the seventh-file exchange. Gote’s bishop on 6d and silver on 7d remain active too. Read the opponent’s contact and the resulting hands instead of treating development as a one-sided sequence.',
          },
        ],
      },
    ],
  },
}
