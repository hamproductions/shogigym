export default {
  id: 'shikenbisha-vs-aifuri--nishikawa',
  title: '相振り飛車・西川流：相手を見てから飛車を振る',
  titleEn: 'Double Ranging Rook, Nishikawa Style: Wait, Then Choose Your File',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'sankenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '相振り飛車の標準的な駒組みを踏まえ、手順・分岐・解説をアプリ用に独自に作成。初形付近の候補は同梱のMITライセンスPetaShogi定跡、合法手と局面評価はやねうら王（https://github.com/yaneurao/YaneuraOu）で確認した。',
  startSfen: 'lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1',
  goalFormation:
    '先手は玉２八・銀３八・金５八の美濃囲いを完成させ、３筋の攻めを３七の歩で止めた。６筋の歩を交換して飛車が６五へ出ており、持ち歩が一枚ある。次に▲６四歩と打てば６三の銀に当たる。後手の飛車は３四へ引いている。',
  goalLabel: '相手の攻めを止めてから、６筋で飛車を前へ出す',
  ideas: [
    {
      ja: '相手が先に飛車の筋を決めたら、あなたの飛車はまだ動かしません。どの筋でも役に立つ歩と角を進め、相手の狙いを見てから筋を選びます。',
      en: 'When they commit their rook first, keep yours at home. Make pawn and bishop moves that help on any file, and choose your file once you have seen their plan.',
    },
    {
      ja: '飛車を大きく横へ振るなら、終点までの段を目でたどります。途中にいる角や玉を先に動かしておけば、必要なときに一手で回れます。',
      en: 'If you plan a long sideways swing, trace the rank to the end. Move the bishop or king out of the way early, and the rook can go in one move when it counts.',
    },
    {
      ja: '相手の飛車が玉の正面の筋に来たら、玉の横へ銀を上げてから攻めます。歩をぶつけられても、銀がいれば歩を打って止められます。',
      en: 'When their rook aims down the file in front of your king, put a silver beside the king before you attack. If they push a pawn into you, a dropped pawn backed by the silver holds.',
    },
  ],
  goalSfen: 'lng4nl/3kgs1b1/ppps3pp/4ppr2/1P1R5/P1P1P3P/2B2PPP1/4G1SK1/LNSG3NL w P2p 1',
  rootComment:
    '両方が飛車を振る「相振り飛車」です。先手は飛車の行き先をすぐに見せず、歩と角だけを先に動かします。後手がどの筋から攻めるかを見てから、いちばん働く筋へ飛車を振ります。この待ち方を「西川流」と呼びます。飛車が横へ動く道をふさがないように進めてください。',
  rootCommentEn:
    'Both players swing their rooks here, a Double Ranging Rook game. Sente does not show where the rook will go. Only pawns and the bishop move at first, and the rook picks the most useful file after Gote’s plan is clear. This patient order is called the Nishikawa way. Keep the rook’s path along the rank open.',
  line: {
    moves: '7g7f 3c3d 8g8f',
    notes: {
      0: '▲７六歩。角の前を開けます。この角はあとで上がり、飛車の通り道を空けます。',
      2: '▲８六歩。８筋の歩を伸ばし始めます。飛車は動いていないので、後手には行き先が分かりません。',
    },
    notesEn: {
      0: '▲7六歩 opens the way for the bishop. It will step up later and clear the rook’s path.',
      2: '▲8六歩 starts advancing the eighth-file pawn. The rook has not moved, so Gote cannot tell where it is going.',
    },
    asks: {
      2: '飛車をどこへ振るかは、まだ見せません。角がいる筋で、先に歩を進めてください。',
    },
    asksEn: {
      2: 'Do not show where your rook is going. First advance the pawn on the file where your bishop stands.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8b3b 8f8e',
        notes: {
          0: '△３二飛。後手は先に飛車の筋を決めました。３筋から攻めてくるつもりです。',
          1: '▲８五歩。もう一つ進めて、後手の玉が囲いたい側を窮屈にします。',
        },
        notesEn: {
          0: '△3二飛. Gote chooses a file first and plans to attack on the third.',
          1: '▲8五歩 takes one more step and cramps the side where Gote’s king would like to castle.',
        },
        branches: [
          {
            kind: 'main',
            moves: '4c4d',
            notes: {
              0: '△４四歩。角の道を歩で閉じました。しばらく角の交換はありません。',
            },
            notesEn: {
              0: '△4四歩 closes the bishops’ line, so there will be no bishop trade for a while.',
            },
            branches: [
              {
                kind: 'main',
                moves: '8h7g 6c6d 6g6f 7a7b 5g5f 5c5d 9g9f 5a6b 1g1f',
                notes: {
                  0: '▲７七角。８八のマスが空きました。これで飛車は、６八へも８八へも一手で回れます。',
                  2: '▲６六歩。６筋でも戦えるようにします。後手が角の道を開け直しても、この歩が止めます。',
                  4: '▲５六歩。中央の歩も進めます。後手の歩が５五へ来たら取れます。',
                  6: '▲９六歩。まだ飛車は動かさず、端の歩で待ちます。角が９五へ出る道もできました。',
                  8: '▲１六歩。右へ囲う玉のために、端の逃げ道を先に作ります。',
                },
                notesEn: {
                  0: '▲7七角 clears 8h. Now the rook can swing to 6h or to 8h in a single move.',
                  2: '▲6六歩 makes the sixth file another place to fight. If Gote reopens the diagonal, this pawn blocks it.',
                  4: '▲5六歩 advances in the center too. If a pawn comes to 5e, Sente can take it.',
                  6: '▲9六歩 waits with an edge pawn and still does not move the rook. The bishop can now go out to 9e.',
                  8: '▲1六歩 prepares a way out for a king that will castle on the right.',
                },
                asks: {
                  0: '飛車があとで横へ大きく動けるようにします。通り道に立っている自分の駒を、一マスだけ前へ出してください。',
                  2: '８筋のほかに、もう一つの筋でも戦えるようにしてください。角の交換を防ぐ役にも立つ手です。',
                },
                asksEn: {
                  0: 'You want your rook to be able to swing right across later. One of your own pieces stands on that road. Move it just one step forward.',
                  2: 'Prepare a second file to fight on, besides the eighth. The same move can also prevent a bishop trade.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '3d3e 2h6h 3b3d 5i4h 3a4b 4h3h 4a5b 3h2h 6a7a 3i3h 7b6c 4i5h',
                    notes: {
                      0: '△３五歩。３筋の歩が五段目まで来ました。攻めてくる筋がはっきりしました。',
                      1: '▲６八飛。ここで飛車の筋を決めます。６六の歩を後ろから支え、空いた右側へ玉を囲えます。',
                      2: '△３四飛。歩の後ろに飛車が上がりました。次は３六で歩をぶつけてきます。',
                      3: '▲４八玉。飛車がいた右側へ、玉を動かします。',
                      5: '▲３八玉。もう一つ右へ寄ります。まだ後手の飛車と同じ筋なので、ここでは止まりません。',
                      7: '▲２八玉。飛車の筋から外れた、落ち着ける場所です。',
                      9: '▲３八銀。３七を守ります。△３六歩とぶつけられても、玉の横の銀が受けてくれます。',
                      10: '△６三銀。６四の歩に守りを付けました。',
                      11: '▲５八金。「美濃囲い」の完成です。玉・銀・金がつながり、安心して戦えます。',
                    },
                    notesEn: {
                      0: '△3五歩. The pawn reaches the middle rank, and now it is clear where Gote will attack.',
                      1: '▲6八飛 finally chooses a file. The rook supports the pawn on 6f, and the right side is free for the king.',
                      2: '△3四飛 brings the rook up behind the pawn. Next, Gote wants to push into Sente’s pawn on 3f.',
                      3: '▲4八玉 heads for the side the rook has left.',
                      5: '▲3八玉 goes one step further. This is still the file of Gote’s rook, so the king does not stop here.',
                      7: '▲2八玉 leaves that file and settles down.',
                      9: '▲3八銀 guards 3g. If △3六歩 comes, the silver beside the king holds.',
                      10: '△6三銀 protects the pawn on 6d.',
                      11: '▲5八金 completes the Mino castle. King, silver and gold are linked, and Sente is ready to fight.',
                    },
                    asks: {
                      1: '相手は３筋で動き始めました。にらみ合っている歩を後ろから支え、玉を囲う場所も空けてください。',
                      9: '相手の飛車が、玉のすぐ横の筋をにらんでいます。金はまだ動かさず、その筋を守る駒を玉のそばへ上げてください。',
                      11: '戦いが始まる前に、玉に近いほうの守りの駒で中央をつなぎ、囲いを仕上げてください。',
                    },
                    asksEn: {
                      1: 'They are moving on the third file. Support the pawn that faces theirs and make room for your king to castle.',
                      9: 'Their rook looks down the file right next to your king. Leave the golds for now, and bring up a piece beside the king that guards it.',
                      11: 'Before the fight starts, link the center with the defender nearer your king and finish the castle.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '3e3f 3g3f 3d3f P*3g 3f3d 6f6e 6d6e 6h6e',
                        notes: {
                          0: '△３六歩。３筋で歩をぶつけてきました。',
                          1: '▲同歩。銀が３七を守っているので、落ち着いて取れます。',
                          2: '△同飛。飛車が玉の近くまで来ました。',
                          3: '▲３七歩。手に入れた歩を打って道を閉じます。後ろの銀が支えています。',
                          4: '△３四飛。飛車が引き、３筋の攻めは止まりました。',
                          5: '▲６五歩。今度は先手の番です。飛車が後ろにいる６筋で歩をぶつけます。',
                          7: '▲同飛。飛車が前へ出ました。次に▲６四歩と打てば、６三の銀に当たります。',
                        },
                        notesEn: {
                          0: '△3六歩 pushes into Sente’s pawn on the third file.',
                          1: '▲同歩. The silver guards 3g, so Sente can calmly take.',
                          2: '△同飛 brings the rook close to the king.',
                          3: '▲3七歩 closes the road with the pawn just won. The silver behind supports it.',
                          4: '△3四飛 goes back, and the attack on the third file has stopped.',
                          5: '▲6五歩. Now it is Sente’s turn. The push comes on the file where the rook stands behind the pawn.',
                          7: '▲同飛 brings the rook forward. Next, a pawn drop with ▲6四歩 would attack the silver on 6c.',
                        },
                        asks: {
                          3: '飛車が玉の近くまで来ました。いちばん安い持ち駒で、道を閉じてください。',
                          5: '相手の攻めが止まりました。あなたの飛車が後ろで待っている筋で、攻めを始めてください。',
                          7: '歩を取られました。取り返しながら、攻めの主役を前へ出してください。',
                        },
                        asksEn: {
                          3: 'The rook has come close to your king. Close the road with the cheapest piece in your hand.',
                          5: 'Their attack has stopped. Start yours on the file where your rook is waiting behind the pawn.',
                          7: 'Your pawn was taken. Take back in a way that brings your main attacker forward.',
                        },
                        comment: '先に守り、相手の攻めが止まってから攻めました。次は▲６四歩と打って銀を追い、後手玉のそばを崩します。',
                        commentEn:
                          'Sente defended first and attacked once Gote’s attack had stopped. Next, drop a pawn on 6d, chase the silver and break up the area around Gote’s king.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '4a5b 2h8h 3d3e 8e8d 8c8d 8h8d P*8c 8d8h',
                    notes: {
                      0: '△５二金。攻めを急がず、玉の守りを固めました。',
                      1: '▲８八飛。相手が静かなら、いちばん前まで伸ばした８筋の歩の後ろへ回ります。角を上げておいたので、一手で行けます。',
                      3: '▲８四歩。飛車の力を借りて、歩をぶつけます。',
                      5: '▲同飛。歩を取り返し、飛車が前へ出ました。',
                      6: '△８三歩。守りの付いた歩で、飛車を追い返してきました。',
                      7: '▲８八飛。守られた歩は取らずに戻ります。持ち歩が一枚できました。',
                    },
                    notesEn: {
                      0: '△5二金 does not hurry to attack and strengthens the king.',
                      1: '▲8八飛. Since Gote is quiet, the rook goes behind the pawn that has advanced the farthest. The bishop moved early, so one move is enough.',
                      3: '▲8四歩 pushes into Gote’s pawn with the rook behind it.',
                      5: '▲同飛 takes back, and the rook comes forward.',
                      6: '△8三歩 drives the rook back with a protected pawn.',
                      7: '▲8八飛 leaves the protected pawn alone and goes home. Sente now has a pawn in hand.',
                    },
                    asks: {
                      1: '相手は静かに玉を固めました。いちばん遠くまで伸ばした歩を、後ろから生かしてください。',
                      3: '準備はできました。強い駒が後ろにいる歩で、戦いを始めてください。',
                      7: '守りの付いた歩に追われました。無理をせず、出発したマスまで下がってください。',
                    },
                    asksEn: {
                      1: 'They quietly strengthened the king. Get behind the pawn you have advanced the farthest.',
                      3: 'You are ready. Start the fight with the pawn that has a strong piece behind it.',
                      7: 'A protected pawn is chasing you. Do not force it. Step back to where you started.',
                    },
                    comment: '相手が３筋を急げば６筋、静かなら８筋と、見てから選べるのがこの指し方の良さです。持ち歩は次の攻めに使います。',
                    commentEn:
                      'If they hurry on the third file, choose the sixth. If they are quiet, choose the eighth. Seeing first and choosing later is the strength of this way of playing. Keep the pawn in hand for the next attack.',
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '8h4d 2b4d',
                punishNote: '▲４四角と歩を取ると、△同角で角を取られます。２二の角が、開いた斜めの道から４四を守っています。',
                punishNoteEn: '▲4四角 grabs a pawn, but △同角 takes the bishop. The bishop on 2b guards 4d along the open diagonal.',
                notes: {
                  1: '△同角。歩一枚と引き換えに、角を失いました。',
                },
                notesEn: {
                  1: '△同角. Sente has lost a bishop for one pawn.',
                },
                comment: '取れそうな歩を見つけたら、その歩の後ろを斜めにもたどります。遠くにいる角が守っていることがあります。',
                commentEn: 'When a pawn looks free, also look along the diagonal behind it. A bishop far away may be guarding it.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: true,
            moves: '8c8d 8e8d 3b8b 8h2b+ 3a2b 2h8h',
            notes: {
              0: '△８四歩。伸びてきた歩に、歩をぶつけてきました。でも、後手の飛車はもう８筋にいません。',
              1: '▲同歩。支える駒のない歩なので、そのまま取ります。',
              2: '△８二飛。飛車が戻り、８四の歩を狙ってきました。',
              3: '▲２二角成。角を交換すると、８八のマスが空きます。飛車が横へ動く道を開ける手です。',
              5: '▲８八飛。飛車が横へ一気に動き、８四の歩を後ろから支えます。',
            },
            notesEn: {
              0: '△8四歩 pushes into the advanced pawn. But Gote’s rook has already left the eighth file.',
              1: '▲同歩 takes. Nothing supports that pawn.',
              2: '△8二飛 hurries back and attacks the pawn on 8d.',
              3: '▲2二角成 trades bishops and empties 8h, which clears the rook’s road along the rank.',
              5: '▲8八飛 swings all the way across and supports the pawn on 8d from behind.',
            },
            asks: {
              1: '相手から歩をぶつけてきました。その歩の後ろに、支える駒がいるかを見てください。',
              3: '進んだ歩が狙われました。後ろから支えたいのですが、通り道に自分の駒が一枚立っています。',
              5: '道が空きました。進んだ歩を、後ろから支えてください。',
            },
            asksEn: {
              1: 'They pushed into your pawn. Check whether anything supports theirs from behind.',
              3: 'Your advanced pawn is a target. You want to support it from behind, but one of your own pieces stands in the way.',
              5: 'The road is clear. Support your advanced pawn from behind.',
            },
            comment: '歩を一枚得し、飛車も８筋で働き始めました。次は玉を右側へ囲います。',
            commentEn: 'Sente is a pawn ahead, and the rook is working on the eighth file. Next, castle the king on the right.',
          },
          {
            kind: 'alt',
            slip: true,
            moves: '2b8h+',
            notes: {
              0: '△８八角成。後手から角を交換してきました。',
            },
            notesEn: {
              0: '△8八角成. Gote trades the bishops.',
            },
            branches: [
              {
                kind: 'main',
                slip: [1],
                moves: '7i8h B*4e 6i7h',
                notes: {
                  0: '▲同銀。銀で取り返し、飛車の行き先をまだ見せません。２八の飛車は、２七の歩も守っています。',
                  1: '△４五角。２七と６七の両方で、成る狙いを見せました。',
                  2: '▲７八金。金で６七を守ります。２七は飛車が守っているので、これで両方止まりました。',
                },
                notesEn: {
                  0: '▲同銀 recaptures with the silver and still hides where the rook will go. From 2h the rook also guards the pawn on 2g.',
                  1: '△4五角 threatens to promote on both 2g and 6g.',
                  2: '▲7八金 guards 6g with a gold. The rook already guards 2g, so both threats are stopped.',
                },
                asks: {
                  0: '取り返し方は二つあります。飛車の行き先を、まだ見せずにすむのはどちらですか？',
                  2: '角が二か所を狙っています。片方にはもう守りがあります。８八の銀も支えながら、残りを守ってください。',
                },
                asksEn: {
                  0: 'There are two ways to recapture. Which one still hides where your rook is going?',
                  2: 'The bishop aims at two places. One of them is already protected. Guard the other with a piece that also supports your silver on 8h.',
                },
                comment: '後手は角を盤に打ってしまい、先手の角は持ち駒のままです。次は４五の角を追い払いながら、玉を囲います。',
                commentEn: 'Gote has already spent the bishop, while Sente’s is still in hand. Next, chase the bishop on 4e away while castling the king.',
              },
              {
                kind: 'alt',
                moves: '2h8h B*4e B*5f',
                notes: {
                  0: '▲同飛。飛車で取るのも良い手です。行き先は決まりますが、８五の歩の後ろにすぐ立てます。',
                  1: '△４五角。飛車が離れた２七と、６七の両方を狙いました。',
                  2: '▲５六角。角を打って、相手の角にぶつけます。６七への道もふさぎました。',
                },
                notesEn: {
                  0: '▲同飛 is a good recapture too. It shows where the rook goes, but the rook stands right behind the pawn on 8e.',
                  1: '△4五角 aims at 2g, which the rook has left, and at 6g as well.',
                  2: '▲5六角 drops a bishop right against Gote’s. It also blocks the way to 6g.',
                },
                asks: {
                  2: '角が二か所を狙っています。両方を守ろうとせず、狙っている駒そのものに働きかけてください。',
                },
                asksEn: {
                  2: 'The bishop aims at two places. Do not try to guard both. Deal with the piece that makes the threats.',
                },
                comment: '角の交換になれば、後手の狙いは二つとも消えます。飛車はもう８筋にいるので、次は▲８四歩から攻めます。',
                commentEn: 'If the bishops are traded, both threats are gone. The rook is already on the eighth file, so ▲8四歩 is the next attack.',
              },
            ],
          },
        ],
      },
    ],
  },
}
