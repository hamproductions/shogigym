export default {
  id: 'shikenbisha-vs-hidarimino--2',
  title: '四間飛車対左美濃：８筋を銀で守り飛車を出す',
  titleEn: 'Fourth-File Rook vs Left Mino: Guard the Eighth File',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'hidarimino',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '四間飛車と左美濃の基本形をもとに、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。８筋の受けと６筋の歩交換はエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '後手は２二玉・３二銀・４一金・５二金の左美濃を作る。先手は６八飛と２八玉を置き、８六の歩を８七銀で支える。６筋では歩を交換して６四飛へ出るが、後手の角と銀はまだ盤上にある。',
  goalLabel: '８六を守り、６四へ飛車を出す',
  ideas: [
    {
      ja: '角だけで守っている筋があったら、攻めを始める前に銀を一枚足します。角は交換や攻めでいなくなる駒なので、頼り切ると後で穴になります。',
      en: 'When your bishop is the only guard of a file, add a silver before you start anything. A bishop tends to leave by trade or attack, and whatever it guarded alone becomes a hole.',
    },
    {
      ja: '角道を止められても、飛車の筋が生きていれば、その歩をさらに突いてぶつけます。取らせて取り返すだけで、飛車が一手で前線に出られます。',
      en: 'When your bishop is blocked but the rook’s file is alive, keep pushing that pawn until it makes contact. Let them take, recapture, and the rook reaches the front in a single move.',
    },
    {
      ja: '飛車が敵陣の近くまで出たら、相手は次に銀を近づけて追ってきます。歩を取って喜ぶ前に、一番近い銀の動ける升と飛車の帰り道を見ておきます。',
      en: 'When your rook reaches the edge of their camp, they will bring a silver closer to chase it. Before grabbing more pawns, check where the nearest silver can step and how your rook gets home.',
    },
  ],
  goalSfen: 'ln3g1nl/1r1sg1sk1/p3p1bpp/2pR1pp2/9/1PP6/PSB1PPPPP/4G1SK1/LN1G3NL w 2Pp 1',
  rootComment:
    '左美濃の後手が８筋の歩をぶつけてきたときに、先手が銀で８筋を守り、反対に６筋で飛車を使う指し方です。８筋を銀と角の二枚で支えておけば、後手の飛車は歩を取りに来られません。守りが足りたら、６筋の歩を交換して飛車を前へ出します。',
  rootCommentEn:
    'Gote, castled in a Left Mino, attacks on the eighth file. Sente guards that file with a silver and uses the rook on the sixth. Once both the silver and bishop cover 8f, Gote’s rook cannot safely take the pawn there. When the defense is sufficient, trade the sixth-file pawn and bring Sente’s rook forward.',
  line: {
    moves: '7g7f 3c3d 6g6f 8c8d 7i7h 8d8e 8h7g 2b3c 2h6h 5a4b 5i4h 4b3b 4h3h 3b2b 3h2h 6a5b 3i3h 3a3b 4i5h 8e8f 8g8f 7c7d 7h8g 7a6b 6f6e 4c4d 6e6d 6c6d 6h6d',
    asks: {
      6: '後手が次に８筋で歩をぶつけても困らないよう、先に利きを足す手はどれですか？',
      20: '歩でも角でも取り返せます。角を７七に残すにはどちらで取りますか？',
      22: 'いずれ角を攻めに使うと、８六の歩の守りが足りなくなります。銀で先に支える手はどれですか？',
      24: '８筋の守りは足りました。角道と飛車の前を同時に広げる手はどれですか？',
      26: '角道は止められましたが、飛車の筋はまだ使えます。歩を交換して飛車を前へ出すには、どう進めますか？',
      28: '飛車の前が開きました。歩を取り返しながら、飛車を働かせてください。',
    },
    asksEn: {
      6: 'Which move adds protection now, so that a pawn contact on the eighth file will not hurt?',
      20: 'A pawn or the bishop can recapture. Which one lets the bishop stay on 7g?',
      22: 'When the bishop joins the attack, the pawn on 8f will lack protection. How can the silver support it in advance?',
      24: 'The eighth file is secure. Which move opens the bishop’s line and makes room for the rook at the same time?',
      26: 'The bishop is blocked, but the rook’s file is still useful. How do you force a pawn trade to bring the rook forward?',
      28: 'The file in front of your rook is open. Regain the pawn and activate the rook.',
    },
    notes: {
      2: '▲６六歩で角交換を避けます。この歩が後の反撃の主役になります。',
      4: '▲７八銀は中央だけでなく、８七へ上がって８筋を守ることもできる位置です。',
      6: '▲７七角で８六に利かせます。',
      7: '△３三角は、玉を２二へ入れるための場所作りです。',
      8: '▲６八飛で６筋の歩を後ろから支えます。',
      13: '△２二玉で、左美濃の玉の位置に入りました。',
      16: '▲３八銀で玉の横を固め、左側で戦う準備をします。',
      18: '▲５八金で美濃囲いの完成です。飛車を交換しても、横からの攻めに耐えやすくなりました。',
      19: '△８六歩は、８筋で歩を交換して飛車を通そうとする手です。',
      20: '▲同歩で角は７七に残ります。△同飛なら▲同角と飛車を取れます。',
      22: '▲８七銀で８六の歩を守ります。角が別の仕事に出ても、８筋は銀だけで支えられます。',
      24: '▲６五歩で３三の角に当て、飛車の前の歩も一つ進みました。',
      25: '△４四歩は角交換を避け、斜線を止める手です。',
      26: '▲６四歩と捨てるように突きます。△同歩なら▲同飛で、一手で飛車が前線に出られます。',
      27: '△同歩と取り、６八の飛車から６四まで道が通りました。',
      28: '▲同飛で歩を取り返し、７四の歩にも横から当たっています。８筋は８七の銀が守っています。',
    },
    notesEn: {
      2: '▲6六歩 avoids the bishop trade. This pawn will lead the counterattack later.',
      4: 'From 7h the silver can go to the center or step up to 8g to guard the eighth file.',
      6: '▲7七角 adds protection to 8f.',
      7: '△3三角 clears 2b for the king.',
      8: '▲6八飛 backs the sixth-file pawn.',
      13: '△2二玉 reaches the Left Mino king square.',
      16: '▲3八銀 strengthens the king’s side before fighting on the left.',
      18: '▲5八金 completes the Mino, making the king sturdier if the rooks come off.',
      19: '△8六歩 offers a pawn trade to open the file for the rook.',
      20: '▲同歩 keeps the bishop on 7g. If △同飛, then ▲同角 takes the rook.',
      22: '▲8七銀 protects the pawn on 8f. The silver can hold the file even if the bishop leaves for other work.',
      24: '▲6五歩 attacks the bishop on 3c and moves the pawn in front of the rook a step further.',
      25: '△4四歩 blocks the line to avoid a bishop trade.',
      26: '▲6四歩 pushes on as an offer. After △同歩 ▲同飛 the rook reaches the front at once.',
      27: '△同歩 captures, and the path from 6h to 6d is now clear.',
      28: '▲同飛 regains the pawn and attacks the pawn on 7d from the side, while the silver on 8g holds the eighth file.',
    },
    comment:
      '先手は８筋の歩を取り、銀を８七へ置いてから６筋の歩を交換した。後手左美濃の玉・金銀は残る。６四の飛車は角打ちを受けないが、後手の銀６二や飛車８二の次の動きを確認する。',
    commentEn:
      'Sente captured a pawn on the eighth file, put the silver on 8g and then traded on the sixth file. Gote’s Left Mino is intact. Check the next moves of the silver on 6b and rook on 8b, which could challenge the rook on 6d.',
    branches: [
      {
        kind: 'alt',
        moves: '7d7e 7f7e',
        asks: {
          1: '７四にいた歩がぶつかってきました。後手の銀がまだ届かないうちに、どう応じますか？',
        },
        asksEn: {
          1: 'The pawn from 7d has made contact. Gote’s silver cannot reach that point yet. How do you respond?',
        },
        notes: {
          0: '△７五歩は飛車の当たりをかわし、７六の歩を狙う手です。',
          1: '▲同歩で歩を得ました。６二の銀は７五に利いていないので、すぐには取り返されません。',
        },
        notesEn: {
          0: '△7五歩 dodges the rook and strikes at the pawn on 7f.',
          1: '▲同歩 wins a pawn. The silver on 6b does not cover 7e, so there is no immediate recapture.',
        },
        comment: '７筋にも歩の接点が生まれる。後手が銀を７三へ出すなら、取られた歩と８筋の銀の利きを再確認する。',
        commentEn:
          'The seventh file is now a point of contact too. If Gote’s silver comes to 7c, check the captured pawns and the silver’s coverage of the eighth file again.',
      },
      {
        kind: 'deviation',
        moves: '8b8f 8g8f',
        asks: {
          1: '後手の飛車が飛び込んできました。角の持ち場を変えずに取る手はどれですか？',
        },
        asksEn: {
          1: 'Gote’s rook has jumped in. Which capture leaves your bishop where it is?',
        },
        notes: {
          0: '△同飛と歩を取りましたが、８六には銀と角の二枚が利いています。',
          1: '▲同銀で飛車を取りました。先に銀を８七へ上げておいた手が、ここで働いています。',
        },
        notesEn: {
          0: '△同飛 takes the pawn, although both the silver and the bishop cover that square.',
          1: '▲同銀 captures the rook. The earlier silver move to 8g pays off here.',
        },
        punishNote: '８七の銀が８六を守っているので、△８六飛と歩を取ると飛車を取られます。',
        punishNoteEn: 'The silver on 8g guards 8f, so taking that pawn with the rook costs the rook.',
        comment: '後手には飛車を８二に保つ選択もある。ここでは８六同飛を選んだ場合の具体的な取り返しを示す。',
        commentEn: 'Gote could keep the rook on 8b instead. This branch shows the concrete recapture if the rook takes on 8f.',
      },
    ],
  },
}
