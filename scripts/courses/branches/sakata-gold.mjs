export default {
  kind: 'alt',
  moves: '3i3h 2c2d 2e2d 3c2d 3g3f 6b7b 2i3g',
  notes: {
    0: '▲３八銀と、飛車の隣に上がりました。２七を銀でも守る、いちばん手堅い受けです。',
    1: '△２四歩とぶつけ、まず歩を交換します。',
    2: '▲同歩と取りました。',
    3: '△同金と取り返し、歩を一枚手にしました。',
    4: '▲３六歩と、桂の道を開けました。',
    5: '△７二玉と、玉を戦いから遠ざけます。急いで攻めても破れません。',
    6: '▲３七桂と跳ね、金の前の２五を見張りました。',
  },
  notesEn: {
    0: '▲3八銀 stands beside the rook and guards 2g as well. It is the most solid defense.',
    1: '△2四歩 makes contact and trades a pawn first.',
    2: '▲同歩 takes.',
    3: '△同金 takes back and puts a pawn in hand.',
    4: '▲3六歩 clears the way for the knight.',
    5: '△7二玉 takes the king farther away. Rushing would not break through here.',
    6: '▲3七桂 jumps out and watches 2e, the square in front of the gold.',
  },
  asks: {
    5: '相手の２筋は銀と飛車の二枚で守られています。攻めを急がず、玉を安全にしてください。',
  },
  asksEn: {
    5: 'Silver and rook both guard their second file. Do not rush the attack. Make your king safer.',
  },
  branches: [
    {
      kind: 'main',
      moves: 'P*2e 4g4f 7b8b 6i6h 7a7b',
      notes: {
        0: '△２五歩と、金の前に歩を打ちます。２筋を押さえ、金を飛車の攻めから守ります。',
        1: '▲４六歩と突きました。',
        2: '△８二玉と、囲いの場所へ入ります。',
        3: '▲６八金と、先手も守りを固めます。',
        4: '△７二銀と上がり、片美濃（金一枚と銀一枚の囲い）が完成です。',
      },
      notesEn: {
        0: '△2五歩 is dropped in front of the gold. It holds the second file and shields the gold from the rook.',
        1: '▲4六歩 advances.',
        2: '△8二玉 enters the castle.',
        3: '▲6八金 strengthens Sente’s side too.',
        4: '△7二銀 completes the Half Mino castle, one gold and one silver.',
      },
      asks: {
        0: '金が進むマスは、桂と飛車に見張られています。交換で手に入れた駒で、そのマスを先に押さえてください。',
        4: 'あと一手で囲いが完成します。玉の隣を埋めてください。',
      },
      asksEn: {
        0: 'Knight and rook watch the square in front of your gold. Occupy it first with the piece you won in the trade.',
        4: 'One more move and your castle is complete. Fill the square beside the king.',
      },
      comment: '破れなくても、相手の歩がいた２五に、後手の歩が立ちました。玉の囲いもできて、互角に近い形です。次は左の桂を３三へ跳ね、２五を支えます。',
      commentEn:
        'There was no breakthrough, but a Gote pawn now stands on 2e, where Sente’s pawn used to be. The king is castled and the game is close to even. Next, bring the left knight to 3c to support 2e.',
    },
    {
      kind: 'deviation',
      slip: [2],
      moves: '2d2e 3g2e 2b2e 2h2e',
      notes: {
        0: '△２五金と、見張られているマスへ進みました。',
        1: '▲同桂。金を取った桂を、２八の飛車が守ります。',
        2: '△同飛。桂を取りましたが、飛車同士が向かい合いました。',
        3: '▲同飛と、飛車も取られました。',
      },
      notesEn: {
        0: '△2五金 steps onto a square that is watched.',
        1: '▲同桂 takes the gold. The rook on 2h guards the knight on 2e.',
        2: '△同飛 takes the knight. Now the two rooks face each other, and Sente moves next.',
        3: '▲同飛 takes the rook as well.',
      },
      punishNote: '攻めは金と飛車の二枚、守りも桂と飛車の二枚です。同じ数では破れず、金と飛車を渡して桂しか取れません。',
      punishNoteEn:
        'You attack with gold and rook, and they guard with knight and rook. Equal numbers do not break through: you give gold and rook and get only a knight.',
    },
  ],
}
