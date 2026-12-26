export default {
  id: 'ittezon-vs-hayakurigin',
  title: '一手損角換わり対早繰り銀：銀を止め、飛車も追い返す',
  titleEn: 'Tempo-loss Bishop Exchange vs Rapid Silver: Stop the Silver, Chase the Rook',
  myStrategy: 'ittezon',
  opponentStrategy: 'hayakurigin',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '一手損角換わりと早繰り銀の基本形をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '後手は３四の銀で３五の歩を支え、４六まで出た先手の銀を止めた。２三の金が銀を守りながら飛車を追い返し、２七の歩がその飛車に当たっている。おたがいに角を持ち駒にしている。',
  goalLabel: '早繰り銀を止め、飛車も追い返す',
  ideas: [
    {
      ja: '相手の銀が一つ上がったら、その前にある歩を見ます。どの歩が進むかで銀の通る筋が分かるので、行き先が決まる前に金銀を寄せておきます。',
      en: 'When their silver takes its first step, look at the pawns ahead of it. The one that moves up shows which file the silver will use, so gather a gold and silver before the route is settled.',
    },
    {
      ja: '相手が銀の攻めを急いでいたら、反対側の金がまだ初めの位置にいるかを確かめます。守りが届かないなら、飛車の前の歩を交換し、空いた筋に持ち歩を打って反撃できます。',
      en: 'When they rush a silver forward, check whether the gold on the other side is still at home. If it cannot help, trade the pawn in front of your rook and strike back by dropping a pawn on the open file.',
    },
    {
      ja: '狙っていた弱点を相手が一手で直したら、反撃は取りやめて受けに切り替えます。相手もその一手だけ攻めが遅れたので、銀を前へ出して押さえる時間があります。',
      en: 'When they repair the weakness you were aiming at, drop the counterattack and switch to holding. Their attack is one move slower too, which gives you time to step up with a silver.',
    },
    {
      ja: '相手の飛車が前へ出てきたら、正面を歩で止める前に、飛車の横を見ます。横に守りのない駒がいるなら、その駒を守りながら飛車を追い払う手を探します。',
      en: 'When their rook comes forward, look sideways before you block it with a pawn. If a piece beside it has no protection, find a move that guards that piece and chases the rook.',
    },
  ],
  goalSfen: 'lns1k2nl/1r2g4/2ppp2gp/p4ps2/1p4p2/2P2S3/PPSPPP1pP/2GK3R1/LN3G1NL b BPbp 1',
  rootComment:
    '後手が早めに自分から角を交換する「一手損角換わり」に、先手は右の銀を急いで４六まで出します。これが「早繰り銀」です。次に３筋の歩をぶつけて、さらに前へ来ます。後手は銀と歩で３筋を支えながら、８筋で反撃できるかを見ます。目印は先手の左の金です。まだ最初の場所にいれば、反撃の合図です。',
  rootCommentEn:
    'Gote trades bishops early and accepts being one move behind. Sente answers with Rapid Silver: the right silver hurries to 4f, then pushes on the third file to go further. Gote props up that file with a silver and a pawn, and looks for a counterattack on the eighth file. The signpost is Sente’s left gold: if it is still at home, that is the signal to strike.',
  line: {
    moves: '7g7f 3c3d 2g2f 8c8d 2f2e',
    notes: {
      1: '△３四歩。角の前を開け、いつでも角を交換できる形にします。',
      3: '△８四歩。飛車の前の歩を進めます。あとで反撃に使う筋なので、早めに手を付けます。',
      4: '▲２五歩。次に▲２四歩とぶつけて、飛車の前を開ける狙いです。',
    },
    notesEn: {
      1: '△3四歩 opens the way for the bishop, so Gote can trade bishops at any time.',
      3: '△8四歩 advances the rook’s pawn. The counterattack will come on this file, so Gote starts early.',
      4: '▲2五歩 plans ▲2四歩 next, to open the file in front of the rook.',
    },
    branches: [
      {
        kind: 'main',
        moves: '2b8h+',
        notes: {
          0: '△８八角成。こちらから角を交換します。手は一つ遅れますが、持ち駒の角はどこへでも打てます。',
        },
        notesEn: {
          0: '△8八角成 trades bishops on purpose. Gote falls one move behind, but a bishop in hand can be dropped anywhere.',
        },
        asks: {
          0: '角どうしが向かい合っています。一手遅れてもかまいません。どこへでも打てる持ち駒を手に入れてください。',
        },
        asksEn: {
          0: 'The bishops face each other. Being one move behind is fine. Get a piece in hand that you can drop anywhere.',
        },
        branches: [
          {
            kind: 'main',
            moves: '7i8h 3a2b 3i3h 4a3b 3g3f 2b3c 3h3g 6a5b 3g4f 4c4d 8h7g 8d8e 5i6h 9c9d 3f3e 3d3e',
            notes: {
              0: '▲同銀。先手は銀で取り返しました。',
              1: '△２二銀。角がいた場所を銀で埋め、２三を守ります。',
              2: '▲３八銀。右の銀が動き出しました。２七へ出れば棒銀、３七へ出れば早繰り銀です。',
              3: '△３二金。２筋と３筋の両方を支えます。銀がどちらから来ても役に立ちます。',
              4: '▲３六歩。３七が空きました。早繰り銀のようです。',
              5: '△３三銀。２四と３四を見張ります。３筋で歩がぶつかったら、この銀が前へ出ます。',
              7: '△５二金。中央のすき間を埋め、角を打ち込まれにくくします。',
              8: '▲４六銀。銀がもう中央まで来ました。次は▲３五歩です。',
              9: '△４四歩。銀が４五へ進めないように、歩で見張ります。',
              10: '▲７七銀。先手は８六を守りました。でも、８八が空きました。',
              11: '△８五歩。攻められたらすぐ反撃できるように、飛車の前の歩を伸ばします。',
              13: '△９四歩。守りは足りているので、端の歩を突いて先手の仕掛けを待ちます。',
              14: '▲３五歩。先手が仕掛けました。銀をさらに前へ出す狙いです。',
              15: '△同歩。取って持ち駒にします。この歩が、あとで反撃の道具になります。',
            },
            notesEn: {
              0: '▲同銀 takes back with the silver.',
              1: '△2二銀 fills the bishop’s old square and guards 2c.',
              2: '▲3八銀. The right silver sets off. Going to 2g means Climbing Silver; 3g means Rapid Silver.',
              3: '△3二金 supports both the second and the third file, so it helps whichever way the silver comes.',
              4: '▲3六歩 clears 3g. It looks like Rapid Silver.',
              5: '△3三銀 watches 2d and 3d. When pawns meet on the third file, this silver will step forward.',
              7: '△5二金 closes the gap in the center, so a bishop is harder to drop there.',
              8: '▲4六銀. The silver is already in the center. ▲3五歩 comes next.',
              9: '△4四歩 watches 4e, so the silver cannot go straight ahead.',
              10: '▲7七銀 guards 8f, but leaves 8h empty.',
              11: '△8五歩 advances the rook’s pawn, so that a counterattack is ready when Sente strikes.',
              13: '△9四歩. The defense is in place, so Gote pushes the edge pawn and waits for Sente to start.',
              14: '▲3五歩 starts the attack. Sente wants to bring the silver further up.',
              15: '△同歩 takes and puts a pawn in hand. That pawn will be the tool for the counterattack.',
            },
            asks: {
              3: '先手の右の銀が動き始めました。自分の銀はまだ動かさず、２筋にも３筋にも役立つ守りを先に入れてください。',
              5: '先手の銀は３筋から来そうです。２筋も３筋も見張れる場所へ、守りの駒を上げてください。',
              9: '先手の銀が中央まで出てきました。まっすぐ前へ進ませないように、安い駒で見張ってください。',
              15: '先手が仕掛けました。反撃に使える道具が手に入る答えを選んでください。',
            },
            asksEn: {
              3: 'Sente’s right silver has set off. Leave your own silver where it is for now, and put in a guard that helps on both the second and the third file.',
              5: 'The silver seems to be coming up the third file. Raise a defender to where it watches the second and third files.',
              9: 'The silver has reached the center. Use something cheap to stop it from walking straight ahead.',
              15: 'Sente has started the fight. Choose the answer that gives you a tool for a counterattack.',
            },
            comment: 'ここが分かれ道です。先手の左の金はまだ６九にいて、８八も８七も守っていません。先手が先に金を上げるか、３五の歩を急いで取るかを見ます。',
            commentEn:
              'This is the crossroads. Sente’s left gold is still on 6i and guards neither 8h nor 8g. Watch whether Sente moves that gold first, or hurries to take the pawn on 3e.',
            branches: [
              {
                kind: 'main',
                moves: '6i7h',
                notes: {
                  0: '▲７八金。歩を取る前に、８八と８七を守りました。これで８筋の反撃は効きにくくなりました。',
                },
                notesEn: {
                  0: '▲7八金 guards 8h and 8g before taking the pawn. A counterattack on the eighth file no longer works well.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '3c3d',
                    notes: {
                      0: '△３四銀。反撃はやめて、３五の歩を後ろから支えます。先手の銀は、もう楽には前へ出られません。',
                    },
                    notesEn: {
                      0: '△3四銀 gives up the counterattack and supports the pawn on 3e from behind. Sente’s silver can no longer advance easily.',
                    },
                    asks: {
                      0: '先手は守りに一手使いました。今度は受ける番です。得した歩を支え、銀の前進も止めてください。',
                    },
                    asksEn: {
                      0: 'Sente spent a move on defense, so now it is your turn to hold. Support the pawn you won and stop the silver as well.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '2e2d 2c2d 2h2d',
                        notes: {
                          0: '▲２四歩。先手は２筋でも歩をぶつけてきました。',
                          1: '△同歩。放っておくと▲２三歩成とされるので、取ります。',
                          2: '▲同飛。飛車が前へ出てきました。正面の２三だけでなく、横の３四の銀にも当たっています。',
                        },
                        notesEn: {
                          0: '▲2四歩 makes contact on the second file as well.',
                          1: '△同歩 takes, because otherwise ▲2三歩成 would come.',
                          2: '▲同飛 brings the rook forward. It attacks not only 2c in front but also the silver on 3d beside it.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '3b2c 2d2h P*2g',
                            notes: {
                              0: '△２三金。金を上げて飛車に当てます。この金は３四の銀も守っているので、一手で二つ片づきます。',
                              1: '▲２八飛。飛車は元の場所へ帰りました。',
                              2: '△２七歩。飛車のすぐ前に歩を打ちます。▲同飛なら△３六角と打ち、飛車に当てながら４七へ成る狙いです。',
                            },
                            notesEn: {
                              0: '△2三金 attacks the rook with the gold. The same gold protects the silver on 3d, so one move solves two problems.',
                              1: '▲2八飛 goes back home.',
                              2: '△2七歩 drops a pawn right in front of the rook. If ▲同飛, then △3六角 hits the rook and also aims to promote on 4g.',
                            },
                            asks: {
                              0: '飛車は正面だけでなく、横の駒にも当たっています。その駒を守りながら、飛車を追い払ってください。',
                              2: '飛車が帰りました。いちばん安い持ち駒で、もう一度困らせてください。',
                            },
                            asksEn: {
                              0: 'The rook attacks sideways as well as forward. Guard the piece beside it and chase the rook away with the same move.',
                              2: 'The rook has gone home. Bother it once more with the cheapest piece in your hand.',
                            },
                            comment: '先手の攻めは止まり、銀も３筋の歩も無事です。飛車を狙いながら、次は持ち駒の角を先手陣へ打つ場所を探します。',
                            commentEn:
                              'Sente’s attack has stopped, and the silver and the third-file pawn are safe. While the rook is under pressure, look for a square to drop the bishop into Sente’s camp.',
                          },
                          {
                            kind: 'deviation',
                            moves: 'P*2c 2d3d',
                            punishNote: '△２三歩と正面だけを止めると、▲３四飛と横の銀をただで取られます。飛車は縦だけでなく、横にも動けます。',
                            punishNoteEn:
                              '△2三歩 only blocks the front, and ▲3四飛 takes the silver beside the rook for nothing. A rook moves sideways as well as forward.',
                            notes: {
                              0: '△２三歩。いつものように、飛車の正面を歩で止めました。',
                              1: '▲３四飛。飛車が横へ動いて、守りのない銀を取りました。',
                            },
                            notesEn: {
                              0: '△2三歩 blocks the rook with a pawn, as one usually does.',
                              1: '▲3四飛 slides sideways and takes the unprotected silver.',
                            },
                            comment: '銀を一枚失いました。飛車が出てきたら、縦と横の両方を見てから受け方を決めます。',
                            commentEn: 'Gote has lost a silver. When a rook comes forward, look along the file and along the rank before choosing a defense.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        slip: [0, 4],
                        moves: '4f3e 3d3e 2e2d 2c2d 2h2d 3e2d',
                        notes: {
                          0: '▲３五銀。先手の銀が歩を取ってきました。でも３五は、上がったばかりの銀が見張っているマスです。',
                          1: '△同銀。銀をただで取りました。先手には、ここで取り返せる駒がいません。',
                          2: '▲２四歩。先手は２筋から攻めを続けます。',
                          3: '△同歩。まず取ります。',
                          4: '▲同飛と歩を取り返しましたが、２四には後手の銀が利いています。',
                          5: '△同銀。銀は斜め後ろにも下がれます。飛車までただで取りました。',
                        },
                        notesEn: {
                          0: '▲3五銀 grabs the pawn. But Gote’s silver on 3d is now watching 3e.',
                          1: '△同銀 takes the silver for nothing. Sente has no piece that can take back here.',
                          2: '▲2四歩 keeps attacking on the second file.',
                          3: '△同歩 takes first.',
                          4: '▲同飛 takes back on 2d, a square Gote’s silver on 3e can reach.',
                          5: '△同銀. A silver can also step diagonally backward. Gote wins the rook for nothing too.',
                        },
                        asks: {
                          1: '歩を取られました。そのマスに利いている駒を、おたがいに数えてください。',
                          5: '飛車が前へ出てきました。前へ進んだあなたの駒は、後ろのどこに利いているでしょうか？',
                        },
                        asksEn: {
                          1: 'Your pawn was taken. Count the pieces on both sides that reach that square.',
                          5: 'The rook has come forward. Which squares behind it does your advanced piece still cover?',
                        },
                        comment: '銀と飛車を得しました。銀は前だけでなく、斜め後ろにも利きます。次は玉を安全にしてから、取った飛車を先手の陣地へ打ちます。',
                        commentEn:
                          'Gote has won a silver and a rook. A silver guards forward and also diagonally backward. Next, make the king safe, then drop the rook into Sente’s camp.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '8e8f 8g8f',
                    punishNote: '左の金が７八へ上がったので、８八に歩を打つ狙いはもう効きません。△８六歩と突いても、歩を一枚渡すだけになります。',
                    punishNoteEn: 'With the gold on 7h, a pawn drop on 8h no longer works. △8六歩 only gives a pawn away.',
                    notes: {
                      0: '△８六歩。先手が弱点を直したのに、予定どおり反撃しようとしました。',
                      1: '▲同歩。先手は落ち着いて取ります。',
                    },
                    notesEn: {
                      0: '△8六歩 goes on with the planned counterattack, although Sente has already repaired the weak spot.',
                      1: '▲同歩 calmly takes.',
                    },
                    comment: '反撃の合図は「左の金がまだ動いていない」ことでした。金はもう上がったので、ここは受けに回る場面です。',
                    commentEn: 'The signal for this counterattack was a left gold that had not moved. It has moved now, so this is the time to defend.',
                    branches: [
                      {
                        kind: 'deviation',
                        moves: 'P*8h 7h8h',
                        punishNote: '△８八歩と桂を狙っても、▲同金とただで取られます。歩を二枚渡して、何も取れませんでした。',
                        punishNoteEn: '△8八歩 aims at the knight, but ▲同金 takes the pawn for nothing. Gote gave two pawns and won nothing.',
                        notes: {
                          0: '△８八歩。本来なら桂を狙う急所です。でも、いまは７八の金が見張っています。',
                          1: '▲同金。歩がただで取られました。',
                        },
                        notesEn: {
                          0: '△8八歩 is normally the key drop against the knight. But now the gold on 7h is watching that square.',
                          1: '▲同金 takes the pawn for nothing.',
                        },
                        comment: '同じ手でも、相手の駒が一つ動くと結果が変わります。反撃する前に、目印の金がどこにいるかをもう一度見ます。',
                        commentEn:
                          'One move by the opponent can turn a good idea into a bad one. Before the counterattack, look once more at where that gold stands.',
                      },
                    ],
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '4f3e 8e8f',
                notes: {
                  0: '▲同銀と歩を取り返すのを急いだので、左の金はまだ６九です。８八を守るのは７七の銀だけです。',
                  1: '△８六歩。守りの薄い８筋から反撃します。',
                },
                notesEn: {
                  0: '▲同銀 rushes to take back. With the gold still on 6i, only the silver on 7g covers 8h.',
                  1: '△8六歩 strikes back on the eighth file, where Sente is thin.',
                },
                asks: {
                  1: '先手は攻めを急ぎ、左の金を動かしていません。手薄な側を、飛車の筋から攻めてください。',
                },
                asksEn: {
                  1: 'Sente rushed the attack and never moved the left gold. Hit the thin side along your rook’s file.',
                },
                branches: [
                  {
                    kind: 'main',
                    slip: [2],
                    moves: '8g8f P*8h 7g8h B*5e 2h3h 5e8h+',
                    notes: {
                      0: '▲同歩。先手は歩で取りました。８筋に後手の歩がなくなり、また歩を打てます。',
                      1: '△８八歩。得した歩で、８九の桂を狙います。左の金は届かないので、取れるのは７七の銀だけです。',
                      2: '▲同銀で歩を取りました。７七が空いたので、５五から８八の銀まで斜めの道が通りました。',
                      3: '△５五角。空いた中央に角を打ちます。８八の銀と２八の飛車に、同時に当たりました。',
                      4: '▲３八飛。飛車は逃げましたが、奥の１九の香に角の利きが届くようになりました。',
                      5: '△８八角成。残った銀を取り、馬（成った角）ができました。',
                    },
                    notesEn: {
                      0: '▲同歩 takes with the pawn. Gote no longer has a pawn on the eighth file, so another one can be dropped there.',
                      1: '△8八歩 uses the pawn Gote won to attack the knight on 8i. The left gold cannot reach it, so only the silver on 7g can take.',
                      2: '▲同銀 takes the pawn. Vacating 7g opens a diagonal from 5e to the silver on 8h.',
                      3: '△5五角 drops into the open center. It attacks the silver on 8h and the rook on 2h at the same time.',
                      4: '▲3八飛 saves the rook but uncovers the lance on 1i.',
                      5: '△8八角成 takes the silver that was left and becomes a horse, a promoted bishop.',
                    },
                    asks: {
                      1: '８筋の歩がなくなり、もう一枚打てるようになりました。左の金が届かない場所で、下の段の駒を狙ってください。',
                      3: '先手の銀は二枚とも持ち場を離れました。中央から両側へ、長い道が通っています。',
                      5: '角で取れる駒が二枚あります。どちらを取る方が得ですか？',
                    },
                    asksEn: {
                      1: 'Your eighth-file pawn is gone, so you may drop another one there. Attack a back-rank piece on a square the left gold cannot reach.',
                      3: 'Both of Sente’s silvers have left their posts. Long lines run from the center to both sides.',
                      5: 'Your bishop can take either of two pieces. Which is worth more?',
                    },
                    comment: '銀を得し、敵陣に馬ができました。二枚の銀を動かした先手は、左右を同時に守れませんでした。次は馬で桂や香も取りにいきます。',
                    commentEn:
                      'Gote has won a silver and has a horse in Sente’s camp. With both silvers drawn away, Sente could not guard both sides. Next, use the horse to pick up the knight or a lance.',
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '7g8f B*5e',
                    notes: {
                      0: '▲同銀。７七が空き、中央から９九の香まで斜めの道が通りました。',
                      1: '△５五角。９九の香と２八の飛車に、同時に当たります。飛車の先には１九の香もあります。',
                    },
                    notesEn: {
                      0: '▲同銀 takes with the silver. Now that 7g is empty, a diagonal runs from the center to the lance on 9i.',
                      1: '△5五角 forks the lance on 9i and the rook on 2h. Look one square past the rook. There is another lance on 1i.',
                    },
                    asks: { 1: '先手の銀が前に出ました。その後ろにどんな道が開きましたか？' },
                    asksEn: { 1: 'Their silver just stepped forward. What line opened up behind it?' },
                    branches: [
                      {
                        kind: 'main',
                        moves: '4g4f 5e9i+',
                        notes: {
                          0: '▲４六歩で角の道をふさぎました。２八の飛車も、その先の１九の香も取れません。',
                          1: '△９九角成。反対の斜めの道は開いたままです。香を取って馬を作りました。',
                        },
                        notesEn: {
                          0: '▲4六歩 blocks the bishop’s path to the rook on 2h. The lance behind it on 1i is safe too.',
                          1: '△9九角成 takes the lance and makes a horse. The pawn blocked only one diagonal.',
                        },
                        asks: { 1: '歩で道をふさがれました。まだ取れるのはどの駒ですか？' },
                        asksEn: { 1: 'The pawn blocks one path. What can you still take?' },
                        comment: '先手は歩一枚で飛車と１九の香を守りました。後手は９九の香を手に入れ、馬もできました。',
                        commentEn: 'One pawn saved Sente’s rook and the lance on 1i. Gote still won the other lance and made a horse.',
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '2h3h',
                        notes: { 0: '▲３八飛。飛車は逃げましたが、２八が空きました。▲４六歩なら角の道をふさげました。' },
                        notesEn: { 0: '▲3八飛 saves the rook but leaves 2h empty. Sente could have blocked the diagonal with ▲4六歩 instead.' },
                        branches: [
                          {
                            kind: 'main',
                            moves: '5e1i+ 4i3i 1i5e',
                            notes: {
                              0: '△１九角成。飛車のいた２八を通って、奥の香を取りました。馬は２九の桂にも当たります。',
                              1: '▲３九金で桂を守りました。▲３九飛でも守れます。',
                              2: '△５五馬。飛車がどいた道を引き返すと、反対の隅の香も狙えます。',
                            },
                            notesEn: {
                              0: '△1九角成 passes through the square the rook left. The bishop takes the lance, becomes a horse and attacks the knight on 2i.',
                              1: '▲3九金 guards the knight. Moving the rook to 3i would also guard it.',
                              2: '△5五馬 returns along the same diagonal. Now the horse attacks the lance in the opposite corner.',
                            },
                            asks: {
                              0: '飛車が逃げました。今は二つの取り方があります。どちらを選びますか？',
                              2: '桂に守りがつきました。反対の隅の駒にもう一度狙いをつけるには？',
                            },
                            asksEn: {
                              0: 'The rook moved away. You have two captures now. Which would you play?',
                              2: 'The knight has a guard now. How could you threaten the other corner again?',
                            },
                            comment: '馬を使って両方の隅を狙いました。先手は８九の桂を７七へ跳ねると、馬の道をふさげます。',
                            commentEn:
                              'The horse has threatened both corners. Sente can still block the path to the second lance by jumping the knight from 8i to 7g.',
                          },
                          {
                            kind: 'alt',
                            moves: '5e9i+ 8i7g',
                            notes: {
                              0: '△９九角成。銀が８六へ進んでから、こちらの道もずっと開いていました。今度は８九の桂に当たります。',
                              1: '▲７七桂で逃げます。桂が利いているのは６五と８五です。',
                            },
                            notesEn: {
                              0: '△9九角成 also wins a lance. This path has been clear since the silver went to 8f. The horse now attacks the knight on 8i.',
                              1: '▲7七桂 saves the knight. It now attacks 6e and 8e.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: 'L*8d',
                                notes: { 0: '△８四香。桂が利く８五に近づかず、離れたまま８六の銀を狙います。後ろには飛車もいます。' },
                                notesEn: { 0: '△8四香 attacks the silver on 8f from beyond the knight’s reach. The rook stands behind the lance.' },
                                asks: { 0: '桂が逃げました。取ったばかりの駒を、すぐには取られずに銀に当てられる場所はどこですか？' },
                                asksEn: { 0: 'The knight escaped. Where can you drop the piece you just won to attack the silver safely?' },
                                comment: '香は離れていても前へ利きます。８五では桂に取られますが、８四か８三なら安全です。',
                                commentEn: 'A lance can attack from a distance. Both 8d and 8c work. On 8e the knight could take it.',
                              },
                              {
                                kind: 'alt',
                                moves: 'L*8c',
                                notes: { 0: '△８三香。飛車のすぐ前に打っても、８六の銀まで利きます。' },
                                notesEn: { 0: '△8三香 lands right in front of the rook. The lance still reaches the silver on 8f.' },
                                comment: '８四に打つ手と同じように、桂に取られない場所から銀を狙いました。',
                                commentEn: 'Just as on 8d, the lance attacks the silver from outside the knight’s reach.',
                              },
                              {
                                kind: 'deviation',
                                slip: [2],
                                moves: 'L*8e 7g8e 8b8e 8f8e',
                                punishNote: '８五は逃げたばかりの桂が利くマスです。飛車で取り返そうとすると、銀に飛車まで取られます。',
                                punishNoteEn:
                                  'The knight that just escaped can take on 8e. Trying to win it back with the rook would lose the rook to the silver.',
                                notes: {
                                  0: '△８五香。銀のすぐ前まで近づきすぎました。',
                                  1: '▲同桂。７七の桂が香を取りました。',
                                  2: '△同飛はさらに損をする手です。８六の銀が８五を守っています。',
                                  3: '▲同銀。攻めるはずの銀に飛車を取られました。',
                                },
                                notesEn: {
                                  0: '△8五香 drops the lance too close to the silver.',
                                  1: '▲同桂 takes the lance with the knight from 7g.',
                                  2: '△同飛 makes things worse. The silver on 8f also guards 8e.',
                                  3: '▲同銀 takes the rook with the very silver Gote meant to attack.',
                                },
                                comment: '銀の前まで近づく必要はありません。桂も銀も届かない場所を探しましょう。',
                                commentEn: 'You can stay farther back. Look for a square that neither the knight nor the silver can reach.',
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            slip: [0, 2],
            moves: '2h8h B*3c 8h7h 3c9i+',
            notes: {
              0: '▲同飛と取ると、飛車と９九の香が同じ斜めの線に並びます。銀で取れば、飛車はこの線に乗りません。',
              1: '△３三角。取ったばかりの角を打ち、遠くの飛車を狙います。',
              2: '▲７八飛。飛車は横へ逃げました。でも、その後ろの香が残っています。',
              3: '△９九角成。線の先の香を取り、馬（成った角）ができました。',
            },
            notesEn: {
              0: '▲同飛 puts the rook on the same diagonal as the lance on 9i. Taking with the silver would leave the rook off that line.',
              1: '△3三角 drops the captured bishop at once and aims at the rook from far away.',
              2: '▲7八飛 steps aside, but the lance behind the rook stays where it is.',
              3: '△9九角成 takes the lance at the end of the line and becomes a horse, a promoted bishop.',
            },
            asks: {
              1: '先手の飛車が、いつもと違う場所へ来ました。手に入れたばかりの駒で、遠くから狙ってください。',
              3: '飛車は逃げました。同じ線の先には、まだ何か残っていませんか？',
            },
            asksEn: {
              1: 'Sente’s rook has landed on an unusual square. Use the piece you have won to aim at it from far away.',
              3: 'The rook ran away. Is anything still standing further along the same line?',
            },
            comment:
              '香を得し、馬もできました。飛車が２筋を離れたので、早繰り銀の攻めも消えています。次は２二に銀を上げて守りを整え、馬を安全な場所へ動かします。',
            commentEn:
              'Gote has won a lance and made a horse. With the rook off the second file, the Rapid Silver attack is gone too. Next, bring a silver to 2b and move the horse to safety.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '8d8e 8h2b+ 3a2b',
        notes: {
          0: '△８五歩。角を交換せずに、飛車の前の歩を伸ばす指し方もあります。',
          1: '▲２二角成。今度は先手のほうから交換してきました。',
          2: '△同銀。取り返しながら、銀がただで一つ前へ出ました。',
        },
        notesEn: {
          0: '△8五歩 is also possible: leave the bishops alone and advance the rook’s pawn.',
          1: '▲2二角成. This time Sente makes the trade.',
          2: '△同銀 takes back, and the silver has moved up for free.',
        },
        comment: '角を取りに行った側は一手使い、取り返した側は銀が一つ進みます。これが「一手損」の中身です。ここでは先手が一手損をしました。',
        commentEn:
          'The side that starts the trade spends a move, and the side that takes back develops a silver. That is the “lost move”. Here it is Sente who lost it.',
      },
    ],
  },
}
