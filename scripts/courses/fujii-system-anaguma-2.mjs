export default {
  id: 'fujii-system--anaguma-2',
  title: '藤井システム対穴熊：２五桂の二つの狙い',
  titleEn: 'Fujii System vs Anaguma: Read Both Targets of the 2e Knight',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha-anaguma',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '藤井システムと居飛車穴熊の基本形から、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。右桂と端の応酬はエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は玉を５九に残して６八飛・４七銀・５八金を作り、右桂を３七から２五へ跳ねる。２五桂は後手の３三角と１三歩を見るが、後手が角を４四へかわすと、１三歩を取っても２二銀が桂を取り返す。先手は５六歩で中央を保ち、後手の７四歩にも備える。',
  goalLabel: '２五桂の標的と４四角の応手',
  ideas: [
    {
      ja: '相手の玉が隅に入ったら、次は銀がふたをしに来ます。その銀は端と角のいた升を同時に守るので、桂を跳ねる前から守り駒に数えておきます。',
      en: 'When their king enters the corner, a silver is coming next to close the lid. It will guard both the edge and the bishop’s square, so count it as a defender before your knight jumps.',
    },
    {
      ja: '桂で二つを狙って片方に逃げられたら、残ったほうへ突っ込む前に守りの枚数を見ます。取り返されるなら、桂はそこに置いたまま圧力として使います。',
      en: 'When your knight attacks two things and one escapes, count the guards of the other before jumping in. If they can recapture, leave the knight where it is and let the pressure work.',
    },
    {
      ja: '相手の角が中央へ逃げたら、すぐ追わずに、次の行き先を歩で消します。動ける升が減ってから歩を当てれば、受けに手数を使わせながら前へ出られます。',
      en: 'When their bishop escapes to the center, do not chase it yet; take away its next squares with a pawn. Hit it with another pawn after that, and you gain ground while it looks for a home.',
    },
  ],
  goalSfen: 'lns4nk/1r2g1gsl/p2p1p1pp/2p1pbp2/1p5NP/2PPPPP2/PPB2S1P1/2SRG4/LN1GK3L b - 1',
  rootComment:
    '居玉のまま銀と桂を繰り出し、穴熊の完成と速さを競う藤井システムです。右の桂を２五まで跳ねると、３三の角と１三の歩を同時に狙えます。ただし片方をかわされた後に桂を突っ込むと銀で取られるので、狙いが残るうちは急がず、中央の歩で支えを作ることを覚えてください。',
  rootCommentEn:
    'In this Fujii System line, Sente keeps the king at home and races the Anaguma with silver and knight. A knight on 2e attacks both the bishop on 3c and the pawn on 1c. If Gote sidesteps one threat, rushing the knight in loses it to the silver, so learn to keep the tension and support the attack with central pawns.',
  line: {
    moves:
      '7g7f 3c3d 6g6f 8c8d 7i7h 8d8e 8h7g 2b3c 2h6h 1a1b 3i4h 5a4b 4g4f 4b3b 4h4g 3b2b 4i5h 2b1a 1g1f 3a2b 1f1e 4a3b 3g3f 6a5b 2i3g 5c5d 3g2e 3c4d 5g5f 7c7d',
    asks: {
      6: '飛車先の歩が伸びてきました。居玉のまま戦うので、８筋を破られないようにする手が必要です。どれですか？',
      14: '攻めの土台になる右の銀を、もう一段前へ出す手はどれですか？',
      20: '後手玉は隅に入り、端がその頭上になりました。そこへ圧力をかける手はどれですか？',
      22: '次は桂を使う番です。跳ねるための場所を作ってください。',
      26: '角と端の歩を一度に狙える跳躍があります。どの手ですか？',
      28: '角が中央寄りへ逃げました。桂を急いで突っ込まず、角が５五へ出る手を抑えるにはどうしますか？',
    },
    asksEn: {
      6: 'Gote’s rook pawn has advanced. Your king will stay at home, so the eighth file must hold. Which move helps?',
      14: 'Which move takes your right silver one step further as the base of the attack?',
      20: 'Gote’s king is in the corner, directly behind the edge file. Which move adds pressure there?',
      22: 'Now it is the knight’s turn. Make a square for it to jump to.',
      26: 'One jump attacks the bishop and the edge pawn at the same time. Which move is it?',
      28: 'The bishop has moved toward the center. Instead of rushing the knight in, how do you stop it from using 5e?',
    },
    notes: {
      4: '▲７八銀で７七を支え、角が上がる準備をします。',
      6: '▲７七角で８六を守ります。８筋が落ち着けば、右側の攻めに手を回せます。',
      8: '▲６八飛。玉は動かさず、右の銀と桂を攻めに使う形です。',
      10: '▲４八銀で、囲いより先に攻めの銀を動かします。',
      14: '▲４七銀で右側に厚みを作り、次の桂の跳躍を後ろから支える態勢にします。',
      16: '▲５八金で中央の５七と４七を守り、居玉の弱点を補います。',
      17: '△１一玉と入りました。△２二銀で入口をふさぐまでが、先手の攻めの急ぎどころです。',
      19: '△２二銀で入口がふさがりました。この銀は１三と３三にも利いています。',
      20: '▲１五歩と端の位を取ります。次に桂が２五へ来れば、１三への攻めが厚くなります。',
      22: '▲３六歩で３七を空け、桂の通り道を作りました。',
      24: '▲３七桂で、次の▲２五桂が見えてきました。',
      26: '▲２五桂で３三の角に当て、１三の歩も狙います。後手は一手で両方を守りにくい形です。',
      27: '△４四角とかわし、６六の歩に当てました。２二の銀が残っているので、１三は守られています。',
      28: '▲５六歩で５五に利かせ、角の行き場を減らします。次に▲４五歩と突けば角に当たるので、桂を捨てずに攻めを続けられます。',
      29: '△７四歩は、７筋から反撃する準備です。',
    },
    notesEn: {
      4: '▲7八銀 supports 7g for the bishop.',
      6: '▲7七角 guards 8f. With the eighth file secure, Sente can spend moves on the right.',
      8: '▲6八飛 leaves the king alone and keeps the right silver and knight for attack.',
      10: '▲4八銀 moves the attacking silver before any castling.',
      14: '▲4七銀 builds strength on the right behind the coming knight jump.',
      16: '▲5八金 guards 5g and 4g to cover for the uncastled king.',
      17: '△1一玉 is in the corner. Sente wants to act before the castle around it becomes solid.',
      19: '△2二銀 closes the entrance. The silver also covers 1c and 3c.',
      20: '▲1五歩 gains space on the edge. When the knight reaches 2e, the attack on 1c grows stronger.',
      22: '▲3六歩 clears 3g and opens the knight’s path.',
      24: '▲3七桂 puts ▲2五桂 on the agenda.',
      26: '▲2五桂 hits the bishop on 3c and also aims at the pawn on 1c, which is hard to meet with a single move.',
      27: '△4四角 sidesteps and attacks the pawn on 6f. The silver on 2b still guards 1c.',
      28: '▲5六歩 covers 5e and takes a square from the bishop. ▲4五歩 can hit it next, so the attack continues without giving up the knight.',
      29: '△7四歩 prepares counterplay on the seventh file.',
    },
    comment:
      '２五桂の二つの標的は同時に取れません。後手が角を４四へかわすと１三の歩は残りますが、２二銀の取り返しも残ります。先手は桂を急いで捨てず、５筋と４筋の歩を整え、後手の７筋の進出も見て選びます。',
    commentEn:
      'The knight cannot take both targets at once. After the bishop moves to 4d, the pawn on 1c remains but so does the silver’s recapture. Sente should not rush to give up the knight. Use the central pawns and watch Gote’s advance on the seventh file.',
    branches: [
      {
        kind: 'alt',
        moves: '2e1c+ 2b1c',
        notes: {
          0: '▲１三桂成は歩を取る手ですが、１三には銀、桂、香が利いています。',
          1: '△同銀で成桂を取られ、桂と歩の交換になりました。角に逃げられた後の突進は損になります。',
        },
        notesEn: {
          0: '▲1三桂成 takes a pawn, but the silver, knight and lance all cover 1c.',
          1: '△同銀 captures the promoted knight, so Sente has traded a knight for a pawn. Charging in after the bishop has escaped loses material.',
        },
        comment: '端の歩だけを取る桂の投入は、２二銀の取り返しを許します。角が４四へ逃げた後は桂の使い方を変えます。',
        commentEn: 'Spending the knight just to win the edge pawn allows the silver to recapture. Once the bishop has moved to 4d, use the knight differently.',
      },
      {
        kind: 'alt',
        moves: '4f4e 4d5c',
        notes: {
          0: '▲４五歩で４四の角に当て、もう一度動かします。',
          1: '△５三角と引かれました。角は取れませんが、先手は手番を渡さずに４筋の歩を伸ばせました。',
        },
        notesEn: {
          0: '▲4五歩 attacks the bishop on 4d and makes it move again.',
          1: '△5三角 retreats. The bishop is not won, but Sente has advanced the fourth-file pawn with tempo.',
        },
        comment: '４筋の歩で角を追えても、後手に退路があれば角得は確定しません。桂と歩を両方前に出す前に、玉の位置も見直します。',
        commentEn:
          'The pawn can chase the bishop, but as long as it has a retreat it has not been won. Check the position of Sente’s king before committing both the knight and the pawns.',
      },
    ],
  },
}
