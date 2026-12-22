export default {
  id: 'ibisha-vs-shikenbisha--anaguma',
  title: '四間飛車への穴熊：玉の移動と中央の備え',
  titleEn: 'Anaguma against Fourth File Rook: The King’s Route and Central Contact',
  myStrategy: 'ibisha',
  opponentStrategy: 'shikenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source: '四間飛車に対する居飛車穴熊の標準的な玉・香・銀の配置から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation: '先手は玉９九、香９八、銀８八、金７九・５八。右銀５七は中央に残す。後手は飛車４二と歩４四で接触を準備しており、囲いだけを見て待ち続けない。',
  goalLabel: '穴熊の入口と４筋の接触を確認する',
  ideas: [
    {
      ja: '玉を隅へ運ぶ間に相手の銀と桂が前へ出てきたら、次は飛車のいる筋で歩をぶつけてきます。金銀を全部囲いに使わず、二枚を中央に残して受けに回せるようにします。',
      en: 'When the enemy silver and knight come forward while your king walks to the corner, a push on their rook’s file is next. Do not put every gold and silver into the castle; keep two in the center so they can meet it.',
    },
    {
      ja: '玉が隅に入ったら、すぐ斜め前を銀でふさぎ、その銀を金で支えます。隅の玉は逃げる場所が少ないので、ふたがない間が一番危険です。',
      en: 'When your king reaches the corner, close the square diagonally in front of it with a silver at once, then support the silver with a gold. A cornered king has few places to run, so it is weakest before the lid is on.',
    },
    {
      ja: '自分の玉が遠くて固いときに歩がぶつかったら、受け身にならず取って戦います。同じように駒を交換しても、先に玉が危なくなるのは相手です。',
      en: 'When pawns meet and your king is far away and solid, take and fight instead of sitting back. If equal pieces are exchanged, the other king is the first to be in danger.',
    },
  ],
  goalSfen: 'l2g3nl/1ks2r3/ppng1sbpp/2ppppp2/7P1/P1P1P4/1PBPSPP1P/LS2G2R1/KNG4NL b - 1',
  rootComment:
    '四間飛車に対して、玉を９九まで運び、銀と金で囲む居飛車穴熊です。玉は遠くて堅くなりますが、完成までに手数がかかるので、後手はその間に４筋や中央から動いてきます。囲いの駒と中央に残す駒を分け、４五で歩がぶつかったときの応じ方も用意してください。',
  rootCommentEn:
    'Bring the king all the way to 9i and wall it in with silver and gold: the Static Rook Anaguma. The king becomes distant and solid, but the castle takes many moves, and Gote may strike in the center meanwhile. Decide which pieces guard the king and which stay central, and be ready for contact on 4e.',
  line: {
    moves:
      '2g2f 3c3d 7g7f 4c4d 2f2e 8b4b 8h7g 2b3c 5i6h 3a3b 6h7h 5a6b 9i9h 7a7b 7h8h 6b7a 8h9i 6c6d 7i8h 7c7d 6i7i 3b4c 5g5f 8a7c 3i4h 5c5d 4i5h 7a8b 4h5g 4a5b 9g9f 5b6c',
    notes: {
      3: '△４四歩で角交換がなくなり、先手は時間をかけて囲いやすくなりました。',
      5: '△４二飛で四間飛車です。玉を戦いの筋から遠ざける方針が有効になります。',
      6: '▲７七角で８八を空けます。角道は同じ斜線に残り、８六の守りにもなります。',
      8: '▲６八玉から左の隅を目指します。７八、８八と一つずつ進みます。',
      10: '▲７八玉と進みました。ここで止まれば急戦の形、さらに進めば穴熊です。',
      12: '▲９八香で９九を空けます。これが穴熊に組む意思表示で、香は玉の前の守りになります。',
      14: '▲８八玉と隅の手前まで来ました。',
      16: '▲９九玉で最も遠い場所に入りました。ただし、まだ周りに守りの金銀がいません。',
      18: '▲８八銀で穴熊のふたをします。これで王手をかけられる道が大きく減りました。',
      19: '△７四歩で、後手は桂を跳ねて攻める準備をしています。',
      20: '▲７九金で８八の銀を支え、横からの攻めにも備えます。',
      21: '△４三銀で後手も攻めに使う銀を上げてきました。',
      22: '▲５六歩で５七を空け、右の銀が中央へ出る場所を作ります。',
      23: '△７三桂は６五への跳躍を見せ、７七の角を狙います。',
      26: '▲５八金で中央を守ります。囲いに寄せすぎず、後手の攻めを正面で受ける駒です。',
      28: '▲５七銀で中央に銀を置きます。４六にも６六にも出られるので、攻められた場所に対応できます。',
      31: '△６三金で後手は６筋と中央を厚くしました。',
    },
    notesEn: {
      3: '△4四歩 rules out a bishop trade, which gives Sente more time for a slow castle.',
      5: '△4二飛 is Fourth File Rook, so moving Sente’s king far from that file makes sense.',
      6: '▲7七角 frees 8h. The bishop stays on the same diagonal and also covers 8f.',
      8: '▲6八玉 starts for the corner, one square at a time through 7h and 8h.',
      10: '▲7八玉 continues. Stopping here suits a quick attack; going on leads to the Anaguma.',
      12: '▲9八香 vacates 9i, committing Sente to the Anaguma. The lance becomes a shield in front of the king.',
      14: '▲8八玉 stands one step from the corner.',
      16: '▲9九玉 reaches the farthest square, but no gold or silver stands beside it yet.',
      18: '▲8八銀 closes the lid and greatly reduces the ways to give check.',
      19: '△7四歩 prepares to develop Gote’s knight for an attack.',
      20: '▲7九金 supports the silver on 8h and guards against attacks from the side.',
      21: '△4三銀 brings up Gote’s attacking silver.',
      22: '▲5六歩 frees 5g for the right silver.',
      23: '△7三桂 eyes a jump to 6e that would hit the bishop on 7g.',
      26: '▲5八金 guards the center. It stays out of the castle to meet Gote’s attack head-on.',
      28: '▲5七銀 places a silver in the center, able to go to 4f or 6f wherever Gote attacks.',
      31: '△6三金 thickens Gote’s sixth file and center.',
    },
    asks: {
      6: '玉は左の隅へ向かいます。道をふさいでいる大駒を、斜線を保ったまま一つ前へ動かしてください。',
      12: '玉を隅まで入れるつもりです。そこに今いる駒を、一段だけ前へ動かしてください。',
      18: '玉は隅に入りましたが、斜め前がまだ開いています。近くの駒でふたをしてください。',
      20: 'ふたにした銀を支える駒が必要です。左の金を、玉にも銀にも近い場所へ寄せてください。',
      28: '玉の周りは固まりました。後手が４筋や中央から動く前に、右側の駒をその受けに参加させてください。',
    },
    asksEn: {
      6: 'The king is heading for the left corner. Move the major piece in its path forward one step without leaving its diagonal.',
      12: 'You intend to put the king in the corner. Move the piece now standing there forward one step.',
      18: 'The king is in the corner, but the square diagonally in front of it is open. Close the lid with a nearby piece.',
      20: 'The silver on the lid needs support. Bring the left gold close to both king and silver.',
      28: 'The king is secure. Before Gote moves on the fourth file or center, bring a piece from the right to help there.',
    },
    comment:
      '玉９九・香９八・銀８八に金７九が加わっています。金５八と銀５七は中央側です。穴熊という名前だけで守りの駒数を決めつけず、後手の歩４四と飛車４二の動きも見て次を選びます。',
    commentEn:
      'The king on 9i has a lance on 9h, silver on 8h and gold on 7i nearby. The gold on 5h and silver on 5g remain nearer the center. Count the actual guards, and choose the next move with Gote’s pawn on 4d and rook on 4b in view.',
    branches: [
      {
        kind: 'alt',
        moves: '4g4f 4d4e 4f4e 4c4d 5g4f',
        notes: {
          0: '▲４六歩は、次に４五で歩をぶつける準備です。穴熊が堅いうちに、自分から戦いを起こします。',
          1: '△４五歩と後手から先にぶつけ、同時に角道も開いてきました。',
          2: '▲同歩で歩を取ります。角を交換されても、玉が遠いので慌てる必要がありません。',
          3: '△４四銀は角道を止め直し、４五の歩を取り返そうとしています。',
          4: '▲４六銀で４五の歩を支えます。中央に銀を残しておいたので、すぐ応援に行けました。',
        },
        notesEn: {
          0: '▲4六歩 prepares contact on 4e, taking the initiative while the castle is solid.',
          1: '△4五歩 makes contact first and opens the bishops’ diagonal.',
          2: '▲同歩 wins the pawn. Even if bishops are traded, Sente’s distant king is in no hurry.',
          3: '△4四銀 closes the diagonal again and aims to regain the pawn on 4e.',
          4: '▲4六銀 supports the pawn on 4e. Keeping a silver in the center made this quick response possible.',
        },
        asks: {
          4: '取った歩を取り返されそうです。中央に控えていた駒を前へ出し、その歩を支えてください。',
        },
        asksEn: {
          4: 'Gote is about to regain the pawn. Step forward with the piece waiting in the center and support it.',
        },
        comment:
          '囲いの駒はそのままでも、右銀は５七から４六へ移りました。先手は歩を一枚持ち、後手銀４四と先手歩４五が向かい合います。自玉の周りと、中央で動いた駒を分けて確認してください。',
        commentEn:
          'The castle’s pieces stay in place while the right silver moves from 5g to 4f. Sente holds one pawn, with Gote’s silver on 4d facing Sente’s pawn on 4e. Inspect the king’s surroundings separately from the pieces that changed in the center.',
      },
    ],
  },
}
