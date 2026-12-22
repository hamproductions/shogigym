export default {
  id: 'yagura-vs-gangi',
  title: '矢倉対雁木：４筋の歩交換と８筋の守りを数える',
  titleEn: 'Yagura vs Gangi: Count Fourth-File and Eighth-File Defenders',
  myStrategy: 'yagura',
  opponentStrategy: 'gangi',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '矢倉と雁木の基本配置をもとに、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。玉と角の経路および４筋・８筋の応酬は合法手とエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は玉８八・金７八と６七・銀７七の矢倉を完成させ、角を５七へ出して玉の通路を空けた。後手は銀６二と４二・歩４四の雁木を保ち、飛車８二と歩８五で８筋に圧力を残す。次の歩交換は、角の取り返しと８筋の飛車の縦利きを別々に読んで選ぶ。',
  goalLabel: '矢倉の玉道を作り、雁木の４筋と８筋を比較',
  ideas: [
    {
      ja: '相手の角の前にその歩があり、同じ斜線の先にあなたの歩がいたら、歩を一つ突くだけで角の攻めになります。道が開く前に、狙われる歩の守りを数えておきます。',
      en: 'When the enemy bishop waits behind its own pawn and your pawn stands further along the same line, one push becomes a bishop attack. Count the guards of your pawn before that diagonal opens.',
    },
    {
      ja: '相手の歩が前へ出てきたら、自分の駒が利いている升で歩をぶつけます。歩を取り返す手で、守っていた角や銀を前の働く場所へ出せます。',
      en: 'When an enemy pawn pushes ahead, meet it with a pawn on a square one of your pieces covers. The recapture brings that piece out from defense to an active post.',
    },
    {
      ja: '相手の飛車が囲いをにらむ筋では、自分から歩を突かず、相手に突かせて歩で取ります。先に動かすと、玉の前に安全に取れない歩が残ります。',
      en: 'When the enemy rook faces your castle, do not push the pawn on that file; let the opponent push, then take with the pawn. If you move first, you get an enemy pawn in front of your king that you cannot safely take.',
    },
  ],
  goalSfen: 'ln1k3nl/1r1sgsg2/6bp1/p1ppppp1p/1p7/2PPP2P1/PPSGBPP1P/1KG4R1/LN4SNL b - 1',
  rootComment:
    '先手は矢倉に囲い、後手は銀を二枚横に並べる雁木で中央を厚くします。角が８八に残ると玉が入れないので、角を右へ運びながら道を空けるのが序盤の仕事です。後手の８筋と４筋からの動きに、どの駒で取り返すかを確認しながら進めてください。',
  rootCommentEn:
    'Sente builds Yagura while Gote sets up Gangi, two silvers side by side that make the center solid. Sente’s king cannot enter while the bishop sits on 8h, so the opening is about rerouting it to the right. Watch for pushes on the eighth and fourth files, and know which of Sente’s pieces recaptures.',
  line: {
    moves:
      '7g7f 3c3d 6g6f 8c8d 7i6h 7a6b 6h7g 4c4d 6i7h 3a4b 5g5f 5c5d 4i5h 6c6d 5h6g 4a3b 8h7i 8d8e 7i6h 6a5b 6h5g 5a6a 5i6h 9c9d 6h7i 1c1d 7i8h 2b3c 2g2f 7c7d',
    notes: {
      2: '▲６六歩で角道を止めます。角交換がなくなり、金銀をゆっくり組めます。',
      4: '▲６八銀で７七へ上がる準備をします。６六の歩を守る駒も必要です。',
      6: '▲７七銀は６六と８六に利きます。矢倉の壁の中心で、角道が止まっても働く守り駒です。',
      7: '△４四歩で後手も角道を止めました。銀を二枚並べる雁木を目指しています。',
      8: '▲７八金で８七を守ります。玉が８八へ入るには、このあと角がどく必要があります。',
      9: '△４二銀で、６二の銀と横に並びました。中央の五段目を争う力がある形です。',
      14: '▲６七金で６六を支え、７八の金の利きにも入りました。',
      16: '▲７九角で８八を空けます。今度は７九が玉の道をふさぐので、角はさらに右へ運びます。',
      17: '△８五歩で後手は飛車先を伸ばし、８六での歩交換を見せます。',
      18: '▲６八角は７九を空ける手です。玉が次に６八を通るので、角はもう一度動きます。８六は７七の銀が守っています。',
      20: '▲５七角は６八を空け、４六から右側へ利きます。これで玉の道がすべて開きました。',
      22: '▲６八玉と、角のどいた升から入城を始めます。',
      24: '▲７九玉と進みます。７八の金はそのまま壁として残ります。',
      26: '▲８八玉で矢倉が完成しました。７八と６七の金、７七の銀が玉を守ります。',
      27: '△３三角は４四の歩の後ろから６六をにらむ位置です。歩が４五へ進むと角道が通ります。',
      28: '▲２六歩で、囲いのあとの攻めを２筋から用意します。',
      29: '△７四歩で、後手は７五から歩をぶつける手も作りました。',
    },
    notesEn: {
      2: '▲6六歩 closes the diagonal. Without a bishop trade Sente can arrange the generals calmly.',
      4: '▲6八銀 prepares 7g, where it will help protect the pawn on 6f.',
      6: '▲7七銀 covers both 6f and 8f. It is the core of the Yagura wall.',
      7: '△4四歩 closes Gote’s diagonal as well. Gote is heading for Gangi, with two silvers side by side.',
      8: '▲7八金 guards 8g. The bishop still has to leave before the king can enter 8h.',
      9: '△4二銀 lines up with the silver on 6b, giving Gote a firm grip on the center.',
      14: '▲6七金 supports 6f and stands within reach of the gold on 7h.',
      16: '▲7九角 vacates 8h. Now the bishop stands on 7i, so it must continue to the right.',
      17: '△8五歩 advances the rook’s pawn and threatens a trade on 8f.',
      18: '▲6八角 leaves 7i. The king needs 6h next, so the bishop will move once more. Meanwhile the silver on 7g covers 8f.',
      20: '▲5七角 clears 6h. The bishop looks through 4f toward the right side, and the king’s whole route is now open.',
      22: '▲6八玉 starts the walk through the square the bishop left.',
      24: '▲7九玉 continues, leaving the gold on 7h in the wall.',
      26: '▲8八玉 completes the castle, guarded by the golds on 7h and 6g and the silver on 7g.',
      27: '△3三角 lines up behind the pawn on 4d. If that pawn advances, the diagonal toward 6f opens.',
      28: '▲2六歩 prepares play on the second file now that the castle is done.',
      29: '△7四歩 adds the option of contact on 7e.',
    },
    asks: {
      2: '角どうしが直接向かい合っています。交換を避け、矢倉に組む時間を作ってください。',
      6: '６六の歩は後手の角ににらまれ、８筋の歩も伸びてきます。両方に備えられる場所へ、守りの駒を進めてください。',
      14: '６六の歩を、玉の近くからも支えたいところです。右から来た金を壁の一員にしてください。',
      16: '金銀の壁はできましたが、玉の入る場所がまだ空いていません。居座っている駒を引いてください。',
      20: '玉は５九から左へ向かいます。最初に通る６八を空けながら、角を右側にも利く位置へ移してください。',
    },
    asksEn: {
      2: 'The bishops stand face to face. Avoid the trade and win time to build Yagura.',
      6: 'Gote’s bishop eyes your pawn on 6f, and the eighth-file pawn is coming too. Place a defender where it handles both.',
      14: 'You want more support for the pawn on 6f. Make the gold from the right part of the wall.',
      16: 'The wall is ready, but the king’s square is still occupied. Withdraw the piece that is sitting there.',
      20: 'The king will travel left from 5i. Clear 6h, its first step, and place the bishop where it also works toward the right.',
    },
    comment:
      '先手は囲いが完成し、後手は二枚の銀で中央を固めています。後手には４筋を突く手と８筋を突く手があるので、それぞれどの駒で取り返すかを次の枝で確かめます。',
    commentEn:
      'Sente’s castle is complete and Gote’s two silvers hold the center. Gote can push on the fourth or the eighth file; the next branches show which piece should answer each push.',
    branches: [
      {
        kind: 'alt',
        moves: '2f2e 4d4e 4g4f 4e4f 5g4f',
        notes: {
          0: '▲２五歩で飛車先を伸ばし、２四での交換を狙います。',
          1: '△４五歩で３三の角の道が通り、６六の歩に当たりました。歩を進める手が角の攻めになっています。',
          2: '▲４六歩とぶつけます。△同歩なら５七の角で取り返せるので、４筋の歩を安全に交換できます。',
          3: '△同歩で歩を取りました。４五の拠点は消えています。',
          4: '▲同角で歩を取り返し、角が６四の歩にも当たります。６二の銀などで守れるため、これだけで攻めが決まるわけではありません。',
        },
        notesEn: {
          0: '▲2五歩 extends the rook’s pawn and aims for a trade on 2d.',
          1: '△4五歩 opens the diagonal, so the bishop on 3c now hits the pawn on 6f.',
          2: '▲4六歩 challenges the pawn. If △同歩, the bishop on 5g recaptures, so the trade is safe.',
          3: '△同歩 captures, giving up the foothold on 4e.',
          4: '▲同角 regains the pawn and attacks the pawn on 6d. Gote can defend it, so this improves Sente’s bishop rather than deciding the game.',
        },
        asks: {
          2: '後手の歩が前へ出て、角道が開きました。中央の角が利いている場所で、この歩に反発してください。',
          4: '歩を取り返しながら、守っていた駒を前線の働く位置へ出してください。',
        },
        asksEn: {
          2: 'Gote’s advanced pawn has opened the bishop’s diagonal. Challenge that pawn on a square your central bishop covers.',
          4: 'Recapture and, with the same move, bring a defending piece out to an active post.',
        },
        comment: '４筋の歩を交換し、角が４六へ出ました。後手の二枚の銀は残っているので、角をさらに深く進める前に、桂や銀を攻めに加えます。',
        commentEn: 'A pawn trade has brought the bishop to 4f. Gote’s two silvers are still in place, so bring up a knight or silver before going deeper.',
      },
      {
        kind: 'alt',
        moves: '9g9f 8e8f 8g8f',
        notes: {
          0: '▲９六歩。８筋は後手が攻めたい場所です。こちらからは触らず、玉の逃げ道を広げて待ちます。',
          1: '△８六歩。後手が攻めてきました。歩を捨てて、飛車の前を開けようとしています。',
          2: '▲同歩。壁の中心にいる銀は動かさず、歩で取ります。銀が７七に残っているので、△同飛と来ても▲同銀と飛車を取れます。',
        },
        notesEn: {
          0: '▲9六歩. The eighth file is where Gote wants to attack. Sente leaves it alone, gives the king some air, and waits.',
          1: '△8六歩. Here comes the attack. Gote gives up a pawn to open the rook’s file.',
          2: '▲同歩. Capture with the pawn and leave the silver, the center of Sente’s wall, in place. Because the silver still covers 8f, △同飛 would lose the rook to ▲同銀.',
        },
        asks: {
          2: '後手は歩を捨てて８筋を開け、飛車で攻め込むつもりです。囲いの中心にいる銀を動かさずに受けるには、どう取りますか？',
        },
        asksEn: {
          2: 'Gote is giving up a pawn to open the eighth file for the rook. How do you capture without moving the silver at the center of your castle?',
        },
        comment:
          '守りの駒がそろっている場所では、自分から歩をぶつけず、相手に攻めさせてから取るほうが得です。歩と銀が一緒に８六を守っているので、後手の飛車は入れません。自分の攻めは、相手の守りが薄い別の場所で始めます。',
        commentEn:
          'Where the defenders are already in place, let the opponent attack and then capture; do not push first. Pawn and silver together keep Gote’s rook out of 8f. Sente’s own attack starts somewhere else, where Gote’s defense is thin.',
      },
      {
        kind: 'deviation',
        moves: '8g8f 8e8f',
        notes: {
          0: '▲８六歩。後手の飛車が待っている筋で、自分から守りの歩を動かしてしまいました。',
          1: '△同歩。先手の８七が空き、後手の歩が玉のすぐ前に残りました。次は８七へ成り込む狙いです。',
        },
        notesEn: {
          0: '▲8六歩. Sente moves a guard pawn on the very file where Gote’s rook is waiting.',
          1: '△同歩. Sente’s 8g is now empty and Gote’s pawn stands right in front of the king. Its next idea is to promote on 8g.',
        },
        punishNote: '相手の飛車がいる筋で守りの歩を突くと、安全に取り返せない歩が玉の前に残ります。',
        punishNoteEn: 'Pushing the guard pawn on the enemy rook’s file leaves a pawn in front of Sente’s king that cannot be taken safely.',
        comment: '同じ８筋でも、前の枝とは誰から突いたかが違います。相手の飛車がにらむ筋の歩は、玉を守る扉です。自分から開けないようにします。',
        commentEn:
          'It is the same file as in the previous branch, but this time Sente pushed first. The pawn on the enemy rook’s file is the door that protects the king. Sente should not be the one to open it.',
        branches: [
          {
            kind: 'deviation',
            moves: '7g8f 8b8f',
            notes: {
              0: '▲同銀は歩を取り返しますが、８六には後手の飛車が直接利いています。守る駒もありません。',
              1: '△同飛で銀を取られ、王手にもなりました。５七の角の斜線は、歩のいる６六で止まっています。',
            },
            notesEn: {
              0: '▲同銀 regains the pawn, but the rook on 8b bears directly on 8f and nothing guards the silver there.',
              1: '△同飛 takes the silver with check. The bishop on 5g cannot help because Sente’s pawn on 6f blocks its line.',
            },
            punishNote: '▲８六銀と歩を取ると、８二の飛車に銀を取られ、王手にもなります。',
            punishNoteEn: '▲8六銀 takes a pawn, but the rook on 8b takes the silver, with check.',
            comment: '銀を失い、王手まで受けました。取り返す前に、その升に利いている相手の駒と自分の守り駒の数を比べます。',
            commentEn:
              'Sente has lost a silver and is in check. Before recapturing, compare the enemy pieces that reach the square with Sente’s own defenders.',
          },
        ],
      },
    ],
  },
}
