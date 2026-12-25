export default {
  id: 'kakugawari--gote',
  title: '後手の角換わり：すき間をなくして攻めを受ける',
  titleEn: 'Gote Bishop Exchange: Leave No Gaps and Hold',
  myStrategy: 'kakugawari',
  opponentStrategy: 'kakugawari',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '通常の角換わりで後手が銀４四・６三、桂７三、玉４二を配置する標準的な構想から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '後手玉４二、金３二・５二、銀５三・６三、桂７三、飛８一。４五の歩で狙われた銀を５三へ引き、２三へ歩を打って飛車を止め、飛車を一段目へ下げた形。双方に角の持ち駒があるため、打ち込まれるマスが残っていないことを確かめる。',
  goalLabel: '銀を引き、角を打たれる隙をなくした形',
  ideas: [
    {
      ja: '相手の銀と桂が同じマスに利いたら、次はそこへ歩を突いてきます。銀で取ると桂に取り返されて大損なので、先に銀の引き場所を用意しておきます。',
      en: 'When the opponent’s silver and knight cover the same square, a pawn push there comes next. Have a retreat ready for your silver, because if it takes that pawn the knight takes back and you lose a silver for a pawn.',
    },
    {
      ja: '相手の飛車が目の前まで来たら、歩で受ける前に、その飛車を取れる駒がないか見ます。角を持っているなら、飛車ともう一か所を同時に狙う打ち場所も探します。',
      en: 'When the enemy rook comes right up to you, look for a piece that can take it before you defend with a pawn. If you hold a bishop, also look for a drop that hits the rook and something else at once.',
    },
    {
      ja: '相手が歩や桂を前へ出した直後は、その駒が元いた場所の近くを見ます。守りが薄くなっていれば、そこが角の打ち場所です。',
      en: 'Right after the opponent pushes a pawn or jumps with a knight, look at the area it left. If the guard there has become thin, that is where your bishop belongs.',
    },
  ],
  goalSfen: 'lr5nl/4gkg2/p1nssp1pp/2ppp1p2/1p3P3/2PPS1P2/PPS1P1N1P/2GKG2R1/LN6L b BPb 1',
  rootComment:
    '後手番で角を取り合い、二枚の銀と桂を中央に集める戦い方です。角は盤から消えても、おたがいの手にあります。空いたマスにいつでも打たれるので、駒を動かしたら後ろに穴ができていないかを見ます。先に攻めてきた相手の隙に、こちらの角を打ち返すのが楽しみです。',
  rootCommentEn:
    'Playing Gote, trade bishops and gather two silvers and a knight in the center. The bishops leave the board but stay in both hands and can be dropped on any empty square, so after each move check for a hole behind it. When Sente attacks too early, Gote’s own bishop drop is the reward.',
  line: {
    moves: '2g2f 8c8d 7g7f 4a3b 2f2e 8d8e 8h7g 3c3d 7i8h 2b7g+ 8h7g 3a2b',
    notes: {
      0: '▲２六歩。先手は飛車の前の歩を進めてきました。次は２五、２四と来ます。',
      1: '△８四歩と、後手も飛車の前の歩を進めます。守るだけでなく、同じ速さで攻めの準備をします。',
      2: '▲７六歩で先手の角の道が開きました。',
      3: '△３二金で２三を守ります。先手の飛車が歩を交換して出てきても、中へは入れません。',
      5: '△８五歩と伸ばし、次に△８六歩を見せます。先手はほぼ必ず角を上げて受けてきます。',
      6: '▲７七角で８六を守りました。角が前へ出たので、後手から交換しやすくなります。',
      7: '△３四歩で角の道を開け、７七の角と向かい合わせます。',
      8: '▲８八銀は、角を取られたときに銀で取り返す準備です。',
      9: '△７七角成と取って王手をかけます。おたがいが角を手に持つ将棋になります。この戦い方を角換わりと呼びます。',
      10: '▲同銀と取り返しました。銀が７七に来て、８筋の守りも堅くなりました。',
      11: '△２二銀で、角のいた場所を埋めます。次に３三へ上がって２四を守る予定です。',
    },
    notesEn: {
      0: '▲2六歩 pushes the pawn in front of Sente’s rook. It will come on to 2e and 2d.',
      1: '△8四歩 pushes Gote’s rook pawn as well, preparing an attack at the same speed instead of only defending.',
      2: '▲7六歩 opens the diagonal of Sente’s bishop.',
      3: '△3二金 guards 2c. Even if Sente’s rook trades a pawn and comes forward, it cannot get inside.',
      5: '△8五歩 threatens △8六歩 next. Sente almost always answers by stepping the bishop up.',
      6: '▲7七角 guards 8f. The bishop has come forward, which makes it easier for Gote to trade it.',
      7: '△3四歩 opens the diagonal, so Gote’s bishop faces the one on 7g.',
      8: '▲8八銀 gets ready to take back with the silver if the bishop is captured.',
      9: '△7七角成 captures with check. Both sides will hold a bishop in hand, which gives the opening its name: Bishop Exchange.',
      10: '▲同銀 takes back. The silver on 7g also makes the eighth file harder to break.',
      11: '△2二銀 fills the square the bishop left. Next it goes up to 3c to guard 2d.',
    },
    asks: {
      3: '先手の飛車の歩が伸びてきます。飛車に入られる前に、守りの駒を一枚寄せてください。',
      9: '角と角が向かい合いました。おたがいに角を手に持つ将棋へ、こちらから進めてください。',
      11: '角がいなくなり、玉の左側に穴があきました。守りの駒でその穴を埋めてください。',
    },
    asksEn: {
      3: 'Sente’s rook pawn is advancing. Bring one defender over before the rook gets in.',
      9: 'The bishops face each other. Steer the game so that both sides hold a bishop in hand.',
      11: 'The bishop is gone and has left a hole beside your king. Fill it with a defender.',
    },
    branches: [
      {
        kind: 'main',
        moves: '6i7h 2b3c',
        notes: {
          0: '▲７八金で先手も左側を固めました。',
          1: '△３三銀で２四を守ります。先手が２筋の歩をぶつけても、この銀がいれば飛車が出てこられません。',
        },
        notesEn: {
          0: '▲7八金 firms up Sente’s left side.',
          1: '△3三銀 guards 2d. If Sente pushes the second-file pawn now, this silver keeps the rook from coming out.',
        },
        asks: { 1: '次に２筋の歩をぶつけられます。飛車が出てきたら取り返せるように、守りを一段前へ出してください。' },
        asksEn: { 1: 'Sente can push the second-file pawn next. Move a defender one step up so you can punish the rook if it comes out.' },
        branches: [
          {
            kind: 'main',
            moves: '3i4h 7a6b 4g4f 6c6d 4h4g 6b6c 3g3f 5c5d 5i6h 5a4b 6g6f 3c4d 4g5f 7c7d 4i5h 8a7c 2i3g 6a5b',
            notes: {
              1: '△６二銀と、もう一枚の銀も動かします。この銀は中央で先手の銀とにらみ合う役です。',
              2: '▲４六歩は、右の銀を４七から５六へ運ぶ道を作る手です。',
              3: '△６四歩で６三を空け、銀が中央へ出る道を作ります。',
              5: '△６三銀で中央の歩を支えます。先手の銀が５六へ来ても、５四へ出て向かい合えます。',
              7: '△５四歩で、先手の銀が５五へ出てくるのを防ぎます。',
              9: '△４二玉と金のそばへ寄ります。戦いになりやすい８筋からも離れます。',
              11: '△４四銀で５五と３五を見張ります。先手に４五の歩を突かれると狙われるので、引く場所も考えておきます。',
              12: '▲５六銀。歩の前に銀が座るこの形を腰掛け銀と呼びます。４五と６五の戦いを後ろから支えます。',
              13: '△７四歩で７三を空け、桂が跳ねる場所を作ります。',
              15: '△７三桂で６五に利かせます。先手が６筋から来たら、この桂で反撃できます。',
              16: '▲３七桂。銀と桂が両方４五に利きました。次は４五へ歩を突いてきます。',
              17: '△５二金で６三の銀を守り、玉のそばも固めます。角を打たれて二つ同時に狙われる隙を減らします。',
            },
            notesEn: {
              1: '△6二銀 develops the other silver. Its job is to face Sente’s silver in the center.',
              2: '▲4六歩 opens a road for Sente’s right silver through 4g to 5f.',
              3: '△6四歩 clears 6c so the silver can move toward the center.',
              5: '△6三銀 supports the central pawns. If Sente’s silver comes to 5f, this one can step up to 5d and face it.',
              7: '△5四歩 stops Sente’s silver from stepping to 5e.',
              9: '△4二玉 moves next to the gold and away from the eighth file, where fighting often starts.',
              11: '△4四銀 watches 5e and 3e. A pawn push to 4e would attack it, so keep a retreat in mind.',
              12: '▲5六銀 sits in front of its own pawn, a shape called Reclining Silver. It backs up fights on 4e and 6e.',
              13: '△7四歩 clears 7c for the knight.',
              15: '△7三桂 covers 6e. If Sente attacks on the sixth file, this knight can hit back.',
              16: '▲3七桂. Silver and knight both cover 4e now, so a pawn push to 4e is coming.',
              17: '△5二金 protects the silver on 6c and stands beside the king. A bishop drop now finds fewer loose pieces to hit.',
            },
            asks: {
              5: '先手の銀が中央へ向かっています。こちらの銀も、向かい合える位置まで進めてください。',
              15: '中央で戦いが起きたとき、銀だけでは力が足りません。攻めにも受けにも使える駒を足してください。',
              17: '先手の銀と桂がそろい、もうすぐ攻めてきます。守りのついていない銀がないか見て、一枚寄せてください。',
            },
            asksEn: {
              5: 'Sente’s silver is heading for the center. Bring yours to where it can face it.',
              15: 'Silvers alone are not enough for a fight in the center. Add a piece that can both attack and defend.',
              17: 'Sente’s silver and knight are ready to attack. Look for a silver of yours with no protection and bring a defender over.',
            },
            comment:
              '後手の形ができました。銀は４四と６三、桂は７三、金は３二と５二です。先手は４五、６五、３五のどこからでも攻めてこられます。何を狙われたかを見てから応えましょう。',
            commentEn:
              'Gote’s setup is ready: silvers on 4d and 6c, knight on 7c, golds on 3b and 5b. Sente can attack on 4e, 6e or 3e. See what is being attacked, then answer.',
            branches: [
              {
                kind: 'main',
                moves: '4f4e',
                notes: { 0: '▲４五歩で４四の銀を狙ってきました。取れそうに見えますが、４五には先手の銀と桂が利いています。' },
                notesEn: { 0: '▲4五歩 attacks the silver on 4d. The pawn looks free, but Sente’s silver and knight both cover 4e.' },
                branches: [
                  {
                    kind: 'main',
                    moves: '4d5c 2e2d 2c2d 2h2d P*2c 2d2h 8b8a',
                    notes: {
                      0: '△５三銀と引きます。銀を失わず、中央も守れます。後手の銀と金がおたがいに守り合う形です。',
                      1: '▲２四歩。３三に銀がいないので、飛車の前の歩を交換しに来ました。',
                      2: '△同歩と取ります。放っておくと、歩が成り込んできます。',
                      3: '▲同飛と出てきました。次は２三へ入る狙いです。',
                      4: '△２三歩打で飛車の入口をふさぎ、飛車も追い返します。歩一枚で二つの仕事ができました。',
                      5: '▲２八飛と戻りました。',
                      6: '△８一飛と一番下へ引きます。飛車が一段目を横に守るので、７一に角を打たれる心配が消えます。',
                    },
                    notesEn: {
                      0: '△5三銀 steps back. Gote keeps the silver, still guards the center, and the silvers and golds protect one another.',
                      1: '▲2四歩. No silver stands on 3c any more, so Sente comes to trade the rook’s pawn.',
                      2: '△同歩 takes. If Gote ignores it, the pawn promotes.',
                      3: '▲同飛 comes out and wants to enter on 2c.',
                      4: '△2三歩打 shuts the entrance and chases the rook away. One pawn does two jobs.',
                      5: '▲2八飛 goes home.',
                      6: '△8一飛 drops to the back rank. The rook now guards that rank sideways, so a bishop drop on 7a is no longer a worry.',
                    },
                    asks: {
                      0: '前へ出ていた銀が歩で狙われました。その歩を取ったら何に取り返されるかを数えてから、答えを決めてください。',
                      4: '飛車が目の前まで来ました。入口をふさぎながら追い返せる、いちばん安い受けは何ですか？',
                      6: '先手はまだ角を持っています。あなたの陣地の一番奥に、打ち込まれそうな穴があります。一手で広く見張れる形にしてください。',
                    },
                    asksEn: {
                      0: 'A pawn attacks your advanced silver. Count what would take back if you captured that pawn, then decide.',
                      4: 'The rook is right in front of you. What is the cheapest defense that shuts the entrance and chases it away?',
                      6: 'Sente still holds a bishop, and there is a hole on your back rank. Find one move that watches the whole rank.',
                    },
                    comment:
                      '先手の攻めを受け止めました。銀も金も守られ、角を打たれる穴もほとんどありません。形勢はほぼ互角です。次は先手が６筋か３筋を突くのを待ち、桂の跳ねや角打ちで反撃します。',
                    commentEn:
                      'Gote has absorbed the attack. The silvers and golds protect each other, and few squares are left for a bishop drop. The game is about even. Next, wait for a push on the sixth or third file and hit back with the knight or a bishop drop.',
                  },
                  {
                    kind: 'deviation',
                    moves: '4d4e 3g4e',
                    punishNote:
                      '歩を取ると、▲同桂で銀を取られます。手に入るのは歩一枚、失うのは銀一枚です。４五には先手の銀も利いているので、取り返しても損は消えません。',
                    punishNoteEn:
                      'Taking the pawn loses the silver to ▲同桂: one pawn gained, one silver lost. Sente’s silver covers 4e too, so capturing again does not repair the damage.',
                    comment: '先手は角と銀を手に持ち、桂も４五に残りました。取れる歩を見たら、そこに相手の駒がいくつ利いているかを先に数えましょう。',
                    commentEn:
                      'Sente holds a bishop and a silver, and the knight stays on 4e. When a pawn looks free, first count the enemy pieces that cover it.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '6f6e 7c6e 7g6f 8e8f 8g8f 8b8f P*8g 8f8a',
                notes: {
                  0: '▲６五歩。先手は６筋から攻めてきました。でも、そこには後手の桂が利いています。',
                  1: '△同桂と取り、７七の銀も狙います。６四の歩が後ろで桂を守っています。',
                  2: '▲６六銀と逃げ、桂に当ててきました。その代わり、銀が８筋の守りから離れました。',
                  3: '△８六歩とぶつけます。８六を守っていた銀が動いた、この瞬間を逃しません。',
                  4: '▲同歩と取りました。これで飛車の前が開きます。',
                  5: '△同飛と出て、もう一枚歩を手に入れます。',
                  6: '▲８七歩打で受けました。',
                  7: '△８一飛と一番下まで戻ります。飛車は攻めの道を通したまま、一段目も守れます。',
                },
                notesEn: {
                  0: '▲6五歩 attacks on the sixth file. But Gote’s knight covers that square.',
                  1: '△同桂 takes the pawn and attacks the silver on 7g. The pawn on 6d protects the knight.',
                  2: '▲6六銀 escapes and attacks the knight. In exchange, the silver has left the eighth file.',
                  3: '△8六歩 strikes at the moment the guard of 8f moves away.',
                  4: '▲同歩 takes, which opens the file for Gote’s rook.',
                  5: '△同飛 comes out and wins another pawn.',
                  6: '▲8七歩打 defends.',
                  7: '△8一飛 returns to the back rank, where the rook keeps its open file and guards the first rank too.',
                },
                asks: {
                  1: '先手が６筋を攻めてきました。そこに利いている駒で、取りながら次の狙いも作ってください。',
                  3: '銀が一枚、持ち場を離れました。その銀が守っていた筋を、すぐに攻めてください。',
                  7: '歩を手に入れたら長居は無用です。攻めの筋に残りながら、自分の陣地も守れる場所へ戻ってください。',
                },
                asksEn: {
                  1: 'Sente attacks on the sixth file. Capture with a piece that covers it and creates a new threat.',
                  3: 'A silver has left its post. Attack the file it was guarding right away.',
                  7: 'You have your pawn, so do not linger. Go back to a square that keeps the file and guards your camp.',
                },
                comment:
                  '歩を二枚手に入れ、桂は中央、飛車は開いた筋にいます。先手の早すぎる攻めで、こちらの駒が全部働きました。次は玉を△３一玉と寄せ、桂を守りながら攻めの機会を待ちます。',
                commentEn:
                  'Gote has won two pawns, with a knight in the center and the rook on an open file. Sente’s early push only woke Gote’s pieces up. Next, tuck the king in with △3一玉, keep the knight protected and look for a chance.',
              },
              {
                kind: 'alt',
                slip: [0, 4],
                moves: '3f3e 4d3e 5f4e B*1e 4e3d 1e3g+',
                notes: {
                  0: '▲３五歩。歩を捨てて、４四の銀を横へ誘い出してきました。',
                  1: '△同銀と取ります。この銀は取り返されません。３筋の歩が消え、桂の前も空きました。',
                  2: '▲４五銀と進み、３四と５四の歩を狙ってきました。先手の守りの銀が、自分の陣地から離れています。',
                  3: '△１五角打で、遠くから３七の桂を狙います。桂を守る駒はありません。',
                  4: '▲３四銀。先手は攻めに夢中で、桂が取られることを見ていません。',
                  5: '△３七角成で桂を取り、馬（成った角）ができました。２八の飛車にも当たっています。',
                },
                notesEn: {
                  0: '▲3五歩 gives up a pawn to pull the silver on 4d sideways.',
                  1: '△同銀 takes, and nothing can take the silver back. The third file is open and the space in front of Sente’s knight is empty.',
                  2: '▲4五銀 goes for the pawns on 3d and 5d. The silver has left Sente’s own camp behind.',
                  3: '△1五角打 attacks the knight on 3g from afar. Nothing protects that knight.',
                  4: '▲3四銀 is busy attacking and overlooks the knight.',
                  5: '△3七角成 takes the knight and makes a horse, a promoted bishop. It also attacks the rook on 2h.',
                },
                asks: {
                  1: '取れる駒は二枚あります。玉の近くの歩の並びをくずさないほうで取ってください。',
                  3: '先手の銀が前へ出て、後ろの桂が一枚で残りました。歩を守るより大きな得がないか、持ち駒で探してください。',
                  5: '先手は桂を守りませんでした。取りながら、次の駒も狙ってください。',
                },
                asksEn: {
                  1: 'Two of your pieces can take. Choose the one that leaves the row of pawns near your king unbroken.',
                  3: 'Sente’s silver has gone forward and left a knight alone. Look for something bigger than guarding a pawn, using your hand.',
                  5: 'Sente did not protect the knight. Take it and attack the next piece too.',
                },
                comment:
                  '桂を取り、馬が先手の飛車を追っています。△１五角に▲４八金と桂を守られたときは、△４六銀と進んで３七をもう一度狙います。次は△８一飛と引き、自分の陣地も整えます。',
                commentEn:
                  'Gote won a knight, and the horse is chasing the rook. If Sente had protected the knight with ▲4八金, △4六銀 would attack 3g again. Next, tidy Gote’s own camp with △8一飛.',
              },
              {
                kind: 'alt',
                slip: true,
                moves: '3g4e B*3g 2h2i 3g4f+',
                notes: {
                  0: '▲４五桂。先手は歩の準備をせずに、桂を跳ねてきました。桂のいた３七が空いています。',
                  1: '△３七角打で、飛車と４六の歩を同時に狙います。４五の桂を銀で取るより、こちらが得です。',
                  2: '▲２九飛と逃げました。歩を守る余裕はありません。',
                  3: '△４六角成と歩を取り、馬（成った角）を作ります。４五の桂は後ろの歩を失い、戻ることもできません。',
                },
                notesEn: {
                  0: '▲4五桂 jumps before the pawns are ready. The square 3g behind it is empty now.',
                  1: '△3七角打 attacks the rook and the pawn on 4f at the same time. This gains more than taking the knight with the silver.',
                  2: '▲2九飛 runs. There is no time to protect the pawn.',
                  3: '△4六角成 takes the pawn and makes a horse, a promoted bishop. The knight on 4e has lost its support and cannot go back.',
                },
                asks: {
                  1: '桂が跳ねて、元の場所が空きました。そこから飛車ともう一枚を同時に狙ってください。',
                  3: '飛車は逃げました。残ったほうを取りながら、角をもっと強い駒にしてください。',
                },
                asksEn: {
                  1: 'The knight jumped and left its square empty. Attack the rook and one more piece at once from there.',
                  3: 'The rook ran away. Take what is left and turn your bishop into something stronger.',
                },
                comment:
                  '歩を取り、馬を中央の近くに作りました。跳ねた桂は戻れないので、急いで取らなくても大丈夫です。▲４七金と馬を追われたら、△同馬▲同銀と金に替えて攻める手もあります。',
                commentEn:
                  'Gote won a pawn and has a horse near the center. The knight cannot go back, so there is no hurry to take it. If ▲4七金 chases the horse, Gote can also trade it for that gold with △同馬 ▲同銀 and keep attacking.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: [2],
            moves: '2e2d 2c2d 2h2d',
            notes: {
              0: '▲２四歩。３三の銀が守っているのに、先手は歩を交換しに来ました。',
              1: '△同歩と取ります。２四にはこのあとも銀が利いています。',
              2: '▲同飛と取ってきました。でも、ここは後手の銀が取れる場所です。',
            },
            notesEn: {
              0: '▲2四歩. Sente comes to trade pawns even though the silver on 3c is on guard.',
              1: '△同歩 takes. The silver still covers 2d after this.',
              2: '▲同飛 takes back, but the rook has landed on a square Gote’s silver covers.',
            },
            asks: { 1: '歩をぶつけられました。取ったあと、同じ場所へ飛車が来たらどうなるかまで考えてください。' },
            asksEn: { 1: 'A pawn is offered. Take it, and picture what happens if the rook comes to the same square.' },
            branches: [
              {
                kind: 'main',
                moves: '3c2d',
                notes: { 0: '△同銀で飛車をただで取りました。３三の銀が２四を守っていたからです。' },
                notesEn: { 0: '△同銀 wins the rook for nothing. This is why the silver on 3c mattered.' },
                asks: { 0: '飛車が目の前に来ました。受ける前に、取れる駒がないか見てください。' },
                asksEn: { 0: 'The rook has come right up to you. Before you defend, see whether something can take it.' },
                comment:
                  '飛車を丸ごと手に入れました。次に先手が▲２二歩や▲２三歩と打ってきても、あわてず金で受けます。落ち着いたら、取った飛車を先手の陣地へ打ちます。',
                commentEn:
                  'Gote has won a whole rook. If Sente drops a pawn on 2b or 2c, stay calm and answer with the gold. Once things settle, drop the new rook into Sente’s camp.',
              },
              {
                kind: 'deviation',
                moves: 'P*2c 2d2h',
                punishNote: 'いつもの癖で△２三歩と受けると、▲２八飛と逃げられます。２四の飛車は３三の銀で取れました。歩を打つ前に、取れる駒がないか見ます。',
                punishNoteEn:
                  'Defending with △2三歩 out of habit lets the rook go home with ▲2八飛. The silver on 3c could have taken it on 2d. Look for a capture before you drop a pawn.',
                comment: '負けにはなりませんが、飛車一枚の得を逃しました。相手の駒が近くに来たら、まず取れるかどうかを見ます。',
                commentEn: 'Gote is not lost, but a free rook got away. When an enemy piece comes close, first check whether you can take it.',
              },
            ],
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '2e2d 2c2d 2h2d B*3e',
        notes: {
          0: '▲２四歩。後手の銀が３三へ上がる前に、急いで歩を交換してきました。',
          1: '△同歩と取ります。放っておくと歩を成られます。',
          2: '▲同飛。今度は銀がまだ２二なので、この飛車は取れません。',
          3: '△３五角打で、２四の飛車と５七の歩を一本の斜めの線で狙います。飛車が逃げれば、角が成れます。',
        },
        notesEn: {
          0: '▲2四歩 hurries the pawn trade before Gote’s silver reaches 3c.',
          1: '△同歩 takes. Left alone, the pawn would promote.',
          2: '▲同飛. The silver is still on 2b, so this time Gote cannot take the rook.',
          3: '△3五角打 attacks the rook on 2d and the pawn on 5g along one diagonal. If the rook runs, the bishop promotes.',
        },
        asks: {
          1: '歩がぶつかりました。成られるのを防ぎながら、先手の飛車を前へ誘い出してください。',
          3: '飛車が前へ出てきましたが、駒では取れません。持ち駒を使い、飛車と敵陣の両方を一手で狙ってください。',
        },
        asksEn: {
          1: 'The pawns have met. Stop the promotion, and at the same time let Sente’s rook be drawn forward.',
          3: 'The rook is out, but no piece can take it. Use your hand to aim at the rook and the enemy camp with one move.',
        },
        branches: [
          {
            kind: 'main',
            moves: '2d2h 3e5g+ B*2d 5g2d 2h2d B*5g',
            notes: {
              0: '▲２八飛と逃げました。角の前が空きます。',
              1: '△５七角成と歩を取り、馬（成った角）を作りました。',
              2: '▲２四角打。先手は自分の角をぶつけて、強い馬を消しに来ました。',
              3: '△同馬と取ります。角どうしの交換なので損はなく、歩を取った得が残ります。',
              4: '▲同飛と取り返しましたが、飛車がまた同じ場所に出てきました。',
              5: '△５七角打。もう一度、同じ斜めの線から飛車を狙います。今度は敵陣に打ったので、次に動けばすぐ成れます。',
            },
            notesEn: {
              0: '▲2八飛 runs, and the bishop’s road is open.',
              1: '△5七角成 takes a pawn and makes a horse, a promoted bishop.',
              2: '▲2四角打 offers Sente’s own bishop to get rid of the strong horse.',
              3: '△同馬 takes. It is bishop for bishop, so Gote keeps the pawn already won.',
              4: '▲同飛 takes back, but the rook stands on the same bad square again.',
              5: '△5七角打 attacks the rook on the same diagonal once more. This time the bishop is already in Sente’s camp, so its next move can promote.',
            },
            asks: {
              1: '飛車が逃げて、角の道が通りました。得をしながら角を強くしてください。',
              5: '飛車がさっきと同じ場所に来ました。同じ斜めの線を、今度はもっと敵陣の奥から使えませんか？',
            },
            asksEn: {
              1: 'The rook ran and your bishop’s road is open. Gain something while making the bishop stronger.',
              5: 'The rook is back where it was. Can you use the same diagonal, this time from deeper in the enemy camp?',
            },
            comment:
              '歩を一枚得して、次は角が必ず成れます。飛車が▲２八飛と引いたら△８四角成と戻り、安全な場所に馬を置きます。そのあと△２三歩で飛車先も閉じます。',
            commentEn:
              'Gote is a pawn ahead and the bishop will promote next. After ▲2八飛, bring it back with △8四角成 to a safe square, then close the file with △2三歩.',
          },
          {
            kind: 'alt',
            moves: '2d3d 3e5g+ B*2d P*3c 2d5g 3c3d',
            notes: {
              0: '▲３四飛と、逃げながら歩を取りました。角を避けたつもりですが、飛車が狭い場所に入っています。',
              1: '△５七角成と歩を取り、馬（成った角）を作ります。先手玉のすぐ前です。',
              2: '▲２四角打で馬を狙い、同時に飛車も助けようとしてきました。',
              3: '△３三歩打で、逃げずに飛車を狙います。馬を取られても、飛車が取れれば損ではありません。',
              4: '▲５七角と馬を取りました。',
              5: '△３四歩で飛車を取ります。角を渡して飛車をもらいました。',
            },
            notesEn: {
              0: '▲3四飛 escapes and takes a pawn, but the rook has gone into a tight spot.',
              1: '△5七角成 takes a pawn and makes a horse, a promoted bishop, right in front of Sente’s king.',
              2: '▲2四角打 attacks the horse and tries to help the rook.',
              3: '△3三歩打 attacks the rook instead of running. If Sente takes the horse, Gote takes the rook.',
              4: '▲5七角 takes the horse.',
              5: '△3四歩 takes the rook. Gote gave a bishop and got a rook.',
            },
            asks: { 3: '馬が狙われました。でも、相手にも逃げにくい大きな駒があります。逃げずに、安い駒で狙い返せませんか？' },
            asksEn: { 3: 'Your horse is attacked. But your opponent also has a big piece that is short of room. Can a cheap piece attack it back?' },
            comment: '角と飛車の交換になり、後手は盤上と手に飛車が一枚ずつあります。次は△３三銀と上がって玉の左側を固め、飛車を打つ場所を探します。',
            commentEn:
              'A bishop was traded for a rook, so Gote has one rook on the board and one in hand. Next, play △3三銀 to firm up beside the king, then look for a place to drop the rook.',
          },
        ],
      },
    ],
  },
}
