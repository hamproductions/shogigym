export default {
  id: 'ibisha-vs-shikenbisha--gote',
  title: '後手居飛車：四間飛車を見て舟囲いへ',
  titleEn: 'Gote Static Rook: A Boat Castle against Fourth File Rook',
  myStrategy: 'ibisha',
  opponentStrategy: 'shikenbisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '先手四間飛車に対する後手居飛車の舟囲いと中央銀の標準配置から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation: '後手は玉３二、金４二・５二、銀５三・６二、飛車８二。先手の飛車６八と銀６七を見て、舟囲いの駒を置く。先手角７七は後手の飛車先８六を守る。',
  goalLabel: '舟囲いと相手の６筋を確認する',
  ideas: [
    {
      ja: '相手の飛車と銀が一つの歩の後ろに並んだら、次はその歩を突いてきます。ぶつかる升に自分の歩を利かせておけば、突かれても歩で取れます。',
      en: 'When the enemy rook and silver line up behind one pawn, that pawn is about to be pushed. Place a pawn of your own so that it covers the point of contact, and you can answer the push by taking it.',
    },
    {
      ja: '銀が自分の歩の正面に出てきたら、後ろに飛車が利いていても取ります。取り返されて失うのは歩だけで、銀が手に入ります。',
      en: 'When a silver steps directly in front of your pawn, take it even if a rook supports it. The recapture costs you only a pawn, and you hold a silver.',
    },
    {
      ja: '相手が飛車を振ったら、玉はその飛車からも自分の飛車からも離れる側へ運びます。自分の飛車が攻められても、玉まで一緒に狙われずに済みます。',
      en: 'When the opponent swings the rook, walk your king away from that file and from your own rook too. Then an attack on your rook does not hit the king as well.',
    },
  ],
  goalSfen: 'ln5nl/1r1sggkb1/p3sp1p1/2ppp1p1p/1p7/2PPPP2P/PPBS2PP1/3RG1SK1/LN3G1NL b - 1',
  rootComment:
    '先手の四間飛車に、後手が居飛車のまま舟囲いで構える形です。玉を３二へ運び、金と銀を中央に集めて、６筋から来る先手の攻めを受け止められるようにします。先手の飛車と銀が６筋に並んだら、６五で歩がぶつかったときに何が取れるかを数えてください。',
  rootCommentEn:
    'Gote keeps the rook on its file and builds a Boat Castle against Sente’s Fourth File Rook. The king goes to 3b, and golds and silvers gather in the center to absorb play on the sixth file. When Sente’s rook and silver line up there, count what can be captured after pawns meet on 6e.',
  line: {
    moves: '7g7f 8c8d 6g6f 8d8e 8h7g 3c3d 2h6h 7a6b 5i4h 5c5d 4h3h 5a4b 3h2h 4b3b 3i3h 6a5b 7i7h 3a4b 5g5f 7c7d 6i5h 4b5c 1g1f 1c1d 7h6g 4a4b 4g4f 6c6d',
    notes: {
      2: '▲６六歩で角道を止めました。振り飛車に進む合図です。',
      3: '△８五歩で次に８六の歩交換を狙います。先手は角を７七へ上げて受ける必要があります。',
      4: '▲７七角で８六を守りました。この角はしばらく８筋の受けから離れにくくなります。',
      5: '△３四歩で角道を開き、６六の歩をにらみます。',
      6: '▲６八飛で四間飛車です。先手の攻めは６筋から来るので、玉はそこから遠い右側へ運びます。',
      7: '△６二銀で６筋と中央の守りに備えます。',
      9: '△５四歩で５三を空け、銀が中央へ出る場所を作ります。',
      11: '△４二玉と右側へ向かいます。飛車の近くに玉がいると、飛車を攻められたときに玉も危なくなります。',
      13: '△３二玉で舟囲いの玉の位置に着きました。角が横に残り、少ない手数で戦いに備えられます。',
      15: '△５二金で中央と玉の間を守ります。６三や５三を支える役目もあります。',
      17: '△４二銀は５三へ上がる途中です。',
      19: '△７四歩で桂や銀が７筋へ出る場所を作ります。',
      21: '△５三銀で６四と４四に利かせます。先手が６五へ歩を進めても、銀が前に出て対抗できます。',
      24: '▲６七銀で６六の歩を支え、６五への歩突きを準備しています。',
      25: '△４二金で５三の銀を金二枚が守ります。玉の横も固まり、戦いを始められる形になりました。',
      27: '△６四歩で６五に利かせます。▲６五歩なら△同歩と取れるので、先手は簡単には仕掛けられません。',
    },
    notesEn: {
      2: '▲6六歩 closes the diagonal, a sign that Sente is heading for Ranging Rook.',
      3: '△8五歩 threatens a trade on 8f, so Sente must defend with the bishop on 7g.',
      4: '▲7七角 covers 8f. For now the bishop is tied to that duty.',
      5: '△3四歩 opens the diagonal toward the pawn on 6f.',
      6: '▲6八飛 is Fourth File Rook. The attack will come on the sixth file, so Gote’s king belongs on the far side.',
      7: '△6二銀 prepares to defend the sixth file and center.',
      9: '△5四歩 vacates 5c for a silver.',
      11: '△4二玉 heads for the right. A king near its own rook is in danger whenever the rook is attacked.',
      13: '△3二玉 reaches the Boat Castle position beside the bishop, ready for a fight in few moves.',
      15: '△5二金 stands between king and center and supports 6c and 5c.',
      17: '△4二銀 is on its way to 5c.',
      19: '△7四歩 makes room for the knight or silver on the seventh file.',
      21: '△5三銀 covers 6d and 4d, ready to step up if Sente’s pawn advances to 6e.',
      24: '▲6七銀 supports the pawn on 6f and prepares a push to 6e.',
      25: '△4二金 means both golds defend the silver on 5c. The king’s side is firmer too, and Gote is ready to fight.',
      27: '△6四歩 controls 6e. ▲6五歩 can now be met by △同歩, so Sente cannot push freely.',
    },
    asks: {
      3: '先手は角道を止めました。飛車の筋で圧力をかけ、先手の角を守りに使わせてください。',
      11: '先手の飛車が狙う６筋と、自分の飛車のいる８筋。その両方から離れる方向へ玉を動かし始めてください。',
      15: '玉は右へ移りました。戦いになりそうな中央と玉との間に、守りの駒を寄せてください。',
      21: '６筋の攻めに備え、攻めにも守りにも使える中央の位置へ、動き出した銀を進めてください。',
      25: '中央へ出した銀は、戦いになれば最初に狙われます。二枚の金で支えられるように陣形を締めてください。',
      27: '先手は６筋の歩を突く準備ができています。突かれたときに歩で取れるように備えてください。',
    },
    asksEn: {
      3: 'Sente has closed the bishop’s diagonal. Put pressure on your rook’s file and tie that bishop to defense.',
      11: 'Sente’s rook aims at the sixth file and yours stands on the eighth. Start moving your king away from both.',
      15: 'Your king has moved to the right. Place a defender between it and the center, where fighting is likely.',
      21: 'Prepare for play on the sixth file. Bring the silver you started moving to a central post that serves attack and defense.',
      25: 'The silver in the center will be the first target once fighting starts. Tighten your position so that both golds support it.',
      27: 'Sente is ready to push on the sixth file. Prepare so that a pawn can capture when the push comes.',
    },
    comment:
      '飛車８二・歩８五と、玉３二・金４二・５二を確認します。先手角７七は８六へ利いているため、飛車先を伸ばしただけで交換できるわけではありません。仕掛ける前に、相手の守り駒と取り返す手を数えます。',
    commentEn:
      'Locate the rook on 8b and pawn on 8e, alongside the king on 3b and golds on 4b and 5b. Sente’s bishop on 7g controls 8f, so advancing the rook pawn does not by itself secure an exchange. Count defenders and recaptures before initiating contact.',
    branches: [
      {
        kind: 'alt',
        moves: '6f6e 6d6e',
        notes: {
          0: '▲６五歩と仕掛けました。６六が空き、７七と２二の角どうしの斜線も通っています。',
          1: '△同歩で一歩得します。角を交換されても玉で取り返せるので、落ち着いて取れました。',
        },
        notesEn: {
          0: '▲6五歩 starts the fight. With 6f vacated, the bishops on 7g and 2b also face each other.',
          1: '△同歩 wins a pawn. If Sente trades bishops, the king recaptures, so there was no need to worry.',
        },
        asks: {
          1: '角道も開いた仕掛けですが、２二の角は玉が守っています。ぶつかってきた歩に、準備していた手で応じてください。',
        },
        asksEn: {
          1: 'The push opens the bishops’ diagonal too, but your king protects the bishop on 2b. Respond to the contact as you had prepared.',
        },
        comment: '先手の歩６五を後手の歩が取りました。次に銀で歩へ当たる手と、その銀を歩で取れるかを比べます。',
        commentEn: 'Gote’s pawn captures on 6e. Compare an attack on that pawn with whether the pawn can capture the attacking silver.',
        branches: [
          {
            kind: 'deviation',
            moves: '6g6f',
            notes: {
              0: '▲６六銀は６五の歩を狙う手ですが、その歩の正面に出ています。',
            },
            notesEn: {
              0: '▲6六銀 targets the pawn on 6e but steps directly in front of it.',
            },
            comment: '▲６六銀は歩６五に当たりますが、△６六歩で銀を取られます。飛車６八の支えは、銀を失わないことを意味しません。',
            commentEn: '▲6六銀 attacks the pawn on 6e, but △6六歩 captures the silver. Support from the rook on 6h does not prevent that loss.',
            branches: [
              {
                kind: 'alt',
                moves: '6e6f 6h6f',
                notes: {
                  0: '△同歩で銀を取ります。飛車と角で取り返されても、渡すのは歩一枚です。',
                  1: '▲同飛と取り返しましたが、先手は銀を失って歩を得ただけです。飛車には２二の角も当たっています。',
                },
                notesEn: {
                  0: '△同歩 wins the silver. Even if the rook or bishop recaptures, Gote loses only a pawn.',
                  1: '▲同飛 recaptures, but Sente has given a silver for a pawn. Gote’s bishop on 2b also attacks the rook.',
                },
                comment:
                  '後手は歩で銀を取り、先手飛車がその歩を取り返しました。後手は銀を得て、先手が得たのは歩です。飛車の縦の支えと、銀を安全に進められるかは別に確認します。',
                commentEn:
                  'Gote’s pawn takes the silver, and Sente’s rook recaptures the pawn. Gote gains a silver while Sente gains a pawn. Check both the rook’s support along the file and whether the silver can advance safely.',
              },
            ],
          },
        ],
      },
    ],
  },
}
