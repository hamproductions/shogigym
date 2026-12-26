export default {
  kind: 'alt',
  moves: '3g3f 7c7d',
  notes: {
    0: '▲３六歩。桂の跳ねる場所を先に作ってもよい場面です。ただし、１五から５九の玉まで斜めの道が開きました。',
    1: '△７四歩。後手も桂を使う準備をしました。手には、いつでも打てる角があります。',
  },
  notesEn: {
    0: '▲3六歩 may come first, making room for the knight. But it opens a diagonal from 1e all the way to the king on 5i.',
    1: '△7四歩 prepares Gote’s knight. Gote also has a bishop in hand that can be dropped at any time.',
  },
  branches: [
    {
      kind: 'main',
      moves: '5i6h',
      notes: {
        0: '▲６八玉。開いた道の上から、まず玉をどけます。これで角を１五に打たれても王手になりません。',
      },
      notesEn: {
        0: '▲6八玉 steps off the open diagonal, so a bishop on 1e is no longer check.',
      },
      asks: {
        0: '歩が動いて、斜めの道が一本通りました。その先にいる大事な駒を、道の上からどけてください。',
      },
      asksEn: {
        0: 'Your pawn move opened a diagonal. Take the important piece at its end off that line.',
      },
      comment: 'この後は▲７八金、▲６六歩と進めれば、本線と同じ形になります。玉を動かすのは、飛車を前へ出す前です。',
      commentEn: 'With ▲7八金 and ▲6六歩 next, Sente reaches the same setup as the main line. The king moves before the rook goes forward.',
    },
    {
      kind: 'deviation',
      slip: [2],
      moves: '2e2d 2c2d 2h2d B*1e 5i6h 1e2d',
      punishNote: '玉が５九にいるまま飛車を前へ出すと、△１五角と打たれます。王手と飛車取りが同時なので、飛車は助かりません。',
      punishNoteEn:
        'If the rook goes forward while the king is still on 5i, △1五角 checks the king and attacks the rook at the same time. The rook cannot be saved.',
      notes: {
        1: '△同歩。飛車で取り返したとき、玉と飛車を同時に狙う角打ちがあります。',
        2: '▲同飛。飛車が２四へ出た瞬間、１五から飛車と玉の両方に斜めの道が通りました。',
        3: '△１五角。片方の斜めは５九の玉へ王手、もう片方は２四の飛車に当たっています。',
        4: '▲６八玉。王手は必ず受けるので、飛車を逃がす時間がありません。',
        5: '△２四角。飛車をただで取られました。',
      },
      notesEn: {
        1: '△同歩 takes on 2d. If the rook takes back, a bishop drop can fork the rook and king.',
        2: '▲同飛. With the rook on 2d, one bishop on 1e can now see both the rook and the king.',
        3: '△1五角 checks the king on 5i along one diagonal and attacks the rook on 2d along the other.',
        4: '▲6八玉. A check must be answered, so there is no time to save the rook.',
        5: '△2四角 takes the rook for nothing.',
      },
      comment: '同じ歩の交換でも、玉が６八にいれば王手になりません。飛車を出す前に、玉へ続く斜めの道を見てください。',
      commentEn: 'The same pawn trade is fine once the king stands on 6h. Before the rook goes forward, look at the diagonals leading to your king.',
    },
  ],
}
