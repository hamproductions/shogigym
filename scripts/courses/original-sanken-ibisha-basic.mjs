const bishopsFacing = [
  {
    kind: 'main',
    moves: '4c4d 2f2e',
    notes: {
      0: '△４四歩。角の交換を避け、ゆっくり玉を囲う時間を作ります。その代わり、この歩が狙われやすくなります。',
      1: '▲２五歩。次に▲２四歩とぶつけて、飛車を前に出す狙いです。',
    },
    notesEn: {
      0: '△4四歩 avoids a bishop trade and buys time to castle. In return, this pawn becomes a target.',
      1: '▲2五歩 threatens ▲2四歩, a pawn trade that brings the rook forward.',
    },
    asks: {
      0: '角どうしが向かい合っています。戦いの前に囲う時間がほしいとき、どう指しますか？',
    },
    asksEn: {
      0: 'The bishops face each other. If you want time to castle before any fighting, what do you play?',
    },
    branches: [
      {
        moves: '2b3c',
        notes: {
          0: '△３三角。２四に利かせます。▲２四歩とぶつけられても、飛車が２四へ来れば角で取れます。４四の歩も守れました。',
        },
        notesEn: {
          0: '△3三角 guards 2d. If ▲2四歩 comes and the rook follows to 2d, the bishop can take it. The bishop also protects the pawn on 4d.',
        },
        asks: {
          0: '先手は次に飛車の前の歩をぶつけてきます。２四まで来た相手を取れるように、先に受けておいてください。',
        },
        asksEn: {
          0: 'Sente will push the rook’s pawn into yours next. Prepare now so that you can take whatever lands on 2d.',
        },
        branches: [
          {
            moves: '3i4h 8b3b 5g5f 3a4b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 3g3f 5c5d 4g4f 6c6d 9g9f 9c9d',
            notes: {
              1: '△３二飛。３三の角を後ろから支え、３筋から攻める準備をします。飛車が離れた８筋の側は、玉の場所に使えます。',
              3: '△４二銀。３三の角を支える駒を増やします。角がいなくなったときは、この銀が３三へ出て代わりに守ります。',
              5: '△６二玉。戦いが起きる２筋と３筋から、玉を反対側へ運び始めます。',
              7: '△７二玉。もう一歩、飛車から離れます。目的地の８二まであと一手です。',
              9: '△８二玉。先手の飛車がいる２筋から十分に離れました。',
              11: '△７二銀。玉の横に壁を作り、６一の金とつながります。美濃囲いの骨組みです。',
              12: '▲５七銀。４六や６六へ出て、中央の歩を攻める準備です。',
              13: '△５二金。二枚目の金もつながり、美濃囲いの完成です。中央の４三と６三も守ります。',
              15: '△５四歩。先手の５筋の歩を止めます。４二の銀が５三へ出る場所もできました。',
              16: '▲４六歩。次に▲４五歩とぶつけ、角の利きと合わせて４四を攻める狙いです。',
              17: '△６四歩。後で△６三銀と上がる場所を作り、囲いを広げられるようにします。',
              19: '△９四歩。玉の逃げ場所を９三に作りました。横から王手をされても、すぐには詰まされません。',
            },
            notesEn: {
              1: '△3二飛 backs up the bishop on 3c and prepares play on the third file. The eighth-file side is now free for the king.',
              3: '△4二銀 adds support to the bishop on 3c. If the bishop goes, this silver can step to 3c and take over.',
              5: '△6二玉 starts taking the king away from the second and third files, where the fighting will be.',
              7: '△7二玉 takes one more step away from the rook. The king’s home on 8b is one move away.',
              9: '△8二玉 puts the king well away from Sente’s rook on the second file.',
              11: '△7二銀 builds a wall beside the king and links with the gold on 6a. This is the frame of the Mino castle.',
              12: '▲5七銀 can go to 4f or 6f to attack the central pawns.',
              13: '△5二金 links the second gold and completes the Mino. It also guards 4c and 6c in the center.',
              15: '△5四歩 stops Sente’s fifth-file pawn. It also clears 5c for the silver on 4b.',
              16: '▲4六歩 prepares ▲4五歩, combining the pawn with the bishop against 4d.',
              17: '△6四歩 clears 6c so that the silver can go there later and widen the castle.',
              19: '△9四歩 gives the king an escape square on 9c, so a check from the side does not trap it at once.',
            },
            asks: {
              1: '玉を８筋の側に囲い、角の後ろから攻めの力を加える作戦です。その方針を決める手はどれですか？',
              5: '攻め駒は、戦いの起きる側へ移りました。同じ側にいると危ない駒を、先に遠ざけるにはどうしますか？',
              11: '玉は端に近いマスに着きましたが、横からの攻めに弱い状態です。壁を作る手はどれですか？',
              13: 'まだ囲いに参加していない守り駒が一枚あります。中央も守りながら、囲いを完成させてください。',
            },
            asksEn: {
              1: 'The plan is to castle on the eighth-file side and put attacking power behind your bishop. Which move commits to it?',
              5: 'Your attacking power has moved to the side where the fight will start. Which piece should not stay there, and how does it begin to leave?',
              11: 'The king has reached the corner area but is weak from the side. Which move builds a wall?',
              13: 'One defender has not joined the castle yet. How can it complete the castle while also guarding the center?',
            },
            comment:
              '美濃囲いが完成しました。４四の歩が動くと、３三の角と８八の角が直接ぶつかります。先手がそこを突いてくる前に、３三で取り返せる駒が何枚あるかを数えておいてください。',
            commentEn:
              'The Mino castle is complete. If the pawn on 4d moves, the bishops on 3c and 8h attack each other. Before Sente strikes there, count how many of Gote’s pieces can recapture on 3c.',
            branches: [
              {
                kind: 'alt',
                moves: '4f4e 4d4e 8h3c+',
                notes: {
                  0: '▲４五歩。先手の狙いは角交換です。４四の歩をどかして、自分の角の道を通そうとしています。',
                  1: '△同歩。角どうしがぶつかりますが、３三を取り返せる駒が三枚あるので受けて立てます。',
                  2: '▲３三角成。先手は角を交換しました。どの駒で取り返すかで、このあとの守りの形が決まります。',
                },
                notesEn: {
                  0: '▲4五歩. Sente wants a bishop trade: move the pawn off 4d and the diagonal opens.',
                  1: '△同歩. The bishops now attack each other, but three pieces can recapture on 3c, so Gote can accept.',
                  2: '▲3三角成. Sente trades. Which piece recaptures decides the shape of Gote’s defense.',
                },
                asks: {
                  1: '歩がぶつかりました。取ると角の道が開きます。３三を守る駒の数を確かめて、決めてください。',
                },
                asksEn: {
                  1: 'The pawns have met, and taking opens the bishops’ diagonal. Count your defenders of 3c, then decide.',
                },
                branches: [
                  {
                    moves: '4b3c',
                    notes: {
                      0: '△同銀。３三の角には、２四を守る仕事がありました。銀で取れば、その仕事をそのまま引き継げます。',
                    },
                    notesEn: {
                      0: '△同銀. The bishop on 3c had a job: guarding 2d. Recapturing with the silver takes over that job.',
                    },
                    asks: {
                      0: '先手は飛車先の２筋をずっと狙っています。角がしていた守りの仕事を引き継ぐには、どの駒で取り返しますか？',
                    },
                    asksEn: {
                      0: 'Sente keeps eyeing the second file. Which recapture takes over the guarding job your bishop was doing?',
                    },
                    branches: [
                      {
                        moves: '2i3g',
                        notes: { 0: '▲３七桂。先手の次の狙いは▲４五桂です。歩を取りながら、３三の銀にも当ててきます。' },
                        notesEn: { 0: '▲3七桂. Sente’s next idea is ▲4五桂, winning the pawn and hitting the silver on 3c.' },
                        branches: [
                          {
                            moves: '3d3e',
                            notes: {
                              0: '△３五歩。守りに回ると、桂の攻めが続いてしまいます。飛車のいる筋で先に攻め返し、相手にも受けを考えさせます。',
                            },
                            notesEn: {
                              0: '△3五歩. If Gote only defends, the knight’s attack keeps coming. Gote strikes back on the rook’s file so that Sente has something to worry about too.',
                            },
                            asks: {
                              0: '先手は次に４五の歩を取り、銀に当てるつもりです。守り続けるのではなく、飛車のいる筋を生かして攻め返してください。',
                            },
                            asksEn: {
                              0: 'Sente is about to take on 4e and hit your silver. Rather than only defending, strike back on the file where your rook stands.',
                            },
                            branches: [
                              {
                                moves: '3g4e 3e3f 4e3c+ 2a3c',
                                notes: {
                                  0: '▲４五桂。狙いどおり、歩を取って銀に当ててきました。',
                                  1: '△３六歩。次に３七で成れば、飛車と銀に同時に当たります。銀を逃がすより大きな狙いなので、攻め合います。',
                                  2: '▲３三桂成。先手は銀を取り、飛車にも当てました。',
                                  3: '△同桂。まず取り返します。桂が前へ跳ねる準備もできました。３六の歩が残り、次の△３七歩成が大きな狙いです。',
                                },
                                notesEn: {
                                  0: '▲4五桂. As expected, the knight takes the pawn and attacks the silver.',
                                  1: '△3六歩. If this pawn promotes on 3g, it hits the rook and a silver together. That is worth more than saving the silver, so Gote races.',
                                  2: '▲3三桂成. Sente takes the silver and attacks the rook.',
                                  3: '△同桂. Recapture first. The knight is now ready to jump forward too, and with the pawn still on 3f, △3七歩成 is a big threat.',
                                },
                                asks: {
                                  1: '銀に当てられました。逃げる前に、相手の陣地でもっと大きな狙いを作れないか、探してください。',
                                },
                                asksEn: {
                                  1: 'Your silver is attacked. Before you run, look for a bigger threat you can make in their camp.',
                                },
                                comment:
                                  '銀と桂の交換なので、駒の値段だけなら後手が少し損です。その代わり、３六の歩が敵陣のすぐ前まで進み、桂も働き始めました。先手が守るか攻めるかを見て、次の手を選びます。',
                                commentEn:
                                  'Gote gave a silver for a knight, a small loss in piece value. In return, the pawn on 3f stands right in front of Sente’s camp and the knight has woken up. See whether Sente defends or attacks, then choose.',
                                branches: [
                                  {
                                    moves: 'P*3h 3b4b 5g6h 3c4e',
                                    notes: {
                                      0: '▲３八歩打。歩を打って△３七歩成を防ぎました。３筋は、いったん止まりました。',
                                      1: '△４二飛。３筋が止まったので、歩のいない４筋へ移ります。次に跳ねる桂を後ろから支えます。',
                                      2: '▲６八銀。桂に当てられる前に、銀を玉のそばへ引きました。',
                                      3: '△４五桂。歩と桂の二枚で３七を狙います。後ろに飛車がいるので、この桂は取られにくい駒です。',
                                    },
                                    notesEn: {
                                      0: '▲3八歩打. Sente drops a pawn to stop △3七歩成. The third file is blocked for now.',
                                      1: '△4二飛. With the third file blocked, the rook moves to the fourth, where no pawns stand. It will back up the knight’s next jump.',
                                      2: '▲6八銀. Sente pulls the silver toward the king before the knight can attack it.',
                                      3: '△4五桂. The pawn and knight both aim at 3g. With the rook behind it, the knight is hard to remove.',
                                    },
                                    asks: {
                                      1: '３筋は歩で止められました。桂が次に跳ねるマスを後ろから支えられる、空いた筋を探してください。',
                                      3: '歩だけでは３七を破れません。同じマスを狙う味方をもう一枚増やしてください。',
                                    },
                                    asksEn: {
                                      1: 'The third file is blocked. Find an open file from which you can support your knight’s next jump.',
                                      3: 'The pawn cannot break through on 3g alone. Add one more piece that aims at the same square.',
                                    },
                                    comment:
                                      '飛車・桂・歩が先手の飛車側に集まり、玉は美濃囲いの中にいます。形勢はほぼ互角ですが、攻める場所がはっきりしました。次は△３七歩成から、数で押していきます。',
                                    commentEn:
                                      'Rook, knight and pawn are gathered against Sente’s rook side while the king sits inside its Mino. The game is about even, but Gote knows where to attack. Next, promote the pawn on 3g and press with numbers.',
                                  },
                                  {
                                    kind: 'alt',
                                    slip: [2],
                                    moves: '2e2d 3f3g+ 4h3g 3c4e 3g4h 4e5g+ 5h5g S*3g',
                                    notes: {
                                      0: '▲２四歩。先手は△３七歩成を受けず、自分の攻めを急ぎました。',
                                      1: '△３七歩成。歩が、金と同じ動きの「と金」になりました。飛車と銀に同時に当たっています。',
                                      2: '▲同銀。と金を取りましたが、これは誤りです。銀が前に出て、桂に狙われる位置に来ました。',
                                      3: '△４五桂。３七の銀と５七の銀に、一手で同時に当てました。片方しか逃げられません。',
                                      4: '▲４八銀。片方の銀を逃がしました。',
                                      5: '△５七桂成。逃げられなかったほうの銀を取ります。',
                                      6: '▲同金。先手は桂を取り返しましたが、金が前へつり出されました。',
                                      7: '△３七銀打。取った銀をすぐ使います。飛車と銀の両方に当たり、後ろでは３二の飛車が支えています。',
                                    },
                                    notesEn: {
                                      0: '▲2四歩. Sente ignores △3七歩成 and hurries with an attack.',
                                      1: '△3七歩成. The pawn becomes a tokin, a promoted pawn that moves like a gold. It attacks the rook and the silver together.',
                                      2: '▲同銀. Taking the tokin is a mistake. The silver has stepped onto a square the knight can attack.',
                                      3: '△4五桂. One jump attacks the silver on 3g and the silver on 5g. Only one of them can escape.',
                                      4: '▲4八銀. Sente saves one silver.',
                                      5: '△5七桂成. Gote takes the silver that could not escape.',
                                      6: '▲同金. Sente wins the knight back, but the gold has been pulled forward.',
                                      7: '△3七銀打. The captured silver goes straight back to work. It hits the rook and the silver, and the rook on 3b supports it.',
                                    },
                                    asks: {
                                      1: '先手は受けずに攻めてきました。狙っていた大きな手を、そのまま実行できますか？',
                                      3: '先手の銀が二枚、前に出ています。一手で両方に当てる方法を探してください。',
                                      7: '持ち駒が増えました。飛車の応援がある筋で、もう一度二つの駒に同時に当ててください。',
                                    },
                                    asksEn: {
                                      1: 'Sente attacked instead of defending. Can you carry out the big threat you prepared?',
                                      3: 'Two Sente silvers have come forward. Find one move that attacks both.',
                                      7: 'You have a new piece in hand. On a file your rook supports, attack two pieces at once again.',
                                    },
                                    comment:
                                      '銀を一枚取り、次に飛車か銀も取れます。と金を受けずに攻めた手より、と金を銀で取った手が大きな失敗でした。次は△２八銀成か△４八銀成で、取れるほうを取ります。',
                                    commentEn:
                                      'Gote has won a silver and will take a rook or another silver next. Sente’s big error was capturing the tokin with the silver. Next, take on 2h or 4h, whichever piece stays.',
                                  },
                                ],
                              },
                              {
                                kind: 'alt',
                                slip: [4],
                                moves: '3f3e P*3f 3g4e 3c4d 3e3d 4d4e',
                                notes: {
                                  0: '▲同歩。先手は歩を一枚取りました。しかし、桂の前の歩がいなくなりました。',
                                  1: '△３六歩打。桂の頭に歩を打ちます。桂は後ろへ下がれないので、当てられると前へ跳ねるしかありません。',
                                  2: '▲４五桂。桂は歩を取りながら、銀に当てて跳びました。',
                                  3: '△４四銀。銀は当たりをかわし、逆に桂へ当て返します。先手の桂を守る駒はありません。',
                                  4: '▲３四歩。先手の誤りです。▲４六銀と上がって桂を守る必要がありました。桂は自分では逃げられません。',
                                  5: '△４五銀。桂を取りました。早く跳ねた桂は、逃げ道がないことが多い駒です。',
                                },
                                notesEn: {
                                  0: '▲同歩. Sente wins a pawn, but the pawn in front of the knight is gone.',
                                  1: '△3六歩打. Gote drops a pawn right in front of the knight. Knights cannot go back, so it can only jump forward.',
                                  2: '▲4五桂. The knight takes a pawn and lands with an attack on the silver.',
                                  3: '△4四銀. The silver steps out of the attack and attacks the knight in return. Nothing protects that knight.',
                                  4: '▲3四歩 is a mistake. Sente needed ▲4六銀 to protect the knight, which has no way out by itself.',
                                  5: '△4五銀. Gote takes the knight. A knight that jumps early often has no road home.',
                                },
                                asks: {
                                  1: '先手の歩が一つ前へ動き、桂の前のマスが空きました。後ろへ下がれない駒は、どこから攻めると困りますか？',
                                  3: '銀に当てられました。逃げながら、跳んできた桂を逆に狙える場所はありますか？',
                                  5: '前に出すぎた駒に守りがないことを確かめて、得をしてください。',
                                },
                                asksEn: {
                                  1: 'Sente’s pawn stepped forward and left an empty square in front of the knight. How do you trouble a piece that cannot go back?',
                                  3: 'Your silver is attacked. Is there a square where it escapes and attacks the knight in return?',
                                  5: 'Check that the piece that came too far has no protection, then collect your gain.',
                                },
                                comment:
                                  '後手は桂を取り、銀も前へ出ました。先手は歩を取るために、桂を守る形を崩してしまいました。３六の歩が残っているので、次は△３七歩成を狙います。',
                                commentEn:
                                  'Gote has won a knight, and the silver has come forward. Sente took a pawn and gave up the knight’s cover for it. The pawn on 3f is still there, so aim for △3七歩成 next.',
                              },
                            ],
                          },
                          {
                            kind: 'deviation',
                            slip: [2],
                            moves: '7b6c 3g4e 3c4b 2e2d 2c2d 2h2d',
                            notes: {
                              0: '△６三銀。囲いを広げる手ですが、先手の桂はもう跳ねる準備を終えています。',
                              1: '▲４五桂。歩を取りながら、３三の銀に当てました。',
                              2: '△４二銀。桂から逃げました。２四に利くのは２三の歩だけになりました。',
                              3: '▲２四歩。銀が３三を離れたところで歩をぶつけます。',
                              4: '△同歩。取りますが、もう２四を守る駒はありません。',
                              5: '▲同飛。次は２三に成り込む狙いです。',
                            },
                            notesEn: {
                              0: '△6三銀 widens the castle, but Sente’s knight is already set to jump.',
                              1: '▲4五桂 takes the pawn and attacks the silver on 3c.',
                              2: '△4二銀 escapes the knight. Now only the pawn on 2c covers 2d.',
                              3: '▲2四歩 offers a pawn trade just as the silver leaves 3c.',
                              4: '△同歩 captures, but no piece guards 2d any more.',
                              5: '▲同飛 brings the rook out and threatens to promote on 2c.',
                            },
                            punishNote: '囲いを広げると、先手は▲４五桂で３三の銀を狙います。銀が逃げた後で歩を交換すれば、先手の飛車は２四に出られます。',
                            punishNoteEn:
                              'While Gote adds to the castle, ▲4五桂 attacks the silver on 3c. If the silver retreats, Sente can trade pawns and bring the rook to 2d.',
                            comment:
                              '囲いは立派になりましたが、攻めを受ける駒が追い払われました。相手の桂が跳ねる準備をしたら、当てられる前に３筋で攻め返します。次からは、一手早く△３五歩を考えてください。',
                            commentEn:
                              'The castle looks better, but the piece holding back the attack was chased away. When a knight gets ready to jump, hit back on the third file before it lands. Next time, look at △3五歩 one move earlier.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        slip: [2],
                        moves: '2e2d 2c2d 2h2d 3c2d',
                        notes: {
                          0: '▲２四歩。角がいなくなったので、２筋を破れると考えました。',
                          1: '△同歩。取って大丈夫です。３三の銀が、角の代わりに２四を守っています。',
                          2: '▲同飛。先手の誤りです。２四に利いている銀を見落としました。',
                          3: '△同銀。銀で飛車を取りました。角の仕事を銀に引き継いだ効果です。',
                        },
                        notesEn: {
                          0: '▲2四歩. With the bishop gone, Sente thinks the second file will break.',
                          1: '△同歩 is safe. The silver on 3c now guards 2d in the bishop’s place.',
                          2: '▲同飛 is a mistake. Sente overlooked that the silver reaches 2d.',
                          3: '△同銀 takes the rook. This is what handing the bishop’s job to the silver was for.',
                        },
                        asks: {
                          1: '２筋で歩をぶつけられました。角はもういませんが、２四を守っている駒はありますか？',
                          3: '飛車が勢いよく出てきました。そのマスに利いている駒を確かめてください。',
                        },
                        asksEn: {
                          1: 'Sente’s pawn has run into yours. The bishop is gone, but does something still guard 2d?',
                          3: 'The rook has charged forward. Check which of your pieces reaches that square.',
                        },
                        comment:
                          '後手は飛車をただで取りました。角と飛車の二枚が持ち駒になっています。次は、先手の玉の近くで飛車を打てる空いた場所を探してください。',
                        commentEn:
                          'Gote won a rook for nothing and now holds both a bishop and a rook. Next, look for an empty square near Sente’s king where the rook can be dropped.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '3b3c 2e2d 2c2d 2h2d P*2c 2d2h',
                    notes: {
                      0: '△同飛。３三で取り返しました。２四に利いているのは２三の歩だけです。',
                      1: '▲２四歩。先手は３三に来た駒を見て、歩を交換しにきました。',
                      2: '△同歩。２三の歩が動き、２四に出てくる飛車を取れる駒がありません。',
                      3: '▲同飛。飛車が前に出て、次は２筋から成り込む狙いです。',
                      4: '△２三歩打。取った歩を打って飛車を追います。',
                      5: '▲２八飛。先手は歩を手に持って戻り、好きなときに攻めを再開できます。',
                    },
                    notesEn: {
                      0: '△同飛 takes back on 3c. Only the pawn on 2c covers 2d.',
                      1: '▲2四歩 offers a trade now that a rook has taken the bishop’s place on 3c.',
                      2: '△同歩 takes with the pawn from 2c. Nothing can take the rook when it reaches 2d.',
                      3: '▲同飛. The rook comes forward and wants to promote on the second file.',
                      4: '△2三歩打 puts the captured pawn back on the board to chase the rook.',
                      5: '▲2八飛. Sente goes home with a pawn in hand and can restart the attack whenever it suits.',
                    },
                    punishNote: '３三の飛車は斜めの２四に利きません。▲２四歩から歩を交換されると、２四に出てきた飛車を取れません。',
                    punishNoteEn: 'A rook on 3c cannot reach 2d diagonally. After ▲2四歩 and the pawn trade, it cannot take Sente’s rook on 2d.',
                    comment:
                      '飛車が前に出て強そうに見えますが、角がしていた守りの仕事を誰も引き継いでいません。３三の飛車は、銀と桂の通り道もふさいでいます。次は、いなくなった駒の仕事を代われる駒で取り返してください。',
                    commentEn:
                      'The rook looks strong up front, but nobody took over the bishop’s guarding job. On 3c it also blocks Gote’s silver and knight. Next time, recapture with the piece that can do the missing piece’s job.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            slip: [0, 2],
            moves: '2e2d 2c2d 2h2d 3c2d 3g3f 2d3c',
            notes: {
              0: '▲２四歩。先手は駒を増やさず、飛車と歩だけで攻めてきました。',
              1: '△同歩。３三の角が２四を守っているので、安心して取れます。',
              2: '▲同飛。先手の誤りです。角の利きに飛車が飛び込みました。',
              3: '△同角。飛車を取りました。角を３三へ上げておいた手が、そのまま受けになっています。',
              4: '▲３六歩。先手は形を整えますが、飛車はもう戻りません。',
              5: '△３三角。角がいた３三へ戻ります。離れたままだと、８八の角に４四の歩を取られます。',
            },
            notesEn: {
              0: '▲2四歩. Sente attacks with only the rook and a pawn.',
              1: '△同歩 is safe because the bishop on 3c guards 2d.',
              2: '▲同飛 is a mistake. The rook has landed on a square the bishop attacks.',
              3: '△同角 takes the rook. Moving the bishop to 3c early was the whole defense.',
              4: '▲3六歩. Sente tidies up, but the rook is gone.',
              5: '△3三角 goes home. If the bishop stays away, Sente’s bishop on 8h can take the pawn on 4d.',
            },
            asks: {
              1: '早くも攻めてきました。２四を守っている駒を確かめてから、応じてください。',
              3: '飛車が前に出てきました。そのマスは、あなたのどの駒が見張っていますか？',
              5: '飛車を手に入れました。欲張る前に、元の守りの仕事がなくなっていないか確かめてください。',
            },
            asksEn: {
              1: 'The attack has come early. Check what guards 2d, then answer.',
              3: 'The rook has come forward. Which of your pieces was watching that square?',
              5: 'You have won a rook. Before going for more, check whether an old guarding job has been left undone.',
            },
            comment:
              '後手は飛車をただで手に入れました。早い攻めは、攻める駒の数が守る駒の数を上回らないと失敗します。次は玉を囲ってから、取った飛車を敵陣へ打ちます。',
            commentEn:
              'Gote won a rook for nothing. An early attack fails when the attackers do not outnumber the defenders. Next, castle first, then drop the rook in Sente’s camp.',
          },
        ],
      },
      {
        kind: 'deviation',
        moves: '8b3b 2e2d 2c2d 2h2d 5a6b 2d2c+',
        notes: {
          0: '△３二飛。２二の角は３三に利いていますが、２四には届きません。',
          1: '▲２四歩。角が上がる前に歩を交換する狙いです。',
          2: '△同歩。取っても、２四へ出てくる飛車を取り返す駒がいません。',
          3: '▲同飛。取り返されない場所へ、飛車が出ました。',
          4: '△６二玉。ここで玉を動かしても、２筋の受けにはなりません。',
          5: '▲２三飛成。飛車が龍になり、２二の角と３二の飛車に同時に当たりました。',
        },
        notesEn: {
          0: '△3二飛 leaves the bishop on 2b. It can reach 3c, but it cannot reach 2d.',
          1: '▲2四歩 offers a trade before the bishop moves up.',
          2: '△同歩 captures, but nothing can take the rook when it reaches 2d.',
          3: '▲同飛. The rook comes out to a square where nothing can take it.',
          4: '△6二玉 moves the king, which does nothing for the second file.',
          5: '▲2三飛成. The rook promotes to a dragon and attacks the bishop on 2b and the rook on 3b together.',
        },
        punishNote: '角を上げる前に飛車を振ると、２四には２三の歩しか利きません。歩交換の後、２四の飛車を放っておくと２三で成られます。',
        punishNoteEn:
          'If the rook moves before the bishop, only the pawn on 2c covers 2d. Ignore the rook that comes out after the pawn trade and it can promote on 2c.',
        comment: '玉も囲えないうちに龍を作られ、角と飛車が狙われています。飛車を振る前に、相手の飛車が次に来るマスを守っておきます。次からは△３三角が先です。',
        commentEn:
          'Sente has a dragon before Gote could castle, and both the bishop and rook are under attack. Guard the square their rook wants before swinging your own. Next time, play △3三角 first.',
      },
    ],
  },
]

export default {
  id: 'sankenbisha-vs-ibisha--basic',
  title: '後手三間飛車：美濃囲いを組んで反撃を待つ',
  titleEn: 'Gote Third File Rook: Build Mino, Then Hit Back',
  myStrategy: 'sankenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source: '角道を止める後手三間飛車と美濃囲いの標準的な駒組みを、新ペタショック定跡（MIT）の候補手から独立して選択。比較枝と説明はこのアプリ用に新しく構成。',
  goalFormation:
    '後手は玉８二・銀７二・金５二・金６一の美濃囲いに収まり、飛車を４二、桂を４五、歩を３六へ進める。守りの形を保ったまま、飛車・桂・歩の三枚で先手の飛車側を攻める。',
  goalLabel: '美濃囲いで受けてから、飛車・桂・歩で攻め返す',
  ideas: [
    {
      ja: '角交換で取り返す前に、消えた角がどのマスを守っていたかを思い出します。同じマスに利く銀で取れば守りが続きます。飛車で取ると強そうでも、相手の飛車の前が空いてしまいます。',
      en: 'Before you recapture after a bishop trade, remember which square your bishop was guarding. A silver that covers the same square keeps the defense going. The rook may look stronger there, but it leaves the file open to their rook.',
    },
    {
      ja: '角交換の直後に相手の桂が上がったら、次は、取り返したばかりのあなたの駒へ跳ねて当ててきます。当てられてから逃げるのではなく、その一手前に自分の飛車の筋で歩を突き始めます。',
      en: 'When their knight comes up right after the trade, the next jump hits the piece you just recaptured with. Do not wait and run: start pushing the pawn on your rook’s file one move earlier.',
    },
    {
      ja: '自分の駒が狙われたら、逃げる手と、相手陣の一歩手前まで歩を進める手を比べます。その歩が成って飛車と銀に当たるなら、銀を渡しても次の狙いが残ります。',
      en: 'When one of your pieces is attacked, compare saving it with pushing a pawn to the edge of their camp. If that pawn will promote and hit a rook and a silver, you can let your silver go and still have the next threat.',
    },
  ],
  goalSfen: 'ln1g4l/1ks1gr3/1pp4pp/p2pp4/5n1P1/P1P1P1p2/1P1P4P/2KSGSPR1/LN1G4L b BSbn2p 1',
  rootComment:
    '後手で飛車を３二へ動かし、玉を反対側の美濃囲い（銀一枚と金二枚で玉の横を守る形）に入れてから戦います。先手は飛車のいる２筋と、４筋の歩から攻めてきます。角と銀で２四を守り続け、攻められたら飛車の筋で攻め返すのが、このコースの流れです。',
  rootCommentEn:
    'As Gote, move the rook to 3b and put the king on the other side in a Mino castle: one silver and two golds beside the king. Sente attacks on the rook’s second file and with the fourth-file pawn. Keep 2d guarded with the bishop or silver, and when the attack comes, hit back on your own rook’s file.',
  line: {
    moves: '',
    branches: [
      {
        kind: 'main',
        moves: '2g2f 3c3d 7g7f',
        notes: {
          0: '▲２六歩。先手は飛車の前の歩を伸ばし、２筋から攻めるつもりです。',
          1: '△３四歩。角の通り道を開けます。この歩は、後で飛車が攻める筋の先頭にもなります。',
        },
        notesEn: {
          0: '▲2六歩 pushes the pawn in front of the rook. Sente plans to attack on the second file.',
          1: '△3四歩 opens the bishop’s path. It will also be the front pawn of the file the rook attacks later.',
        },
        branches: bishopsFacing,
      },
      {
        kind: 'alt',
        moves: '7g7f 3c3d 2g2f',
        notes: {
          0: '▲７六歩と、角の道の歩から始めてきました。',
          1: '△３四歩と、いつもどおり角の道を開けます。飛車先の歩が来たら、いつもの三間飛車の形です。',
          2: '▲２六歩と、飛車の前の歩も突いてきました。いつもの局面です。',
        },
        notesEn: {
          0: '▲7六歩 starts with the pawn that opens the bishop’s line.',
          1: '△3四歩 opens the bishop’s line as usual. When the rook pawn comes, this is the normal Third File Rook position.',
          2: '▲2六歩 adds the pawn in front of the rook. This is the usual position.',
        },
        asks: {
          1: '初手が違っても作戦は変えません。角の道を開け、あとで飛車が進む筋の歩も動かしてください。',
        },
        asksEn: {
          1: 'Their first move is different, but keep your plan. Open the bishop’s line on the file your rook will use later.',
        },
        branches: bishopsFacing,
      },
    ],
  },
}
