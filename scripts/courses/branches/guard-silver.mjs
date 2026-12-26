const quickTake = {
  kind: 'alt',
  slip: [0, 2],
  moves: '2h2d B*3c 2d2h 3c8h+',
  notes: {
    0: '▲同飛とすぐに取り返すと、飛車も８八の銀も守りがありません。',
    1: '△３三角打。２四の飛車へは斜めに一マス、８八の銀へはもう一方の斜めに五マスです。二つの道が３三で交わります。',
    2: '▲２八飛と引くだけでは銀を失います。▲２一飛成なら、銀を取られても桂を取りながら龍を作れました。',
    3: '△８八角成。６八の玉は一マス遠く、馬を取り返せません。',
  },
  notesEn: {
    0: '▲同飛 takes back too soon. Both the rook and the silver on 8h are undefended.',
    1: '△3三角打 attacks the rook one step away on 2d and the silver five steps away on 8h. The two diagonals meet on 3c.',
    2: '▲2八飛 retreats and leaves the silver behind. With ▲2一飛成, Sente could at least take a knight and make a dragon in return.',
    3: '△8八角成 takes the silver. The king on 6h is one step too far away to take the horse.',
  },
  asks: {
    1: '先手の飛車と銀に守りがありません。離れた二枚を同時に狙えるマスはどこですか？',
    3: '飛車は逃げました。もう一つの標的はどうなっていますか？',
  },
  asksEn: {
    1: 'Sente left a rook and a silver unguarded. Which square lets you attack both at once?',
    3: 'The rook got away. What about the other target?',
  },
  comment: '歩を取り返す前に▲７八玉と寄っていれば、玉が８八の銀を守っていました。玉が一歩近ければ、結果が変わります。',
  commentEn: 'Look at the king on 6h. One step to 7h before the rook came out would have protected the silver on 8h.',
}

const longDiagonal = {
  kind: 'main',
  moves: 'B*7d B*5f 7d5f 5g5f',
  notes: {
    0: '△７四角打。７三の歩に守られた場所から、４六の歩が成る４七に利かせます。',
    1: '▲５六角打。４七への道をふさぎ、７四の角に当てています。５七の歩がこの角を守ります。',
    2: '△同角。５六で相手の角を取ります。先手の歩が出てくるので、角の交換です。',
    3: '▲同歩。５七が空き、双方の持ち駒にまた角が一枚ずつあります。',
  },
  notesEn: {
    0: '△7四角打 gets protection from the pawn on 7c and covers 4g, where Gote’s pawn could promote.',
    1: '▲5六角打 cuts the line to 4g and attacks the bishop on 7d. Sente’s pawn on 5g protects this bishop.',
    2: '△同角 takes on 5f. The pawn can take back, so this trades the bishops.',
    3: '▲同歩 leaves 5g empty. Both players have a bishop in hand again.',
  },
  asks: {
    0: '先手玉が銀を守っています。４六の歩が成る場所を支えながら、先手の桂にも当ててください。',
    2: '道をふさがれました。相手の歩を一歩前に引き出すには、どうしますか？',
  },
  asksEn: {
    0: 'The king protects the silver now. Support the push to 4g and attack a knight at the same time.',
    2: 'The line is blocked. How can you draw Sente’s pawn a step forward?',
  },
  comment: '銀の両取りがなくなっても、４七を狙うと先手は受けに角を使いました。次に角を打つときは、歩が動いて空いた５七にも注目です。',
  commentEn: 'The silver was safe, so Gote aimed at 4g instead. Sente used a bishop to defend and left a new gap on 5g.',
}

const shortDiagonal = {
  kind: 'alt',
  moves: 'B*3h B*5f',
  notes: {
    0: '△３八角打でも４七を斜めから支えます。こちらは２九の桂にも当たります。',
    1: '▲５六角打は３八の角を狙います。先手は５七の歩で取り返せる場所に打ちました。',
  },
  notesEn: {
    0: '△3八角打 also covers 4g. From here the bishop attacks the knight on 2i as well.',
    1: '▲5六角打 attacks the bishop on 3h from a square Sente’s pawn on 5g protects.',
  },
  branches: [
    {
      kind: 'main',
      moves: '3h5f+ 5g5f',
      notes: {
        0: '△同角成。３八から出る手なので、５六でも成れます。',
        1: '▲同歩。馬を取り返して、先手も角を手にしました。',
      },
      notesEn: {
        0: '△同角成 can promote on 5f because the bishop started on 3h, inside Sente’s camp.',
        1: '▲同歩 takes the horse. It goes into Sente’s hand as a bishop.',
      },
      comment: '７四と３八。どちらからも４七に利きます。５六で角を交換し、またおたがいに角を持ちました。',
      commentEn: 'Both 7d and 3h reach 4g. The trade on 5f puts a bishop back in each hand.',
    },
    {
      kind: 'alt',
      moves: '3h5f 5g5f',
      notes: {
        0: '△同角不成。先手の歩がすぐに取り返せるので、成らずに取っても同じ局面に戻ります。',
        1: '▲同歩。先手の持ち駒に角が加わりました。',
      },
      notesEn: {
        0: '△同角不成 takes without promoting. The pawn can take back at once.',
        1: '▲同歩 puts the bishop in Sente’s hand.',
      },
      comment: '先手の歩が取り返した後の盤面も持ち駒も、角を成ったときと同じです。',
      commentEn: 'Once the pawn takes back, the board and both hands look exactly as they would after promotion.',
    },
  ],
}

const defendedSilver = {
  kind: 'deviation',
  slip: [2],
  moves: 'B*3c 2d2h 3c8h+ 7h8h',
  punishNote: '３三に角を打てば飛車を追えます。でも今は７八の玉が８八の銀を守っています。飛車が逃げても、銀をただでは取れません。',
  punishNoteEn: 'A bishop on 3c can chase the rook, but the king on 7h guards the silver. Once the rook leaves, taking that silver costs a bishop.',
  notes: {
    0: '△３三角打。飛車と銀の両方を狙いましたが、先手玉が銀のすぐ隣にいます。',
    1: '▲２八飛。飛車を逃がせば、８八は玉に任せられます。',
    2: 'ここで△８八角成と取るのが二つ目の失敗です。銀と引き換えに馬を渡すことになります。',
    3: '▲同玉。７八に寄っていたので、玉で馬を取れました。',
  },
  notesEn: {
    0: '△3三角打 attacks both pieces, but the king is right next to the silver.',
    1: '▲2八飛 gets the rook away. The king can look after 8h.',
    2: '△8八角成 makes a second mistake. Gote takes the silver but gives up the horse.',
    3: '▲同玉 takes the horse in one step from 7h.',
  },
  comment: '飛車と銀の位置は同じでも、玉が６八か７八かで、角を打った後の結果が変わります。',
  commentEn: 'The rook and silver were on the same squares in both lines. Moving the king from 6h to 7h made the recapture possible.',
}

const chaseBishop = {
  kind: 'alt',
  moves: 'B*6e 8i7g',
  notes: {
    0: '△６五角打でも４七と２九に利きます。ただし、ここは桂に追われる場所です。',
    1: '▲７七桂。銀を動かさずに、６五の角を追います。',
  },
  notesEn: {
    0: '△6五角打 also reaches 4g and 2i, but a knight can chase the bishop here.',
    1: '▲7七桂 attacks the bishop on 6e without moving the silver on 8h.',
  },
  branches: [
    {
      kind: 'main',
      moves: '6e7d',
      notes: { 0: '△７四角と引きます。７三の歩に守られながら、４七にも利いています。' },
      notesEn: { 0: '△7四角 retreats under the protection of the pawn on 7c and still covers 4g.' },
      comment: '桂を跳ねさせてから角を引きました。７七に桂がいる間、８八の銀は７七へ出られません。',
      commentEn: 'The knight chased the bishop, but now it occupies 7g. The silver on 8h cannot come out that way.',
    },
    {
      kind: 'alt',
      moves: '6e3h+',
      notes: { 0: '△３八角成。４七を通り過ぎ、先手陣で馬を作りました。' },
      notesEn: { 0: '△3八角成 passes through 4g and promotes in Sente’s camp.' },
      comment: '馬になっても斜めの利きは残ります。３八から４七の歩の成り込みを支えます。',
      commentEn: 'The horse still moves like a bishop on diagonals. From 3h it supports the push to 4g.',
    },
  ],
}

const pawnTakes = {
  kind: 'deviation',
  moves: 'B*5f 5g5f',
  punishNote: '５六から４七に利きますが、先手の５七の歩がすぐ取れる場所です。',
  punishNoteEn: 'The bishop reaches 4g from 5f, but Sente’s pawn on 5g can take it immediately.',
  notes: {
    0: '△５六角打。４七に利かせようとして、歩の前に打ってしまいました。',
    1: '▲同歩。５七の歩が角を取りました。',
  },
  notesEn: {
    0: '△5六角打 puts the bishop right in front of a pawn.',
    1: '▲同歩 takes the bishop with the pawn from 5g.',
  },
  comment: '同じ斜めの道でも、７四なら後手の歩が守り、５六なら先手の歩に取られます。',
  commentEn: 'On the same diagonal, Gote’s pawn guards 7d and Sente’s pawn attacks 5f.',
}

const moveKnight = {
  kind: 'alt',
  moves: '2a3c 2h2d B*3h P*4d 4b4d',
  notes: {
    0: '△３三桂と跳ねて、桂を飛車の通り道から外します。桂は２五と４五を狙いますが、２四には利きません。',
    1: '▲２四飛。歩を取り返しましたが、２一に桂はもういません。',
    2: '△３八角打。４七に利かせて、２九の桂にも当てます。',
    3: '▲４四歩打。飛車と４六の歩の間に、先手が歩を打ちました。',
    4: '△同飛。歩を取って、４六の歩をまた後ろから支えます。',
  },
  notesEn: {
    0: '△3三桂 takes the knight out of the rook’s path. The knight attacks 2e and 4e, skipping over 2d.',
    1: '▲2四飛 takes the pawn back. There is no knight left to take on 2a.',
    2: '△3八角打 supports the push to 4g and attacks the knight on 2i.',
    3: '▲4四歩打 puts a pawn between the rook and the pawn on 4f.',
    4: '△同飛 takes the pawn. The rook once again protects the pawn on 4f.',
  },
  asks: {
    2: '飛車の支えにもう一枚加えて、４六の歩を成りたいところです。先手陣に打って、桂も狙えますか？',
    4: '間に歩を打たれました。４六の歩を守り直すには、どうしますか？',
  },
  asksEn: {
    2: 'The rook supports the pawn on 4f. Drop a piece in Sente’s camp that helps it promote and attacks a knight.',
    4: 'A pawn blocks the file. How can you protect the pawn on 4f again?',
  },
  comment: '４四の歩には守りがありませんでした。飛車の道をふさがれたら、間に入った駒を取れるか確かめましょう。',
  commentEn: 'Nothing guarded the pawn on 4d. When a piece blocks your rook, check whether the rook can simply take it.',
}

const guardKnight = {
  kind: 'main',
  moves: '3a3b 2h2d',
  notes: {
    0: '△３二銀。２三と２一の両方に利きます。飛車の成り込みに備えながら、桂も守りました。',
    1: '▲２四飛。今度は８八の銀を玉が、２一の桂を銀が守っています。',
  },
  notesEn: {
    0: '△3二銀 guards both 2c and 2a. The silver covers a promotion square and protects the knight.',
    1: '▲2四飛 takes back. Sente’s king now guards the silver on 8h, and Gote’s silver guards the knight on 2a.',
  },
  asks: {
    0: '次に先手が飛車で歩を取ると、奥の桂に当たります。今のうちに桂を助けてください。',
  },
  asksEn: {
    0: 'When the rook takes the pawn, it will attack a knight further up the file. How can you save the knight now?',
  },
  branches: [longDiagonal, shortDiagonal, chaseBishop, defendedSilver, pawnTakes],
}

export default {
  kind: 'alt',
  moves: '2e2d 2c2d',
  notes: {
    0: '▲２四歩。角がいなくなった２筋で、先手が歩をぶつけてきました。',
    1: '△同歩と取りました。先手が飛車で取り返す前に、８八の銀を守る駒があるか見てみましょう。',
  },
  notesEn: {
    0: '▲2四歩 offers a trade on the file Gote’s bishop just left.',
    1: '△同歩 accepts. Before the rook takes back, look across the board. What protects the silver on 8h?',
  },
  asks: {
    1: '角がいなくなった２筋です。どんな応じ方なら、先手の飛車が前へ出たときに反撃できますか？',
  },
  asksEn: {
    1: 'Gote’s bishop has left this file. How can you invite Sente’s rook forward to set up a counterattack?',
  },
  branches: [
    {
      kind: 'main',
      moves: '6h7h',
      notes: { 0: '▲７八玉。先に８八の銀を守りました。あとで飛車が前へ出ても、角の両取りで銀を失わずにすみます。' },
      notesEn: { 0: '▲7八玉 protects the silver on 8h first. When the rook comes out, a bishop fork can no longer win the silver for free.' },
      branches: [guardKnight, moveKnight],
    },
    quickTake,
  ],
}
