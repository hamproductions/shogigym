export default {
  id: 'ibisha-vs-nakabisha--anaguma',
  title: '中飛車への居飛車穴熊：入口を空けて金銀を寄せる',
  titleEn: 'Static Rook Anaguma against Central Rook: Clear the Corner and Add Guards',
  myStrategy: 'ibisha',
  opponentStrategy: 'nakabisha',
  mySide: 'sente',
  userSide: 'sente',
  source: '角道を止めた中飛車に対する居飛車穴熊の標準的な配置から独立して構成。新ペタショック定跡（MIT）の序盤候補を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '先手玉９九、香９八、銀８八、金７八・７九の穴熊。飛車は２八に残し、もう一枚の銀を４六へ進める。後手は飛車５二、歩５四・４四、銀４三の中飛車で中央に備える。',
  goalLabel: '囲いの駒と攻めの銀を区別する',
  ideas: [
    {
      ja: '相手の飛車が中央にいたら、玉は一番遠い隅へ運びます。囲いには銀一枚と金二枚を使い、もう一枚の銀は外へ残します。守りを固めても、攻めに使う駒がなくなりません。',
      en: 'When their rook sits in the center, take your king to the farthest corner. Use one silver and two golds for the castle and keep the other silver out, so a safe king does not cost you your attack.',
    },
    {
      ja: '銀を出したい升に相手の歩が利いていたら、先に自分の歩をぶつけます。歩が交換されたあとなら、銀は取り返しながら前へ出られ、もう歩に取られません。',
      en: 'When an enemy pawn covers the square your silver wants, send your own pawn first. After the trade the silver advances by recapturing, and the pawn that would have taken it is gone.',
    },
    {
      ja: '相手の飛車が中央に来たら、次は真ん中の歩を伸ばし、あなたの角と銀の動きを狭くしてきます。先に自分の中央の歩を一つ突いておけば、簡単には伸びてこられません。',
      en: 'When their rook moves to the center, they want to push the middle pawn and cramp your bishop and silver. Advance your own central pawn one step first, and theirs cannot simply walk in.',
    },
  ],
  goalSfen: 'ln5nl/1ksgr1g2/5sbpp/ppppppp2/7P1/P1P1PS3/1PBP1PP1P/LSG4R1/KNG4NL b - 1',
  rootComment:
    '中飛車に対して、玉を中央から一番遠い９九へ運ぶ居飛車穴熊です。囲いに手数がかかる間、後手は５筋から動いてくるので、右の銀は囲いに使わず４六へ出して攻めと中央の守りに働かせます。固めたあとは、３筋で歩を交換して銀を前へ出す手順を覚えてください。',
  rootCommentEn:
    'Against Central Rook, Sente takes the king to 9i, as far from the center as possible. Gote can stir on the fifth file while Sente castles, so the right silver stays out of the castle and goes to 4f, where it attacks and guards the center. Once solid, Sente trades pawns on the third file to bring that silver forward.',
  line: {
    moves:
      '2g2f 3c3d 7g7f 4c4d 2f2e 8b5b 8h7g 6c6d 5i6h 7a6b 6h7h 6b6c 9i9h 5a6b 7h8h 6b7b 8h9i 7b8b 7i8h 6c7b 6i7i 3a4b 4i5h 4a3b 5g5f 4b4c 5h6h 6a6b 6h7h 9c9d 9g9f 5c5d 3i4h 2b3c 4h5g 7c7d 5g4f 8c8d',
    notes: {
      3: '△４四歩で角交換がなくなり、先手は時間のかかる囲いを目指せます。',
      5: '△５二飛で中飛車です。後手は中央から攻めてくるので、玉は端へ離す価値があります。',
      6: '▲７七角で８八を空け、８六にも利かせます。角道は止められていますが、同じ斜線に残ります。',
      8: '▲６八玉で中央の５筋から離れ始めます。',
      11: '△６三銀で後手は５筋の攻めを支える銀を上げました。',
      12: '▲９八香で９九を空け、穴熊に決めました。後手が攻めの形を作る前に進めます。',
      14: '▲８八玉と、香のいなくなった隅の手前まで進みます。',
      16: '▲９九玉で中央から最も遠い場所に入りました。次は囲いのふたを急ぎます。',
      18: '▲８八銀で角筋などの斜めの攻めを防ぎます。右の銀は攻めに残します。',
      20: '▲７九金で８八の銀を支えます。最低限の穴熊ができ、急な攻めにも耐えられます。',
      22: '▲５八金は中央を見ながら、必要なら囲いにも寄れる位置です。',
      24: '▲５六歩で後手の歩が５五まで来るのを抑え、右銀の通り道も作ります。',
      28: '▲７八金で金が二枚並び、８八の銀を二枚で支えます。交換が続いても守りが残る形です。',
      30: '△９四歩に▲９六歩と応じる例です。端歩を突くかどうかは端の接触にも影響するため、毎回同じ手が必要とは限りません。',
      31: '△５四歩で後手も中央を伸ばしました。',
      32: '▲４八銀で攻めに使う銀を動かします。囲いは左の駒だけで完成しています。',
      33: '△３三角で２四を守り、飛車先の交換を防ぎました。',
      34: '▲５七銀で中央の守りを補い、次の活用先を選べるようにします。',
      36: '▲４六銀で３五に利かせます。次に３筋の歩を交換すれば、銀が前へ出られます。',
    },
    notesEn: {
      3: '△4四歩 rules out a bishop trade, so Sente can aim for a slow castle.',
      5: '△5二飛 is Central Rook. The attack will come through the center, so a king in the corner is worthwhile.',
      6: '▲7七角 frees 8h and covers 8f. The bishop stays on its diagonal for later use.',
      8: '▲6八玉 starts moving away from the fifth file.',
      11: '△6三銀 brings up a silver to support play on the fifth file.',
      12: '▲9八香 vacates 9i and commits to the Anaguma before Gote is ready to attack.',
      14: '▲8八玉 stops just short of the vacated corner.',
      16: '▲9九玉 is as far from the center as the king can get. Next comes the lid.',
      18: '▲8八銀 blocks attacks along the diagonal. The right silver is kept for offense.',
      20: '▲7九金 supports the silver on 8h, giving a minimum Anaguma that can withstand a sudden attack.',
      22: '▲5八金 watches the center and can still join the castle.',
      24: '▲5六歩 discourages a pawn on 5e and opens a path for the right silver.',
      28: '▲7八金 lines up two golds, both supporting the silver on 8h, so the castle survives several exchanges.',
      30: 'This example answers △9四歩 with ▲9六歩. Advancing the edge pawn changes future contact there; it is not a compulsory rule for every position.',
      31: '△5四歩 advances Gote’s center.',
      32: '▲4八銀 starts the attacking silver. The castle is already complete without it.',
      33: '△3三角 guards 2d against a trade on the rook’s file.',
      34: '▲5七銀 supports the center and keeps several options for the next step.',
      36: '▲4六銀 covers 3e. A pawn trade on the third file will let it step forward.',
    },
    asks: {
      6: '玉を左へ深く入れたいのに、角が途中の升にいます。８筋の守りにもなる位置へ動かしてください。',
      12: 'ここで止まらず、もっと遠くまで玉を運びます。最後の目的地をふさいでいる駒を上げてください。',
      18: '隅の玉には、まだ斜めから王手をかけられる道があります。左の銀を使ってふさいでください。',
      20: 'ふたの銀を取られたときに、すぐ取り返せる駒が欲しいところです。左の金を寄せてください。',
      28: '後手はまだ仕掛けていません。右から運んでいる金を、囲いの一員として落ち着かせてください。',
      36: '２四は角に守られています。右の銀を、３筋から攻められる位置へ進めてください。',
    },
    asksEn: {
      6: 'You want the king deep on the left, but the bishop stands on its route. Move it to where it also helps guard the eighth file.',
      12: 'You will not stop here but take the king farther. Move up the piece occupying the final destination.',
      18: 'A diagonal check on the cornered king is still possible. Use the left silver to shut that line.',
      20: 'You need a piece that can recapture if the lid is taken. Bring the left gold over.',
      28: 'Gote has not attacked yet. Settle the gold you have been bringing from the right into the castle.',
      36: 'The bishop guards 2d. Advance the right silver to a post from which you can attack on the third file.',
    },
    comment:
      '玉９九の周りには銀８八、金７八・７九、香９八があります。右辺では銀４六、歩２五、飛車２八が攻めの準備です。囲いができても、中央や端の相手の接触を無視してよいわけではありません。',
    commentEn:
      'Around the king on 9i are the silver on 8h, golds on 7h and 7i, and lance on 9h. On the right, the silver on 4f, pawn on 2e and rook on 2h prepare activity. A completed castle does not make the opponent’s central or edge threats irrelevant.',
    branches: [
      {
        kind: 'alt',
        moves: '3g3f 1c1d',
        notes: {
          0: '▲３六歩で歩の交換を準備します。銀だけが先に出ると、３四の歩に取られてしまいます。',
          1: '△１四歩で、後手は端を突いて待ちました。',
        },
        notesEn: {
          0: '▲3六歩 prepares the pawn trade. If the silver went ahead alone, the pawn on 3d would capture it.',
          1: '△1四歩 pushes the edge pawn and waits.',
        },
        comment: '銀４六から３五は空升でも、相手の歩が利く升です。先に歩を交換してから銀で取り返す手と、銀を直接その升へ出す誤りを比べます。',
        commentEn:
          'Although 3e is empty, the opposing pawn controls it. Compare exchanging pawns before recapturing with the silver against advancing the silver directly onto that square.',
        branches: [
          {
            kind: 'alt',
            moves: '3f3e 3d3e 4f3e',
            notes: {
              0: '▲３五歩と、銀より先に歩をぶつけます。',
              2: '▲同銀で歩を取り返し、銀が五段目に出ました。３四の歩がなくなったので、もう歩で取られません。',
            },
            notesEn: {
              0: '▲3五歩 sends the pawn in before the silver.',
              2: '▲同銀 regains the pawn and brings the silver to the fifth rank. With no pawn on 3d, it is no longer in danger there.',
            },
            asks: {
              2: '銀の進路を止めていた歩が動きました。持ち歩を手に入れながら、攻めの駒を前へ出してください。',
            },
            asksEn: {
              2: 'The pawn that was holding back your silver has moved. Gain a pawn in hand and advance your attacker.',
            },
            comment:
              '▲３五歩△同歩▲同銀で双方が歩を一枚持ち、先手銀が３五へ進みます。３四の後手歩は交換で消えたため、同じ歩に銀を取られる配置ではありません。穴熊の守りと、攻めの銀の歩交換を分けて確認します。',
            commentEn:
              '▲3五歩 △同歩 ▲同銀 gives each side one pawn and brings Sente’s silver to 3e. Gote’s pawn on 3d disappeared in the exchange, so it can no longer capture this silver. Separate the castle’s defenders from the attacking silver’s pawn exchange.',
          },
          {
            kind: 'deviation',
            moves: '4f3e 3d3e 3f3e',
            comment:
              '▲３五銀と直接出る手は△同歩で銀を取られる誤りです。▲同歩と取り返しても銀を歩と交換したことになります。銀が空升へ進めることと、その升で安全に働けることは別です。',
            commentEn:
              'Advancing directly with ▲3五銀 is a mistake because △同歩 captures the silver. ▲同歩 recaptures only a pawn, leaving a silver-for-pawn loss. Legal access to an empty square does not make that square safe.',
          },
        ],
      },
    ],
  },
}
