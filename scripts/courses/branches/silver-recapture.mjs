export default {
  kind: 'alt',
  moves: '6d6e 2e2d 2c2d 4e4d',
  notes: {
    0: '△６五歩は４五の歩に触れず、６筋から反撃を見せる手です。',
    1: '▲２四歩を先に入れます。４筋で角が動いたときに、２四の歩を飛車で取れるようにするためです。',
    2: '△同歩。まだ２四は３三の角が守っています。',
    3: '▲４四歩と取り込みます。後手が角と銀のどちらで取るかで、２四の守りが変わります。',
  },
  notesEn: {
    0: '△6五歩 ignores the contact and hints at counterplay on the sixth file.',
    1: '▲2四歩 comes first. If the bishop is later drawn away on the fourth file, Sente’s rook can take on 2d.',
    2: '△同歩 takes. The bishop on 3c still guards the pawn on 2d.',
    3: '▲4四歩 captures. Watch which piece takes back. Only one of the two choices keeps the pawn on 2d safe.',
  },
  asks: { 1: '後手は６筋から反撃を狙っています。４筋の戦いで相手の角が動く前に、別の筋でも歩をぶつけてください。' },
  asksEn: { 1: 'Gote hints at counterplay on the sixth file. Before the bishops move, where else can you offer a pawn trade?' },
  branches: [
    {
      kind: 'main',
      moves: '4c4d',
      notes: { 0: '△同銀。３三の角を残したので、２四の歩を飛車で取ると角に取られます。' },
      notesEn: { 0: '△同銀 leaves the bishop on 3c. If the rook takes the pawn on 2d, the bishop can take the rook.' },
      branches: [
        {
          kind: 'main',
          moves: '2i3g 3d3e 3f3e 4d3e 8h3c+ 2a3c',
          notes: {
            0: '▲３七桂。２四の歩は取らず、２五と４五の二か所に跳ねられるようにしました。',
            1: '△３五歩。４四の銀に守られた歩を、３六の歩にぶつけました。',
            2: '▲同歩。３七の桂の前が空き、持ち駒に歩が加わりました。',
            3: '△同銀。４四が空き、二枚の角が向かい合いました。３五の銀が斜め後ろに利くマスにも注目です。',
            4: '▲３三角成。角を交換して、後手が何で取り返すかを見ます。',
            5: '△同桂。桂は２四に利きません。今度は３五の銀が２四の歩を守っています。',
          },
          notesEn: {
            0: '▲3七桂 leaves the pawn on 2d alone. The knight can now jump to 2e or 4e.',
            1: '△3五歩 challenges the pawn on 3f. The silver on 4d backs up this push.',
            2: '▲同歩 clears the square in front of the knight and puts a pawn in hand.',
            3: '△同銀 leaves 4d empty. The bishops face each other. Check where the silver on 3e can move diagonally backward.',
            4: '▲3三角成 trades off the bishop. Watch which piece takes back.',
            5: '△同桂 puts a knight on 3c. The knight cannot reach 2d, but the silver on 3e now guards the pawn there.',
          },
          asks: {
            0: '飛車が出られません。次に２五と４五のどちらへも進める駒を、今のうちに前へ出してください。',
            4: '４四の銀が動きました。２四の歩を守っていた大駒を交換するには、どうしますか？',
          },
          asksEn: {
            0: 'The rook has to wait. Which piece can you bring forward so that it can reach either 2e or 4e next?',
            4: 'The silver moved off 4d. How can you trade off the piece that was guarding the pawn on 2d?',
          },
          branches: [
            {
              kind: 'main',
              moves: 'P*3d B*4d',
              notes: {
                0: '▲３四歩打。飛車はまだ出さずに、交換で手に入れた歩を桂の前に打ちます。',
                1: '△４四角打。３三の桂を角が守りました。',
              },
              notesEn: {
                0: '▲3四歩打 uses a pawn from the trade to attack the knight. The rook stays put.',
                1: '△4四角打 brings a bishop back to protect the knight on 3c.',
              },
              asks: { 0: '飛車で歩を取る前に、相手の銀が斜め後ろに利くことを思い出してください。代わりに持ち駒で桂を狙えますか？' },
              asksEn: { 0: 'Check the silver’s backward diagonals before taking the pawn. How can a piece in hand attack the knight instead?' },
              comment: '角がいなくなっても２四には銀の守りがありました。取る直前に、狙った歩のまわりをもう一度見ます。',
              commentEn: 'The bishop was gone, but the silver had taken over its job. Check all the defenders again just before a capture.',
            },
            {
              kind: 'deviation',
              moves: '2h2d 3e2d',
              punishNote: '桂だけを見ると、２四の歩を取れそうです。３五の銀は斜め後ろにも進めるので、２四に出た飛車を取れます。',
              punishNoteEn: 'The knight cannot reach 2d, but the silver on 3e can step diagonally backward and take the rook.',
              notes: {
                0: '▲２四飛。３三の桂は２四の歩を守っていませんが、銀の利きを見落としました。',
                1: '△同銀。銀が３五から引いて飛車を取りました。',
              },
              notesEn: { 0: '▲2四飛 gets past the knight but overlooks the silver.', 1: '△同銀 steps back from 3e and takes the rook.' },
              comment: '角の代わりに３三へ来た桂だけでなく、さっき４四から動いた銀にも注目です。',
              commentEn: 'Look beyond the knight that replaced the bishop. The silver that moved off 4d is the defender now.',
            },
          ],
        },
        {
          kind: 'deviation',
          moves: '2h2d 3c2d',
          punishNote: '後手が銀で取り返したので、角は３三に残っています。２四の歩を取ると、飛車を取られます。',
          punishNoteEn: 'Gote recaptured with the silver. The bishop is still on 3c, so taking the pawn costs the rook.',
          notes: { 0: '▲２四飛と歩を取りましたが、３三の角が２四を守っています。', 1: '△同角。歩を渡すだけで、後手は飛車を手に入れました。' },
          notesEn: { 0: '▲2四飛 takes the pawn on a square the bishop still guards.', 1: '△同角 wins the rook for a pawn.' },
          comment: '４四で取り返した駒を思い出しましょう。銀で取ったときは、２四に角が利いたままです。',
          commentEn: 'Before taking on 2d, check what moved to 4d. The silver moved, so the bishop still covers 2d.',
        },
      ],
    },
    {
      kind: 'alt',
      slip: true,
      moves: '3c4d 8h4d 4c4d 2h2d',
      notes: {
        0: '△同角は２四の歩から守りを外す手です。銀で取れば、角を３三に残せました。',
        1: '▲同角と交換します。２四を守っていた角を盤上から消すのが狙いです。',
        2: '△同銀。４四の銀は２四まで届きません。',
        3: '▲２四飛で歩を取り、２一の桂にも当てます。先に２筋を突いておいたので、交換後すぐに飛車が働きました。',
      },
      notesEn: {
        0: '△同角 leaves the pawn on 2d unprotected. Taking with the silver would have kept the bishop on 3c.',
        1: '▲同角 trades off the bishop that was guarding 2d.',
        2: '△同銀 takes back. The silver on 4d cannot reach 2d.',
        3: '▲2四飛 takes the pawn and attacks the knight on 2a. The earlier push lets the rook join in right after the trade.',
      },
      asks: { 3: '角交換で、飛車の前を見張る駒がいなくなりました。先に突いておいた歩の効果を生かしてください。' },
      asksEn: { 3: 'The bishop is gone. How can Sente make use of the earlier pawn trade?' },
      comment: '角を交換して、２四を守る駒を消しました。先に歩を突いておいたので、飛車がすぐ前へ出られました。次は２一の桂と、２筋の成り込みが狙いです。',
      commentEn:
        'The bishop trade removed the guard of 2d. Because the pawn push came first, the rook moved up at once. Next, Sente aims at the knight on 2a and at promoting on the second file.',
    },
  ],
}
