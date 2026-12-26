export default {
  id: 'shikenbisha-vs-ponponkei--basic',
  title: '四間飛車対ポンポン桂：桂を取り、龍を受け止める',
  titleEn: 'Fourth File Rook vs Pon-pon Knight: Win the Knight, Hold Off the Dragon',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '四間飛車への早い桂跳ねと、角交換後の飛車４一・金４二という標準的な守備構想を新ペタショック定跡（MIT）の候補手と照合。歩の受けとの違いと玉の選択を独立した比較として構成し、説明を新しく執筆。',
  goalFormation:
    '後手四間飛車は、銀を４三、金を５二に置いて早い桂跳ねを待つ。桂を歩で取り、角交換の後は飛車を４一、金を４二に寄せて、龍ができても取られる駒を残さない。',
  goalLabel: '桂を取り、龍には駒のつながりで備える',
  ideas: [
    {
      ja: '相手が歩を突いて右の桂の跳ねるマスを空けたら、早い攻めの合図です。桂が来る前に銀を上げ、桂を取る歩の後ろを厚くしておきます。',
      en: 'When they push a pawn to clear a square for the right knight, a quick attack is coming. Raise a silver before the knight jumps, so that the pawn that will take it has support behind it.',
    },
    {
      ja: '桂をただで取れるときは取りますが、その前に、取った歩がどの線を開けるかを見ます。駒得と引き換えに次は角と飛車が狙われるので、その受けを用意します。',
      en: 'When a knight offers itself, take it, but first see which line your capturing pawn opens. The material is worth having, but be ready for the attack on your bishop and rook that follows.',
    },
    {
      ja: '飛車の成り込みを止められないときは、歩で壁を作るより、残る駒どうしをつなぎます。龍ができても取れる駒がなければ、駒得がそのまま残ります。',
      en: 'When you cannot stop their rook from promoting, connect your pieces instead of building a pawn wall. A dragon with nothing to capture leaves you with the material you won.',
    },
    {
      ja: '角どうしが向かい合ったまま相手が別の筋を攻めたら、王手で角を取れないか確かめます。王手なら相手の攻めは止まり、こちらだけが得をします。',
      en: 'When the bishops face each other and they attack somewhere else, check whether you can take the bishop with check. Their attack has to stop, and the gain is all yours.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks1gr3/ppp2sbpp/3pppp2/7P1/2P1P1P2/PP1PSPN1P/1BKGGS1R1/LN6L b - 1',
  rootComment:
    '先手が右桂を▲３七桂から▲４五桂と早く跳ねて攻めてくる「ポンポン桂」への受け方です。桂は歩で取れますが、その瞬間に角道が開き、角交換と２筋の飛車の攻めが続きます。駒得を守り切るために、桂を取った後に何が当たっているかと、金と飛車で支える場所を考えてください。',
  rootCommentEn:
    'Defend against Pon-pon Knight, in which Sente jumps the right knight early to 3g and 4e. A pawn can capture it, but that opens the diagonal, and a bishop trade and rook attack on the second file follow. To keep the material won, look at what is attacked after the capture and which squares Gote’s gold and rook must support.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b4b 5g5f 3a3b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 6i6h 5c5d 3g3f 3b4c 2i3g 6c6d',
    asks: {
      5: '相手の飛車の前の歩が近づいてきました。次に歩がぶつかる場所を、先に守ってください。',
      7: '前へ出た４筋の歩には、後ろの支えがありません。いちばん強い駒で支えてください。',
      23: '先手は桂を跳ねる場所を空けました。桂が来る前に、４四の歩の守りを厚くしてください。',
    },
    asksEn: {
      5: 'The pawn in front of their rook is getting close. Guard the square where the pawns would meet next.',
      7: 'Your pawn on the fourth file has nothing behind it. Support it with your strongest piece.',
      23: 'Sente has cleared a square for the knight. Strengthen your pawn on 4d before the knight arrives.',
    },
    notes: {
      1: '△３四歩で角の道を開けます。角が動けるようになり、あとで３三へ上がれます。',
      3: '△４四歩は角の道を閉じるだけでなく、桂が４五へ跳んできたときに取る歩にもなります。',
      5: '△３三角で２四を守ります。ただし、桂が４五へ跳ねると当たりになる位置でもあります。',
      7: '△４二飛で４四の歩を支えます。飛車を左から四つ目の筋で使うので、四間飛車と呼びます。',
      9: '△３二銀。あとで４三へ上がり、４四の歩を守る準備です。',
      11: '△６二玉。飛車のいる側で戦いになるので、玉を反対側へ動かし始めます。',
      13: '△７二玉と、もう一歩戦いの場所から離れます。',
      15: '△８二玉で、先手の飛車と桂からいちばん遠い場所に着きました。',
      17: '△７二銀で玉の横を守ります。早い攻めが来る前に、玉の形を整えておきます。',
      19: '△５二金。玉の側へ寄りながら、４二と４三にも利かせます。あとで龍が入ってきたときに働く金です。',
      21: '△５四歩。先手の歩や銀が５筋から出てくるのを抑えます。',
      22: '▲３六歩で３七を空け、桂の攻めを準備します。',
      23: '△４三銀で４四の歩と３四の歩を守ります。この歩が４五へ進んでも、４筋には銀と飛車が残ります。',
      24: '▲３七桂で、次の▲４五桂が３三の角に当たります。',
      25: '△６四歩は、先手の攻めを待ちながら反対側に反撃の歩を用意する手です。',
    },
    notesEn: {
      1: '△3四歩 opens the bishop’s line, so the bishop can later step up to 3c.',
      3: '△4四歩 closes the diagonal and will also be the pawn that captures a knight on 4e.',
      5: '△3三角 guards 2d, though a knight on 4e would attack the bishop there.',
      7: '△4二飛 supports the pawn on 4d. A rook on the fourth file, counted from the player’s left, is called a Fourth File Rook.',
      9: '△3二銀 prepares to step to 4c, where the silver guards the pawn on 4d.',
      11: '△6二玉. The fight will be on the rook’s side, so the king starts walking to the other side.',
      13: '△7二玉 takes one more step away from the fight.',
      15: '△8二玉 reaches the spot farthest from Sente’s rook and knight.',
      17: '△7二銀 guards the king’s side before the quick attack arrives.',
      19: '△5二金 moves toward the king and also covers 4b and 4c. This gold will matter when a dragon comes in.',
      21: '△5四歩 holds back Sente’s pawn and silver on the fifth file.',
      22: '▲3六歩 clears 3g and prepares the knight attack.',
      23: '△4三銀 guards the pawns on 4d and 3d. Even if the pawn captures on 4e, the silver and rook remain on the file.',
      24: '▲3七桂 prepares ▲4五桂, which would attack the bishop on 3c.',
      25: '△6四歩 waits for the attack while preparing counterplay on the other side.',
    },
    comment: '先手の桂は、次に４五へ跳べます。そこへ来た桂は４四の歩で取れますが、歩が動くと角の道も開きます。取ったあとの受けまで見ておきます。',
    commentEn:
      'Sente’s knight can jump to 4e next. The pawn on 4d can take it there, but moving that pawn opens the bishop line. Look ahead to the defense after the capture.',
    branches: [
      {
        kind: 'main',
        moves: '3g4e',
        notes: { 0: '▲４五桂は桂を捨てて角の道を開かせる攻めです。３三と５三を同時に狙っています。' },
        notesEn: { 0: '▲4五桂 offers the knight to open the diagonal and aims at both 3c and 5c.' },
        branches: [
          {
            kind: 'main',
            moves: '4d4e',
            asks: { 0: '桂が角に当たってきました。逃げる前に、その桂を取れる駒がないか確かめてください。' },
            asksEn: { 0: 'The knight attacks your bishop. Before retreating, check whether anything can capture it.' },
            notes: { 0: '△同歩で桂を得しました。その代わり角の道が開いたので、次は３三の角が狙われます。' },
            notesEn: { 0: '△同歩 wins the knight. In return the diagonal opens, and the bishop on 3c becomes the next target.' },
            branches: [
              {
                kind: 'main',
                moves: '8h3c+ 2a3c 2e2d 2c2d 2h2d',
                asks: { 1: '角を取られ、馬が飛車や銀に当たっています。桂で取り返せば、もう一つ別の駒にも当たります。どう取りますか？' },
                asksEn: { 1: 'Your bishop was taken, and the horse attacks your rook and silver. Take it back with the piece that also hits something else.' },
                notes: {
                  0: '▲３三角成と交換します。桂を損した分を、飛車の成り込みで取り戻す考えです。',
                  1: '△同桂で馬を取り、桂が２五の歩に当たりました。ただし角がいなくなり、２四を守る駒は減っています。',
                  2: '▲２四歩。角の守りが消えた２筋を突破する狙いです。',
                  3: '△同歩と取ります。放っておくと、▲２三歩成と金と同じ強さの駒を作られます。',
                  4: '▲同飛で飛車が前に出ました。次は▲２三飛成や▲２一飛成で龍を作る狙いです。',
                },
                notesEn: {
                  0: '▲3三角成 trades bishops, hoping to make up for the lost knight by breaking in with the rook.',
                  1: '△同桂 takes the horse and attacks 2e. With the bishop gone, however, 2d has lost a defender.',
                  2: '▲2四歩 aims to break through the second file now that the bishop no longer guards it.',
                  3: '△同歩 takes it. Left alone, ▲2三歩成 would make a piece as strong as a gold.',
                  4: '▲同飛 brings the rook forward, threatening to promote with ▲2三飛成 or ▲2一飛成.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '4b4a',
                    asks: { 0: '先手の飛車はもう止められません。成られても、いちばん下の段で暴れられないように備えてください。' },
                    asksEn: { 0: 'You cannot stop Sente’s rook from promoting. Prepare so that it cannot run wild on your back rank.' },
                    notes: { 0: '△４一飛と引き、一段目を飛車で守ります。▲２一飛成と入られても飛車で取れ、１一の香も支えています。' },
                    notesEn: { 0: '△4一飛 guards the back rank. The rook could capture on 2a, and it also protects the lance on 1a.' },
                    branches: [
                      {
                        kind: 'main',
                        moves: '2d2c+ 5b4b',
                        asks: { 1: '龍が桂に当たっています。桂、銀、飛車の三枚をまとめて支えてください。' },
                        asksEn: { 1: 'The dragon attacks your knight. Support the knight, silver and rook together.' },
                        notes: {
                          0: '▲２三飛成で龍ができました。龍は飛車が成った駒で、斜めにも一マス動けます。３三の桂に当たっています。',
                          1: '△４二金で３三の桂、４三の銀、４一の飛車が全部つながりました。龍を作られても、すぐに取られる駒を残さないのが大切です。',
                        },
                        notesEn: {
                          0: '▲2三飛成 makes a dragon, a promoted rook that can also step one square diagonally. It attacks the knight on 3c.',
                          1: '△4二金 connects the knight on 3c, silver on 4c and rook on 4a. Even against a dragon, the point is to leave nothing hanging.',
                        },
                        comment:
                          '龍は作られましたが、取られる駒はありません。桂一枚の得がそのまま残っています。▲３三龍には△同金と取れます。次は△３二金と寄って、龍を追い返します。',
                        commentEn:
                          'Sente has a dragon but nothing to capture, so Gote keeps the extra knight. If ▲3三龍, the gold takes it. Next, △3二金 attacks the dragon and drives it back.',
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '2d2a+ 4a2a B*3b 4c3b',
                        asks: {
                          1: '先手はいちばん奥まで成り込んできました。飛車を引いた理由を思い出してください。',
                          3: '打たれた角が飛車と銀に当たっています。逃げる前に、その角を取れる駒がないか確かめてください。',
                        },
                        asksEn: {
                          1: 'Sente promoted on your back rank. Remember why you pulled the rook back.',
                          3: 'The dropped bishop attacks your rook and silver. Before you run, check whether one of your pieces can take it.',
                        },
                        notes: {
                          0: '▲２一飛成。奥まで進みましたが、４一の飛車が横に利いている場所です。',
                          1: '△同飛で龍を取りました。飛車を４一へ引いておいた効果です。',
                          2: '▲３二角と打ち、２一の飛車と４三の銀を同時に狙います。けれども、角を守る駒がいません。',
                          3: '△３二銀と角をただで取ります。銀は斜め後ろにも動ける駒です。',
                        },
                        notesEn: {
                          0: '▲2一飛成 goes all the way in, but the rook on 4a covers that square along the rank.',
                          1: '△同飛 takes the dragon. This is why the rook stepped back to 4a.',
                          2: '▲3二角 is dropped to attack the rook on 2a and the silver on 4c at the same time, but nothing protects it.',
                          3: '△3二銀 takes the bishop for free. A silver can also move diagonally backward.',
                        },
                        comment: '桂に続いて、飛車と角も得しました。先手の飛車がいなくなった２筋は空いているので、次は△２九飛成と進んで龍を作ります。',
                        commentEn:
                          'After the knight, Gote has won a rook and a bishop too. The second file is empty without Sente’s rook, so next △2九飛成 makes a dragon.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: 'P*2c 2d2c+',
                    punishNote: '２三には守りの駒がいません。打った歩をただで取られ、そのうえ龍を作られます。',
                    punishNoteEn: 'Nothing protects 2c. The dropped pawn is taken for free, and the rook becomes a dragon as well.',
                    notes: {
                      0: '△２三歩。いつもの受け方ですが、支える角がもういません。',
                      1: '▲２三同飛成と歩を取りながら成り込みました。次は３三の桂が狙われます。',
                    },
                    notesEn: {
                      0: '△2三歩 is the usual way to stop a rook, but the bishop that would support it is gone.',
                      1: '▲2三同飛成 takes the pawn and promotes. The knight on 3c is the next target.',
                    },
                    comment: '歩を一枚損して、龍の攻めも止まりません。飛車の前に歩を打つのは、その歩を支える駒があるときだけです。',
                    commentEn: 'Gote lost a pawn and did not stop the dragon. Drop a pawn in front of a rook only when another piece supports it.',
                  },
                  {
                    kind: 'alt',
                    moves: 'P*2b B*3a 4b4a 3a2b+ 5b4b',
                    asks: {
                      2: '打ち込まれた角が飛車に当たっています。逃げながら、逆にその角を攻めてください。',
                      4: '馬が桂を狙っています。飛車を動かさずに、桂と銀を守ってください。',
                    },
                    asksEn: {
                      2: 'The dropped bishop attacks your rook. Step away and attack that bishop in return.',
                      4: 'The horse is after your knight. Protect the knight and silver without moving the rook.',
                    },
                    notes: {
                      0: '△２二歩は２筋に壁を作る受けですが、持ち角の打ち込みに狙われます。',
                      1: '▲３一角は飛車に当たり、同時に２二の歩を飛車と二枚で狙う厳しい打ち込みです。',
                      2: '△４一飛と一つ引けば、すぐ横の３一の角に当たります。',
                      3: '▲２二角成と歩を取りながら逃げ、馬になりました。',
                      4: '△４二金で３三の桂を守ります。歩の受けを破られた分、△４一飛と先に引く受け方より損をしています。',
                    },
                    notesEn: {
                      0: '△2二歩 builds a wall on the second file, but it can be attacked by a bishop drop.',
                      1: '▲3一角 attacks the rook and joins Sente’s own rook in attacking the pawn on 2b.',
                      2: '△4一飛 steps back one square and attacks the bishop right beside it.',
                      3: '▲2二角成 escapes with a capture and becomes a horse.',
                      4: '△4二金 protects the knight on 3c. The pawn wall was broken, so this is worse than retreating the rook to 4a first.',
                    },
                    comment: '指せる手ですが、歩を取られて馬も作られました。互角に近い形です。先に△４一飛と引いておけば、桂得がそのまま残りました。',
                    commentEn:
                      'This is playable, but Gote lost the pawn and let Sente make a horse, so the game is close to even. Pulling the rook to 4a first keeps the extra knight.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '2e2d 3c8h+',
                asks: { 1: '先手は角交換をせずに２筋を攻めてきました。角の道が開いている今、相手がほかの手を指せなくなる一手を探してください。' },
                asksEn: {
                  1: 'Sente attacks on the second file without trading bishops. The diagonal is open. Find the move that leaves them no time for anything else.',
                },
                notes: {
                  0: '▲２四歩と急ぎましたが、角のにらみ合いを放置しています。',
                  1: '△８八角成は王手なので、先手は２筋の攻めを続けられません。後手は桂に続いて角も手にしました。',
                },
                notesEn: {
                  0: '▲2四歩 hurries on the second file but leaves the bishops facing each other.',
                  1: '△8八角成 is check, so Sente cannot continue on the second file. Gote adds a bishop to the captured knight.',
                },
                branches: [
                  {
                    kind: 'main',
                    slip: [2],
                    moves: '7h8h 2c2d 2h2d B*3c 8h7h 3c2d',
                    asks: {
                      1: '王手の間に、ぶつかった歩が残っています。成られて困る歩を片付けてください。',
                      3: '先手の玉と飛車を、別々の斜めの道から同時に狙えるマスはどこですか？',
                    },
                    asksEn: {
                      1: 'The pawn that attacked you is still there. Remove it before it promotes.',
                      3: 'Where can you give check along one diagonal and attack the rook along the other?',
                    },
                    notes: {
                      0: '▲同玉と馬を取り返しました。けれども、玉が角の道の上に出ています。',
                      1: '△同歩と取り、歩が成って金と同じ動きの「と金」になるのを防ぎます。',
                      2: '▲同飛と出てきました。角を一枚持たれているのを忘れています。',
                      3: '△３三角。斜めに五マス先の８八の玉に王手です。もう一方の斜めには２四の飛車がいます。',
                      4: '▲７八玉と、王手から逃げました。',
                      5: '△２四角で飛車をただで取りました。',
                    },
                    notesEn: {
                      0: '▲同玉 takes the horse, but the king now stands on the long diagonal.',
                      1: '△同歩 takes the pawn so that it cannot promote.',
                      2: '▲同飛 comes forward and forgets that Gote holds a bishop.',
                      3: '△3三角 gives check five squares away on 8h. One step along the other diagonal sits the rook on 2d.',
                      4: '▲7八玉 steps out of the check.',
                      5: '△2四角 takes the rook for free.',
                    },
                    comment: '王手をしながら飛車も狙う「王手飛車」が決まりました。桂に続いて飛車も得しています。次は△２九飛と敵陣に打ちます。',
                    commentEn: 'A check that also attacks the rook wins it outright. Gote is ahead by a knight and a rook. Next, drop the rook with △2九飛.',
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '7h6i 8h9i 2d2c+ N*8d',
                    asks: {
                      1: '玉が逃げたので、あなたの馬は取られませんでした。すぐ横に、ただで取れる駒があります。',
                      3: '先手はと金を作りました。先手の攻めより速く、次に歩を取りながら玉の近くへ跳べる駒を用意してください。',
                    },
                    asksEn: {
                      1: 'The king ran, so your horse was not taken. Something free stands right next to it.',
                      3: 'Sente made a promoted pawn. Be faster: prepare a piece that can jump in next to Sente’s king and take a pawn on the way.',
                    },
                    notes: {
                      0: '▲６九玉と逃げると、角を損したままになります。',
                      1: '△９九馬と香を取りました。桂、角、香の三枚を得しています。',
                      2: '▲２三歩成とと金を作り、３二や３三へ進もうとしています。',
                      3: '△８四桂と打ちます。次に△７六桂と歩を取って跳び、玉のすぐそばに攻め駒を増やせます。',
                    },
                    notesEn: {
                      0: '▲6九玉 runs away but leaves Sente a bishop down.',
                      1: '△9九馬 takes the lance. Gote is ahead by a knight, a bishop and a lance.',
                      2: '▲2三歩成 makes a promoted pawn that wants to come to 3b or 3c.',
                      3: '△8四桂. Next it can take the pawn with △7六桂 and stand close to the king.',
                    },
                    comment: '後手は桂を使っても、角と香を多く持っています。２筋で駒を取られても、玉は反対側の８二にいるので安全です。△７六桂から攻めます。',
                    commentEn:
                      'Even after using the knight, Gote is a bishop and a lance ahead. Losing something on the second file is fine, because the king is far away on 8b. Attack with △7六桂.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '5g4f 3c8h+ 7h8h 4e4f 4g4f',
                asks: {
                  1: '先手は銀を前に出し、角のにらみ合いをそのままにしました。先に動いて、相手の玉を引き出してください。',
                  3: '角の交換が済みました。前へ出てきた先手の銀は、あなたのどの駒の目の前にいますか？',
                },
                asksEn: {
                  1: 'Sente advanced a silver and left the bishops facing each other. Move first and draw the king out.',
                  3: 'The bishops are traded. Which of your pieces is Sente’s advanced silver standing right in front of?',
                },
                notes: {
                  0: '▲４六銀。４五の歩を狙って、銀を前に出してきました。',
                  1: '△８八角成と王手で交換します。角どうしの交換なので、桂を得した分はそのまま残ります。',
                  2: '▲同玉と取り返し、玉が囲いの外へ出ました。',
                  3: '△４六歩で銀を取ります。桂を取った歩が、もう一枚取りました。',
                  4: '▲同歩と取り返しても、歩と銀の交換です。',
                },
                notesEn: {
                  0: '▲4六銀 brings a silver forward to attack the pawn on 4e.',
                  1: '△8八角成 trades bishops with check. Bishop for bishop is even, so the extra knight stays.',
                  2: '▲同玉 takes back, and the king leaves its castle.',
                  3: '△4六歩 takes the silver. The pawn that won the knight has won another piece.',
                  4: '▲同歩 takes back, but that is a silver for a pawn.',
                },
                comment: '桂に続いて銀も得しました。先手の玉は長い斜めの線の上に出ているので、次は△３三角と打つ王手が狙えます。',
                commentEn:
                  'After the knight, Gote has won a silver too. Sente’s king stands on the long diagonal, so a bishop drop with check on 3c is the next idea.',
              },
            ],
          },
          {
            kind: 'deviation',
            moves: '3c2b 2e2d 2c2d 2h2d',
            punishNote: '角を２二へ引くと、２四に利くのは２三の歩だけです。先手は４五の桂を残したまま、歩交換から２四へ飛車を出せます。',
            punishNoteEn:
              'If the bishop retreats to 2b, only the pawn on 2c covers 2d. Sente keeps the knight on 4e and can trade pawns to bring the rook to 2d.',
            notes: {
              0: '△２二角。角に当たると逃げたくなりますが、桂をただで取れる機会を逃しています。',
              1: '▲２四歩。角の守りが外れた２筋をすぐに攻めてきます。',
              2: '△同歩と取ります。',
              3: '▲同飛。先手は次に２三で飛車を成る狙いです。',
            },
            notesEn: {
              0: '△2二角. Running from an attack feels natural, but it misses the chance to take a knight for free.',
              1: '▲2四歩 attacks the second file at once, because the bishop no longer guards it.',
              2: '△同歩 takes the pawn.',
              3: '▲同飛 brings the rook forward and threatens to promote on 2c.',
            },
            comment: '先手の桂と飛車が両方とも働いています。駒が狙われたら、逃げる前に、狙ってきた駒を取れないか確かめます。',
            commentEn: 'Sente’s knight and rook are both working now. When a piece is attacked, first check whether you can take the attacker.',
          },
        ],
      },
    ],
  },
}
