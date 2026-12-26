const guardedPawn = {
  kind: 'deviation',
  moves: '2d2c+ 3b2c',
  punishNote: '２三に打った歩には３二の金が利いています。飛車が成っても、すぐ金に取られます。',
  punishNoteEn: 'The gold on 3b protects the dropped pawn on 2c. Even a newly promoted rook falls to that gold.',
  notes: { 0: '▲２三飛成で歩を取っても、成った龍が金の前に残ります。', 1: '△２三金で龍を取られました。３二の金は斜め前にも進めます。' },
  notesEn: {
    0: '▲2三飛成 takes the pawn and promotes, but the dragon lands next to the gold.',
    1: '△2三金 takes the dragon. A gold can step diagonally forward.',
  },
}

const greedyCapture = {
  kind: 'alt',
  moves: '2c2d 4d1a+ 2a3c L*4g',
  slip: true,
  notes: {
    0: '△２四歩と飛車を取るのは失敗です。後手は角を渡したままで、先手の角がまだ動けます。',
    1: '▲１一角成。香を取って馬を作りました。持ち駒には角と香があり、馬は隣の桂を狙っています。',
    2: '△３三桂。馬に狙われた桂が逃げました。４筋には飛車と銀が縦に並んでいます。',
    3: '▲４七香。先手の銀がこの香を支えます。狙いは４三の銀。銀が横の筋へ逃げれば、奥の４二の飛車に香が届きます。',
  },
  notesEn: {
    0: '△2四歩 grabs the rook. That’s a mistake. Gote has given up a bishop and left Sente’s bishop free to move.',
    1: '▲1一角成 collects the lance and makes a horse. Sente has a bishop and lance in hand, and the horse attacks the knight beside it.',
    2: '△3三桂 saves the knight. Notice the silver and rook lined up on the fourth file.',
    3: '▲4七香 puts the lance in front of Sente’s silver. Its first target is the silver on 4c. If that silver steps aside, the rook behind it is next.',
  },
  asks: {
    1: '飛車を取られました。隅の駒を取りながら馬を作れますか？',
    3: '隅で取った駒を、自分の銀に守られる場所に打ちます。相手の銀と奥の飛車を一筋に狙うには？',
  },
  asksEn: {
    1: 'They took your rook. Can you capture a corner piece and make a horse with the bishop that got away?',
    3: 'Drop the piece you took in the corner where your silver can protect it. Can you aim at their silver with their rook right behind it?',
  },
  comment: '後手は飛車を手にしましたが、先手は角と香を取って馬も作れました。先手の香を止めるには、たとえば４四に歩を打つ手があります。',
  commentEn: 'Gote has a rook in hand. Sente took a bishop and a lance and made a horse. Gote can still block the lance by dropping a pawn on 4d.',
}

const safeRetreat = {
  moves: '8h4d',
  notes: { 0: '▲４四角。飛車を引く前に、逃げ道を見ていた角を取ります。歩で飛車を取ると、先手の角が隅へ成り込めます。' },
  notesEn: { 0: '▲4四角 takes the bishop before the rook retreats. If Gote takes the rook with the pawn, the bishop can promote in the corner.' },
  asks: { 0: '歩に追われた飛車を２マス引くと、相手の角に取られます。引く前にできる交換は？' },
  asksEn: { 0: 'A pawn is chasing your rook. Their bishop covers the square two steps behind it. What can you trade before you retreat?' },
  branches: [
    {
      moves: '4c4d',
      notes: { 0: '△同銀で角を取り返しました。銀は一度に一歩なので、角と同じ遠くのマスには届きません。' },
      notesEn: { 0: '△同銀 takes the bishop back. The silver moves just one step, so it cannot reach as far as the bishop did.' },
      branches: [
        {
          moves: '2d2f',
          notes: { 0: '▲２六飛。さっきまで２六を見ていた角はもう盤上にいません。飛車も、交換で手に入れた角も使えます。' },
          notesEn: { 0: '▲2六飛. The bishop that covered 2f is off the board. Sente keeps the rook and now has a bishop to drop.' },
          asks: { 0: '角を交換しました。さっきは危なかった場所へ飛車を引けますか？' },
          asksEn: { 0: 'The bishops are off the board. Can you pull the rook back to a square their bishop used to cover?' },
          comment: '飛車が出られても、安全に戻れるとは限りません。後手の角は３三から４四へ移って、２四の代わりに２六を狙っていました。',
          commentEn:
            'A clear way in for the rook doesn’t guarantee a safe retreat. When Gote’s bishop moved from 3c to 4d, it stopped guarding 2d but started aiming at 2f.',
        },
        guardedPawn,
      ],
    },
    greedyCapture,
  ],
}

const earlyRetreat = {
  kind: 'deviation',
  moves: '2d2f 4d2f',
  punishNote: '４四の角から３五、２六とたどってください。すぐに飛車を引くと、この角に取られます。',
  punishNoteEn: 'Trace the bishop’s path from 4d through 3e to 2f. A rook that retreats to 2f now falls to that bishop.',
  notes: { 0: '▲２六飛はよくある引き場所ですが、今は角の斜めの道に入ります。', 1: '△２六角。４四から３五を通って、後手の角が飛車を取りました。' },
  notesEn: { 0: '▲2六飛 is a familiar retreat, but this time the rook steps onto a bishop’s diagonal.', 1: '△2六角 goes from 4d through 3e to take the rook.' },
}

const pawnDrop = {
  moves: '2c2d 2h2d P*2c',
  notes: {
    0: '△同歩と取りました。後手の角はもう２四を守っていません。',
    1: '▲同飛と出られました。４四の角が見ているのは２四ではなく、もっと手前です。',
    2: '△２三歩と打って飛車を追います。３二の金がこの歩を守っています。',
  },
  notesEn: {
    0: '△同歩 takes the pawn. Gote’s bishop no longer defends 2d.',
    1: '▲同飛 brings the rook up the open file. The bishop on 4d now points at a square behind the rook.',
    2: '△2三歩 drops a pawn to chase the rook. The gold on 3b protects it.',
  },
  asks: { 1: '飛車の前の歩が消えました。どの駒で取り返しますか？' },
  asksEn: { 1: 'Your pawn is gone. Which piece can take theirs back?' },
  branches: [
    safeRetreat,
    earlyRetreat,
    guardedPawn,
    {
      kind: 'alt',
      moves: '2d2e',
      notes: { 0: '▲２五飛と一つだけ引く手もあります。角の道は避けましたが、まだ角同士が向かい合っています。' },
      notesEn: { 0: '▲2五飛 is another option. One step back avoids the diagonal, though the bishops still face each other.' },
    },
    {
      kind: 'alt',
      moves: '2d2h',
      notes: { 0: '▲２八飛と、角の利きを通り過ぎて元の場所まで引いても、飛車は取られません。' },
      notesEn: { 0: '▲2八飛 goes all the way home. The rook can pass through the bishop’s diagonal as long as it doesn’t stop on it.' },
    },
  ],
}

const goldMovesUp = {
  moves: '4a3b',
  notes: { 0: '△３二金で角に応援をつけ、４筋の歩は取らずに待ちました。' },
  notesEn: { 0: '△3二金 backs up the bishop. Gote leaves the pawns facing each other.' },
  branches: [
    {
      moves: '4e4d 3c4d',
      notes: {
        0: '▲４四歩で歩を取り、４三の銀を狙います。まだこの歩が二枚の角の間にいます。何で取り返してくるでしょう。',
        1: '△同角。後手は銀で取ることもできましたが、ここでは角が前へ出ました。',
      },
      notesEn: {
        0: '▲4四歩 takes the pawn and attacks the silver on 4c. Sente’s pawn is still between the bishops. Which piece will take it?',
        1: '△同角. Gote could have used the silver. This time it’s the bishop that steps out.',
      },
      asks: { 0: '後手は歩を取りませんでした。歩を取りながら、その奥の銀を狙うには？' },
      asksEn: { 0: 'Gote left the pawn there. Can you take it and attack the silver behind it?' },
      branches: [
        {
          moves: '2e2d',
          notes: { 0: '▲２四歩。４四の角は横には動けません。角が戻る前に飛車の前の歩をぶつけます。' },
          notesEn: { 0: '▲2四歩 strikes while the bishop is away. From 4d it cannot move sideways to 2d.' },
          asks: { 0: '相手の角が動きました。今、どの筋で歩を交換できそうですか？' },
          asksEn: { 0: 'Their bishop has moved. Where could you trade pawns now?' },
          branches: [
            pawnDrop,
            {
              kind: 'alt',
              moves: '4d8h+ 7i8h 2c2d 2h2d',
              notes: {
                0: '△８八角成。後手は２筋の歩を取る前に角を交換し、玉に王手をかけてきました。',
                1: '▲同銀と馬を取ります。まだ２筋の歩がぶつかったままです。',
                2: '△２四歩。後手はここで飛車先の歩を取ります。盤上に角はもういません。',
                3: '▲同飛。角交換の順番が変わっても、２四の守りは消えています。',
              },
              notesEn: {
                0: '△8八角成 starts the bishop trade with check, before Gote takes the pawn.',
                1: '▲同銀 takes the horse. The two pawns in front of Sente’s rook still face each other.',
                2: '△2四歩 takes the pawn now. Both bishops are off the board.',
                3: '▲同飛 regains the pawn. The order changed, but the bishop that guarded 2d is gone.',
              },
              asks: { 1: '王手です。玉を動かさずに馬を取れますか？' },
              asksEn: { 1: 'Check! Can you take the horse without moving your king?' },
            },
          ],
        },
        {
          kind: 'alt',
          moves: '8h4d 4c4d 2e2d 2c2d 2h2d',
          notes: {
            0: '▲４四角と、先に角を交換する手もあります。',
            1: '△同銀で取り返しました。銀は一歩しか動けず、２四には届きません。',
            2: '▲２四歩。角がいなくなった今なら、飛車の前で歩をぶつけられます。',
            3: '△同歩。後手は歩を一枚手にしました。',
            4: '▲同飛。先に角を交換したので、飛車の引き場所を狙う角もありません。',
          },
          notesEn: {
            0: '▲4四角 trades bishops first. This order also works.',
            1: '△同銀 takes back. A silver can move just one step, so it can’t reach 2d.',
            2: '▲2四歩 challenges the pawn now that its bishop is gone.',
            3: '△同歩 gives Gote a pawn in hand.',
            4: '▲同飛. Trading bishops early also removed the threat to the rook’s retreat.',
          },
        },
      ],
    },
    {
      kind: 'alt',
      moves: '2e2d 2c2d 4e4d 3c4d 2h2d',
      notes: {
        0: '▲２四歩を先に突く順もあります。まだ後手の角がいるので、歩を取られても飛車を出すのは待ちます。',
        1: '△同歩と取ります。まだ２四は角の利きの中です。',
        2: '▲４四歩。二枚の角の間で歩を取ります。後手が角で取り返せば、２四の守りを外せます。',
        3: '△同角。角が２四の守りを離れました。',
        4: '▲２四飛。後手の角を動かしてから飛車を出すのは、どちらの順でも同じです。',
      },
      notesEn: {
        0: '▲2四歩 starts the pawn trade first. Gote’s bishop is still guarding the way in, so the rook has to wait.',
        1: '△同歩 takes the pawn. The bishop still guards 2d.',
        2: '▲4四歩 takes the pawn between the bishops. If Gote takes back with the bishop, it will leave 2d unguarded.',
        3: '△同角 draws the bishop away from 2d.',
        4: '▲2四飛 recaptures. In both orders, the bishop moves away before the rook comes out.',
      },
      asks: { 2: '２筋の歩を取られました。先に３三の角を２四の守りから誘い出すには？' },
      asksEn: { 2: 'Their bishop still guards the pawn your rook wants. How can you tempt the bishop away?' },
    },
  ],
}

const pawnFirst = {
  kind: 'alt',
  moves: '2e2d',
  notes: { 0: '▲２四歩と、先に歩をぶつける順もあります。まだ３三の角が２四を見ています。' },
  notesEn: { 0: '▲2四歩 is another way to start. The bishop on 3c still covers 2d, so watch the order.' },
  branches: [
    {
      moves: '2c2d',
      notes: { 0: '△同歩と取ります。後手の角に変化はありません。' },
      notesEn: { 0: '△同歩 takes the pawn. Gote’s bishop hasn’t moved.' },
      branches: [
        {
          moves: '8h3c+ 2a3c 2h2d',
          notes: {
            0: '▲３三角成。飛車を出す前に角を交換して、２四の守りを外します。',
            1: '△同桂。４三の銀では取り返せないので、桂が出てきました。',
            2: '▲２四飛。角を先に交換した順と同じ局面になり、歩も取り返せました。',
          },
          notesEn: {
            0: '▲3三角成 removes the guard of 2d before the rook moves.',
            1: '△同桂. The silver on 4c cannot take back, so the knight comes out.',
            2: '▲2四飛 finally takes the pawn. This is the same position as when Sente started with the bishop trade.',
          },
          asks: { 0: '歩は取られましたが、飛車で取り返す前に一仕事。何を交換しますか？' },
          asksEn: { 0: 'Your pawn is gone. What can you trade before you recapture with the rook?' },
        },
        {
          kind: 'deviation',
          moves: '2h2d 3c2d',
          punishNote: '３三の角が２四を守ったままです。歩に気を取られると、飛車と歩の交換になります。',
          punishNoteEn: 'Gote’s bishop on 3c still guards 2d. Recapturing now gives up a rook for a pawn.',
          notes: { 0: '▲同飛とすぐに歩を取り返すと、３三の角の斜め前に出てしまいます。', 1: '△同角で飛車を失いました。先に角を取れるところでした。' },
          notesEn: {
            0: '▲同飛 takes the pawn right away, landing diagonally next to Gote’s bishop.',
            1: '△同角 takes the rook. Sente missed a chance to trade bishops first.',
          },
        },
      ],
    },
    {
      kind: 'alt',
      moves: '3c8h+ 7i8h 2c2d 2h2d',
      notes: {
        0: '△８八角成と後手から交換し、王手をかけました。２筋は後回しです。',
        1: '▲同銀で馬を取り、玉を元の位置に残します。',
        2: '△２四歩。後手が飛車先の歩を取りました。',
        3: '▲同飛。後手から角を交換してきても、２四はもう角の利きに入っていません。',
      },
      notesEn: {
        0: '△8八角成 comes first. The new horse gives check, so the pawns must wait.',
        1: '▲同銀 removes the horse and leaves the king in place.',
        2: '△2四歩 takes the pawn in front of Sente’s rook.',
        3: '▲同飛 works just as well when Gote starts the bishop trade. Nothing guards the pawn now.',
      },
    },
  ],
}

const pawnTakes = {
  kind: 'alt',
  moves: '4d4e',
  notes: { 0: '△同歩と取る手もあります。これで二枚の角が向かい合いました。' },
  notesEn: { 0: '△同歩 is another reply. The bishops now face each other across the board.' },
  branches: [
    {
      moves: '8h3c+ 2a3c 2e2d 2c2d 2h2d',
      notes: {
        0: '▲３三角成と、２四を守る角を先に取ります。４三の銀は真横に動けません。',
        1: '△同桂。桂は２五と４五へは跳べますが、２四には利きません。',
        2: '▲２四歩とぶつけます。桂が狙う２五から歩が逃げながら、飛車の道を開きます。',
        3: '△同歩。後手が歩を取ったので、飛車の前が空きました。',
        4: '▲同飛。２四を守っていた角の代わりに、今は桂が３三にいます。これなら飛車を出せます。',
      },
      notesEn: {
        0: '▲3三角成 takes out the bishop guarding 2d. The silver on 4c can’t move sideways to take back.',
        1: '△同桂. This knight can jump to 2e or 4e. It cannot take anything on 2d.',
        2: '▲2四歩 gets the pawn out of the knight’s reach while clearing the rook’s file.',
        3: '△同歩 leaves a clear path from Sente’s rook to the pawn.',
        4: '▲同飛. The piece on 3c is a knight now, so the rook can come out safely.',
      },
      asks: { 0: '後手が歩を取り、角の道が開きました。飛車の前を守る駒をどうしますか？', 2: '桂に狙われた飛車先の歩を、攻めに使えますか？' },
      asksEn: {
        0: 'They took your pawn and opened the diagonal. How can you get rid of the piece guarding the way in for your rook?',
        2: 'The knight attacks the pawn in front of your rook. Can you turn that pawn into an attack?',
      },
    },
    pawnFirst,
    {
      kind: 'deviation',
      moves: '3g4e 3c8h+ 7i8h 4c5b P*4f B*6d',
      punishNote: '角を追った桂が、角交換の後は飛車に狙われます。歩で桂を守ると、その歩と先手の飛車が角の筋に並びます。',
      punishNoteEn:
        'The knight chases the bishop but comes under fire from Gote’s rook after the trade. A pawn can save the knight. That pawn and Sente’s rook then line up on a diagonal.',
      notes: {
        0: '▲４五桂は角を狙いますが、後手の飛車の前へ桂を出すことにもなります。',
        1: '△８八角成。狙われた角が、先手の角を取りながら王手をかけます。',
        2: '▲同銀と馬を取って王手を防ぎます。',
        3: '△５二銀と引くと、４二の飛車が４五の桂を狙います。桂は戻れませんが、持ち駒で支えられます。',
        4: '▲４六歩打。これで飛車が桂を取れば、歩で飛車を取り返せます。',
        5: '△６四角打。次に角で４六の歩を取られると、桂の支えがなくなり、２八の飛車も狙われます。▲３七角打なら歩を守れます。',
      },
      notesEn: {
        0: '▲4五桂 attacks the bishop but puts the knight on the same file as Gote’s rook.',
        1: '△8八角成 escapes the attack by taking Sente’s bishop with check.',
        2: '▲同銀 takes the horse and stops the check.',
        3: '△5二銀 clears the rook’s path to the knight on 4e. The knight can’t go back, but Sente has a way to defend it.',
        4: '▲4六歩打 protects the knight. If Gote’s rook takes the knight now, the pawn can take the rook.',
        5: '△6四角打 threatens to take the pawn on 4f. That would leave the knight undefended and attack the rook on 2h. Sente can guard the pawn with ▲3七角打.',
      },
    },
  ],
}

const silverStays = {
  kind: 'alt',
  moves: '4a5b',
  notes: { 0: '△５二金左。後手は金を囲いに近づけ、銀を３二に残しました。' },
  notesEn: { 0: '△5二金左 draws a gold toward the castle. The silver is still on 3b.' },
  branches: [
    {
      moves: '4h4g 6c6d 9g9f 9c9d',
      notes: {
        0: '▲４七銀と応援を呼びます。次に５六へ出れば、桂と一緒に４五を支えられます。',
        1: '△６四歩。６三を空け、５二の金が上がれるようにします。',
        2: '▲９六歩と端にも手を入れます。後手に９五まで伸ばされるのを防ぐ狙いです。',
        3: '△９四歩と受けました。角を取り返せる銀がいるので、先手は急がずに攻め駒を増やしていきます。',
      },
      notesEn: {
        0: '▲4七銀 brings up support. One step farther to 5f and the silver can help the knight cover 4e.',
        1: '△6四歩 clears 6c for the gold on 5b.',
        2: '▲9六歩 stakes a claim on the edge before Gote can take all the space there.',
        3: '△9四歩 meets Sente’s edge pawn. With Gote’s silver still on 3b, Sente can take time to bring more pieces forward.',
      },
      asks: { 0: '相手の銀は角を取り返せる位置にいます。仕掛けを待って、右側から応援を呼ぶには？' },
      asksEn: { 0: 'Their silver could take your bishop back. Hold off for a moment. Which piece on your right could you bring closer?' },
      comment: '４三に銀がいるときと、３二に残ったとき。角を取った後の３三を想像してください。',
      commentEn: 'Picture the piece on 3c after a bishop trade. The answer changes depending on whether their silver moved or stayed put.',
    },
    {
      kind: 'alt',
      moves: '9g9f 9c9d 4h4g',
      notes: {
        0: '▲９六歩と先に端を突いても、すぐには仕掛けずに待てます。',
        1: '△９四歩。後手も端の歩を一つ進めました。',
        2: '▲４七銀で攻めにもう一枚呼びます。後手の銀がまだ３二にいるためです。',
      },
      notesEn: {
        0: '▲9六歩 is another way to wait. Sente claims some space near the king.',
        1: '△9四歩 answers on the edge.',
        2: '▲4七銀 brings another attacker forward while Gote’s silver remains on 3b.',
      },
    },
    {
      kind: 'deviation',
      moves: '4f4e 4d4e 8h3c+ 3b3c',
      punishNote: '３二の銀が３三で角を取り返すと、銀がそのまま２四を守ります。歩を渡しても飛車の道が開きません。',
      punishNoteEn: 'With the silver still on 3b, it can take back on 3c and guard 2d itself. Sente gives up a pawn and the rook still can’t come out.',
      notes: {
        0: '▲４五歩と急ぐと、角交換の後で２筋の守りが残ります。',
        1: '△同歩と取って、後手は角交換を受けて立ちます。',
        2: '▲３三角成。２四を守る角は取れましたが、何が取り返すかが問題です。',
        3: '△同銀。３三の銀は２四を守ります。先手は歩を一枚失い、飛車はまだ前へ出られません。',
      },
      notesEn: {
        0: '▲4五歩 rushes the break. After the bishop trade, Gote can still guard against the rook.',
        1: '△同歩 opens the diagonal. This time Gote is happy to trade bishops.',
        2: '▲3三角成 removes the bishop. Now look at what can take back.',
        3: '△同銀. The silver now guards 2d. Sente is a pawn down and the way in is still blocked.',
      },
    },
  ],
}

export default {
  id: 'henachoko-vs-shikenbisha--knight',
  title: 'へなちょこ急戦：銀の位置で仕掛けを変える',
  titleEn: 'Henachoko Quick Attack: Watch Their Silver',
  myStrategy: 'henachoko',
  opponentStrategy: 'shikenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source: '右桂を使い、５七の歩を残すへなちょこ急戦の構えを参考にした独自の分岐。新ペタショック定跡（MIT）で序盤を照合し、銀の位置による違いをエンジンで検証。',
  goalFormation: '５七の歩と７九の銀を残したまま右桂を使う。銀が４三へ上がったのを見て仕掛け、飛車の引き場所を狙う角を交換してから２六へ戻る。',
  goalLabel: '飛車の引き場所まで確かめる',
  ideas: [
    {
      ja: '５筋の歩はそのままにして、右の桂を先に使います。桂が届くマスで歩をぶつけたら、桂で取り返す前に相手の飛車の通り道を見てください。',
      en: 'Leave the center pawn at home. Bring out the right knight and push a pawn where the knight can reach it. Before jumping again, look along their rook’s file.',
    },
    {
      ja: '相手の銀は斜めには動けても真横には動けません。角を交換したとき、銀で取り返せるかどうかが仕掛けの目安です。',
      en: 'A silver can step diagonally but cannot step sideways. Before you open the diagonal, check whether their silver could take your bishop back.',
    },
    {
      ja: '飛車を出す前に、相手の角がどこを見ているか確かめてください。角を別の場所に誘えば、飛車を取られずに歩を取り返せます。',
      en: 'Trace their bishop’s diagonal before bringing out your rook. Draw the bishop away and the rook can take a pawn without being taken in return.',
    },
    {
      ja: '飛車の逃げ道を相手の角が見ていたら、先にその角を取れないか探します。一度は危なかったマスに、交換の後なら戻れることがあります。',
      en: 'If their bishop covers your rook’s escape, see if you can trade that bishop first. The same square may be safe after the trade.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks2rg2/ppppp2pp/5sp2/9/2P3PR1/PP1PP1N1P/2K1GS3/LNSG4L w B2Pbp 1',
  rootComment: '平手の初形です。先手は右の桂を使う急戦を目指します。攻めの準備ができたとき、後手の銀はどこにいるでしょう。',
  rootCommentEn: 'From the starting position, Sente aims for a quick attack with the right knight. Where will Gote’s silver be when the knight is ready?',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b4b 5i6h 3a3b 6h7h 5a6b 4i5h 6b7b 3g3f 7b8b 2i3g 7a7b 4g4f',
    notes: {
      0: '▲２六歩。飛車の前の歩を進めて、後手陣に入る道を作ります。',
      1: '△３四歩で角の前が開きました。今は７七の歩が先手の角を隠しています。',
      2: '▲７六歩で二枚の角が向かい合いました。間に駒がなければ、どちらからでも交換できます。',
      3: '△４四歩が角の間に入りました。後手は今のところ角を交換せずに駒を組みます。',
      4: '▲２五歩。もう一つ突けば歩がぶつかります。後手がどう守るかを見てください。',
      5: '△３三角が２四を守ります。今、歩を交換して飛車で取り返すと、角に飛車を取られます。',
      6: '▲４八銀で右の桂が跳ぶ先の３七を支えます。５七の歩は動かさずにおきます。',
      7: '△４二飛で四間飛車です。二枚の角の間にある４四の歩を飛車が支えます。',
      8: '▲６八玉。右側で大駒を交換する前に、玉は左へ離れます。',
      9: '△３二銀。３三の角が取られたら、この銀で取り返せます。',
      10: '▲７八玉。７九の銀と６九の金が玉を守ります。右側の駒で攻める準備ができました。',
      11: '△６二玉。後手も飛車を振った側から玉を遠ざけます。',
      12: '▲５八金右と寄せると６八に金が利きます。右側の金も守りに参加できました。',
      13: '△７二玉。後手玉がさらに離れました。先手の２筋の攻めだけでは、すぐに王手にはなりません。',
      14: '▲３六歩で３七を空けました。４五に跳びたい右桂がここを足場にできます。',
      15: '△８二玉。後手玉は、飛車がいた場所まで移りました。',
      16: '▲３七桂は４五と２五を見ています。５筋の歩を残したまま桂を急ぐのが、へなちょこ急戦の特徴です。',
      17: '△７二銀が８二の玉に寄り添い、美濃囲いになりました。',
      18: '▲４六歩。あと一つ突くと角道を止めている歩にぶつかります。後手の左銀の動きを見てください。',
    },
    notesEn: {
      0: '▲2六歩 starts clearing a path for the rook.',
      1: '△3四歩 opens Gote’s bishop diagonal. The pawn on 7g still screens Sente’s bishop.',
      2: '▲7六歩 puts the bishops face to face. With nothing between them, either side can trade.',
      3: '△4四歩 stands between the bishops. Gote can build for a while without trading.',
      4: '▲2五歩 puts the pawns one push away from contact. Watch how Gote guards against the break.',
      5: '△3三角 guards 2d. Trade pawns and recapture with the rook now, and the bishop will take it.',
      6: '▲4八銀 covers 3g, where the right knight will land. Leave the pawn on 5g in place.',
      7: '△4二飛 sets up Fourth File Rook. The rook now backs the pawn that separates the bishops.',
      8: '▲6八玉 takes the king left, away from the side where the big pieces may be traded.',
      9: '△3二銀 can take back on 3c if Sente captures the bishop. Remember this silver.',
      10: '▲7八玉 brings the king under the protection of the silver on 7i and the gold on 6i.',
      11: '△6二玉 starts moving Gote’s king away from the rook, too.',
      12: '▲5八金右 brings the right gold across to cover 6h, just beside Sente’s king.',
      13: '△7二玉 takes the king farther away. Even if Sente’s rook breaks through, it won’t give check right away.',
      14: '▲3六歩 vacates 3g. From there the right knight can jump toward the middle.',
      15: '△8二玉 reaches the square where the rook started.',
      16: '▲3七桂 covers 4e and 2e. Getting the knight out while the center pawn stays home is the hallmark of the Henachoko Quick Attack.',
      17: '△7二銀 joins the king on 8b to form a Mino castle.',
      18: '▲4六歩 comes within one step of the pawn blocking the diagonal. Now watch the silver beside Gote’s rook.',
    },
    asks: {
      2: '相手の角がこちらを見ています。こちらの角も使えるようにするには？',
      4: '角の道が閉じました。飛車の前で、あと一歩でぶつかる形にできますか？',
      8: '戦いは盤の右側になりそうです。玉をどちらへ逃がしておきますか？',
      14: '真ん中の歩は残したまま、右桂が中央へ向かう足場を空けてください。',
      16: '今空けたマスに、後ろへ戻れない駒を進めてください。',
      18: '相手の角道を止めている歩に、どの歩を近づけますか？',
    },
    asksEn: {
      2: 'Their bishop now points your way. How can you bring yours into play too?',
      4: 'The bishop’s path is blocked. Can you get within one push of a pawn trade in front of your rook?',
      8: 'The fight is likely to be on your right. Which way should you move the king?',
      14: 'Keep your center pawn at home. Clear a landing square for the right knight on its way toward the middle.',
      16: 'Use the square you just cleared. Which piece can jump there but can never jump back?',
      18: 'Which pawn can you bring closer to the one blocking their bishop’s diagonal?',
    },
    branches: [
      {
        moves: '3b4c 4f4e',
        notes: {
          0: '△４三銀。４四の歩を飛車に代わって銀が支えます。３三の角のすぐ横に銀が来ました。',
          1: '▲４五歩。角を交換しても、４三の銀は３三へ真横に動けません。この違いを見て仕掛けます。',
        },
        notesEn: {
          0: '△4三銀. The silver takes over from the rook as the guard of the pawn on 4d. Now it sits right beside the bishop.',
          1: '▲4五歩 challenges the pawn. After a bishop trade the silver on 4c cannot step sideways to 3c. That’s the signal to start.',
        },
        asks: { 1: '相手の銀は角の真横です。角を交換しやすくなった今、どの歩をぶつけますか？' },
        asksEn: { 1: 'Their silver is next to the bishop. Which pawn can you offer now that the silver can’t take back on the bishop’s square?' },
        branches: [goldMovesUp, pawnTakes],
      },
      silverStays,
    ],
  },
}
