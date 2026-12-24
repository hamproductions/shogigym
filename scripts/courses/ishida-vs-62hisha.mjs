export default {
  id: 'ishida-vs-62hisha',
  title: '石田流対右四間飛車：６筋を止めて、角で香を取る',
  titleEn: 'Ishida vs Right Fourth File Rook: Stop the Sixth File, Win a Lance',
  myStrategy: 'ishida',
  opponentStrategy: 'migishiken',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '石田流と右四間飛車の基本配置をもとに、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。６筋と８筋の応酬は合法手とエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は６筋の攻めを飛車で止め、飛車と角を交換してから、王手で打った角で９一の香を取って馬を作った。先手の玉は３八で、金と銀がそばにいる。後手の金は６二と３三へ離れ、玉の守りがばらばらになっている。',
  goalLabel: '６筋の攻めを飛車で止め、角の王手で香を取る',
  ideas: [
    {
      ja: '相手の飛車と角が同じ歩を狙い始めたら、ぶつかる前に、その歩のすぐ後ろへ銀を上げます。守る駒の数を、攻める駒の数に合わせておきます。',
      en: 'When their rook and bishop start aiming at the same pawn, put a silver right behind that pawn before the clash. Keep as many defenders as they have attackers.',
    },
    {
      ja: '前へ出てきた相手の飛車に守りがなければ、自分の飛車を、味方が守るマスで正面からぶつけます。取り合いになって困るのは相手だけです。',
      en: 'When their rook comes forward with nothing protecting it, face it with your own rook on a square your pieces guard. Only they lose out if the rooks start capturing.',
    },
    {
      ja: '相手の玉と飛車が、守りのないまま離れて立っていたら、角一枚で両方を狙えるマスを探します。王手が入れば、飛車は逃げられません。',
      en: 'When their king and a loose rook stand apart, look for one square from which a bishop hits both. If it is check, the rook has no time to run.',
    },
  ],
  goalSfen: '+Bn4snl/2sg2k2/5pgp1/ppp1p1p1p/9/P8/1P1SPPPPP/4GSK2/LN1G3NL w RLPrb2p 1',
  rootComment:
    '「石田流」は、飛車を７六へ上げて縦にも横にも使う形です。後手は飛車を６筋へ動かし、角と一緒に６筋だけを集中して攻めてきます。この攻めを「右四間飛車」と呼びます。攻められる前に守りの数をそろえ、飛車が出てきたら自分の飛車で正面から止めます。',
  rootCommentEn:
    'In the Ishida, the rook stands on 7f and works both forward and sideways. Gote moves the rook to the sixth file and, together with the bishop, attacks that one file with everything. This is called a Right Fourth File Rook. Sente matches the number of attackers with defenders in time, and when the rook comes out, stops it head-on with a protected rook.',
  line: {
    moves: '7g7f 3c3d 7f7e 8c8d 2h7h 8b6b 7h7f 6c6d 6g6f',
    notes: {
      0: '▲７六歩。角の前を開けます。７筋の歩は、このあともう一つ進みます。',
      2: '▲７五歩。７六のマスを空けます。ここに飛車が立つと「石田流」です。',
      4: '▲７八飛。飛車を７五の歩の後ろへ回します。次に▲７六飛と上がる準備です。',
      5: '△６二飛。飛車が６筋へ来ました。６筋だけを集中して攻める「右四間飛車」です。８筋からは飛車がいなくなりました。',
      6: '▲７六飛。７五の歩を支えながら、横にも利かせます。このあと６六を守る力になります。',
      7: '△６四歩。次は△６五歩と進め、飛車の力でこじ開けるつもりです。',
      8: '▲６六歩。６五へ来る歩を取れるようにします。角の道も閉じるので、角の交換を心配せずに囲えます。',
    },
    notesEn: {
      0: '▲7六歩 opens the way for the bishop. The seventh-file pawn will take one more step.',
      2: '▲7五歩 clears 7f. With the rook on that square, the formation is called Ishida.',
      4: '▲7八飛 brings the rook behind the pawn on 7e and prepares ▲7六飛.',
      5: '△6二飛. The rook comes to the sixth file to attack that file alone, a Right Fourth File Rook. It has left the eighth file.',
      6: '▲7六飛 supports the pawn on 7e and also works sideways. Soon it will help to guard 6f.',
      7: '△6四歩. Next Gote wants △6五歩 to pry the file open with the rook behind it.',
      8: '▲6六歩 is ready to capture a pawn on 6e. It also closes the bishop’s line, so Sente can castle without worrying about a trade.',
    },
    asks: {
      4: '前へ出た歩は、一枚では攻めになりません。後ろから押す強い駒を用意してください。',
      6: '相手の飛車が隣の筋へ来ました。自分の歩を支えながら、横にもよく働く場所へ進んでください。',
      8: '相手は６筋の歩をぶつけてきます。ぶつかった歩を取り返せる形を、先に作ってください。',
    },
    asksEn: {
      4: 'A pawn alone is not an attack. Put a strong piece behind it.',
      6: 'Their rook has come to the next file. Go where your rook supports your pawn and also works sideways.',
      8: 'They are about to push the sixth-file pawn. Prepare to capture it when it arrives.',
    },
    branches: [
      {
        kind: 'main',
        slip: [16],
        moves: '7a7b 5i4h 5a4b 4h3h 4a3b 7i6h 6a5b 6h6g 5c5d 4i5h 2b3c 9g9f 9c9d 8h7g 1c1d 3i4h 6d6e',
        notes: {
          1: '▲４八玉。攻められる６筋から遠い、右側へ玉を動かします。',
          3: '▲３八玉。戦いが始まる前に、もう一つ離れておきます。',
          5: '▲６八銀。次に６七へ上がり、６六の歩のすぐ後ろを守ります。',
          7: '▲６七銀。飛車と角に銀が加わり、６六の守りが三枚になりました。前へ出た飛車も支えています。',
          9: '▲５八金。６七の銀を後ろから支え、玉と中央をつなぎます。',
          11: '▲９六歩。急ぐ場所がないので、端の歩を進めます。角や桂があとで端へ動けるようになります。',
          13: '▲７七角。６六を守ったまま、８六にも利かせます。後手が８筋の歩を使ってきても取り返せます。',
          15: '▲４八銀。残っていた銀を玉の横へ寄せます。戦いの前に、守りはこれで整いました。',
          16: '△６五歩。ついに仕掛けてきました。後ろには飛車がいて、角も６六を狙っています。',
        },
        notesEn: {
          1: '▲4八玉 takes the king to the right, away from the sixth file.',
          3: '▲3八玉 goes one step further before the fight begins.',
          5: '▲6八銀 will rise to 6g next and guard the pawn on 6f from right behind.',
          7: '▲6七銀 joins the rook and the bishop, so three pieces guard 6f. It also protects the advanced rook.',
          9: '▲5八金 supports the silver from behind and links the king with the center.',
          11: '▲9六歩 uses a quiet moment for the edge pawn. The bishop or knight can use the edge later.',
          13: '▲7七角 still guards 6f and now covers 8f as well, in case Gote uses the eighth-file pawn.',
          15: '▲4八銀 brings the last silver next to the king. The defense is ready.',
          16: '△6五歩. The attack begins, with the rook behind the pawn and the bishop aiming at 6f.',
        },
        asks: {
          7: '６筋の攻めが近づいています。狙われる歩のすぐ後ろに、守りを一枚増やしてください。',
          13: '後手は８筋の歩も使えます。６筋の守りを減らさずに、８筋にも目を配ってください。',
        },
        asksEn: {
          7: 'The sixth-file attack is coming. Add a guard right behind the pawn it is aimed at.',
          13: 'Gote can also use the eighth-file pawn. Watch that side too, without giving up any defense of the sixth file.',
        },
        branches: [
          {
            kind: 'main',
            moves: '6f6e',
            notes: {
              0: '▲同歩。ぶつかった歩を取ります。６筋と角の道が開きますが、７七の角は飛車と桂が守っています。',
            },
            notesEn: {
              0: '▲同歩 takes the pawn. The sixth file and the bishops’ line both open, but a rook and a knight protect the bishop on 7g.',
            },
            asks: {
              0: '歩がぶつかりました。放っておくと、狙われていた歩を先に取られます。どう応じますか？',
            },
            asksEn: {
              0: 'The pawns have met. If you wait, they will take the pawn they have been aiming at. How do you answer?',
            },
            branches: [
              {
                kind: 'main',
                moves: '6b6e',
                notes: {
                  0: '△同飛。歩を取り返し、７五の歩と６七の銀に当てました。でも、前へ出た飛車を守る駒がいません。',
                },
                notesEn: {
                  0: '△同飛 takes back and attacks the pawn on 7e and the silver on 6g. But nothing protects this advanced rook.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '7f6f',
                    notes: {
                      0: '▲６六飛。飛車を正面からぶつけます。こちらは角と銀が守っているので、取り合いになっても平気です。角の道もふさぎました。',
                    },
                    notesEn: {
                      0: '▲6六飛 faces the rook head-on. A bishop and a silver protect Sente’s rook, so captures are welcome. It also closes the bishops’ line.',
                    },
                    asks: {
                      0: '前へ出てきた飛車には守りがありません。味方が守っているマスから、正面で止めてください。',
                    },
                    asksEn: {
                      0: 'The rook that came forward has no protector. Stop it head-on from a square your own pieces guard.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '6e6b 6f6b+ 5b6b 7e7d 7c7d',
                        notes: {
                          0: '△６二飛。守りのない飛車を、金が守るマスまで戻しました。６筋の攻めは止まりました。',
                          1: '▲同飛成。自分から飛車を交換します。取り返す金が、玉のそばから離れるからです。',
                          2: '△同金。金が６二へ動き、玉の横に隙間ができました。',
                          3: '▲７四歩。今度は７筋で歩をぶつけます。７三の歩が動くと、奥まで斜めの道が通ります。',
                          4: '△同歩。つい取りたくなる歩ですが、７三が空きました。',
                        },
                        notesEn: {
                          0: '△6二飛 brings the loose rook back to a square the gold guards. The sixth-file attack has stopped.',
                          1: '▲同飛成 trades rooks on purpose, because the gold that recaptures has to leave the king’s side.',
                          2: '△同金. The gold moves to 6b and leaves a gap beside the king.',
                          3: '▲7四歩 now pushes on the seventh file. If the pawn on 7c moves, a diagonal opens deep into Gote’s camp.',
                          4: '△同歩 is tempting, but it empties 7c.',
                        },
                        asks: {
                          1: '飛車どうしが向かい合っています。交換すると、相手のどの駒が玉から離れるかを見てください。',
                          3: '玉のそばに隙間ができました。前へ伸ばしておいた歩を使って、もう一つ道を開いてください。',
                        },
                        asksEn: {
                          1: 'The rooks face each other. See which defender is pulled away from their king if you trade.',
                          3: 'There is a gap beside their king. Use the pawn you advanced early to open one more line.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '7g3c+ 3b3c B*6d 4b3b 6d9a+',
                            notes: {
                              0: '▲３三角成。先に角を交換し、好きなマスに打てる持ち駒にします。王手なので、相手は取り返すしかありません。',
                              1: '△同金。守りの金が、また一枚動きました。',
                              2: '▲６四角。４二の玉に王手しながら、反対側では９一の香を狙います。',
                              3: '△３二玉。王手を避けたので、香を守る時間はありません。',
                              4: '▲９一角成。香を取り、馬（成った角）を作ります。',
                            },
                            notesEn: {
                              0: '▲3三角成 trades bishops first, because a bishop in hand can be dropped anywhere. It is check, so Gote has to recapture.',
                              1: '△同金. Another gold is pulled out of place.',
                              2: '▲6四角 checks the king on 4b and, in the other direction, attacks the lance on 9a.',
                              3: '△3二玉 answers the check, which leaves no time for the lance.',
                              4: '▲9一角成 takes the lance and makes a horse, a promoted bishop.',
                            },
                            asks: {
                              0: '角どうしが向かい合ったままです。好きな場所で使えるように、先に動いてください。',
                              2: '相手の玉は斜めから見えています。王手をかけながら、反対側の駒も狙えるマスを探してください。',
                              4: '王手は受けられました。もう一つの狙いを忘れずに。',
                            },
                            asksEn: {
                              0: 'The bishops still face each other. Move first, so that you can use yours anywhere.',
                              2: 'Their king can be seen along a diagonal. Find a square that gives check and also attacks something on the other side.',
                              4: 'They answered the check. Do not forget your second target.',
                            },
                            comment:
                              '６筋の攻めを止め、香を取って馬も作りました。持ち駒には飛車もあります。８一の桂は７二の銀が守っているので、馬では取りません。次は持ち駒の飛車と香で攻めます。',
                            commentEn:
                              'Sente stopped the sixth-file attack, won a lance and has a horse, with a rook in hand as well. Leave the knight on 8a alone, because the silver on 7b guards it. Next, attack with the rook and lance in hand.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '6e7e 7g8f 7c7d P*7f',
                        notes: {
                          0: '△７五飛。逃げながら歩を取ってきました。でも、飛車の後ろを斜めに見ると、４二に玉がいます。',
                          1: '▲８六角。飛車と玉を一本の線に並べます。飛車がこの線から動くと玉を取られるので、もう逃げられません。',
                          2: '△７四歩。歩で飛車を支えました。それでも、飛車は動けないままです。',
                          3: '▲７六歩。動けない飛車に歩をぶつけます。歩一枚で飛車を取れる形になりました。',
                        },
                        notesEn: {
                          0: '△7五飛 runs away and grabs a pawn. But look along the diagonal behind the rook: the king stands on 4b.',
                          1: '▲8六角 puts the rook and the king on one line. If the rook leaves it, the king is lost, so the rook cannot move away.',
                          2: '△7四歩 supports the rook with a pawn, but the rook is still stuck.',
                          3: '▲7六歩 attacks the stuck rook. A single pawn is about to win a rook.',
                        },
                        asks: {
                          1: '歩を取られました。でも、飛車の斜め後ろに大事な駒が見えます。二つを一本の線に並べてください。',
                          3: '飛車は動けません。いちばん安い持ち駒で、取りにいってください。',
                        },
                        asksEn: {
                          1: 'You lost a pawn. But look diagonally behind that rook, and there is something precious. Put both on one line.',
                          3: 'The rook cannot move. Go after it with the cheapest piece in your hand.',
                        },
                        comment: '次に▲７五歩で飛車が取れます。動けない駒を見つけたら、安い駒で攻めるのがいちばん得です。',
                        commentEn: 'Next, ▲7五歩 takes the rook. When a piece cannot move, attack it with something cheap.',
                      },
                      {
                        kind: 'alt',
                        moves: '3c6f 7g6f 6e6f 6g6f',
                        notes: {
                          0: '△同角。角で飛車を取ってきました。後手のいちばん手ごわい応手です。',
                          1: '▲同角。角で取り返し、６七の銀を後ろに残します。飛車が角を取りにきたら、その銀で飛車を取れます。',
                          2: '△同飛。飛車で角を取ってきました。',
                          3: '▲同銀。残しておいた銀で飛車を取ります。飛車と角を一枚ずつ取り合ったので、損はありません。',
                        },
                        notesEn: {
                          0: '△同角 takes the rook with the bishop. This is Gote’s toughest reply.',
                          1: '▲同角 takes back with the bishop and keeps the silver on 6g in reserve. If the rook takes the bishop, the silver takes the rook.',
                          2: '△同飛 takes the bishop with the rook.',
                          3: '▲同銀 takes the rook with the silver that was kept back. Each side has taken a rook and a bishop, so nothing is lost.',
                        },
                        asks: {
                          1: '飛車を取られました。次にもう一度取られても困らないように、後ろに味方を残せる取り方を選んでください。',
                        },
                        asksEn: {
                          1: 'Your rook was taken. Choose the recapture that keeps one of your pieces in reserve, in case they capture again.',
                        },
                        comment: '大きな駒をすべて交換し、形勢は互角です。６筋の攻めは消えました。次に△８八角と打たれたら、▲７七角と受けて銀を守ります。',
                        commentEn:
                          'All the big pieces are traded and the game is even. The sixth-file attack is gone. If △8八角 comes next, block with ▲7七角 to protect the silver.',
                      },
                      {
                        kind: 'alt',
                        moves: '6e6f 7g6f 3c6f 6g6f B*8h B*7g',
                        notes: {
                          0: '△同飛。飛車を交換してきました。',
                          1: '▲同角。角で取り返します。取った角が、３三の角とその後ろの玉をにらみます。',
                          2: '△同角。角も交換してきました。',
                          3: '▲同銀。６七の銀が前へ出て取り返します。最初に銀を上げておいたおかげです。',
                          4: '△８八角。香と銀の両方を狙って、角を打ちこんできました。',
                          5: '▲７七角。角を打って、銀への道をふさぎます。取られても、８九の桂で取り返せます。',
                        },
                        notesEn: {
                          0: '△同飛 trades the rooks.',
                          1: '▲同角 takes back with the bishop, which now looks at the bishop on 3c and the king behind it.',
                          2: '△同角 trades the bishops too.',
                          3: '▲同銀. The silver steps forward to recapture. That is why it went to 6g early.',
                          4: '△8八角 drops a bishop that aims at the lance and the silver.',
                          5: '▲7七角 drops a bishop to block the way to the silver. If it is taken, the knight on 8i recaptures.',
                        },
                        asks: {
                          1: '飛車を交換されました。取り返した駒が、そのまま相手の陣地も狙える取り方を選んでください。',
                          5: '相手の角が二つの駒を狙っています。取られても取り返せるマスで、道をふさいでください。',
                        },
                        asksEn: {
                          1: 'The rooks were traded. Choose the recapture that also aims at their camp.',
                          5: 'Their bishop attacks two pieces. Block the line on a square where you can recapture.',
                        },
                        comment: '形勢は互角ですが、後手の６筋の攻めはなくなりました。次は持ち駒の飛車を、守りの少ない８二へ打つのが狙いです。',
                        commentEn:
                          'The game is even, but Gote’s sixth-file attack is gone. Next, look at 8b, where few pieces defend, as a square for a rook drop.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '6g5f 6e6i+',
                    punishNote: '▲５六銀と飛車に当てると、銀が６筋を離れます。道が開き、△６九飛成と金を取られて龍（成った飛車）を作られます。',
                    punishNoteEn:
                      '▲5六銀 attacks the rook but leaves the sixth file. The road is open, and △6九飛成 takes a gold and makes a dragon, a promoted rook.',
                    notes: {
                      1: '△６九飛成。金を取られ、強い龍が自陣の奥に入りました。',
                    },
                    notesEn: {
                      1: '△6九飛成 takes a gold, and a strong dragon now sits deep in Sente’s camp.',
                    },
                    comment: '駒を動かす前に、その駒が今ふさいでいる道を見ます。６七の銀は、６筋の奥にいる金を守る壁でした。',
                    commentEn: 'Before a piece moves, look at the road it is blocking. The silver on 6g was the wall in front of the gold on 6i.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: [2],
                moves: '3c7g+ 8i7g 6b6e 7g6e',
                notes: {
                  0: '△７七角成。歩を取り返す前に、角を交換してきました。',
                  1: '▲同桂。桂で取り返します。桂が７七へ来ると、６五の歩を守る駒にもなります。',
                  2: '△６五飛。いつもの手順で歩を取りにきました。守りが増えたことを見落としています。',
                  3: '▲同桂。桂で飛車を取りました。',
                },
                notesEn: {
                  0: '△7七角成 trades bishops before taking the pawn back.',
                  1: '▲同桂 recaptures with the knight. From 7g it also protects the pawn on 6e.',
                  2: '△6五飛 takes the pawn as planned and misses that it now has a protector.',
                  3: '▲同桂 takes the rook with the knight.',
                },
                asks: {
                  1: '角を取られました。取り返した駒が、前へ出た歩も守れるように取ってください。',
                  3: '相手の飛車が歩を取りました。そのマスに、あなたの駒が利いていませんか？',
                },
                asksEn: {
                  1: 'Your bishop was taken. Recapture so that the piece also guards your advanced pawn.',
                  3: 'Their rook took the pawn. Does one of your pieces reach that square?',
                },
                comment: '飛車をまるごと得しました。次は持ち駒の飛車と角を、後手の陣地へ打つ場所を探します。',
                commentEn: 'Sente has won a whole rook. Next, look for squares in Gote’s camp to drop the rook and the bishop.',
              },
            ],
          },
        ],
      },
    ],
  },
}
