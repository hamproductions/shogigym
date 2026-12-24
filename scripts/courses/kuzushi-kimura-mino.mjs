export default {
  id: 'kuzushi--kimura-mino',
  title: '木村美濃：金と飛車を狙う桂打ち',
  titleEn: 'Kimura Mino: A Knight Fork Against Gold and Rook',
  myStrategy: 'ibisha',
  opponentStrategy: 'shikenbisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '木村美濃の玉２八・金３八・銀４七という基本配置を用い、アプリ用の練習局面・手順・解説を独自に作成。合法手と評価はやねうら王（https://github.com/yaneurao/YaneuraOu）で確認した。',
  startSfen: 'lnsgkgsnl/1r7/pppppp1pp/6p2/4bP3/9/PPPPPSPPP/1B2R1GK1/L1SG3NL w n 1',
  goalFormation:
    '後手は桂を銀に、銀を金に、金を角に換えた。先手の囲いからは金３八と銀４七が消え、玉が３八に出ている。後手は角を持ち駒にし、もう一枚の角も盤上の４六にいる。詰みではないが、駒得と玉の安全さで後手が大きくよい。',
  goalLabel: '桂から角まで順に換え、囲いの金銀をはがす',
  ideas: [
    {
      ja: '価値の高い二枚が、同じ段で一筋空けて並んでいたら、その間の筋の二段手前を見ます。そこに桂を打てれば、一手で両方に当たります。',
      en: 'When two valuable pieces stand on the same rank with one file between them, look at that middle file, two ranks in front. A knight dropped there attacks both at once.',
    },
    {
      ja: '同じ並びは、裏側からも狙えます。二枚の間の一段奥に銀を打つと、銀は斜め後ろにも動けるので両方に当たります。',
      en: 'The same pair can be hit from behind. Drop a silver between them, one rank deeper: silvers also move diagonally backward, so it attacks both.',
    },
    {
      ja: '打ちたいマスに相手の駒が利いていても、自分の角などが支えていれば打てます。取られても取り返せるので、桂一枚で守りの銀を囲いから引き出せます。',
      en: 'When an enemy piece covers the square you want, you can still drop there if your bishop supports it. After the recapture you have pulled a silver out of the castle for a knight.',
    },
    {
      ja: '両取りをかけたら、相手は取る、片方を逃がす、もう片方を逃がすのどれかで来ます。打つ前に三つとも続きを決めておけば、残った駒を迷わず取れます。',
      en: 'After a fork they will capture, save one piece, or save the other. Decide your reply to all three before you drop, and you will take what is left without hesitation.',
    },
  ],
  goalSfen: 'lnsgkgsnl/1r7/pppppp1pp/6p2/5P3/2P1Pb3/PP1P2PPP/1S4K2/L2GR2NL w GSNb 1',
  rootComment:
    '木村美濃は、金が３八、銀が４七にいる囲いです。金と飛車が一筋空けて横に並ぶと、桂一枚で両方を狙われます。後手の持ち駒は桂一枚。真ん中の５五にいる角が、どのマスを支えているかも見てください。',
  rootCommentEn:
    'Kimura Mino is a castle with the gold on 3h and the silver on 4g. When the gold and the rook stand side by side with one file between them, a single knight can hit both. Gote has one knight in hand. Also look at which squares the bishop on 5e supports.',
  line: {
    moves: '',
    branches: [
      {
        kind: 'main',
        moves: 'N*4f',
        asks: {
          0: '持ち駒を打って、金と飛車を一度に狙えるマスがあります。角の支えも受けられるのはどこですか？',
        },
        asksEn: {
          0: 'One drop from your hand attacks both the gold and the rook. Which square also has your bishop’s support?',
        },
        notes: {
          0: '△４六桂で、３八の金と５八の飛車を同時に狙います。銀には取られますが、５五の角で取り返せます。',
        },
        notesEn: {
          0: '△4六桂 attacks the gold on 3h and the rook on 5h at once. The silver can take it, but the bishop on 5e can take back.',
        },
        comment: '先手は桂を取るか、飛車か金のどちらかを逃がすかを選びます。どれで来ても、次に取る駒を決めておきます。',
        commentEn: 'Sente can take the knight, save the rook or save the gold. Know in advance what to take in each case.',
        branches: [
          {
            kind: 'main',
            moves: '4g4f',
            notes: {
              0: '▲同銀は両取り（二枚を同時に狙う手）を消す、いちばんよい受けです。ただし、囲いの銀が前へ引き出されました。',
            },
            notesEn: {
              0: '▲同銀 removes the fork, the attack on two pieces at once, and is the best defense, but it pulls the silver out of the castle.',
            },
            branches: [
              {
                kind: 'main',
                moves: '5e4f',
                asks: {
                  0: '銀が桂を取って、囲いから離れました。支えにしていた駒で取り返してください。',
                },
                asksEn: {
                  0: 'The silver took the knight and left the castle. Recapture with the piece that was supporting it.',
                },
                notes: {
                  0: '△同角で銀を取り、桂と銀の交換です。玉の前を守っていた銀がいなくなりました。',
                },
                notesEn: {
                  0: '△同角 takes the silver, so Gote got a silver for a knight. The silver that covered the king is gone.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '5g5f',
                    notes: {
                      0: '▲５六歩は、飛車の前の歩を突く自然な手です。でも、金と飛車はまだ横に並んだままです。',
                    },
                    notesEn: {
                      0: '▲5六歩 is a natural push in front of the rook. But the gold and the rook still stand side by side.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: 'S*4i',
                        asks: {
                          0: '金と飛車の並びは変わっていません。手に入れた駒で、今度は裏側から両方を狙ってください。',
                        },
                        asksEn: {
                          0: 'The gold and rook have not moved. Use the piece you won to attack both again, this time from behind.',
                        },
                        notes: {
                          0: '△４九銀と、金と飛車の裏に打ちます。銀は斜め後ろにも動けるので、３八と５八の両方に当たります。',
                        },
                        notesEn: {
                          0: '△4九銀 lands behind the gold and the rook. A silver also moves diagonally backward, so it attacks 3h and 5h together.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '5h5i 4i3h+ 2h3h G*8i 7g7f 8i8h 7i8h',
                            asks: {
                              1: '飛車が逃げながら銀に当ててきました。残ったほうを、王手で取ってください。',
                              3: '先手の角は、味方の駒に囲まれています。逃げられない角を狙ってください。',
                              5: '角の逃げ道が開きかけています。動かれる前に決めてください。',
                            },
                            asksEn: {
                              1: 'The rook ran and now attacks your silver. Take the piece left behind, with check.',
                              3: 'Sente’s bishop is boxed in by its own side. Attack the bishop that cannot run.',
                              5: 'The bishop is about to get a way out. Act before it moves.',
                            },
                            notes: {
                              0: '▲５九飛は、飛車を逃がしながら銀に当てる手です。金までは助けられません。',
                              1: '△３八銀成で金を取り、玉に王手です。▲１八玉と逃げれば△２八金で詰むので、先手は銀を取り返すしかありません。',
                              2: '▲同玉で、銀と金の交換になりました。玉を囲む金銀がなくなっています。',
                              3: '△８九金と打ち、８八の角と７九の銀を同時に狙います。角は味方の駒に囲まれて動けません。',
                              4: '▲７六歩は、角の通り道を開ける手です。でも、先手が一手使ったところで後手の番です。',
                              5: '△８八金で角を取ります。金と角の交換なら得です。',
                              6: '▲同銀で一段落です。桂が銀に、銀が金に、金が角に変わりました。',
                            },
                            notesEn: {
                              0: '▲5九飛 saves the rook and attacks the silver, but it cannot save the gold as well.',
                              1: '△3八銀成 takes the gold with check. If the king runs to 1h, a gold dropped on 2h is mate, so Sente has to take the silver.',
                              2: '▲同玉 completes a trade of silver for gold. No gold or silver is left around the king.',
                              3: '△8九金 attacks the bishop on 8h and the silver on 7i. The bishop cannot move because its own side blocks every diagonal.',
                              4: '▲7六歩 opens the bishop’s diagonal, but that used up Sente’s turn.',
                              5: '△8八金 takes the bishop. A bishop for a gold is a good trade.',
                              6: '▲同銀 ends the exchange. The knight became a silver, the silver a gold, and the gold a bishop.',
                            },
                            comment:
                              '一枚の桂から始めて、順に高い駒へ換えました。先手玉のそばに金銀はいません。次は２一の桂を跳ねて攻めに加え、当たりになりやすい４六の角の逃げ場所も用意します。',
                            commentEn:
                              'Starting with one knight, each trade brought a more valuable piece. Sente’s king has no gold or silver beside it. Next, bring the knight on 2a into play and keep a retreat ready for the exposed bishop on 4f.',
                          },
                          {
                            kind: 'alt',
                            moves: '5h4h 4i3h+ 4h3h 4f5g+',
                            asks: {
                              1: '飛車が銀と角の両方に当ててきました。先に王手で動ける手を探してください。',
                              3: '飛車は横へ動きました。自由になった駒を、相手の陣地でもっと強くしてください。',
                            },
                            asksEn: {
                              1: 'The rook now attacks both your silver and your bishop. Find a move that comes with check first.',
                              3: 'The rook has moved aside. Make your free piece stronger inside their camp.',
                            },
                            notes: {
                              0: '▲４八飛は、金を守りながら４九の銀と４六の角の両方に当てる、欲ばった受けです。',
                              1: '△３八銀成で金を取って王手です。王手が先なので、先手は角を取る暇がありません。',
                              2: '▲同飛で取り返しましたが、飛車が４筋から離れ、角が助かりました。',
                              3: '△５七角成で馬（成った角）を作ります。取り返す駒はなく、６八や４八にも利いています。',
                            },
                            notesEn: {
                              0: '▲4八飛 tries to do everything: it guards the gold and attacks the silver on 4i and the bishop on 4f.',
                              1: '△3八銀成 takes the gold with check. The check comes first, so Sente has no time to take the bishop.',
                              2: '▲同飛 recaptures, but the rook leaves the fourth file and the bishop is safe.',
                              3: '△5七角成 makes a horse, a promoted bishop. Nothing can take it, and it covers 6h and 4h.',
                            },
                            comment: '金を得て、馬もできました。次は▲７六歩で角道が開き、１一の香を狙われます。香を守ってから、馬と金で攻めます。',
                            commentEn:
                              'Gote has won a gold and made a horse. Next, ▲7六歩 will open Sente’s bishop onto the lance on 1a. Guard the lance first, then attack with the horse and the gold.',
                          },
                        ],
                      },
                      {
                        kind: 'deviation',
                        moves: '4f3g+ 2h3g',
                        punishNote: '△３七角成は歩を取って王手ですが、▲同玉と取られます。角を渡して歩一枚では大損です。',
                        punishNoteEn: '△3七角成 takes a pawn with check, but ▲同玉 takes back. A bishop for a pawn is a big loss.',
                        notes: {
                          1: '▲同玉で角がなくなりました。金と桂も３七を守っていたので、誰かが必ず取れました。',
                        },
                        notesEn: {
                          1: '▲同玉 takes the bishop. The gold and the knight were guarding 3g as well.',
                        },
                        comment: '王手でも、取り返される駒の値段を先に比べます。ここは持ち駒の銀を使う場面です。',
                        commentEn: 'Even with check, compare what you give with what you get. This is the moment for the silver in hand.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '7g7f 8b1b 7i6h 4f2d 5h4h 3a4b',
                    asks: {
                      1: '相手の角が、遠くの隅までにらんでいます。狙われた駒を守ってください。',
                      3: '前に出た駒が、次に飛車で狙われそうです。先に安全な場所へ移してください。',
                    },
                    asksEn: {
                      1: 'Their bishop now looks all the way into your corner. Guard the piece it is aiming at.',
                      3: 'Their rook may attack your advanced piece next. Move it somewhere safe first.',
                    },
                    notes: {
                      0: '▲７六歩で角道が開き、８八の角が１一の香をにらみました。ここで攻めを急ぐと、香を取られて馬を作られます。',
                      1: '△１二飛で香を守ります。角が１一へ来たら、飛車で取れます。',
                      2: '▲６八銀と、先手は銀を守りに近づけます。',
                      3: '△２四角と引きます。飛車が４八へ来ても当たらず、斜めの先の５七の歩を狙っています。',
                      4: '▲４八飛は、さっきまで角がいた４筋へ飛車を回す手です。',
                      5: '△４二銀で、４筋を守る駒を足します。急いで攻めず、銀得を大事にします。',
                    },
                    notesEn: {
                      0: '▲7六歩 opens the diagonal, and the bishop on 8h now eyes the lance on 1a. If Gote rushes, Sente takes the lance and makes a horse.',
                      1: '△1二飛 guards the lance. If the bishop lands on 1a, the rook takes it.',
                      2: '▲6八銀 brings the silver closer to the defense.',
                      3: '△2四角 goes back. A rook on 4h will not attack it, and it still aims at the pawn on 5g.',
                      4: '▲4八飛 moves the rook to the file where the bishop stood a moment ago.',
                      5: '△4二銀 adds a guard to the fourth file. Gote keeps the profit instead of rushing.',
                    },
                    comment: '桂と銀の交換で得をしたまま、隅も４筋も守れました。次は玉を安全にしてから、持ち駒の銀の使い場所を探します。',
                    commentEn:
                      'Gote keeps the silver won for a knight, and both the corner and the fourth file are covered. Next, make the king safe, then look for a use for the silver in hand.',
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '5e3c 5g5f',
                punishNote: '△３三角と逃げると、桂をただで渡したことになります。銀が４六へ来たのは、角で取れる場所へ来たということです。',
                punishNoteEn: 'Running with △3三角 gives the knight away for nothing. The silver came to 4f, exactly where the bishop could take it.',
                notes: {
                  1: '▲５六歩で、先手は銀と飛車を並べて前へ出る用意ができました。金と飛車への狙いも消えています。',
                },
                notesEn: {
                  1: '▲5六歩 gets the silver and rook ready to advance. The threats against the gold and rook are gone.',
                },
                comment: '打った桂を角が支えていたことを思い出してください。取られたら、すぐに取り返します。',
                commentEn: 'Remember that the bishop was supporting the knight. When it is taken, take back at once.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: true,
            moves: '5h6h 4f3h+ 4g3h 5e3c',
            asks: {
              1: '飛車だけが逃げました。残ったもう一つの標的を、王手で取ってください。',
              3: '真ん中の駒は、相手の歩に追われやすい場所です。得をした今、安全にしてください。',
            },
            asksEn: {
              1: 'Only the rook has escaped. Take the remaining target with check.',
              3: 'Your piece in the center is easy for pawns to chase. Now that you are ahead, make it safe.',
            },
            notes: {
              0: '▲６八飛は飛車だけを助ける手です。金への当たりはそのまま残っています。',
              1: '△３八桂成で金を取り、玉に王手です。取り返されても、桂と金の交換なら得です。',
              2: '▲同銀で囲いの形は残りましたが、金が一枚減りました。',
              3: '△３三角と引いて、▲５六歩で追われる前に自分の陣地へ戻します。',
            },
            notesEn: {
              0: '▲6八飛 saves only the rook. The gold is still under attack.',
              1: '△3八桂成 takes the gold with check. Even after a recapture, a gold for a knight is a good trade.',
              2: '▲同銀 keeps some shape around the king, but one gold is missing.',
              3: '△3三角 brings the bishop home before ▲5六歩 can chase it.',
            },
            comment: '桂一枚が金になりました。次は持ち駒の金を、８八の角や７九の銀を狙う場所に打てないか考えます。',
            commentEn: 'One knight became a gold. Next, look for a gold drop that attacks the bishop on 8h or the silver on 7i.',
          },
          {
            kind: 'alt',
            slip: true,
            moves: '3h3i 4f5h+ 4g5h 5e3c',
            asks: {
              1: '今度は金が逃げました。もう一つの、より大きな標的を取ってください。',
              3: '飛車を手に入れました。残った大駒を、歩に追われない場所へ戻してください。',
            },
            asksEn: {
              1: 'This time the gold escaped. Take the other, larger target.',
              3: 'You have won a rook. Bring your other big piece back where pawns cannot chase it.',
            },
            notes: {
              0: '▲３九金は金だけを助ける手です。もっと大きい飛車が残りました。',
              1: '△５八桂成で飛車を取ります。成った桂は取り返されますが、桂一枚で飛車なら大成功です。',
              2: '▲同銀で取り返しました。先手には飛車がありません。',
              3: '△３三角と引きます。飛車を打つ前に、角を狙われない形にします。',
            },
            notesEn: {
              0: '▲3九金 saves only the gold and leaves the bigger piece, the rook.',
              1: '△5八桂成 takes the rook. The promoted knight will be captured, but a rook for a knight is a huge gain.',
              2: '▲同銀 recaptures. Sente has no rook any more.',
              3: '△3三角 retreats, so the bishop is not a target when Gote starts using the rook.',
            },
            comment: '桂一枚が飛車になりました。次は守りの少ない先手陣の左側に、飛車を打ち込む場所を探します。',
            commentEn: 'One knight became a rook. Next, look for a place to drop it on Sente’s left side, where there are few defenders.',
          },
          {
            kind: 'alt',
            slip: true,
            moves: '5h4h 4f3h+ 4h3h 5e3c',
            asks: {
              1: '飛車が逃げながら金を守りました。守られた金を取って、得か損かを数えてください。',
            },
            asksEn: {
              1: 'The rook moved and now guards the gold. Count whether taking a guarded gold still pays.',
            },
            notes: {
              0: '▲４八飛は、飛車を逃がしながら金も守る工夫です。',
              1: '△３八桂成で金を取ります。守られていても、渡すのは桂、もらうのは金です。',
              2: '▲同飛で取り返しましたが、飛車が玉のすぐ横で窮屈になりました。',
              3: '△３三角と引き、歩に追われる前に角を安全にします。',
            },
            notesEn: {
              0: '▲4八飛 is a clever try: the rook escapes and guards the gold.',
              1: '△3八桂成 takes the gold anyway. Gote gives a knight and gets a gold.',
              2: '▲同飛 recaptures, but the rook is now cramped right beside its king.',
              3: '△3三角 makes the bishop safe before a pawn can chase it.',
            },
            comment: '守られていても、桂と金の交換で得をしました。次は２筋の歩を伸ばし、玉と飛車が並んだところを攻めます。',
            commentEn:
              'Gote won a gold for a knight even though it was guarded. Next, advance the second-file pawn toward the king and rook standing side by side.',
          },
        ],
      },
      {
        kind: 'deviation',
        moves: 'N*3f 4g3f',
        punishNote: '△３六桂は王手ですが、▲同銀で取られます。３六には角の支えがないので、取り返せません。',
        punishNoteEn: '△3六桂 is check, but ▲同銀 takes it. The bishop does not support 3f, so Gote cannot take back.',
        notes: {
          1: '▲同銀で桂がただで取られました。金と飛車はどちらも無事です。',
        },
        notesEn: {
          1: '▲同銀 takes the knight for free. The gold and the rook are both safe.',
        },
        comment: '王手よりも、支えのあるマスで二枚を狙うほうが得です。角の斜めの線の上を探してください。',
        commentEn: 'A supported fork is worth more than a check. Search along your bishop’s diagonal.',
      },
    ],
  },
}
