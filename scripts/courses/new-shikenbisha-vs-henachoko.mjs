const rookGuardsKnight = {
  kind: 'deviation',
  moves: '4b2b 2e2d 2c2d P*2c 2b2c 5d3b+',
  punishNote: '桂を守るだけだと、２筋の歩を交換されて飛車を追われます。角に当てながら守れば、先手の角も自由に動けません。',
  punishNoteEn: 'The rook covers the knight, but Sente can chase the rook by trading pawns. Block the diagonal with an attack on the bishop instead.',
  notes: {
    0: '△２二飛で桂は守りましたが、５四の角は自由です。',
    1: '▲２四歩。先手は５四で歩を手に入れています。２筋の自分の歩がなくなれば、そこに歩を打てます。',
    2: '△同歩と取ると、２三が空きます。',
    3: '▲２三歩打。目の前に打たれた歩が飛車を狙います。',
    4: '△同飛。飛車が２一の桂から一つ遠ざかりました。',
    5: '▲３二角成。自由に動けた角が馬になり、飛車と桂の両方に当たっています。',
  },
  notesEn: {
    0: '△2二飛 guards the knight but leaves the bishop on 5d free to move.',
    1: '▲2四歩. Sente already took a pawn on 5d. Once Sente’s own pawn is off the second file, a pawn drop there becomes legal.',
    2: '△同歩 leaves 2c empty.',
    3: '▲2三歩打. The dropped pawn attacks the rook at point-blank range.',
    4: '△同飛 pulls the rook one step farther from the knight.',
    5: '▲3二角成. The bishop Gote left alone becomes a horse, attacking the rook and the knight at once.',
  },
}

const counterFork = {
  kind: 'alt',
  moves: '5b4c 3g4e B*5e 4e3c+ 2a3c 2h2i 5e9i+',
  notes: {
    0: '△４三金。歩を突かずに金でふさぐこともできます。まだ金は６五の角には届きません。',
    1: '▲４五桂で歩を取り、３三の銀を狙います。桂が跳ねた跡に注目です。',
    2: '△５五角打。４六と３七が空いたので飛車を狙えます。反対の斜めの先には９九の香もあります。',
    3: '▲３三桂成。先手は飛車をすぐには逃がさず、先に銀を取ります。',
    4: '△同桂。最初に角打ちで狙われた桂を使います。４三の金は角道をふさいだまま、５五の角は両取りを続けています。',
    5: '▲２九飛。先手は飛車を引いて角の筋を外しました。',
    6: '△９九角成。香を取りながら馬を作ります。３七の桂が動いたことで飛車を狙えたのが出発点です。',
  },
  notesEn: {
    0: '△4三金 blocks straight away. From here the gold cannot yet reach the bishop on 6e.',
    1: '▲4五桂 takes the pawn and attacks the silver on 3c. Notice the square the knight just left.',
    2: '△5五角打 attacks the rook through the empty squares on 4f and 3g. In the other direction the bishop sees the lance on 9i.',
    3: '▲3三桂成 takes the silver before moving the rook.',
    4: '△同桂 uses the knight Sente first aimed at. The gold on 4c still blocks the diagonal and the bishop on 5e keeps its fork.',
    5: '▲2九飛 takes the rook off the bishop’s diagonal.',
    6: '△9九角成 takes the lance and makes a horse. The fork worked because the knight had moved off 3g.',
  },
  asks: { 2: '先手の飛車と左の香を一度に狙える角の打ち場所は？', 4: '角の道をふさぐ駒は動かさず、両取りも残して取り返すには？' },
  asksEn: {
    2: 'Can a bishop drop attack both Sente’s rook and the lance on the far side?',
    4: 'Can you take back without reopening their bishop’s diagonal or giving up your fork?',
  },
}

const blockBishop = {
  moves: 'B*6e',
  notes: { 0: '▲６五角打。５四、４三、３二を通る斜めの先には、２一の桂がいます。' },
  notesEn: { 0: '▲6五角打. Follow the diagonal through 5d, 4c and 3b. At the far end sits Gote’s knight on 2a.' },
  branches: [
    {
      moves: '5c5d 6e5d',
      notes: { 0: '△５四歩で角道を止めます。この歩を取れば、先手の角が後手の金に近づきます。', 1: '▲同角。先手は歩を回収して、もう一度２一の桂を狙います。' },
      notesEn: {
        0: '△5四歩 blocks the diagonal. Taking the pawn will bring Sente’s bishop closer to Gote’s gold.',
        1: '▲同角 wins back the pawn and puts the knight on 2a in danger again.',
      },
      asks: { 0: '持ち駒を使わずに角道を止めます。角を一つ手前に誘う手は？' },
      asksEn: { 0: 'Can you block the diagonal without a drop and tempt the bishop one step closer?' },
      branches: [
        {
          moves: '5b4c',
          notes: { 0: '△４三金。桂への道をふさぎながら角に当てます。金を取って成っても、すぐ後ろの飛車が馬を取れます。' },
          notesEn: {
            0: '△4三金 blocks the line to the knight and attacks the bishop. If the bishop takes the gold and promotes, the rook just behind can take the horse.',
          },
          asks: { 0: '持ち駒は使わず、角を追いながら桂への道をふさげますか？' },
          asksEn: { 0: 'Can you block the line to the knight and attack the bishop without using a piece from hand?' },
        },
        rookGuardsKnight,
      ],
    },
    counterFork,
  ],
}

const testSilver = {
  kind: 'alt',
  moves: '2e2d',
  notes: { 0: '▲２四歩とぶつけます。銀が本当に２四を守れるか、実際の交換で確かめてください。' },
  notesEn: { 0: '▲2四歩 tests the new guard. Watch what happens if the rook tries to come through.' },
  branches: [
    {
      moves: '2c2d 2h2d 3c2d',
      slip: [1],
      notes: {
        0: '△同歩。歩で取れば銀はそのまま２四を守れます。銀から取っても歩が支えています。',
        1: '▲同飛は先手の失敗です。角を交換したので飛車が出られると思い、銀の利きを見落としました。',
        2: '△同銀で飛車を取りました。３三の桂にはできない、斜めに一歩の動きです。',
      },
      notesEn: {
        0: '△同歩 leaves the silver guarding 2d. Taking with the silver works too, since the pawn would cover it.',
        1: '▲同飛 is Sente’s mistake. The bishop is gone, but the silver still guards the square.',
        2: '△同銀 takes the rook. That single diagonal step is a move a knight on 3c could never make.',
      },
      asks: { 0: '銀と歩が同じマスを守っています。どちらで先に取りますか？', 2: '角がいなくても飛車を取れます。守りを引き継いだ駒はどれですか？' },
      asksEn: {
        0: 'Two pieces guard the same square. Which one will you use first?',
        2: 'The bishop is gone. Which piece took over its job and can take the rook now?',
      },
    },
    {
      kind: 'alt',
      moves: '3c2d 2h2d 2c2d',
      slip: [1],
      notes: {
        0: '△同銀と、銀で先に取っても構いません。２三の歩が銀を守ります。',
        1: '▲同飛は銀を取っても飛車を失う失敗です。',
        2: '△同歩。銀を取らせた代わりに飛車を手にしました。',
      },
      notesEn: {
        0: '△同銀 works in the other order. The pawn on 2c protects the silver.',
        1: '▲同飛 is a mistake. Sente takes a silver but gives up a rook.',
        2: '△同歩 wins a rook in return for the silver.',
      },
    },
  ],
}

const knightTakes = {
  kind: 'deviation',
  moves: '2a3c 2e2d 2c2d 2h2d',
  punishNote: '３三の桂は２四へ動けません。銀で取り返せば防げた飛車の進出を許しました。',
  punishNoteEn: 'The knight jumps past 2d. After the pawn trade, Sente can bring the rook through. A silver on 3c would have stopped it.',
  notes: {
    0: '△同桂でも馬は取れます。ただ、桂が利くのは２五と４五で、２四には届きません。',
    1: '▲２四歩。桂に取られる前に歩を突き、飛車の道を開けます。',
    2: '△同歩。今度はこの歩に守りがありません。',
    3: '▲同飛。飛車が２四へ出られました。後手は歩を一枚得していますが、飛車を追い返す手が必要です。',
  },
  notesEn: {
    0: '△同桂 does take the horse. But from 3c the knight covers 2e and 4e, missing 2d.',
    1: '▲2四歩 gets the pawn out of the knight’s reach and clears the rook’s path.',
    2: '△同歩. This time nothing guards the pawn.',
    3: '▲同飛. Sente has an active rook on 2d. Gote is still a pawn ahead but must deal with the rook.',
  },
}

const bishopTrade = {
  moves: '8h3c+',
  notes: { 0: '▲３三角成。先手は２四の守りを外そうと、角を交換してきました。' },
  notesEn: { 0: '▲3三角成. Sente trades bishops to remove the guard on 2d.' },
  branches: [
    {
      moves: '3b3c',
      notes: { 0: '△同銀。銀が３三から斜め前の２四を守ります。角が盤上から消えても、飛車は簡単には出られません。' },
      notesEn: { 0: '△同銀. The silver on 3c guards 2d with one diagonal step. The bishop is gone, yet Sente’s rook still has no easy way out.' },
      asks: { 0: '二通りの取り方があります。角の代わりに、飛車が出てきたいマスを守れるのはどちら？' },
      asksEn: { 0: 'Two pieces can take back. Which one will guard the square where the rook wants to come out?' },
      branches: [blockBishop, testSilver],
    },
    knightTakes,
  ],
}

const pawnInFront = {
  moves: 'P*4g 3c8h+ 7i8h B*6d',
  notes: {
    0: '▲４七歩打。先手は桂で取った歩を銀の前に打ち直し、次に歩を突いて飛車を追う用意をします。',
    1: '△８八角成。歩が来る前に、角を交換して王手をかけます。',
    2: '▲同銀と取ります。先手の桂が３七を空けたため、今は飛車へ斜めの道が通っています。',
    3: '△６四角打。５五、４六、３七を通って２八の飛車に当たります。先手は飛車を追う前に自分の飛車を守る番です。',
  },
  notesEn: {
    0: '▲4七歩打. Sente puts the pawn the knight captured back in front of the silver. One push would attack the rook.',
    1: '△8八角成 trades bishops with check before the pawn can advance.',
    2: '▲同銀 answers the check. The knight left 3g empty, so there’s a diagonal to Sente’s rook.',
    3: '△6四角打 attacks the rook on 2h through 5e, 4f and 3g. Sente has a rook to save before chasing Gote’s.',
  },
  asks: { 1: '飛車をすぐに引く必要はありません。王手をかけて持ち駒を増やすには？' },
  asksEn: { 1: 'The rook has time. Can you add to your hand with check?' },
}

const winTempo = {
  moves: '2a3c 2e2d B*5e P*4f 5e4f 2h2i',
  notes: {
    0: '△同桂。この形では４五の飛車が２五の歩を横から狙い、さらに桂もその歩に当たります。',
    1: '▲２四歩。飛車と桂に狙われた歩を突き、飛車先の交換を急ぎます。',
    2: '△５五角打。先手の右桂が跳ねた跡を通して飛車を、もう一方の斜めで９九の香を狙います。',
    3: '▲４六歩打。角の道をふさぐだけでなく、今度はこの歩が後手の飛車を狙います。',
    4: '△同角。歩を取って飛車を守り、もう一度先手の飛車に当てます。',
    5: '▲２九飛。先手は飛車を逃がし、角を５五から動かして香も守りました。後手は桂を得したままです。',
  },
  notesEn: {
    0: '△同桂. The rook on 4e attacks the pawn on 2e from the side, and the knight now attacks it too.',
    1: '▲2四歩 gets the pawn away from both attackers and tries to open the rook’s file.',
    2: '△5五角打 attacks the rook through the square the knight left. The other diagonal leads to the lance on 9i.',
    3: '▲4六歩打 cuts off the bishop and attacks Gote’s rook at the same time.',
    4: '△同角 removes the threat to Gote’s rook and attacks Sente’s rook again.',
    5: '▲2九飛 saves the rook. Drawing the bishop off 5e also saved the lance. Gote is still a knight ahead.',
  },
  asks: {
    0: '角を取り返しながら、飛車と一緒に歩を狙うには？',
    2: '交換した角を使います。飛車と香がどちらも見えるマスは？',
    4: '飛車は動かさずに、歩を取って攻めを続けるには？',
  },
  asksEn: {
    0: 'Which recapture would put a second attacker on the pawn?',
    2: 'Where can the bishop in hand attack both the rook and the lance?',
    4: 'Can you take that pawn and keep attacking without moving your rook?',
  },
}

const rushedTrade = {
  kind: 'alt',
  moves: '8h3c+',
  slip: [0],
  notes: { 0: '▲３三角成は先手の急ぎすぎです。後手の飛車がすでに４五にいるので、横から２五の歩を狙えます。' },
  notesEn: { 0: '▲3三角成 is too hasty. Gote’s rook is already on 4e, attacking the pawn on 2e from the side.' },
  branches: [
    winTempo,
    {
      kind: 'alt',
      moves: '3b3c',
      notes: { 0: '△同銀。２四に利きを残す取り方もあります。桂を一枚得したままです。' },
      notesEn: { 0: '△同銀 keeps 2d covered. Gote is still a knight ahead.' },
    },
  ],
}

const unsupportedKnight = {
  kind: 'alt',
  moves: '3g4e',
  slip: true,
  notes: { 0: '▲同桂と歩を取って角に当てるのは、先手の失敗です。後手の飛車の前に何が残っているでしょう。' },
  notesEn: { 0: '▲同桂 attacks the bishop. Sente has made a mistake. Look at the squares in front of Gote’s rook.' },
  branches: [
    {
      moves: '4b4e',
      notes: { 0: '△同飛。４三にも４四にも駒がないので、飛車で桂を取れます。' },
      notesEn: { 0: '△同飛 wins the knight. Both 4c and 4d are empty, so the rook can go all the way to 4e.' },
      asks: { 0: '桂が角を狙っています。角を逃がさず、攻めてきた桂を取れますか？' },
      asksEn: { 0: 'The knight attacks your bishop. Can you take the knight instead of moving the bishop?' },
      branches: [pawnInFront, rushedTrade],
    },
    {
      kind: 'alt',
      moves: '3c8h+ 7i8h 4b4e',
      notes: {
        0: '△８八角成。角を交換して先に王手をかける手もあります。',
        1: '▲同銀と王手を防ぎます。先手はこの一手を桂を逃がすためには使えませんでした。',
        2: '△４五飛。角交換の後でも、飛車から桂までの道は空いています。',
      },
      notesEn: {
        0: '△8八角成 is another option. Gote trades bishops with check first.',
        1: '▲同銀 stops the check. Sente has had no time to save the knight.',
        2: '△4五飛 takes the knight after the trade. The rook’s path is still clear.',
      },
    },
  ],
}

const earlyPush = {
  moves: '4f4e 4d4e',
  slip: [0],
  notes: {
    0: '▲４五歩と急ぐのは先手の失敗です。後手の銀が３二に残り、先手の銀はまだ４八にいます。',
    1: '△同歩。角道を開けました。角を取り合う順と、桂が跳ねてくる順を比べてください。',
  },
  notesEn: {
    0: '▲4五歩 comes too soon. Gote’s silver is still on 3b and Sente’s silver is back on 4h.',
    1: '△同歩 opens the diagonal. Compare a bishop trade with a knight jump.',
  },
  asks: { 1: '角を交換されても取り返せます。先手がぶつけてきた歩を、まずどうしますか？' },
  asksEn: { 1: 'You can answer a bishop trade. What can you do about the pawn that just advanced?' },
  branches: [bishopTrade, unsupportedKnight],
}

const supportedKnight = {
  kind: 'alt',
  moves: '4h4g 6c6d 4g5f 7c7d 4f4e 4d4e 3g4e',
  notes: {
    0: '▲４七銀。先手は４筋の歩をぶつける前に、もう一枚、攻め駒を呼びます。',
    1: '△６四歩。５二の金が６三へ上がれるように、歩を一つ進めます。',
    2: '▲５六銀。３七の桂が跳ねる４五を、この銀が斜め後ろから支える形です。',
    3: '△７四歩で７三を空けます。後手は桂を使う準備をしながら、角の脇に銀を残しています。',
    4: '▲４五歩。今度は歩の後ろに銀と桂が控えています。',
    5: '△同歩と取ります。桂で取り返されたら、その桂を守っている駒を確かめてください。',
    6: '▲同桂。３三の角が狙われました。先手の銀はもう４八にはいません。',
  },
  notesEn: {
    0: '▲4七銀. Sente brings in a second attacker before the pawns clash.',
    1: '△6四歩 makes room for the gold on 5b to climb to 6c.',
    2: '▲5六銀. If the knight jumps to 4e, the silver will be right behind it.',
    3: '△7四歩 clears 7c for Gote’s knight. The silver by the bishop stays put.',
    4: '▲4五歩. This time both a silver and a knight back the pawn.',
    5: '△同歩. If Sente takes back with the knight, check what guards it before taking again.',
    6: '▲同桂 attacks the bishop on 3c. Sente’s silver has moved a long way from 4h.',
  },
  branches: [
    {
      moves: '3c8h+ 7i8h B*3g 2h2i',
      notes: {
        0: '△８八角成と王手で角を交換します。５六の銀が４五を守っているので、後手は桂を追う前に角を使いました。',
        1: '▲同銀と王手を防ぎます。先手の飛車は２八、香はその斜め後ろの１九です。',
        2: '△３七角打。桂が空けたマスから飛車に当てました。飛車が逃げると後ろの香に角が届きます。',
        3: '▲２九飛。飛車が桂の出発点まで下がりました。５六の銀が利く４五に後手の飛車は出ていません。',
      },
      notesEn: {
        0: '△8八角成 trades bishops with check. The silver on 5f guards the knight, so Gote puts the bishop to work first.',
        1: '▲同銀 answers the check. Sente’s rook is on 2h with a lance diagonally behind it on 1i.',
        2: '△3七角打 lands on the square the knight left. If the rook moves, the bishop can reach the lance behind it.',
        3: '▲2九飛 retreats to the knight’s starting square. Gote’s rook has stayed clear of the silver on 5f.',
      },
      asks: {
        0: '飛車で桂を取ると、何が取り返しに来ますか？　先手にすぐ応じさせる別の手を探してください。',
        2: '飛車のすぐ隣に打って、飛車が逃げたら奥の香に当たる手は？',
      },
      asksEn: {
        0: 'What would take your rook if you took the knight? Find another move that forces an immediate reply.',
        2: 'Can you drop next to the rook so moving it would expose the lance behind it?',
      },
    },
    {
      kind: 'deviation',
      moves: '4b4e 5f4e',
      punishNote: '今度は５六の銀が４五を守っています。飛車で桂を取ると、銀に飛車を取られます。',
      punishNoteEn: 'The silver on 5f covers 4e this time. Gote takes a knight and loses a rook.',
      notes: { 0: '△同飛。間のマスは空いていても、飛車が着く４五は先手の銀が守っています。', 1: '▲同銀。先手は桂を渡しただけで飛車を手に入れました。' },
      notesEn: {
        0: '△同飛. The path is clear, but the square where the rook lands is guarded by Sente’s silver.',
        1: '▲同銀. Sente gave up a knight and now has a rook in hand.',
      },
    },
  ],
}

const rookRush = {
  kind: 'alt',
  moves: '2e2d 2c2d 2h2d 3c2d',
  slip: [2],
  notes: {
    0: '▲２四歩。角を交換せずに飛車先の歩をぶつけてきました。',
    1: '△同歩。後手の角は３三からこの歩を守っています。',
    2: '▲同飛は先手の失敗です。歩を取った飛車が角の利きに入りました。',
    3: '△同角。角を早めに上がったおかげで飛車が取れました。',
  },
  notesEn: {
    0: '▲2四歩. Sente pushes the rook pawn without trading bishops first.',
    1: '△同歩. The bishop on 3c protects the pawn.',
    2: '▲同飛 is a mistake. Sente takes a pawn and lands on the bishop’s diagonal.',
    3: '△同角 wins the rook. This is why the bishop moved up so early.',
  },
  asks: { 1: '最初に角で守っておいたマスです。飛車が出てきたら角で取れるように、何で応じますか？' },
  asksEn: { 1: 'You put a guard here early on. How can you keep it ready to catch the rook?' },
}

const keepSilver = {
  moves: '4a5b',
  notes: { 0: '△５二金左。囲いに金を寄せ、３三の角に銀と桂の両方が利いたままです。' },
  notesEn: { 0: '△5二金左 brings the gold closer to the castle. Both the silver and the knight still protect the bishop on 3c.' },
  asks: { 0: '角を取り返す駒を二枚とも残して、もう一枚囲いに近づけるには？' },
  asksEn: { 0: 'Keep both pieces that can recapture on the bishop’s square. What can you bring closer to your castle?' },
  branches: [earlyPush, supportedKnight, rookRush],
}

const silverMoves = {
  kind: 'alt',
  moves: '3b4c 4f4e 4a3b 4e4d',
  notes: {
    0: '△４三銀も指せます。ただし３三へ真横には動けず、４筋の飛車の前に銀が入ります。',
    1: '▲４五歩。銀が動いた瞬間なので、先手にとっては仕掛ける好機です。',
    2: '△３二金。銀のいた場所へ金を寄せ、３三の角にひもを付け直します。',
    3: '▲４四歩と先手が歩を取り込みました。飛車のすぐ前には後手の銀がいます。',
  },
  notesEn: {
    0: '△4三銀 is playable too. The silver now stands in the rook’s way and cannot step sideways to 3c.',
    1: '▲4五歩. The silver’s move has given Sente a chance to attack.',
    2: '△3二金 moves a gold to the silver’s old square and restores a second guard to the bishop.',
    3: '▲4四歩 takes the pawn. Gote’s silver is still directly in front of the rook.',
  },
  asks: { 2: '飛車と銀は今の位置に残します。桂と一緒に角を守れる駒は？' },
  asksEn: { 2: 'Keep the rook and silver in place. Which piece can join the knight in guarding the bishop?' },
  branches: [
    {
      moves: '3c4d',
      notes: { 0: '△同角。２四の守りは外れますが、２筋の歩を交換して飛車が出ても、△８八角成と王手で角を交換できます。' },
      notesEn: { 0: '△同角 gives up control of 2d. If Sente trades pawns and brings out the rook, Gote can trade bishops with check on 8h.' },
      asks: { 0: '歩を取り返す手が二つあります。飛車が出てくるのを防ぐか、出てきたら王手をかけるか。どう取りますか？' },
      asksEn: { 0: 'Two pieces can take back. Can you keep the rook out, or set up a check if it comes out?' },
    },
    {
      kind: 'alt',
      moves: '4c4d',
      notes: { 0: '△同銀なら３三の角が２四を守ったままです。４四の銀が角の道をふさぐので、すぐに角を交換することはできません。' },
      notesEn: { 0: '△同銀 keeps the bishop on 3c guarding 2d. The silver now blocks the diagonal, so the bishops can’t trade immediately.' },
    },
  ],
}

export default {
  id: 'shikenbisha-vs-henachoko--silver',
  title: '四間飛車で受ける：角を取られたら何で取り返す？',
  titleEn: 'Defending with Fourth File Rook: Which Piece Takes Back?',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'henachoko',
  mySide: 'gote',
  userSide: 'gote',
  source:
    'へなちょこ急戦の右桂と５七の歩を目印に、四間飛車側から応手を考える独自の手順。序盤を新ペタショック定跡（MIT）で照合し、仕掛けの時期と交換後の守りをエンジンで検証。',
  goalFormation: '美濃に囲い、銀は３二に残す。先手が急いで４筋を開けたら銀で角を取り返し、２四の守りを保つ。',
  goalLabel: '角の守りを銀に引き継ぐ',
  goalSfen: 'ln1g3nl/1ks1gr3/ppppp1spp/6p2/5p1P1/2P3P2/PP1PP1N1P/2K1GS1R1/LNSG4L b Bbp 1',
  ideas: [
    {
      ja: '右桂が前に出ているのに、真ん中の歩が動いていません。桂で支えた歩をぶつけて角道を開く、へなちょこ急戦の合図です。',
      en: 'Watch for a knight coming out while the center pawn stays home. In the Henachoko Quick Attack, the knight backs a pawn push that can open the bishops’ diagonal.',
    },
    {
      ja: '同じ駒を二通りに取れるときは、取った後の利きを比べます。飛車が出てきそうなマスに守りが残るか、出てきても反撃できるかを見てください。',
      en: 'If two pieces can take back, picture each result. Can you keep their rook out? If you let it come forward, what can you threaten in return?',
    },
    {
      ja: '桂が角を狙って跳んできたら、角を逃がす前に、跳ねた桂を飛車で取れないか見てください。間に自分の駒があると飛車は通れません。',
      en: 'When a knight jumps at your bishop, look along your rook’s file before moving the bishop. Can you simply take the knight, or is one of your own pieces in the way?',
    },
  ],
  rootComment: '平手の初形から、後手が四間飛車に構えます。先手が右桂を急いだら、角を交換した後に飛車が出てこられるかを考えてください。',
  rootCommentEn:
    'Gote plans to play Fourth File Rook from the starting position. When Sente brings out the right knight early, picture the board after a bishop trade. Could Sente’s rook come through?',
  line: {
    moves: '7g7f 3c3d 2g2f 4c4d 2f2e 2b3c 5i6h 8b4b 3i4h 3a3b 6h7h 5a6b 4i5h 6b7b 3g3f 7b8b 2i3g 7a7b 4g4f',
    notes: {
      0: '▲７六歩で角の前を空けます。先手はまだ飛車の行き先を決めていません。',
      1: '△３四歩で後手の角も使えるようになり、二枚の角の間が開きました。',
      2: '▲２六歩。先手は飛車を動かさず、前の歩を伸ばしてきます。',
      3: '△４四歩で角道を止めます。この歩を後で飛車に支えさせるのが四間飛車です。',
      4: '▲２五歩。次にもう一つ歩を突き、飛車を前に出す狙いです。',
      5: '△３三角。歩を交換して飛車が２四に出てきたら、この角で取れます。',
      6: '▲６八玉。先手は右側で攻めるため、玉を左へ離します。',
      7: '△４二飛。角道をふさいだ歩の後ろに飛車が来ました。４三が空いているのも大事です。',
      8: '▲４八銀。３七を銀で支え、桂が出る用意をしています。',
      9: '△３二銀。３三の角を取られても、銀と桂のどちらでも取り返せる形です。',
      10: '▲７八玉と、金と銀が守っている場所へ玉を運びました。',
      11: '△６二玉。後手も大駒の交換に備えて、玉と飛車を離します。',
      12: '▲５八金右。先手は玉の横の６八を金で支えました。',
      13: '△７二玉。飛車のいた８二まで、あと一歩です。',
      14: '▲３六歩。５七の歩を動かさずに、右桂が出る場所を空けました。',
      15: '△８二玉。後手玉が戦いの起こりそうな４筋から離れました。',
      16: '▲３七桂。５七に歩が残っているのに桂が出ました。へなちょこ急戦の構えです。',
      17: '△７二銀。銀を玉の隣に置いて美濃囲いです。戦いが始まる前に玉を守れました。',
      18: '▲４六歩。先手はもう一つ突いて角道を開けるつもりです。３七の桂が４五に利いています。',
    },
    notesEn: {
      0: '▲7六歩 frees the bishop. Sente has yet to commit the rook to a file.',
      1: '△3四歩 opens Gote’s diagonal. Nothing stands between the bishops now.',
      2: '▲2六歩. Sente starts pushing the pawn in front of the rook.',
      3: '△4四歩 closes the diagonal. In Fourth File Rook, the rook will move behind this pawn.',
      4: '▲2五歩. One more push could clear a path for Sente’s rook.',
      5: '△3三角 covers 2d. If Sente trades pawns and brings the rook out, the bishop can take it.',
      6: '▲6八玉 starts moving Sente’s king away from the action on the right.',
      7: '△4二飛 puts the rook behind the pawn on 4d. The empty square on 4c matters too.',
      8: '▲4八銀 covers 3g, making it easier to bring the knight out.',
      9: '△3二銀. If the bishop on 3c is taken, Gote can now recapture with either the silver or the knight.',
      10: '▲7八玉 puts Sente’s king under the protection of a gold and a silver.',
      11: '△6二玉 moves Gote’s king away from the rook before the big pieces are traded.',
      12: '▲5八金右 brings a gold over to guard 6h, next to Sente’s king.',
      13: '△7二玉 puts the king one step from the rook’s old square.',
      14: '▲3六歩 makes space for the right knight while the pawn on 5g stays home.',
      15: '△8二玉 moves the king well away from the likely fight on the fourth file.',
      16: '▲3七桂. The knight is out and the pawn is still on 5g. That’s the shape of the Henachoko Quick Attack.',
      17: '△7二銀 brings the silver alongside the king to form a Mino castle before the fight starts.',
      18: '▲4六歩 prepares to open the diagonal with one more push. The knight on 3g covers 4e.',
    },
    asks: {
      3: '今は角交換を避けたい場面です。二枚の角の間に何を入れますか？',
      5: '飛車を振る前に、先手の歩がぶつかるマスを守れる大駒は？',
      7: '角道をふさいだ歩を、飛車で後ろから支えるには？',
      11: '飛車を振って空いた側に玉を移します。最初の一歩は？',
      17: '先手の攻めが近づいています。玉の隣を固めて美濃囲いを作る一手は？',
    },
    asksEn: {
      3: 'For now, avoid trading bishops. What can you put between them?',
      5: 'Before swinging your rook across, which big piece can guard the square where the pawns will meet?',
      7: 'Where can your rook back the pawn that closed the diagonal?',
      11: 'Start moving your king toward the side your rook left. What is the first step?',
      17: 'The attack is coming. Can you finish a Mino castle by putting a guard beside your king?',
    },
    branches: [keepSilver, silverMoves],
  },
}
