export default {
  id: 'shikenbisha-vs-bougin--gote',
  title: '後手四間飛車対棒銀：３四歩打ちで銀を追う',
  titleEn: 'Gote Fourth-File Rook vs Climbing Silver: Drive Back the Silver with P*3d',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'bougin',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '四間飛車と棒銀の一般的な駒組みを起点に、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。角交換後の３筋の歩打ちと４筋の応手はエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手棒銀は３八・２七・２六を経て３五へ進む。後手は３五の歩を取らせた後、４五歩で角道を開いて角交換する。３三に出た銀の前に３四歩を打って先手銀を２六へ戻し、４筋の歩を４六で交換して飛車を前へ出す。',
  goalLabel: '３四歩打ちで３五銀を追い、４筋を交換',
  ideas: [
    {
      ja: '相手の銀が飛車の前を上がってきたら、次は隣の筋の歩を突き捨てて、銀の道を作りに来ます。先に銀をその近くへ上げておけば、交換になっても守りの駒が前へ出て応じられます。',
      en: 'When a silver climbs in front of their rook, expect a pawn push on the next file to clear its path. Have your own silver nearby first, and it can come forward to meet the trades.',
    },
    {
      ja: '攻めの銀が最前線に着いた瞬間に、閉じていた角道を開きます。銀が次の一歩を進める前に角の処理が必要になり、攻めの勢いが止まります。',
      en: 'The moment the attacking silver reaches the front, open your closed bishop line. They have to deal with the bishops before the silver can take its next step, so the attack loses its pace.',
    },
    {
      ja: '前に出た銀を追うときは、先に後ろの飛車へ当てて動かします。飛車の支えがなくなってから歩で追えば、銀は攻め続けられず戻るしかありません。',
      en: 'Before you chase an advanced silver, hit the rook behind it and make it move. Once the rook’s support is gone, a pawn is enough to send the silver home.',
    },
  ],
  goalSfen: 'lnsg1g1nl/1k7/ppppp1spp/3b2p2/7P1/2P2r1S1/PP1PP3P/1B6R/LNSGKG1NL b 2Pp 1',
  rootComment:
    '棒銀は、右の銀を２筋から繰り出して３筋や４筋を攻める戦法です。後手四間飛車は角道を開いて角交換に持ち込み、手に入れた角と歩で前に出た銀を追い返してから、４筋で飛車を働かせます。銀の逃げ場所と、角が飛車を狙える斜線に注目してください。',
  rootCommentEn:
    'Climbing Silver sends Sente’s right silver up the second file to attack the third and fourth files. Gote opens the diagonal, trades bishops, uses the bishop and a pawn in hand to push the silver back, and then activates the rook on the fourth file. Watch the silver’s retreat squares and the diagonals that point at Sente’s rook.',
  line: {
    moves:
      '7g7f 3c3d 2g2f 4c4d 2f2e 2b3c 8h7g 8b4b 3i3h 5a6b 3h2g 6b7b 2g2f 7b8b 3g3f 3a3b 3f3e 3d3e 2f3e 4d4e 7g3c+ 3b3c B*8h B*6d 2h1h P*3d 3e2f 4e4f 4g4f 4b4f',
    asks: {
      5: '先手は２筋の歩をぶつけて交換する狙いです。その接点を先に守る手はどれですか？',
      19: '先手の銀が４筋の歩にも迫ってきました。守りに回らず、角道を開いて角交換を迫る手はどれですか？',
      21: '桂でも銀でも馬を取り返せます。３四と２四にも利きを増やせるのはどちらですか？',
      23: '先手の飛車へ通じる斜線が開いています。相手の歩や角に取られない場所から、持ち角で飛車を狙ってください。',
      25: '先手の銀は３五に出たままです。持ち駒の一番安い駒で追い払う手はどれですか？',
      27: '銀が下がり、飛車と角の利きが同じ場所に集まっています。そこへ歩をぶつけて攻めを始めてください。',
      29: '角と飛車のどちらでも歩を取れます。前に出た銀へ横から当てるには、どちらを使いますか？',
    },
    asksEn: {
      5: 'Sente aims to trade pawns on the second file. Which move guards the point of contact in advance?',
      19: 'The silver now threatens your fourth-file pawn as well. Instead of defending it, which move opens the diagonal and offers a bishop trade?',
      21: 'Either the knight or the silver can recapture the horse. Which one also adds control over 3d and 2d?',
      23: 'An open diagonal leads to Sente’s rook. Drop your bishop on it, from a square where no pawn or bishop can capture it.',
      25: 'Sente’s silver is still sitting on 3e. How do you drive it away with the cheapest piece in your hand?',
      27: 'The silver has retreated, and your rook and bishop aim at the same square. Start the attack with a pawn contact there.',
      29: 'The bishop and the rook can both take this pawn. Which capture also hits the advanced silver from the side?',
    },
    notes: {
      3: '△４四歩で角道を閉じ、序盤の角交換を避けます。この歩は、後で角道を開くときの鍵になります。',
      4: '▲２五歩は▲２四歩からの歩交換を狙い、銀が進む２六も空けました。',
      5: '△３三角で２四を守り、飛車先の歩交換を受けます。',
      7: '△４二飛で４四の歩を後ろから支えます。いずれこの筋の歩を進め、飛車を前へ使う構想です。',
      10: '▲２七銀。右の銀を攻めに使う棒銀の動き出しです。',
      12: '▲２六銀で、次に３五や１五へ出る準備が整いました。',
      13: '△８二玉。先手が攻めに手数をかける間に、玉を２筋から最も遠い側へ運びました。',
      15: '△３二銀で３三と４三を支えます。角を交換されても、この銀で取り返せます。',
      16: '▲３五歩。歩を取らせて、銀を３五へ進める仕掛けです。',
      17: '△同歩と取れば先手も銀で取り返すので、歩は一枚ずつの交換になります。この持ち歩が後で働きます。',
      18: '▲同銀で銀が前線に出ました。７七の角と合わせて４四の歩を狙っています。',
      19: '△４五歩で４四が空き、二枚の角が向かい合います。先手の銀が前へ出た瞬間に、守りではなく角交換で応じました。',
      20: '▲３三角成は、飛車と銀の両方に当たる手です。放っておけないので、すぐ取り返します。',
      21: '△同銀で３四と２四を守り、３五の銀がさらに前へ出るのを防ぎます。△同桂では桂頭の３四を狙われやすくなります。',
      22: '▲８八角は遠くから３三の銀をにらみ、玉形を崩そうとする打ち込みです。',
      23: '△６四角は５五、４六、３七を通って２八の飛車に当たります。飛車は攻めを続ける前に逃げなければなりません。',
      24: '▲１八飛と逃げたため、飛車は２筋の攻めから外れました。１九の香も守っています。',
      25: '△３四歩で銀取りです。歩は３三の銀に守られているので、▲同銀と取れば△同銀で銀を取り返せます。',
      26: '▲２六銀と下がり、銀を進めた手数が無駄になりました。',
      27: '△４六歩は次に△４七歩成を狙います。飛車と角がどちらも４六に利いているので、取られても取り返せます。',
      29: '△同飛で飛車が前線に出ました。横に利いて２六の銀と７六の歩を同時に狙い、縦では４九の金もにらみます。',
    },
    notesEn: {
      3: '△4四歩 closes the diagonal and avoids an early bishop trade. The same pawn will later be the key to reopening it.',
      4: '▲2五歩 prepares to trade with ▲2四歩 and also clears 2f for the silver.',
      5: '△3三角 guards 2d and meets the threat to trade the rook’s pawn.',
      7: '△4二飛 backs the pawn on 4d. The long-term plan is to advance on this file and bring the rook forward.',
      10: '▲2七銀 begins Climbing Silver, using the right silver as an attacker.',
      12: '▲2六銀 is ready to step to 3e or 1e next.',
      13: '△8二玉 uses the time Sente spends attacking to take the king far from the second file.',
      15: '△3二銀 supports 3c and 4c. If the bishops are traded, this silver can recapture.',
      16: '▲3五歩 offers a pawn so that the silver can advance to 3e.',
      17: 'After △同歩 Sente recaptures with the silver, so each side gains one pawn. That pawn in hand will matter soon.',
      18: '▲同銀 reaches the front line. Together with the bishop on 7g it now aims at the pawn on 4d.',
      19: '△4五歩 clears 4d and sets the bishops face to face. It answers the silver’s advance with a bishop trade instead of a passive defense.',
      20: '▲3三角成 attacks the rook and the silver at once, so the horse must be recaptured immediately.',
      21: '△同銀 guards 3d and 2d, stopping the silver on 3e from going further. After △同桂 the square in front of the knight, 3d, would be easier to attack.',
      22: '▲8八角 aims at the silver on 3c from long range.',
      23: '△6四角 attacks the rook on 2h through 5e, 4f and 3g. Sente has to move the rook before continuing the attack.',
      24: '▲1八飛 escapes and guards the lance on 1i, but the rook no longer supports the second-file attack.',
      25: '△3四歩 attacks the silver. The silver on 3c guards the pawn, so ▲同銀 can be answered by △同銀.',
      26: '▲2六銀 retreats, giving back the tempo spent on advancing the silver.',
      27: '△4六歩 threatens △4七歩成. The rook and bishop both cover 4f, so a capture can be answered.',
      29: '△同飛 brings the rook to the front. Along the rank it attacks the silver on 2f and the pawn on 7f, and down the file it eyes the gold on 4i.',
    },
    comment:
      '先手銀は一度３五まで進みましたが、３四の歩打ちで２六へ戻りました。後手は４筋を交換して飛車を４六へ出しています。ただし先手には歩二枚と８八角があり、これだけで攻めが終わったとはいえません。',
    commentEn:
      'Sente’s silver once reached 3e, but the pawn drop on 3d sent it back to 2f. Gote then traded on the fourth file and brought the rook to 4f. Sente still holds two pawns and has the bishop on 8h, so the attack is not over.',
    branches: [
      {
        kind: 'deviation',
        moves: '2f3e 3d3e',
        asks: {
          1: '銀が飛車に当たってきました。飛車を逃がす必要はあるでしょうか？銀を攻めている駒を探してください。',
        },
        asksEn: {
          1: 'The silver now attacks your rook. Before moving the rook away, look for a piece that is attacking the silver.',
        },
        notes: {
          0: '▲３五銀は４六の飛車に当てる手ですが、後手の歩の目の前に入っています。',
          1: '△同歩で銀を取り、飛車への当たりも消えました。打った歩が、銀の進路をずっと見張っていたことになります。',
        },
        notesEn: {
          0: '▲3五銀 attacks the rook on 4f, but it steps right in front of Gote’s pawn.',
          1: '△同歩 wins the silver and removes the attack on the rook. The dropped pawn had been guarding the silver’s path all along.',
        },
        punishNote: '▲３五銀は、３四の歩にそのまま取られます。歩の正面は、銀の置き場所になりません。',
        punishNoteEn: '▲3五銀 stands directly in front of the pawn on 3d, which takes it.',
        comment: '３四歩は一時的な飾りではありません。先手銀が３五へ戻るなら、その升を歩が直接攻めます。',
        commentEn: 'The pawn on 3d is more than a temporary block. If the silver returns to 3e, the pawn attacks that square directly.',
      },
      {
        kind: 'alt',
        moves: '2f3g',
        notes: {
          0: '▲３七銀と引けば、飛車の横利きから外れ、逆に４六の飛車へ当たります。飛車は６四の角に守られています。',
        },
        notesEn: {
          0: '▲3七銀 leaves the rook’s rank and attacks the rook on 4f in return. The bishop on 6d protects that rook.',
        },
        comment: '棒銀は進出後も退路を選べます。後手は銀を追った成果と自陣の角・玉の位置を比較します。',
        commentEn:
          'Climbing Silver still has retreat squares after advancing. Gote should weigh what was gained by chasing the silver against the placement of the bishop and king.',
      },
    ],
  },
}
