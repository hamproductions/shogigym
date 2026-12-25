export default {
  id: 'hayaishida--basic',
  title: '早石田：歩をぶつけ、開いた道へ角を打つ',
  titleEn: 'Quick Ishida: Strike with a Pawn, Drop a Bishop on the Open Line',
  myStrategy: 'sankenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source: '早石田の標準的な７筋の歩交換と角打ちを独立した教材として構成。新ペタショック定跡（MIT）の候補手を参照し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '先手は飛車を渡して銀を取り、６四の角と７四の歩で７三の歩を攻める。後手は飛車を持ち、玉は５一に残る。本線の前後では、角や飛車に当てられたときの答えも確かめる。',
  goalLabel: '飛車と銀を交換し、６四の角と７四の歩で攻める',
  ideas: [
    {
      ja: '相手の玉が最初の位置にいて、斜めの道を歩一枚がふさいでいたら、その歩に自分の歩をぶつけます。取らせれば道が開き、角の王手で、離れた飛車も同時に狙えます。',
      en: 'When their king is still on its starting square and one pawn closes the diagonal to it, push a pawn at that pawn. If it captures, the line opens, and a bishop drop can give check and hit a loose rook together.',
    },
    {
      ja: 'いつでも取り返せる歩は後に回し、先に角を交換します。取り返した相手の銀が守りのないマスへ動くので、角を打つときの狙いが一つ増えます。',
      en: 'A pawn you can regain at any time can wait; trade the bishops first. Their silver is pulled to an unguarded square by the recapture, which gives your bishop drop one more target.',
    },
    {
      ja: '仕掛ける前に、相手の銀が一つ上がっているかを見ます。上がっていれば、次はその銀が角の斜めの線をふさぎに来ます。ふさいだ銀は、動くと後ろの飛車を取られるので、今度はその銀を攻めます。',
      en: 'Before you start, see whether their silver has already stepped up. If it has, it will block your bishop’s diagonal next. But a blocker with a rook behind it cannot move freely, so make it your new target.',
    },
  ],
  goalSfen: 'ln1gkg1nl/1r5s1/p1p1pp1pp/2PB2p2/1p7/9/PP1PPPPPP/5K3/LNSG1GSNL w SPrb 1',
  rootComment:
    '早石田は、囲いができる前に７筋から攻める戦法です。歩をぶつけて後手の歩を動かし、空いた斜めの道に角を打ちます。後手がどう受けるかで次の一手が変わるので、毎回「守りのない駒はどれか」を探してください。',
  rootCommentEn:
    'The Quick Ishida attacks on the seventh file before the castles are built. Sente pushes a pawn into Gote’s pawn, and drops a bishop on the diagonal that opens. The next move depends on how Gote defends, so keep asking which piece has no protection.',
  line: {
    moves: '7g7f 3c3d 7f7e 8c8d 2h7h',
    notes: {
      0: '▲７六歩。角の前を開けます。早石田は、この斜めの道を開けたまま戦います。',
      1: '△３四歩。後手も角道を開け、角どうしが向かい合いました。いつでも交換できる形です。',
      2: '▲７五歩。飛車より先に歩を進めます。あと一つ進めば、後手の歩とぶつかります。',
      3: '△８四歩。後手は飛車を動かさず、８筋から攻めるつもりです。',
      4: '▲７八飛。歩の真後ろに飛車を置きました。▲７四歩とぶつけたとき、飛車が後押しします。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s path. The Quick Ishida keeps this diagonal open for the whole fight.',
      1: '△3四歩 opens Gote’s bishop too. The bishops now face each other and can be traded at any time.',
      2: '▲7五歩 sends the pawn ahead of the rook. One more step and it touches Gote’s pawn.',
      3: '△8四歩 shows that Gote will leave the rook at home and attack on the eighth file.',
      4: '▲7八飛 puts the rook right behind the pawn, so the rook backs it up when ▲7四歩 comes.',
    },
    asks: {
      4: '進めた歩だけでは攻めになりません。その歩を後ろから押す、強い駒を用意してください。',
    },
    asksEn: {
      4: 'The advanced pawn cannot attack alone. Bring a strong piece to push it from behind.',
    },
    branches: [
      {
        kind: 'main',
        moves: '7a6b 5i4h',
        notes: {
          0: '△６二銀。次に７三へ出られるので、７筋の守りに間に合います。',
          1: '▲４八玉。仕掛ける前に玉を中央から離します。角を打ち合う戦いでは、５九の玉は王手をかけられやすいからです。',
        },
        notesEn: {
          0: '△6二銀 can step to 7c next, so it is in time to defend the seventh file.',
          1: '▲4八玉 leaves the center before the fight. When bishops can be dropped, a king on 5i is easy to check.',
        },
        asks: {
          1: '次に攻めを始めると、角を持ち合う戦いになります。その前に、王手をかけられやすい駒を安全な側へ寄せてください。',
        },
        asksEn: {
          1: 'Your attack will put bishops in both hands. Before that, move the piece that is easiest to check toward safety.',
        },
        branches: [
          {
            kind: 'main',
            moves: '8d8e 7e7d',
            notes: {
              0: '△８五歩。８筋の攻めを急ぎました。７筋の守りは増えていません。',
              1: '▲７四歩。後手の歩にぶつけます。相手が取れば７三が空き、８二の飛車へ斜めの道が通ります。',
            },
            notesEn: {
              0: '△8五歩 hurries the eighth-file attack. The seventh file gets no extra defender.',
              1: '▲7四歩 runs into Gote’s pawn. If Gote takes, 7c is empty and a diagonal opens toward the rook on 8b.',
            },
            asks: {
              1: '後手は８筋に手を使いました。飛車の後押しがある筋で、戦いを始めてください。',
            },
            asksEn: {
              1: 'Gote spent a move on the eighth file. Start the fight on the file where your rook gives support.',
            },
            branches: [
              {
                kind: 'main',
                moves: '7c7d 8h2b+ 3a2b',
                notes: {
                  0: '△同歩。７三が空きました。先手の歩は取られましたが、７四の歩は飛車でいつでも取れます。',
                  1: '▲２二角成。先に角を交換し、好きな場所に打てる持ち駒にします。歩を取り返すのは後で間に合います。',
                  2: '△同銀。取り返した銀が２二へ来ました。この銀も、８二の飛車も、守っている駒がありません。',
                },
                notesEn: {
                  0: '△同歩 empties 7c. Sente is a pawn down for now, but the rook can take the pawn on 7d at any time.',
                  1: '▲2二角成 trades bishops first, because a bishop in hand can be dropped anywhere. The pawn can be won back later.',
                  2: '△同銀 recaptures and lands on 2b. Neither this silver nor the rook on 8b has a protector.',
                },
                asks: {
                  1: '７筋の歩はいつでも取り返せます。その前に、好きな場所へ打てる強い駒を手に入れてください。',
                },
                asksEn: {
                  1: 'The pawn on the seventh file will not run away. First get a strong piece that you can drop anywhere.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: 'B*5e',
                    notes: {
                      0: '▲５五角。左上に８二の飛車、右上に２二の銀があります。守りのない二枚を同時に狙う「両取り」です。',
                    },
                    notesEn: {
                      0: '▲5五角 looks at the rook on 8b in one direction and the silver on 2b in the other. Both are unprotected.',
                    },
                    asks: {
                      0: '後手の飛車と銀には、どちらも守りがありません。一手で両方を狙ってください。',
                    },
                    asksEn: {
                      0: 'Gote’s rook and silver both have no protector. Attack the two of them with one move.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '6b7c',
                        notes: {
                          0: '△７三銀。飛車への道をふさぎました。６二から銀がどいたので、８二の飛車が横に利いて２二の銀も守っています。',
                        },
                        notesEn: {
                          0: '△7三銀 blocks the way to the rook. With 6b empty, the rook on 8b also protects the silver on 2b along the rank.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '7h7d',
                            notes: {
                              0: '▲７四飛。歩を取り返し、７三の銀に飛車でも当てます。△同銀と飛車を取られたら、道が開くので▲８二角成と飛車を取り返せます。',
                            },
                            notesEn: {
                              0: '▲7四飛 wins the pawn back and hits the silver on 7c. If the silver takes the rook, the diagonal opens and ▲8二角成 takes Gote’s rook.',
                            },
                            asks: {
                              0: '銀が道をふさぎました。その銀は、動くと後ろの飛車を取られます。歩を取り返しながら、銀をもっと攻めてください。',
                            },
                            asksEn: {
                              0: 'A silver has blocked your bishop, but if it leaves, the rook behind it falls. Win your pawn back and press that silver harder.',
                            },
                            branches: [
                              {
                                kind: 'main',
                                moves: '7c6d 7d6d 6c6d 5e6d P*7c P*7d',
                                notes: {
                                  0: '△６四銀。銀が前へ出て、５五の角に当ててきました。後手のいちばん手ごわい受けです。',
                                  1: '▲同飛。角を逃がさず、飛車で銀を取ります。飛車は取られますが、角が残れば攻めが続きます。',
                                  2: '△同歩。後手は歩で飛車を取りました。',
                                  3: '▲同角。歩を取りながら、角が８二の飛車に当たります。後手は飛車を助ける一手が必要です。',
                                  4: '△７三歩。歩を打って、飛車への道をふさぎました。',
                                  5: '▲７四歩。角の道をふさぐ歩に歩をぶつけます。次に▲７三歩成とすれば、もう一度飛車に当たります。',
                                },
                                notesEn: {
                                  0: '△6四銀 steps forward and attacks the bishop on 5e. This is Gote’s toughest defense.',
                                  1: '▲同飛 takes the silver instead of running with the bishop. The rook will be lost, but the bishop stays and the attack goes on.',
                                  2: '△同歩 takes the rook with a pawn.',
                                  3: '▲同角 takes the pawn and attacks the rook on 8b. Gote has to spend a move saving it.',
                                  4: '△7三歩 drops a pawn to block the bishop’s path to the rook.',
                                  5: '▲7四歩 attacks the pawn that blocks the bishop. The next threat is ▲7三歩成, which hits the rook again.',
                                },
                                asks: {
                                  1: '銀が前へ出て、強い駒に当ててきました。逃げるだけでは攻めが止まります。大きな駒を渡しても続く攻めを探してください。',
                                  5: '歩が角の道をふさぎました。手に入れたいちばん安い駒で、そのふたを外しにいってください。',
                                },
                                asksEn: {
                                  1: 'The silver stepped forward and attacks a strong piece. Running away ends your attack. Find a way to keep it going, even at a price.',
                                  5: 'A pawn blocks your bishop. Use the cheapest piece in your hand to pry it loose.',
                                },
                                comment:
                                  '飛車を渡して銀を取りました。損得はほぼ互角ですが、先手は７三に攻め駒を集めています。△６二飛と角に当てられたら、▲５三角成と馬を作って玉に近づきます。後手も△６七飛成と入ってくるので、ここからは速さの勝負です。',
                                commentEn:
                                  'Sente gave a rook for a silver. The game is about even, but Sente’s pieces gather at 7c. If △6二飛 attacks the bishop, answer ▲5三角成 and bring a promoted bishop close to the king. Gote’s rook will break in with △6七飛成, so it becomes a race.',
                              },
                              {
                                kind: 'alt',
                                slip: true,
                                moves: '7c7d 5e8b+ B*4d 8b8a 4d9i+ 8a9a',
                                notes: {
                                  0: '△７四同銀。ただで飛車を取れたように見えます。でも、銀が動いたので角の道が開きました。',
                                  1: '▲８二角成。飛車を取り返し、馬を作ります。馬は角に、上下左右の一マスずつを足した強い駒です。',
                                  2: '△４四角。９九の香を狙って打ちました。先手は受けずに、もっと速く駒を取ります。',
                                  3: '▲８一馬。桂を取ります。先に取り始めた先手が、取り合いで一歩先を行きます。',
                                  4: '△９九角成。後手も香を取り、馬を作りました。',
                                  5: '▲９一馬。香も取りました。先手は飛車のほかに桂と香を手に入れ、後手の得は香だけです。',
                                },
                                notesEn: {
                                  0: '△7四同銀 seems to win a rook for nothing. But the silver has left the bishop’s path.',
                                  1: '▲8二角成 takes the rook back and makes a horse, a promoted bishop that can also step one square straight.',
                                  2: '△4四角 aims at the lance on 9i. Sente does not defend, because Sente can take pieces faster.',
                                  3: '▲8一馬 takes the knight. Sente started first, so Sente stays one piece ahead in this race.',
                                  4: '△9九角成 takes the lance and makes a horse as well.',
                                  5: '▲9一馬 takes the lance too. Besides the rook, Sente has gained a knight and a lance; Gote has gained only a lance.',
                                },
                                asks: {
                                  1: '飛車を取られました。でも、その銀が今までふさいでいた道はどうなりましたか？',
                                  3: '香を狙われました。受けに回るのと、近くの駒を取るのと、どちらが得か比べてください。',
                                },
                                asksEn: {
                                  1: 'You lost your rook. But what happened to the line that silver was blocking?',
                                  3: 'Your lance is under attack. Compare defending it with taking something close at hand.',
                                },
                                comment:
                                  '飛車どうしを交換したうえに、桂と香を取りました。後手の玉は５一で囲いがありません。次は持ち駒の飛車を、横から王手できる場所に打つことを考えます。',
                                commentEn:
                                  'The rooks were traded, and Sente also won a knight and a lance. Gote’s king sits on 5a with no castle. Next, look for a rook drop that checks it from the side.',
                              },
                              {
                                kind: 'alt',
                                slip: true,
                                moves: '6c6d 7d7c+ 8a7c P*7d 7c6e 5e6d 8b9b 7d7c+',
                                notes: {
                                  0: '△６四歩。歩で角の道をふさぎました。でも、７三の銀を守っているのは桂一枚のままです。',
                                  1: '▲７三飛成。飛車で銀を取ります。取り返されますが、桂が前へ引き出され、歩で攻められる形になります。',
                                  2: '△同桂。桂は真上の駒を取れません。そこを歩で攻められます。',
                                  3: '▲７四歩。桂の頭（すぐ前のマス）に歩を打ちました。桂はこの歩を取れず、逃げるしかありません。',
                                  4: '△６五桂。桂は逃げましたが、７三がまた空きました。',
                                  5: '▲６四角。歩を取りながら、空いた道の先にある８二の飛車を狙います。',
                                  6: '△９二飛。端へ逃げました。',
                                  7: '▲７三歩成。歩がと金になりました。と金は金と同じ動きをし、取られても相手には歩しか渡りません。',
                                },
                                notesEn: {
                                  0: '△6四歩 blocks the bishop’s path with a pawn. But the silver on 7c is still protected only by a knight.',
                                  1: '▲7三飛成 gives the rook for the silver. The knight that recaptures is pulled forward, where a pawn can attack it.',
                                  2: '△同桂. A knight cannot capture straight ahead, so a pawn can attack it there.',
                                  3: '▲7四歩 is dropped right in front of the knight. The knight cannot take it and has to run.',
                                  4: '△6五桂 saves the knight, but 7c is empty again.',
                                  5: '▲6四角 takes a pawn and looks through the empty square at the rook on 8b.',
                                  6: '△9二飛 runs to the edge.',
                                  7: '▲7三歩成 makes a tokin. It moves like a gold, and if it is captured Gote gets only a pawn.',
                                },
                                asks: {
                                  1: '角の道は止まりましたが、後手の銀を守るのは桂一枚です。その桂を前へ引き出すつもりで、強く攻めてください。',
                                  3: '桂には、真正面の駒を取れないという弱点があります。いちばん安い駒でそこを突いてください。',
                                },
                                asksEn: {
                                  1: 'Your bishop is blocked, but only a knight protects Gote’s silver. Strike hard and pull that knight forward.',
                                  3: 'A knight cannot capture what stands right in front of it. Use your cheapest piece against that weakness.',
                                },
                                comment:
                                  'と金と角が後手玉の近くで働き、９二の飛車は端に閉じ込められています。先手は飛車を渡したので、自分の玉への飛車打ちには注意します。次の狙いは▲５三角成です。',
                                commentEn:
                                  'The tokin and bishop work close to Gote’s king, while the rook on 9b is stuck at the edge. Gote does have a rook in hand, so watch for drops near Sente’s king. The next target is ▲5三角成.',
                              },
                            ],
                          },
                          {
                            kind: 'deviation',
                            moves: '5e2b+ 8b2b',
                            punishNote:
                              '▲２二角成と銀を取ると、△同飛と取り返されます。△７三銀のあとは、８二の飛車が横に利いて２二を守っています。角を渡して銀一枚しか取れません。',
                            punishNoteEn:
                              '▲2二角成 takes the silver, but △同飛 recaptures. After △7三銀 the rook on 8b sees along the whole rank and protects 2b. Sente has given a bishop for only a silver.',
                            notes: {
                              0: '▲２二角成。さっきまで守りのなかった銀を取りました。守りが増えたことを見落としています。',
                              1: '△同飛。飛車が横に動いて角を取りました。先手の攻めの中心がいなくなりました。',
                            },
                            notesEn: {
                              0: '▲2二角成 takes the silver that had no protector a move ago, and misses that it now has one.',
                              1: '△同飛 slides across and takes the bishop. The main piece of Sente’s attack is gone.',
                            },
                            comment: '相手が一手指すと、守られている駒も変わります。取る前に、そのマスへ利く相手の駒をもう一度数えてください。',
                            commentEn:
                              'Every move can change which pieces are protected. Before capturing, count again how many enemy pieces reach that square.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '8e8f 5e8b+ 8f8g+ 7h7d',
                        notes: {
                          0: '△８六歩。両取りを受けずに攻め合ってきました。歩は成れますが、飛車を取られます。',
                          1: '▲８二角成。飛車をただで取り、馬を作りました。歩が一つ進んだだけなら、飛車のほうがずっと大きい収穫です。',
                          2: '△８七歩成。歩が成って「と金」になり、７八の飛車に当たっています。と金は金と同じ動きをします。',
                          3: '▲７四飛。と金から逃げながら歩を取り、飛車が前線に出ます。逃げる手にも得を付けました。',
                        },
                        notesEn: {
                          0: '△8六歩 ignores the double attack and races. The pawn will promote, but Gote loses the rook.',
                          1: '▲8二角成 takes the rook for free and makes a horse. A rook is worth far more than one pawn step.',
                          2: '△8七歩成 promotes the pawn. This tokin moves like a gold and attacks the rook on 7h.',
                          3: '▲7四飛 runs from the tokin, takes a pawn and reaches the front. Even the escape wins something.',
                        },
                        asks: {
                          1: '後手は受けずに攻めてきました。歩の前進と、あなたが今取れる駒の大きさを比べてください。',
                          3: 'と金が、あなたの大事な駒に当たっています。ただ逃げるのではなく、得をしながら動ける場所を探してください。',
                        },
                        asksEn: {
                          1: 'Gote ignored your threat and attacked. Compare that pawn step with what you can take right now.',
                          3: 'The tokin attacks one of your strong pieces. Do not just run: find an escape that gains something.',
                        },
                        comment:
                          '先手は飛車を丸ごと得しました。後手のと金は残りますが、先手の玉は４八なので少し離れています。次は▲８一馬と桂を取るか、持ち駒の飛車を打つ場所を探します。',
                        commentEn:
                          'Sente is a whole rook ahead. Gote’s tokin remains, but Sente’s king on 4h is a few files away. Next, take the knight with ▲8一馬 or look for a square to drop the rook.',
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '8b8d 5e2b+ 6a5b 2b1a',
                        notes: {
                          0: '△８四飛と、飛車が逃げました。',
                          1: '▲２二角成と、残った銀を取って馬を作ります。５五の角は、飛車と銀を同時に狙っていました。',
                          2: '△５二金右と、金を中央へ寄せました。',
                          3: '▲１一馬と、香も取ります。',
                        },
                        notesEn: {
                          0: '△8四飛 moves the rook out of danger.',
                          1: '▲2二角成 takes the silver that stayed behind and makes a horse. The bishop on 5e attacked rook and silver together.',
                          2: '△5二金右 brings a gold to the center.',
                          3: '▲1一馬 takes the lance too.',
                        },
                        asks: {
                          1: 'あなたの角は、二枚の駒を狙っていました。一枚は逃げました。残ったのはどれですか。',
                        },
                        asksEn: {
                          1: 'Your bishop attacked two pieces. One of them ran away. Which one is left?',
                        },
                        comment: '銀と香を得して、馬もできました。両取りは、逃げなかったほうを取れば成功です。',
                        commentEn: 'Sente won a silver and a lance and has a horse. After a fork, simply take the piece that did not run.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '7h7d 2b3c B*5e P*7c 7d7e 8e8f 8g8f 8b8f',
                    punishNote:
                      '▲７四飛と先に歩を取ると、△３三銀で狙いの銀が逃げます。後から▲５五角と打っても当たるのは飛車だけで、△７三歩と受けられます。その間に、後手の飛車が８筋から出てきます。',
                    punishNoteEn:
                      'After ▲7四飛 first, △3三銀 moves the target silver away. A later ▲5五角 hits only the rook, and △7三歩 stops it. Meanwhile Gote’s rook comes out on the eighth file.',
                    notes: {
                      0: '▲７四飛。歩を取り返しましたが、角を打つ前に後手へ一手渡しました。',
                      1: '△３三銀。守りのなかった銀が安全な場所へ動き、５五からの角の道も止まりました。',
                      2: '▲５五角。もう両取りにはなりません。狙えるのは８二の飛車だけです。',
                      3: '△７三歩。一枚の歩で飛車を守り、７四の飛車にも当てました。',
                      4: '▲７五飛。先手の飛車は引かされ、攻めが止まりました。',
                      5: '△８六歩。今度は後手の番です。',
                      6: '▲同歩。取らなければ歩に成り込まれるので、受けるしかありません。',
                      7: '△８六同飛。後手の飛車が前へ出て、次に８筋で成る手を狙っています。',
                    },
                    notesEn: {
                      0: '▲7四飛 wins the pawn back, but gives Gote a free move before the bishop is dropped.',
                      1: '△3三銀 brings the unprotected silver to safety and also blocks the line from 5e.',
                      2: '▲5五角 is no longer a double attack. Only the rook on 8b is in danger.',
                      3: '△7三歩 protects the rook with one pawn and attacks the rook on 7d.',
                      4: '▲7五飛. Sente’s rook is pushed back and the attack stops.',
                      5: '△8六歩. Now it is Gote’s turn to attack.',
                      6: '▲同歩 has to take, or the pawn promotes.',
                      7: '△8六同飛 brings Gote’s rook forward, ready to promote on the eighth file.',
                    },
                    comment: 'いつでも取れる歩を急いだので、両取りの機会を失いました。先に角を打てば、相手は二つの駒を同時に心配しなければなりません。',
                    commentEn:
                      'Sente hurried to take a pawn that was not going anywhere and lost the double attack. Drop the bishop first, and Gote has two pieces to worry about at once.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '2b8h+ 7i8h 7c7d B*5e 6b7c 5e1a+ 3a3b 1a5e',
                notes: {
                  0: '△８八角成。歩を取る前に、後手から角を交換してきました。',
                  1: '▲同銀。角を取り返します。飛車で取ると７筋の攻めが遅れるので、銀を使います。',
                  2: '△７四歩。交換が済んで安心し、歩を取りました。',
                  3: '▲５五角。左上は８二の飛車、右上は１一の香まで道が空いています。後手の角が動いたので、２二に何もありません。',
                  4: '△７三銀。大事な飛車を守りました。両方は守れません。',
                  5: '▲１一角成。助けられなかった香を取り、馬を作ります。',
                  6: '△３二銀。馬を自陣の隅に閉じ込めようとしています。',
                  7: '▲５五馬。閉じ込められる前に中央へ戻ります。中央の馬は攻めにも守りにも働きます。',
                },
                notesEn: {
                  0: '△8八角成. Gote trades bishops before taking the pawn.',
                  1: '▲同銀 recaptures. Using the rook would slow the attack on the seventh file, so the silver does it.',
                  2: '△7四歩 relaxes after the trade and takes the pawn.',
                  3: '▲5五角 sees the rook on 8b one way and the lance on 1a the other. Gote’s bishop has gone, so 2b is empty.',
                  4: '△7三銀 saves the rook. Gote cannot save both.',
                  5: '▲1一角成 takes the piece Gote could not save and makes a horse.',
                  6: '△3二銀 tries to shut the horse in the corner.',
                  7: '▲5五馬 returns to the center before it is trapped. A horse there helps in attack and defense.',
                },
                asks: {
                  1: '角を取られました。７筋の攻めの形を崩さずに取り返してください。',
                  3: '後手の角がいなくなり、自陣の隅まで道が空きました。二つの駒に当たる場所を探してください。',
                  7: '攻め込んだ駒が、隅で動きにくくなりそうです。攻めにも守りにも働く、広い場所へ戻してください。',
                },
                asksEn: {
                  1: 'Your bishop was taken. Recapture without spoiling your setup on the seventh file.',
                  3: 'Gote’s bishop is gone, so a line now runs into the corner. Find the square that hits two pieces.',
                  7: 'Your raiding piece may get stuck in the corner. Bring it back to a wide-open place where it attacks and defends.',
                },
                comment: '香を一枚得し、５五に強い馬がいます。後手には角があるので、先手は玉を３八へ寄せて打ち込みを減らし、それからゆっくり攻めます。',
                commentEn:
                  'Sente is a lance ahead with a strong horse on 5e. Gote holds a bishop, so tuck the king toward 3h to reduce drops, then attack at leisure.',
              },
              {
                kind: 'alt',
                slip: [2],
                moves: '8e8f 8g8f 8b8f 8h2b+ 3a2b B*7g 8f8i+ 7g2b+',
                notes: {
                  0: '△８六歩。７筋を受けず、８筋で攻め合ってきました。',
                  1: '▲同歩。歩に成り込まれないように、まず取ります。',
                  2: '△同飛。飛車が前に出ました。８八の角に当たっていますが、この飛車を守る駒はありません。',
                  3: '▲２二角成。狙われた角を、逃げずに交換します。',
                  4: '△同銀。この銀にも守りがありません。',
                  5: '▲７七角。８六の飛車と２二の銀を一度に狙います。守りのない駒が二つあれば、両取りを探します。',
                  6: '△８九飛成。飛車は桂を取って龍になりましたが、銀は助かりません。',
                  7: '▲２二角成。銀を取り、馬ができました。１一の香と２一の桂にも当たっています。',
                },
                notesEn: {
                  0: '△8六歩 leaves the seventh file alone and attacks on the eighth.',
                  1: '▲同歩 takes first, so that the pawn cannot promote.',
                  2: '△同飛 brings the rook forward against the bishop on 8h, but nothing protects this rook.',
                  3: '▲2二角成 trades the attacked bishop instead of moving it away.',
                  4: '△同銀. This silver has no protector either.',
                  5: '▲7七角 attacks the rook on 8f and the silver on 2b at once. Two loose pieces are a signal to look for this.',
                  6: '△8九飛成 takes a knight and promotes, but the silver is lost.',
                  7: '▲2二角成 takes the silver and makes a horse. It also attacks the lance on 1a and the knight on 2a.',
                },
                asks: {
                  1: '後手は攻め合いを選びました。あなたの攻めを続ける前に、自分の陣地で成られる手を消してください。',
                  3: '飛車があなたの強い駒を狙っています。逃げる代わりに、その駒でできる得な取引を考えてください。',
                  5: '前へ出た飛車にも、取り返した銀にも守りがありません。手に入れた駒で、両方に当ててください。',
                },
                asksEn: {
                  1: 'Gote chose to race. Before you go on with your own attack, make sure nothing can promote in your camp.',
                  3: 'The rook attacks one of your strong pieces. Instead of running, find a useful trade for it.',
                  5: 'The advanced rook and the silver that recaptured are both unprotected. Use your new piece to hit both.',
                },
                comment:
                  '先手は銀、後手は桂を取りました。先手の馬は次に香か桂も取れ、７四の歩も▲７三歩成を狙っています。後手の龍が８九にいるので、７九の銀が取られないかも毎回確かめます。',
                commentEn:
                  'Sente won a silver, Gote a knight. The horse can take a lance or knight next, and the pawn on 7d is ready to promote. Gote’s dragon is on 8i, so check each move that the silver on 7i stays safe.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: true,
            moves: '3a4b 8h2b+ 8d8e 2b1a 8e8f 8g8f 8b8f P*8h',
            notes: {
              0: '△４二銀と、銀を玉のそばへ寄せました。',
              1: '▲２二角成と、角をただで取ります。銀が４二へ上がって、２二の角を守る駒がいなくなっていました。',
              2: '△８五歩と、８筋から攻めてきました。',
              3: '▲１一馬と、香も取ります。',
              4: '△８六歩と、８筋の歩をぶつけてきました。',
              5: '▲同歩と取ります。',
              6: '△同飛と、飛車が前へ出てきました。',
              7: '▲８八歩と低く打ちます。８七も守れるので、飛車は成れません。',
            },
            notesEn: {
              0: '△4二銀 brings a silver next to the king.',
              1: '▲2二角成 takes the bishop for free. When the silver went to 4b, nothing was left to guard the bishop on 2b.',
              2: '△8五歩 attacks on the eighth file.',
              3: '▲1一馬 takes the lance too.',
              4: '△8六歩 pushes into the eighth file.',
              5: '▲同歩 takes.',
              6: '△同飛 brings the rook forward.',
              7: '▲8八歩 is a low drop. It also guards 8g, so the rook cannot promote.',
            },
            asks: {
              1: '取れる駒はありますか。',
              7: '飛車が目の前まで来ました。飛車が成れるマスを、安い駒で守ってください。',
            },
            asksEn: {
              1: 'Is there a piece you can take?',
              7: 'The rook has come right up to you. Guard the squares where it could promote, with something cheap.',
            },
            comment: '角と香を得して、馬もできました。８筋は歩で止まったので、次は玉を囲います。',
            commentEn: 'Sente won a bishop and a lance and has a horse. The pawn holds the eighth file, so the king can castle next.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: [6],
        moves: '8d8e 5i4h 8e8f 8g8f 8b8f 7e7d 7c7d',
        notes: {
          0: '△８五歩。銀を動かさずに飛車先を急ぎました。６二は空いたままです。',
          1: '▲４八玉。すぐには受けません。先に玉を動かし、後手が飛車を出てくるのを待ちます。',
          2: '△８六歩。歩を交換して飛車を前に出すつもりです。',
          3: '▲同歩。取らないと、次に△８七歩成と成り込まれます。',
          4: '△同飛。８八の角に当たっています。でも、この飛車には守りがありません。',
          5: '▲７四歩。角を狙われていても攻めます。７三の歩がどけば、９五から５一の玉まで斜めの道が通るからです。',
          6: '△同歩。この歩を取ると、自分の玉への道を開けてしまいます。先に△８八角成と交換するほうが安全でした。',
        },
        notesEn: {
          0: '△8五歩 rushes the rook’s pawn without moving a silver, so 6b stays empty.',
          1: '▲4八玉 does not defend yet. It moves the king first and waits for the rook to come out.',
          2: '△8六歩 wants to trade pawns and bring the rook forward.',
          3: '▲同歩 has to take, or the pawn promotes on 8g.',
          4: '△同飛 attacks the bishop on 8h, but nothing protects this rook.',
          5: '▲7四歩 attacks even with the bishop under fire. If the pawn on 7c moves, a diagonal opens from 9e to the king on 5a.',
          6: '△同歩 opens the line to Gote’s own king. Trading first with △8八角成 was safer.',
        },
        asks: {
          1: '後手の攻めは、すぐに受けなくても間に合います。先に、いちばん大事な駒を飛車と反対の側へ動かし始めてください。',
          3: '歩がぶつかりました。放っておくと何が起きるかを考えて応じてください。',
          5: '後手の玉は最初の場所にいて、斜めの道は歩一枚でふさがれています。その歩を動かしてください。',
        },
        asksEn: {
          1: 'You do not have to answer Gote’s attack yet. First start moving your most precious piece to the side away from your rook.',
          3: 'A pawn has run into yours. Think about what happens if you leave it, then answer.',
          5: 'Gote’s king is still at home, and one pawn blocks the diagonal to it. Make that pawn move.',
        },
        branches: [
          {
            kind: 'main',
            moves: '8h2b+ 3a2b B*9e 5a4b 9e8f',
            notes: {
              0: '▲２二角成。飛車に狙われていた角を交換し、好きな場所に打てるようにしました。',
              1: '△同銀。後手は角を取り返しました。',
              2: '▲９五角。５一の玉に王手しながら、８六の飛車にも当てます。これを王手飛車と呼びます。',
              3: '△４二玉。王手は必ず受けなければならないので、飛車を逃がす時間がありません。',
              4: '▲８六角。飛車をただで取りました。',
            },
            notesEn: {
              0: '▲2二角成 trades the bishop the rook was attacking, so it can be dropped anywhere.',
              1: '△同銀 recaptures.',
              2: '▲9五角 checks the king on 5a and attacks the rook on 8f at the same time.',
              3: '△4二玉. A check must be answered, so there is no time to save the rook.',
              4: '▲8六角 takes the rook for free.',
            },
            asks: {
              0: '飛車があなたの強い駒を狙っています。取られる前に、好きな場所へ打てる駒に変えてください。',
              2: '玉への道が開き、飛車は守りのない場所にいます。一手で両方を攻めてください。',
              4: '後手は王手を受けました。両取りで狙っていた、もう一つの獲物を忘れないでください。',
            },
            asksEn: {
              0: 'The rook is aiming at one of your strong pieces. Turn it into something you can drop before it is taken.',
              2: 'The line to the king is open and the rook has no protector. Punish both with one move.',
              4: 'Gote answered the check. Do not forget the other prize of your double attack.',
            },
            comment: '飛車を丸ごと得しました。６二に銀がいて、玉への道をふさいでいたら、この王手はできません。次は取った飛車を後手陣へ打つ場所を探します。',
            commentEn:
              'Sente has won a whole rook. With a silver on 6b blocking the line, this check would not exist. Next, look for a place in Gote’s camp to drop the rook.',
          },
          {
            kind: 'deviation',
            moves: '7h7d 2b8h+ 7i8h 8f8h+',
            punishNote: '▲７四飛と歩を取り返すと、△８八角成と角を取られます。▲同銀と取り返しても、△８八飛成と銀まで取られて龍を作られます。',
            punishNoteEn: 'After ▲7四飛, △8八角成 takes the bishop. ▲同銀 recaptures, but △8八飛成 takes the silver as well and makes a dragon.',
            notes: {
              0: '▲７四飛。歩は取れましたが、８八の角が飛車と角の両方に狙われています。',
              1: '△８八角成。角の取り合いで、後手が先に手を出しました。',
              2: '▲同銀。角を取り返しましたが、この銀にも飛車が当たっています。',
              3: '△８八飛成。銀も取られ、玉の近くに龍ができました。',
            },
            notesEn: {
              0: '▲7四飛 takes the pawn, but the bishop on 8h is attacked by both the rook and the bishop.',
              1: '△8八角成. Gote starts the bishop trade first.',
              2: '▲同銀 recaptures, but now the rook attacks this silver.',
              3: '△8八飛成 wins a silver too, and a dragon stands near Sente’s king.',
            },
            comment: '歩を取る前に、自分の強い駒が狙われていないかを見ます。ここでは角を先に交換すれば、狙われた駒が攻め駒に変わりました。',
            commentEn:
              'Before taking a pawn, see whether one of your strong pieces is under attack. Trading the bishop first would have turned that target into an attacker.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '2b8h+ 7i8h B*4e B*7f 4e2g+ 7f4c+ 4a3b 4c3d',
        notes: {
          0: '△８八角成。飛車を振った直後に、後手から角を交換してきました。',
          1: '▲同銀。銀で取ると、飛車は７筋に残ったままです。',
          2: '△４五角。２七と６七の両方で成る手を見せています。',
          3: '▲７六角。６七を守りながら、４三の歩にも当てます。受けだけの手にしないのがこつです。',
          4: '△２七角成。後手は守られていないほうへ成りました。',
          5: '▲４三角成。先手も歩を取って馬を作ります。こちらの馬は後手の玉の近くにいます。',
          6: '△３二金。金で馬を追い払いにきました。',
          7: '▲３四馬。逃げながら歩を取りました。馬どうしの位置を比べると、先手の馬のほうが攻めに近い場所です。',
        },
        notesEn: {
          0: '△8八角成. Gote trades bishops as soon as the rook has moved.',
          1: '▲同銀. Taking with the silver leaves the rook on the seventh file.',
          2: '△4五角 threatens to promote on both 2g and 6g.',
          3: '▲7六角 protects 6g and attacks the pawn on 4c too. The trick is not to play a move that only defends.',
          4: '△2七角成 promotes on the side that was left open.',
          5: '▲4三角成 takes a pawn and makes a horse as well, and this one stands close to Gote’s king.',
          6: '△3二金 uses a gold to chase the horse.',
          7: '▲3四馬 escapes and takes a pawn. Compare the two horses: Sente’s stands closer to the attack.',
        },
        asks: {
          1: '角を取り返します。飛車が今の筋で働き続けるには、どの駒を使えばよいですか？',
          3: '後手の角は二か所で成ろうとしています。片方を守りながら、あなたも相手の陣に狙いをつけてください。',
          7: '前へ出た駒が追われました。逃げるついでに取れるものを探してください。',
        },
        asksEn: {
          1: 'Recapture the bishop. Which piece should do it so that your rook keeps working on its file?',
          3: 'Gote’s bishop wants to promote in two places. Guard one of them with a move that also aims at Gote’s camp.',
          7: 'Your advanced piece is being chased. Find something to take on the way out.',
        },
        comment: 'どちらも馬を作りましたが、先手は歩を二枚、後手は一枚取りました。次は▲４八玉と玉を整え、２七の馬が自陣で暴れないように見張ります。',
        commentEn: 'Both sides have a horse, but Sente took two pawns and Gote one. Next, tidy up the king with ▲4八玉 and keep an eye on the horse on 2g.',
      },
    ],
  },
}
