export default {
  kind: 'main',
  moves: '7c8d',
  notes: { 0: '△８四銀。７四の歩から逃げて、桂の跳び先の８五にも利かせます。' },
  notesEn: { 0: '△8四銀 steps away from the pawn and covers 8e, where the knight would like to land.' },
  branches: [
    {
      kind: 'main',
      moves: '8g8f 2b3a 7g8e',
      notes: {
        0: '▲８六歩。これで８五へ跳ねた桂を銀に取られても、歩で取り返せます。',
        1: '△３一角。８六の歩を斜めに狙いますが、７六の飛車が横から守っています。',
        2: '▲８五桂。７四の歩と一緒に７三を狙い、８八の角の前も空けました。',
      },
      notesEn: {
        0: '▲8六歩 gives the knight a safe landing. If the silver takes it on 8e, the pawn can take back.',
        1: '△3一角 lines up on the pawn on 8f. The rook on 7f guards it from the side.',
        2: '▲8五桂 joins the pawn on 7d in attacking 7c. The jump also opens the diagonal for the bishop on 8h.',
      },
      asks: { 0: '今すぐ桂を跳ねても、銀に取られそうです。どう準備しますか。', 2: '７三を狙う駒をもう一枚加えるには？' },
      asksEn: { 0: 'The silver can take the knight if it jumps now. How can Sente prepare?', 2: 'How can Sente bring a second piece to bear on 7c?' },
      branches: [
        {
          kind: 'main',
          moves: '4e5d 6g6f',
          notes: {
            0: '△５四銀。８五の桂には手を出さず、もう一枚の銀で５五の歩を支えます。',
            1: '▲６六銀。角が守る所まで出て、５五の歩に当てます。',
          },
          notesEn: {
            0: '△5四銀 leaves the knight alone. Gote uses the other silver to support the pawn on 5e.',
            1: '▲6六銀 attacks the pawn on 5e. The bishop on 8h now protects the silver through 7g.',
          },
          asks: { 1: '桂が動いて角の道が開きました。その道を使って中央に働きかけるには？' },
          asksEn: { 1: 'The knight has cleared the bishop’s diagonal. How can Sente use it to challenge the center?' },
          comment: '桂が空けた７七を通って、角の利きが６六まで届きます。桂を守る一手が、次に出る銀の助けにもなりました。',
          commentEn: 'The knight cleared 7g, so the bishop could cover 6f. Preparing the jump gave the silver a safe way into the center too.',
        },
        {
          kind: 'alt',
          slip: true,
          moves: '8d8e 8f8e 4e5d 7f2f',
          notes: {
            0: '△同銀は失敗です。桂を取った８五には、先ほど進めた歩が利いています。',
            1: '▲同歩。桂と引き換えに銀が持ち駒になりました。',
            2: '△５四銀。後手は残った銀で５五の歩を守ります。',
            3: '▲２六飛。横に道が通っているうちに飛車を回り、２三の歩を狙います。',
          },
          notesEn: {
            0: '△同銀 is a mistake. The silver takes the knight on a square the pawn now covers.',
            1: '▲同歩 wins the silver in return for the knight.',
            2: '△5四銀 supports the pawn on 5e with Gote’s remaining silver.',
            3: '▲2六飛 crosses the open rank to attack the pawn on 2c.',
          },
          asks: { 1: '先ほどの準備を生かすには？', 3: '後手の銀が中央に戻りました。反対側で攻められそうな歩はどれですか。' },
          asksEn: { 1: 'How does the preparation pay off?', 3: 'Gote’s silver has returned to the center. Which pawn on the other wing can Sente attack?' },
          comment: '歩が８七のままなら、銀に届きません。８六に進めたおかげで銀を取れたので、飛車は反対側へ回れました。',
          commentEn: 'From 8g the pawn could not take the silver. From 8f it could. The rook was free to switch wings.',
        },
      ],
    },
    {
      kind: 'deviation',
      moves: '7g8e 8d8e',
      punishNote: '▲８五桂では△同銀。８七の歩は８五まで一度に進めないので、銀を取り返せません。',
      punishNoteEn: 'After ▲8五桂 △同銀, the pawn on 8g is two squares away. It cannot take back.',
      notes: { 0: '▲８五桂。７三は狙えますが、８五には先手の駒の利きがありません。', 1: '△同銀。後手は桂を手に入れ、銀も残りました。' },
      notesEn: { 0: '▲8五桂 attacks 7c, but no Sente piece guards the knight on 8e.', 1: '△同銀 wins the knight. The silver survives.' },
      comment: '桂を跳ねる前に、着地点で取り返せる駒を用意します。',
      commentEn: 'Before the jump, find a piece that can take back on the landing square.',
    },
  ],
}
