export default {
  kind: 'main',
  moves: '7f7d',
  notes: { 0: '△７四飛と引き、飛車どうしをぶつけてきました。３筋の攻めを止めにきた受けですが、もう先手がはっきり優勢です。' },
  notesEn: { 0: '△7四飛 offers a rook trade to slow the attack on the third file, but Sente is already clearly ahead.' },
  branches: [
    {
      kind: 'main',
      moves: '4e3c+ 2b3c 3d7d 7c7d',
      notes: {
        0: '▲３三桂成と、先に角を取ります。飛車は取られても、こちらも相手の飛車を取れます。',
        1: '△同銀と取り返し、飛車に当ててきました。',
        2: '▲７四飛と、飛車を交換します。角と桂の交換で、大きな得をしました。',
        3: '△同歩で、おたがいに飛車を手に持ちました。',
      },
      notesEn: {
        0: '▲3三桂成 takes the bishop first. The rooks can still be traded afterwards.',
        1: '△同銀 takes back and attacks the rook.',
        2: '▲7四飛 trades rooks. Sente has won a bishop for a knight, a big gain.',
        3: '△同歩 takes back. Both sides hold a rook.',
      },
      asks: {
        0: '飛車どうしが向かい合いました。飛車を交換する前に、桂を成って得をしてください。',
        2: 'あなたの飛車が銀に当てられました。横を見てください。',
      },
      asksEn: {
        0: 'The rooks face each other. Before you trade them, win something with your knight and promote it.',
        2: 'The silver attacks your rook. Look sideways.',
      },
      branches: [
        {
          kind: 'main',
          moves: '6h5h P*8f P*2b',
          notes: {
            0: '▲５八玉と、一つ中央へ戻ります。６八のままだと、△７六桂で玉と角を同時に狙われます。',
            1: '△８六歩と、反撃の足場を作りました。',
            2: '▲２二歩と、また桂の前に打ちます。次の▲２一歩成が受けにくい形です。',
          },
          notesEn: {
            0: '▲5八玉 steps back to the center. On 6h, a knight drop on 7f would hit king and bishop at once.',
            1: '△8六歩 prepares a counterattack.',
            2: '▲2二歩 is dropped in front of the knight once more and threatens to promote on 2a.',
          },
          asks: {
            0: '桂を渡しました。それを打たれて、王手と同時に角に当たる所があります。歩を使わずに、中央に近い側で備えてください。',
            2: '前へ出た銀の後ろが空きました。次に桂を取って成れるように、足場を作ってください。',
          },
          asksEn: {
            0: 'You gave away a knight. Dropped in the right place, it would check you and hit your bishop. Avoid that check without spending a pawn, on the side nearer the center.',
            2: 'The silver came forward and left space behind it. Prepare to take the knight and promote on your next move.',
          },
          branches: [
            {
              kind: 'main',
              moves: '3c2b P*2c 2b3c 8h3c+ 2a3c R*2a R*3a 2c2b+ 3a2a 2b3b',
              notes: {
                0: '△同銀と、銀が戻って取りました。',
                1: '▲２三歩と、今度は銀の前に打ちます。歩を続けて使い、守りを休ませません。',
                2: '△３三銀と逃げました。２三の歩が残っています。',
                3: '▲３三角成と、角で銀を取ります。桂が取り返すと、２一が空きます。',
                4: '△同桂と取り返しました。',
                5: '▲２一飛と、空いた所へ打ちます。２三の歩を後ろから応援できます。',
                6: '△３一飛と打って、飛車どうしをぶつけてきました。もう苦しい形ですが、△４五桂と跳ねて攻め合うほうが粘れました。',
                7: '▲２二歩成と、と金（成った歩）を作ります。飛車と金の両方に当たりました。',
                8: '△２一飛と飛車を取りました。',
                9: '▲３二とと金を取ります。と金は２一の飛車にも当たっているので、飛車も取り返せます。',
              },
              notesEn: {
                0: '△同銀 goes back to take the pawn.',
                1: '▲2三歩 now hits the silver. One pawn after another gives the defense no rest.',
                2: '△3三銀 moves away, and the pawn stays on 2c.',
                3: '▲3三角成 takes the silver with the bishop. When the knight takes back, 2a is empty.',
                4: '△同桂 takes back.',
                5: '▲2一飛 lands on the empty square and supports the pawn on 2c from behind.',
                6: '△3一飛 offers another rook trade. Gote is already in trouble, but hitting back with △4五桂 would have held out longer.',
                7: '▲2二歩成 makes a promoted pawn that attacks rook and gold.',
                8: '△2一飛 takes the rook.',
                9: '▲3二と takes the gold. The promoted pawn also attacks the rook on 2a, so Sente can win that back too.',
              },
              asks: {
                1: '銀が戻ってきました。もう一枚だけ歩を渡して、また動かしてください。',
                3: '３三の銀に、まだ一度も動いていない大駒が利いています。交換して、奥を空けてください。',
                5: '桂がいたマスが空きました。前へ出した歩を後ろから支えるように、いちばん強い持ち駒を使ってください。',
                7: '飛車で飛車を取るより、よい手があります。一枚で二つの駒に当ててください。',
              },
              asksEn: {
                1: 'The silver came back. Spend one more pawn to make it move again.',
                3: 'A big piece that has not moved all game aims at the silver on 3c. Trade it off to empty the back rank.',
                5: 'The knight has left its square. Use your strongest piece in hand to support your advanced pawn from behind.',
                7: 'There is something better than taking the rook with your rook. Attack two pieces with one.',
              },
              comment: '金を取り、飛車も取り返せるので、先手がはっきり優勢です。次は２一の飛車を取り、手に入れた金銀で玉を追います。',
              commentEn:
                'Sente has taken a gold and wins the rook back, with a clear advantage. Next, take the rook on 2a and use the captured gold and silver against the king.',
            },
          ],
        },
      ],
    },
    {
      kind: 'deviation',
      slip: [2],
      moves: '3d7d 3c8h+ 7i8h 7c7d',
      notes: {
        0: '▲７四飛と、先に飛車を交換しにいきました。',
        1: '△８八角成。飛車を取る前に、桂に狙われた角で先手の角を取りました。',
        2: '▲同銀。馬を取ると、７四の飛車を逃がす手が間に合いません。',
        3: '△７四歩。歩で飛車を取り、飛車と角を一枚ずつ交換しました。',
      },
      notesEn: {
        0: '▲7四飛 goes for the rook trade first.',
        1: '△8八角成 saves the bishop from the knight by taking Sente’s bishop first.',
        2: '▲同銀 takes the horse, leaving the rook on 7d in front of a pawn.',
        3: '△7四歩 takes the rook. Both players have now traded a rook and a bishop.',
      },
      punishNote: '飛車はまだ交換できましたが、桂で角を取れるのは今だけでした。先に▲３三桂成と角を取ってから、飛車を交換します。',
      punishNoteEn: 'The rooks could be traded later, but the bishop could only be won now. Take it first with ▲3三桂成, then trade rooks.',
    },
  ],
}
