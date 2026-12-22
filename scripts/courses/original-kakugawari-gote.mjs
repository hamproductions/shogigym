export default {
  id: 'kakugawari--gote',
  title: '後手の角換わり：角の持ち駒と中央の守り',
  titleEn: 'Gote Bishop Exchange: Bishops in Hand and Central Defenders',
  myStrategy: 'kakugawari',
  opponentStrategy: 'kakugawari',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '通常の角換わりで後手が銀４四・６三、桂７三、玉４二を配置する標準的な構想から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '後手玉４二、金３二・５二、銀４四・６三、桂７三。先手は腰掛け銀５六と桂３七を用意する。双方に角の持ち駒があるため、中央の利きと角打ちの升を確かめる。',
  goalLabel: '後手の二枚の銀と桂を確認する',
  ideas: [
    {
      ja: '相手の銀と桂が同じ升に利いたら、次はそこへ歩を突いてきます。銀で取ると桂に取り返されて大損なので、先に銀の引き場所を用意しておきます。',
      en: 'When the opponent’s silver and knight cover the same square, a pawn push there comes next. Have a retreat ready for your silver, because if it takes that pawn the knight takes back and you lose a silver for a pawn.',
    },
    {
      ja: '角を交換したら、相手の飛車先に近い銀を三段目へ上げます。もう角では受けられないので、この銀がいないと歩交換から飛車に攻め込まれます。',
      en: 'After the bishops are traded, bring the silver near the enemy rook’s file up to your third rank. The bishop can no longer help there, and without this silver a pawn trade lets the rook in.',
    },
    {
      ja: '桂を跳ねたあと、前へ出た銀に守りがなければ、戦う前に金を寄せてつなぎます。角を持った相手は、浮いた駒を二つ同時に狙える瞬間を待っています。',
      en: 'When your knight has jumped and an advanced silver has no protection, connect it with a gold before the fight. An opponent with a bishop in hand is waiting for the moment two loose pieces can be hit together.',
    },
  ],
  goalSfen: 'l6nl/1r2gkg2/p1ns1p1pp/2pppsp2/1p5P1/2PPSPP2/PPS1P1N1P/2GKG2R1/LN6L b Bb 1',
  rootComment:
    '後手から角を交換し、相手の攻めの形を見ながら中央に銀と桂を集める戦い方です。角はなくなったのではなく持ち駒なので、駒を動かしたあとに空いた升へ打たれないかを毎回確かめます。先手が銀を５六、桂を３七に構えたら、歩のぶつかる場所に注意してください。',
  rootCommentEn:
    'Gote starts the bishop trade, then gathers silvers and a knight in the center while watching Sente’s setup. The bishops are in hand, not gone, so check after each move whether it left a square for a drop. Once Sente has a silver on 5f and a knight on 3g, be careful where pawns meet.',
  line: {
    moves:
      '2g2f 8c8d 7g7f 4a3b 2f2e 8d8e 8h7g 3c3d 7i8h 2b7g+ 8h7g 3a2b 6i7h 2b3c 3i4h 7a6b 4g4f 6c6d 4h4g 6b6c 3g3f 5c5d 5i6h 5a4b 6g6f 3c4d 4g5f 7c7d 4i5h 8a7c 2i3g 6a5b',
    notes: {
      3: '△３二金で２三を守ります。歩交換のあとに飛車が成り込むのを防ぐ、相居飛車の基本の受けです。',
      5: '△８五歩と伸ばし、先手に▲７七角と受けさせます。角が７七にいれば、後手から交換しやすくなります。',
      7: '△３四歩で角道を開き、７七の角と向かい合わせます。',
      8: '▲８八銀は、７七で角を交換されたときに銀で取り返すための準備です。',
      9: '△７七角成と自分から交換します。王手なので先手はすぐ取り返し、角換わりの駒組みに入ります。',
      11: '△２二銀は、角のいた場所を埋めて３三へ上がる準備です。',
      13: '△３三銀で２四を守り、飛車先の歩交換を防ぎます。角がいない分、この銀が右側の守りの中心です。',
      17: '△６四歩で６三を空け、もう一枚の銀が中央へ出る道を作ります。',
      19: '△６三銀は５四へ出る準備で、中央の歩も支えます。先手の銀が５六へ来ても対抗できます。',
      21: '△５四歩で中央の歩を伸ばし、先手の銀が５五へ出るのを防ぎます。',
      23: '△４二玉と戦場の８筋から離れ、金に近づきます。',
      25: '△４四銀で中央の５五を守り、３筋にも利かせます。その代わり、４筋の歩を突かれると当たりになる位置です。',
      26: '▲５六銀は腰掛け銀と呼ばれる形です。４五や６五での歩のぶつかりを後ろから支えます。',
      27: '△７四歩で７三を空け、桂が跳ねる場所を作ります。',
      29: '△７三桂で６五に利かせます。桂が跳ねると下段が空くので、角の打ち込みには注意が必要です。',
      30: '▲３七桂も４五へ利かせる手です。これで先手は４筋から仕掛けられます。',
      31: '△５二金で６三の銀と４二の玉を同時に支えます。中央が開いたときに、浮いた駒を残さない準備です。',
    },
    notesEn: {
      3: '△3二金 guards 2c. This basic defense stops the rook from breaking in after a pawn trade.',
      5: '△8五歩 makes Sente defend with ▲7七角. A bishop on 7g is easy for Gote to trade off.',
      7: '△3四歩 opens the diagonal so Gote’s bishop faces the one on 7g.',
      8: '▲8八銀 prepares to recapture on 7g with the silver.',
      9: '△7七角成 makes the trade from Gote’s side. It is check, so Sente recaptures at once and the Bishop Exchange opening begins.',
      11: '△2二銀 fills the bishop’s old square and prepares 3c.',
      13: '△3三銀 guards 2d and prevents the trade. Without a bishop, this silver leads the defense on that side.',
      17: '△6四歩 opens 6c so the other silver can reach the center.',
      19: '△6三銀 can step to 5d and supports the central pawns. It is ready for Sente’s silver on 5f.',
      21: '△5四歩 keeps Sente’s silver from stepping to 5e.',
      23: '△4二玉 moves beside the gold and away from the eighth file.',
      25: '△4四銀 covers 5e and the third file. In exchange, a pawn push on the fourth file would attack it.',
      26: '▲5六銀 is the reclining silver. It backs up contact on 4e or 6e.',
      27: '△7四歩 frees 7c for the knight.',
      29: '△7三桂 covers 6e. The jump also loosens Gote’s back ranks, so stay alert to bishop drops.',
      30: '▲3七桂 covers 4e in the same way, which makes a push on the fourth file possible.',
      31: '△5二金 supports the silver on 6c and stands beside the king on 4b, so nothing is loose if the center opens.',
    },
    asks: {
      3: '先手の飛車先の歩が伸びてきています。２三を守れる位置に、玉の近くの駒を置いてください。',
      9: '角が向かい合っています。お互いに角を持ち駒にする将棋へ、こちらから進めてください。',
      13: '飛車先の２四で歩を交換されたくありません。角のいなくなった右側に、守りの要を据えてください。',
      19: 'もう一枚の銀がまだ下にいます。先手が中央へ銀を出してくる前に、中央へ一歩で出られる位置まで進めてください。',
      29: '先手の銀に見合う攻め駒がもう一枚欲しいところです。６五での戦いに参加できる駒を増やしてください。',
      31: '攻めの駒はそろいました。６三の銀と玉のどちらにも利く場所へ、残っている守り駒を寄せてください。',
    },
    asksEn: {
      3: 'Sente’s rook pawn is coming down the file. Place a piece from beside your king where it guards 2c.',
      9: 'The bishops face each other. Take the game into an opening where both sides hold a bishop in hand.',
      13: 'You do not want Sente trading pawns on 2d. With the bishop gone, set up the key defender on that side.',
      19: 'Your other silver is still far back. Before Sente’s silver reaches the center, bring yours to where it can step up to meet it.',
      29: 'You need another active piece to match Sente’s silver. Add one that can join a fight on 6e.',
      31: 'The attackers are in place. Bring your remaining defender to a square that supports both the silver on 6c and the king.',
    },
    comment:
      '後手銀４四・６三、桂７三、金３二・５二と玉４二を確認します。角は双方の持ち駒です。先手銀５六の位置だけで腰掛け銀への受けが完了したとは考えず、６五などの接触先を読みます。',
    commentEn:
      'Locate Gote’s silvers on 4d and 6c, knight on 7c, golds on 3b and 5b and king on 4b. Both sides hold a bishop. Sente’s reclining silver on 5f does not make development a finished defense; examine contact squares such as 6e.',
    branches: [
      {
        kind: 'alt',
        moves: '4f4e',
        notes: {
          0: '▲４五歩は４四の銀に当たっています。歩を取れるように見えますが、４五には桂と銀が利いています。',
        },
        notesEn: {
          0: '▲4五歩 attacks the silver on 4d. The pawn looks free, but a knight and a silver both cover 4e.',
        },
        comment: '先手が桂３七の守る４五へ歩を進めました。銀で取る前に、その桂の取り返しを確認します。',
        commentEn: 'Sente advances the pawn to 4e, guarded by knight 3g. Before capturing with the silver, inspect the knight’s recapture.',
        branches: [
          {
            kind: 'deviation',
            moves: '4d4e 3g4e',
            comment:
              '△同銀は▲同桂で銀を失います。先手は角と銀、後手は角と歩を持ち、先手桂が４五に残りました。歩を取った一手で計算を終えず、相手の取り返しまで数えます。',
            commentEn:
              '△同銀 loses the silver to ▲同桂. Sente holds a bishop and silver; Gote holds a bishop and pawn, with Sente’s knight on 4e. Count the opponent’s recapture rather than stopping at the initial pawn capture.',
          },
        ],
      },
    ],
  },
}
