export default {
  id: 'ibisha-vs-shikenbisha--45hayashikake',
  title: '四間飛車への４五歩：角道と交換する駒',
  titleEn: '▲4五歩 against Fourth File Rook: Bishop Lines and Exchanges',
  myStrategy: 'ibisha',
  opponentStrategy: 'shikenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '４五歩早仕掛けの標準的な角道を開く構想と、歩打ちで銀を動かす交換の考え方から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '先手が４五歩で接触し、後手が取った場合に角を交換する。比較枝では歩４五の打ち直しと銀・桂の交換を切り分ける。角交換後に銀が引いた枝では、竜２二と角７七で３三の桂を狙う形を確かめる。',
  goalLabel: '４筋の歩を動かしたあとの角道を読む',
  ideas: [
    {
      ja: '飛車先を守る角が自分の歩で角道を閉じていたら、その歩に歩をぶつけます。取られれば角を交換でき、飛車先の守りも一緒に消えます。',
      en: 'When the bishop guarding against your rook has closed its own diagonal with a pawn, challenge that pawn. If it captures, you can trade bishops, and the guard of your rook’s file goes too.',
    },
    {
      ja: '前へ出た飛車の後ろに桂が跳んできたら、退路を断って次に角を打つ狙いです。まず桂に守りがあるかを見て、なければすぐ飛車で取ります。',
      en: 'When a knight jumps in behind your advanced rook, it is cutting off the retreat before a bishop drop. Check whether the knight is protected, and if it is not, take it with the rook right away.',
    },
    {
      ja: '別の筋の交換で守りの角が動きそうなら、先に飛車先の歩を突き捨てておきます。角がいなくなった瞬間に、飛車が一手早く前へ出られます。',
      en: 'When a trade elsewhere is about to draw away the bishop guarding your rook’s file, push the pawn on that file first. The moment the guard is gone, your rook comes forward a move sooner.',
    },
  ],
  goalSfen: 'ln1g4l/1ks1gr3/ppp2sn1p/3pp1pR1/5p3/2P1P1P2/PP1PS3P/2KGGS3/LN5NL w BPb2p 1',
  rootComment:
    '四間飛車に対して、４筋の歩を４五へ突き、角道を開いて攻める急戦です。歩を取られれば角交換から飛車先を突破する狙い、取られなければ４四で取り合う狙いがあります。角、銀、桂が続けて交換されるので、取り返しが終わるまで数えてから次の攻めを選んでください。',
  rootCommentEn:
    'Against Fourth File Rook, push a pawn to 4e and open the bishop’s diagonal. If Gote takes, Sente trades bishops and breaks through on the rook’s file; if not, Sente exchanges on 4d. Bishops, silvers and knights may come off in a row, so count until the recaptures end before choosing the next attack.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e',
    notes: {
      0: '▲２六歩で飛車の前の歩を進めます。この筋が、後で攻めの本命になります。',
      2: '▲７六歩で角道を開けます。相手の角と交換できれば、２筋の守りを消せます。',
      3: '△４四歩で角道が止まりました。先手はこの歩を動かして角道を開き直すことを狙います。',
      4: '▲２五歩と伸ばし、次に２四で歩を交換する狙いを見せます。',
    },
    notesEn: {
      0: '▲2六歩 starts the pawn in front of the rook. This file becomes the main target later.',
      2: '▲7六歩 opens the bishop’s diagonal. If the bishops come off, a guard of the second file disappears.',
      3: '△4四歩 closes the diagonal. Sente’s plan is to dislodge this pawn and reopen it.',
      4: '▲2五歩 goes further and threatens to trade pawns on 2d.',
    },
    branches: [
      {
        kind: 'main',
        moves: '2b3c',
        notes: {
          0: '△３三角で２四を守ります。先手がこの角を交換で消せれば、２筋の守りも消えます。',
        },
        notesEn: {
          0: '△3三角 guards 2d. If Sente can trade this bishop off, that guard disappears too.',
        },
        branches: [
          {
            kind: 'main',
            moves: '3i4h 8b4b 5g5f 3a3b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 6i6h 6c6d 3g3f 5c5d 4g4f 3b4c 4f4e',
            notes: {
              0: '▲４八銀で中央と右側を支えます。左銀が前へ出たあとも守りに残る銀です。',
              1: '△４二飛で四間飛車です。４筋の歩がなくなると、この飛車が前まで利いてくることに注意します。',
              2: '▲５六歩で５七を空けます。左の銀が後でここへ出て、４筋の戦いを支えます。',
              4: '▲６八玉と戦場になる右側から離れます。',
              6: '▲７八玉で戦場の右側から離れます。急戦なので囲いはこの程度で切り上げます。',
              8: '▲５八金で中央を守り、４七にも利かせます。４筋で戦うための準備です。',
              10: '▲６八銀で左銀を攻めの中心へ運び始めます。',
              12: '▲５七銀で中央に銀を加えます。４六にも進めるので、４五の歩を突いたあとの応援ができます。',
              14: '▲６八金寄で玉の横を固めます。開戦の前に、囲いへ使う最後の一手です。',
              16: '▲３六歩で３七を空け、桂が跳ねて４五を支える道を作ります。',
              18: '▲４六歩で、次の４五歩を用意します。５七の銀と５八の金がいるので、４筋を開いても受けがききます。',
              19: '△４三銀で４四の歩を支えました。',
              20: '▲４五歩と仕掛けます。△同歩なら４四が空き、８八の角が３三の角まで届きます。',
            },
            notesEn: {
              0: '▲4八銀 supports the center and right side, and stays home after the left silver advances.',
              1: '△4二飛 is Fourth File Rook. If the pawns leave the fourth file, this rook will bear down on Sente’s camp.',
              2: '▲5六歩 empties 5g. The left silver will come to that square and support the fight on the fourth file.',
              4: '▲6八玉 steps away from the right side, where the fight will start.',
              6: '▲7八玉 leaves the battle area. In a quick attack this much castling is enough.',
              8: '▲5八金 guards the center and 4g, preparing for a fight on the fourth file.',
              10: '▲6八銀 starts the left silver toward the center.',
              12: '▲5七銀 brings a silver to the center. It can go to 4f to support the pawn once it reaches 4e.',
              14: '▲6八金寄 closes up beside the king, the last castling move before the fight.',
              16: '▲3六歩 vacates 3g so the knight can jump there and support 4e.',
              18: '▲4六歩 prepares the push to 4e. The silver on 5g and gold on 5h make opening this file safe enough.',
              19: '△4三銀 supports the pawn on 4d.',
              20: '▲4五歩 opens the attack. After △同歩 the square 4d is empty and the bishop on 8h reaches the one on 3c.',
            },
            asks: {
              12: '４筋で戦いを起こす前に、中央の守りと攻めの両方に使える駒を前へ出してください。',
              18: '後手の角道をふさいでいる４筋の歩に触れたいところです。まず一歩、仕掛けの準備をしてください。',
              20: '準備は整いました。後手の角道を閉じている歩に、どう応じるかを迫ってください。',
            },
            asksEn: {
              12: 'Before opening the fourth file, advance a piece that will serve both defense and attack in the center.',
              18: 'You want to challenge the fourth-file pawn that closes the diagonal. Take the first preparatory step.',
              20: 'You are ready. Force a decision from the pawn that keeps the diagonal closed.',
            },
            branches: [
              {
                kind: 'main',
                moves: '4d4e 8h3c+ 2a3c 2e2d 2c2d 2h2d',
                notes: {
                  0: '△同歩で一歩得しましたが、４四が空いて角どうしが向かい合いました。',
                  1: '▲３三角成と交換します。２四を守っていた角が消えるので、飛車先が破りやすくなります。',
                  2: '△同桂と取り返しましたが、桂では先手の飛車先を守れません。',
                  3: '▲２四歩で飛車先を開きます。４五で渡した歩の代わりに、飛車を敵陣へ近づける攻めです。',
                  5: '▲同飛で飛車が前線に出ました。２三に歩がなく、次に成り込む狙いがあります。',
                },
                notesEn: {
                  0: '△同歩 wins a pawn, but emptying 4d brings the bishops face to face.',
                  1: '▲3三角成 trades bishops. With the guard of 2d gone, the second file is easier to break.',
                  2: '△同桂 recaptures, but a knight there does not defend against Sente’s rook.',
                  3: '▲2四歩 opens the rook’s file, using the time gained to bring the rook toward Gote’s camp.',
                  5: '▲同飛 brings the rook forward. There is no pawn on 2c, so promotion is the next threat.',
                },
                asks: {
                  1: '角の斜線が通りました。２四を守っている駒を、盤上から消してください。',
                  3: '角が消えて、２筋の守りが薄くなりました。飛車の力をすぐに使ってください。',
                },
                asksEn: {
                  1: 'The diagonal is open. Remove the piece that has been guarding 2d.',
                  3: 'With the bishops off, the second file is thinly defended. Put your rook to use at once.',
                },
                comment:
                  '飛車が２四へ出て、２筋の入口が開きました。双方が角を持っています。次の狙いは飛車の成り込みです。後手の防ぎ方を見て、攻め方を選びます。',
                commentEn:
                  'The rook is on 2d and the second file is open. Both sides hold a bishop. Sente’s next threat is to promote the rook, so watch how Gote defends and choose the attack to match.',
                branches: [
                  {
                    kind: 'alt',
                    moves: '3c2e',
                    notes: {
                      0: '△２五桂と跳ねて、飛車が２八へ戻る道をふさぎました。ただし、桂を守る駒はありません。',
                    },
                    notesEn: {
                      0: '△2五桂 blocks the rook’s way back to 2h, but nothing protects the knight.',
                    },
                    comment: '桂が飛車の帰り道をふさぎました。まず桂に守りがあるかを見ます。守りがなければ、すぐ取れます。',
                    commentEn: 'The knight blocks the rook’s way home. First see whether anything protects it. If not, it can be taken at once.',
                    branches: [
                      {
                        kind: 'main',
                        moves: '2d2e',
                        comment:
                          '桂を一枚得しました。２五の飛車を取れる後手の駒はありません。次は▲２三飛成を狙い、△２四歩打と止められたら飛車を２八へ引きます。',
                        commentEn:
                          'Sente has won a knight, and no Gote piece can take the rook on 2e. Next comes ▲2三飛成; if △2四歩打 stops it, the rook drops back to 2h.',
                        notes: {
                          0: '▲同飛で桂を取ります。桂を守る駒はなく、飛車が取り返されることもありません。',
                        },
                        notesEn: {
                          0: '▲同飛 takes the knight. Nothing protected it, and nothing can take the rook on 2e.',
                        },
                        asks: {
                          0: '桂が飛車の後ろへ跳んできました。その桂を守っている駒はありますか？',
                        },
                        asksEn: {
                          0: 'A knight has jumped in behind your rook. Does anything protect it?',
                        },
                      },
                      {
                        kind: 'deviation',
                        moves: '1g1f',
                        punishNote: '守りのない桂を取らずに待つと、次の△３三角打が飛車と９九の香に同時に当たります。',
                        punishNoteEn:
                          'If Sente waits instead of taking the unprotected knight, △3三角打 attacks the rook and the lance on 9i at the same time.',
                        notes: {
                          0: '▲１六歩は２五の桂に当てる手ですが、飛車でもう取れる桂なので、一手遅れます。',
                        },
                        notesEn: {
                          0: '▲1六歩 attacks the knight on 2e, but the rook could already take it. The pawn move wastes a turn.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '4c4d',
                            notes: {
                              0: '△４四銀で３三を守る準備をします。銀４四は後ろ斜めの３三にも利きます。',
                            },
                            notesEn: {
                              0: '△4四銀 prepares control of 3c, a backward diagonal square for this silver.',
                            },
                            comment: '銀が３三を守っても、２五の桂にはまだ守りがありません。気づいた時点で取れば間に合います。',
                            commentEn: 'The silver now guards 3c, but nothing protects the knight on 2e. It is not too late to take it.',
                            branches: [
                              {
                                kind: 'main',
                                moves: '2d2e',
                                comment:
                                  '桂を一枚得しました。２五の飛車を取れる後手の駒はありません。次は▲２三飛成を狙い、△２四歩打と止められたら飛車を２八へ引きます。',
                                commentEn:
                                  'Sente has won a knight, and no Gote piece can take the rook on 2e. Next comes ▲2三飛成; if △2四歩打 stops it, the rook drops back to 2h.',
                                notes: {
                                  0: '▲２五飛。まだ桂を取れます。一手遅れても、守りのない駒は見逃しません。',
                                },
                                notesEn: {
                                  0: '▲2五飛. The knight can still be taken. Even a move late, do not miss an unprotected piece.',
                                },
                              },
                              {
                                kind: 'deviation',
                                moves: '9g9f B*3c 2d2c+ 4b2b 2c2b 3c2b R*2a',
                                punishNote: 'もう一手待つと△３三角打で飛車に当てられます。帰り道は桂がふさいでいるので、飛車交換を避けられません。',
                                punishNoteEn:
                                  'After one more waiting move, △3三角打 attacks the rook. The knight blocks its way home, so Sente cannot avoid a rook trade.',
                                notes: {
                                  0: '▲９六歩でまた桂を取り逃しました。後手は一手ごとに守りを固めています。',
                                  1: '△３三角打は銀４四に守られ、２二を角が守ります。',
                                  2: '▲２三飛成で角３三の当たりから外れます。桂２五がいるため、２八へは引けません。',
                                  3: '△２二飛で飛車をぶつけます。角３三が取り返しを用意し、その角も銀４四が守ります。',
                                  4: '▲同竜に△同角で飛車交換です。双方に飛車の持ち駒が入りました。',
                                  6: '▲２一飛打で、交換した飛車を盤上へ戻します。後手の角２二に当たりますが、後手にも飛車の持ち駒があります。',
                                },
                                notesEn: {
                                  0: '▲9六歩 misses the knight once more, while Gote strengthens the defense with every move.',
                                  1: '△3三角打 is protected by silver 4d and guards 2b.',
                                  2: '▲2三飛成 escapes the bishop attack. Knight 2e prevents a retreat through that square to 2h.',
                                  3: '△2二飛 offers a rook exchange, with bishop 3c ready to recapture and silver 4d protecting that bishop.',
                                  4: '▲同竜 and △同角 exchange rooks, giving each side a rook in hand.',
                                  6: '▲2一飛打 returns the exchanged rook to the board and attacks the bishop on 2b. Gote still has a rook in hand too.',
                                },
                                comment:
                                  '飛車を交換して後手の角に当てましたが、桂は取れないままです。後手も飛車を持っています。守りのない駒は、見つけたときにすぐ取ります。',
                                commentEn:
                                  'The rooks were traded and Sente attacks the bishop, but the knight was never won, and Gote holds a rook too. Take an unprotected piece as soon as you see it.',
                              },
                            ],
                          },
                          {
                            kind: 'alt',
                            moves: 'B*3c 2d2e 3c9i+',
                            notes: {
                              0: '△３三角打。隣の飛車と、斜線の先にある９九の香に同時に当たります。',
                              1: '▲２五飛と桂を取りながら逃げますが、香までは守れません。',
                              2: '△９九角成で香を取られ、馬も作られました。',
                            },
                            notesEn: {
                              0: '△3三角打 attacks the rook beside it and the lance on 9i at the far end of the diagonal.',
                              1: '▲2五飛 saves the rook and takes the knight, but the lance cannot be saved too.',
                              2: '△9九角成 takes the lance and makes a horse.',
                            },
                            comment: '桂は取れましたが、香を渡して馬まで作られました。先に桂を取っておけば、飛車は当たりを避けた場所にいました。',
                            commentEn:
                              'Sente got the knight but lost a lance and allowed a horse. Taking the knight at once would have moved the rook out of danger first.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '4c3b 2d2b+ 4e4f B*7g',
                    comment:
                      '飛車が龍になり、角も桂をにらんでいます。成り込みを防ぐ駒が出てきても、その駒が守っていない隣の升を探すと突破できます。次は３三の桂を取りにいきます。',
                    commentEn:
                      'The rook has become a dragon, and the bishop aims at the knight as well. When a defender blocks one promotion square, look for the next one it does not cover. Next, go after the knight on 3c.',
                    notes: {
                      0: '△３二銀と、２三への成り込みを防ぎました。しかし、その一つ奥の２二は守れていません。',
                      1: '▲２二飛成で龍を作ります。３二の銀、３三の桂、１一の香に一度に当たります。',
                      2: '△４六歩と、後手は飛車の前を開けて反撃を狙います。',
                      3: '▲７七角打で３三の桂に当てます。龍と角の二枚が、同じ桂を狙う形です。',
                    },
                    notesEn: {
                      0: '△3二銀 stops the rook from promoting on 2c. But 2b, one square further, is not guarded.',
                      1: '▲2二飛成 makes a dragon that attacks the silver on 3b, the knight on 3c and the lance on 1a at once.',
                      2: '△4六歩 opens the file for Gote’s rook and looks for counterplay.',
                      3: '▲7七角打 attacks the knight on 3c. Dragon and bishop now aim at the same piece.',
                    },
                    asks: {
                      1: '銀は２筋の入口を守りました。守られていない升が、もう一つ奥にないか見てください。',
                      3: '龍だけでは、守りのある桂を取り切れません。持ち駒を加えて、同じ駒を遠くから狙ってください。',
                    },
                    asksEn: {
                      1: 'The silver guards the entrance to the second file. Is there an unguarded square one step deeper?',
                      3: 'The dragon alone is not enough to win a guarded piece. Add a piece from your hand and aim at the same target from afar.',
                    },
                  },
                  {
                    kind: 'deviation',
                    moves: '4b4a 2d2b+',
                    notes: {
                      0: '△４一飛は横から一段目を守りますが、２筋の入口は空いたままです。',
                      1: '▲２二飛成で龍を作り、３三の桂と１一の香に当てます。５二の金まで横に利き、攻めの選択肢が増えました。',
                    },
                    notesEn: {
                      0: '△4一飛 guards the back rank sideways but leaves the second file open.',
                      1: '▲2二飛成 makes a dragon that attacks the knight on 3c and the lance on 1a, and bears sideways on the gold on 5b.',
                    },
                    asks: {
                      1: '飛車の前に、歩も守りの駒もいません。敵陣へ入り、桂と香にも当てられる場所を選んでください。',
                    },
                    asksEn: {
                      1: 'No pawn or defender stands in front of your rook. Enter the camp on a square that also attacks the knight and lance.',
                    },
                    comment:
                      '飛車が龍になり、桂と香に同時に当たりました。香は４一の飛車が守っていますが、桂には守りがありません。次は▲３三竜と桂を取る狙いです。',
                    commentEn:
                      'The rook has become a dragon that attacks the knight and the lance. The rook on 4a guards the lance, but nothing guards the knight. Next, Sente threatens to take it on 3c.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '1c1d 2i3g 1d1e 4e4d 4c4d P*4e 4d4e 3g4e 4b4e',
                notes: {
                  0: '△１四歩は４五の歩を取らずに様子を見る手です。',
                  1: '▲３七桂で４五を支えます。４筋の取り合いで、桂も取り返しに参加できます。',
                  3: '▲４四歩と取り込み、４三の銀に当てます。',
                  4: '△同銀で銀が４四へ出てきました。前へ出た銀は歩で狙えます。',
                  5: '▲４五歩と打って銀に当てます。取られれば３七の桂で取り返せるので、銀は引くか取るかを迫られます。',
                  7: '▲同桂で銀を取り、３三の角にも当てます。',
                  8: '△同飛で桂を取られました。銀と桂の交換に歩が絡み、先手は銀、後手は桂を手にしています。',
                },
                notesEn: {
                  0: '△1四歩 leaves the pawn on 4e alone and waits.',
                  1: '▲3七桂 supports 4e, so the knight can take part in the recaptures.',
                  3: '▲4四歩 captures and attacks the silver on 4c.',
                  4: '△同銀 brings the silver to 4d, where a pawn can attack it.',
                  5: '▲4五歩 attacks the silver. The knight on 3g can recapture, so the silver must retreat or accept an exchange.',
                  7: '▲同桂 wins the silver and attacks the bishop on 3c.',
                  8: '△同飛 takes the knight. Sente has gained a silver and Gote a knight, with pawns included in the exchange.',
                },
                asks: {
                  5: '銀が前に出てきました。桂の利きを頼りに、手に入れた歩でその銀に働きかけてください。',
                },
                asksEn: {
                  5: 'The silver has come forward. Use the pawn you gained, backed by your knight, to challenge it.',
                },
                comment: '桂を渡して銀を手に入れました。後手の飛車が前へ出てきたので、次は２筋を攻める手と、自分の玉の守りを見比べて選びます。',
                commentEn:
                  'Sente gave a knight and got a silver. Gote’s rook has come forward, so compare an attack on the second file with the safety of your own king before choosing.',
              },
              {
                kind: 'alt',
                moves: '6d6e 2e2d 2c2d 4e4d 3c4d 8h4d 4c4d 2h2d',
                notes: {
                  0: '△６五歩は４五の歩に触れず、６筋から反撃を見せる手です。',
                  1: '▲２四歩を先に入れます。４筋で角が動いたときに、２四の歩を飛車で取れるようにするためです。',
                  3: '▲４四歩と取り込み、角か銀で取り返させます。',
                  4: '△同角と角で取りました。角が３三から離れ、８八の角と直接ぶつかっています。',
                  5: '▲同角と交換します。２四を守っていた角を盤上から消すのが狙いです。',
                  7: '▲２四飛で歩を取り、２一の桂にも当てます。先に２筋を突いておいたので、交換後すぐに飛車が働きました。',
                },
                notesEn: {
                  0: '△6五歩 ignores the contact and hints at counterplay on the sixth file.',
                  1: '▲2四歩 comes first. If the bishop is later drawn away on the fourth file, Sente’s rook can take on 2d.',
                  3: '▲4四歩 captures and asks whether the bishop or silver will recapture.',
                  4: '△同角 leaves 3c and puts the bishop directly opposite Sente’s.',
                  5: '▲同角 trades off the bishop that was guarding 2d.',
                  7: '▲2四飛 takes the pawn and attacks the knight on 2a. The earlier push lets the rook join in right after the trade.',
                },
                asks: {
                  7: '角交換で、飛車の前を見張る駒がいなくなりました。先に突いておいた歩の効果を生かしてください。',
                },
                asksEn: {
                  7: 'After the bishop trade nothing guards the file in front of your rook. Make use of the pawn push you inserted earlier.',
                },
                comment:
                  '角を交換して、２四を守る駒を消しました。先に歩を突いておいたので、飛車がすぐ前へ出られました。次は２一の桂と、２筋の成り込みが狙いです。',
                commentEn:
                  'The bishop trade removed the guard of 2d. Because the pawn push came first, the rook moved up at once. Next, Sente aims at the knight on 2a and at promoting on the second file.',
              },
            ],
          },
          {
            kind: 'deviation',
            moves: '2e2d 2c2d 2h2d 3c2d',
            punishNote: '△３三角と上がった後は、角が２四を守っています。歩を交換しに行くと、飛車を角で取られます。',
            punishNoteEn: 'Once △3三角 has been played, the bishop guards 2d. Going for the pawn trade loses the rook to that bishop.',
            notes: {
              0: '▲２四歩は、角が３三へ上がる前なら成り立つ攻めです。もう一手遅れました。',
              1: '△同歩と取り、後手は待ち構えています。',
              2: '▲同飛で歩を取り返しましたが、３三の角の利きに入りました。',
              3: '△同角で飛車を取られました。',
            },
            notesEn: {
              0: '▲2四歩 would have worked before the bishop reached 3c. Now it is one move too late.',
              1: '△同歩 takes, and Gote is waiting.',
              2: '▲同飛 regains the pawn but enters the line of the bishop on 3c.',
              3: '△同角 captures the rook.',
            },
            comment: '同じ攻めでも、相手の駒が一つ動くと結果が変わります。２四を守る角を先に交換で消してから、飛車先を突きます。',
            commentEn:
              'The same attack turns out differently once an enemy piece has moved. Trade off the bishop that guards 2d first, then open the rook’s file.',
          },
        ],
      },
      {
        kind: 'deviation',
        moves: '8b4b 2e2d 2c2d 2h2d',
        notes: {
          0: '△４二飛と先に飛車を振ると、角が２二にいるので２四を守れません。',
          1: '▲２四歩とすぐ仕掛けます。角が３三へ上がる前だけに生じるチャンスです。',
          3: '▲同飛で飛車が前線に出て、２二の角と３四の歩に当たりました。',
        },
        notesEn: {
          0: '△4二飛 moves the rook first. With the bishop still on 2b, nothing guards 2d.',
          1: '▲2四歩 strikes at once, a chance that exists only before the bishop reaches 3c.',
          3: '▲同飛 brings the rook forward, attacking the bishop on 2b and the pawn on 3d.',
        },
        comment:
          '後手の角がまだ２二にいるので、飛車先の歩を交換できました。次は３四の歩を取る手を狙えます。△３三角と上がった後に同じ攻めをすると、飛車を取られます。',
        commentEn:
          'Gote’s bishop is still on 2b, so the pawn trade works. Next, Sente can aim at the pawn on 3d. After △3三角, the same attack would lose the rook.',
      },
    ],
  },
}
