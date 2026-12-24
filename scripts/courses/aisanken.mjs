export default {
  id: 'aisanken',
  title: '相三間飛車：角を引いて７筋を交換する',
  titleEn: 'Double Third File Rook: Bishop Back First, Then Trade the Pawn',
  myStrategy: 'sankenbisha',
  opponentStrategy: 'sankenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source: '相三間飛車の基本配置をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '先手は角を６八へ引いて７筋の歩を交換し、飛車７六・桂７七・銀５七の攻めの形を作った。玉は２八、持ち駒に歩が一枚ある。後手は４筋を伸ばし、３筋の交換をまだ残している。',
  goalLabel: '歩を交換し、飛車と桂を攻めの位置へ',
  ideas: [
    {
      ja: '歩をぶつける前に、取られたら何で取り返すかを確かめます。自分の角が飛車の道をふさいでいるなら、角を引くのが先です。順番が逆だと、取った歩に逃げる一手を与えます。',
      en: 'Before you offer a pawn trade, ask what will recapture. If your own bishop blocks your rook, move the bishop first: in the wrong order, their pawn gets a free move to run.',
    },
    {
      ja: '後で角を引くつもりなら、引く場所を早めに空けておきます。そこにいる銀を一つ前へ進めると、中央の守りと角の居場所が同時にできます。',
      en: 'If a bishop will need to step back later, clear its square early. Moving the silver on through that square builds your center and the bishop’s new home at the same time.',
    },
    {
      ja: '相手があなたと同じ形に組んでいたら、相手の次の狙いも同じです。飛車の前に立っている相手の角が動いたら、その筋の歩交換が近い合図です。',
      en: 'When their setup mirrors yours, so does their plan. The moment the bishop standing in front of their rook steps away, expect the pawn trade on that file.',
    },
    {
      ja: '前へ出た飛車を相手が歩で追ってきたら、無理に残らず引きます。相手は持ち歩を使い、歩を使った攻めができるのはあなただけになります。',
      en: 'When they drop a pawn to chase your advanced rook, step back without regret. They have spent their pawn, and only you still have one in hand to attack with.',
    },
  ],
  goalSfen: 'ln3g1nl/1k1sg1r2/pp2s1bpp/3pp4/5pp2/2RPP4/PPN1SPPPP/3B2SK1/L2G1G1NL w Pp 1',
  rootComment:
    '二人とも左から三つ目の筋に飛車を振る、鏡のような戦いです。先手は７筋、後手は３筋から相手の玉を狙います。守りに使った７七の角は自分の飛車の前にいるので、角を引いてから歩をぶつける、という順番を守ってください。',
  rootCommentEn:
    'Both players put the rook on the third file from their left, so the board looks like a mirror. Sente attacks on the seventh file, Gote on the third. Sente’s bishop on 7g stands in front of its own rook, so the order matters: step the bishop back first, then clash the pawns.',
  line: {
    moves: '7g7f 3c3d 6g6f 4c4d 2h7h 8b3b 8h7g 2b3c 5i4h 5a6b 4h3h 6b7b 3h2h 7b8b 3i3h 3a4b 7f7e 3d3e 7i6h 7a6b 5g5f 5c5d 6h5g',
    notes: {
      0: '▲７六歩。角の前を開けます。この歩は、あとで飛車が攻める７筋の先頭にもなります。',
      1: '△３四歩。後手も角の前を開けました。',
      2: '▲６六歩。角の道を止めて交換を避けます。二人とも玉を囲う時間ができました。',
      3: '△４四歩。後手も同じように角の道を止めました。',
      4: '▲７八飛。７筋の歩の後ろに飛車を回します。ここから歩を伸ばし、後手玉の近くを攻めるのが狙いです。',
      5: '△３二飛。後手も同じ形です。二人とも三間飛車なので、相三間飛車と呼びます。３筋から攻めてくる構えです。',
      6: '▲７七角。角を一つ出し、６六と８六を守ります。ただし、今は自分の飛車の前に立っています。',
      7: '△３三角。後手の角も、自分の飛車の前に立ちました。',
      8: '▲４八玉。左側で戦うので、玉は飛車から離れた側へ移します。',
      10: '▲３八玉。もう一つ寄せます。ここは後手の飛車の正面なので、まだ止まりません。',
      12: '▲２八玉。後手の飛車がいる３筋から外れました。ここに守りを集めます。',
      14: '▲３八銀。後手の飛車が向かってくる３筋に銀を置き、３七と玉の横を守ります。',
      16: '▲７五歩。もう一つ進めば、後手の歩とぶつかります。角が飛車の前にいる間は、まだ始めません。',
      17: '△３五歩。後手も３筋の歩を同じ位置まで進めました。',
      18: '▲６八銀。角の後ろを通って、真ん中へ向かう銀です。',
      19: '△６二銀。後手は７三を守り、７筋の歩交換に備えました。',
      20: '▲５六歩。５七を空け、銀が上がれるようにします。',
      22: '▲５七銀。真ん中を守りながら、６八を空けました。ここが角の引き場所になります。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop. The pawn will also lead the rook’s attack on this file later.',
      1: '△3四歩 opens Gote’s bishop too.',
      2: '▲6六歩 closes the diagonal to avoid a trade. Both players get time to castle.',
      3: '△4四歩 closes Gote’s diagonal in the same way.',
      4: '▲7八飛 goes behind the seventh-file pawn. The plan is to push that pawn and attack near Gote’s king.',
      5: '△3二飛 copies the setup, which makes this a Double Third File Rook. Gote will attack down the third file.',
      6: '▲7七角 steps up to guard 6f and 8f, but for now it stands in front of its own rook.',
      7: '△3三角. Gote’s bishop also stands in front of its rook.',
      8: '▲4八玉. The fight will be on the left, so the king moves away from the rook.',
      10: '▲3八玉 goes one step further. This file faces Gote’s rook, so the king does not stop here.',
      12: '▲2八玉 has left the file of Gote’s rook. The defenders will gather here.',
      14: '▲3八銀 stands on the file Gote’s rook is aiming down and guards 3g and the king’s side.',
      16: '▲7五歩. One more step and it touches Gote’s pawn. While the bishop blocks the rook, Sente does not start yet.',
      17: '△3五歩 brings Gote’s pawn to the matching square.',
      18: '▲6八銀 travels behind the bishop toward the center.',
      19: '△6二銀 guards 7c against the seventh-file trade.',
      20: '▲5六歩 empties 5g so the silver can step up.',
      22: '▲5七銀 guards the center and empties 6h, which becomes the bishop’s place to step back to.',
    },
    asks: {
      4: 'これから７筋で攻めます。その歩を後ろから押す強い駒を用意してください。',
      14: '後手の飛車は３筋を向いています。その筋と玉の横を、一枚で守ってください。',
      16: '玉の守りが一段落しました。いつでも攻め始められるように、あと一手でぶつかるところまで準備を進めてください。',
      22: 'あとで角を後ろへ引くために、その場所を空けておきます。じゃまをしている駒を、真ん中の筋へ上げてください。',
    },
    asksEn: {
      4: 'You will attack on the seventh file. Bring a strong piece to push that pawn from behind.',
      14: 'Gote’s rook points down the third file. Guard that file and the side of your king with one piece.',
      16: 'Your king is fairly safe. Prepare the attack so that one more step will make contact.',
      22: 'The bishop will need to step back later, so empty its square now. Move the piece standing there up to the center file.',
    },
    branches: [
      {
        kind: 'main',
        moves: '4b5c',
        notes: {
          0: '△５三銀左。後手も銀を真ん中へ上げました。ここまで、ほとんど同じ形です。',
        },
        notesEn: {
          0: '△5三銀左 brings Gote’s silver to the center too. The two camps are almost mirror images.',
        },
        branches: [
          {
            kind: 'main',
            moves: '7g6h',
            notes: {
              0: '▲６八角。自分の飛車の前を空けました。先に道を通しておけば、歩をぶつけたときすぐ飛車で取り返せます。',
            },
            notesEn: {
              0: '▲6八角 clears the way for the rook. With the file open first, the rook can take back as soon as the pawns meet.',
            },
            asks: {
              0: '７四で歩を交換したいのに、飛車の力がそこまで届きません。前に空けておいたマスを使って、先に道を通してください。',
            },
            asksEn: {
              0: 'You want to trade pawns on 7d, but your rook’s power does not reach that far. Use the square you emptied earlier and clear the road first.',
            },
            branches: [
              {
                kind: 'main',
                moves: '6c6d 7e7d',
                notes: {
                  0: '△６四歩。後手は真ん中を広げました。７筋の歩交換は止めていません。',
                  1: '▲７四歩。飛車の力が届くようになったので、歩をぶつけます。',
                },
                notesEn: {
                  0: '△6四歩 gains room in the center but does not stop the seventh-file trade.',
                  1: '▲7四歩 clashes pawns now that the rook’s power reaches there.',
                },
                asks: {
                  1: '飛車の道が通りました。準備していた攻めを始めてください。',
                },
                asksEn: {
                  1: 'The rook’s file is open. Start the attack you prepared.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '7c7d 7h7d',
                    notes: {
                      0: '△同歩。後手は歩を取りましたが、前へ出たこの歩を守る駒はありません。',
                      1: '▲同飛。すぐに取り返しました。歩が持ち駒になり、飛車も後手陣の近くまで進みました。',
                    },
                    notesEn: {
                      0: '△同歩 wins a pawn, but nothing protects the pawn that moved forward.',
                      1: '▲同飛 takes back at once. Sente has a pawn in hand and a rook close to Gote’s camp.',
                    },
                    asks: {
                      1: '後手は歩で取りました。角を先に引いておいた効果を生かしてください。',
                    },
                    asksEn: {
                      1: 'Gote captured with the pawn. Show why you moved the bishop first.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '6a5b',
                        notes: {
                          0: '△５二金右。後手は真ん中を固めました。次は△７三歩と打って飛車を追う手があります。',
                        },
                        notesEn: {
                          0: '△5二金右 strengthens the center. Gote can now drop a pawn with △7三歩 to chase the rook.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '7d7f 4d4e 8i7g',
                            notes: {
                              0: '▲７六飛。歩を打たれる前に、自分から引きます。ここなら、横にいる６六の歩も守れます。',
                              1: '△４五歩。後手は角の道を開け、６六の歩を狙ってきました。飛車と銀が守っているので取られません。',
                              2: '▲７七桂。最後に桂を攻めに加えます。飛車、桂、角が７筋に集まり、持ち歩も一枚あります。',
                            },
                            notesEn: {
                              0: '▲7六飛 steps back before the pawn is dropped. From here the rook also guards the pawn on 6f beside it.',
                              1: '△4五歩 opens Gote’s bishop toward the pawn on 6f. The rook and the silver guard it, so it is safe.',
                              2: '▲7七桂 adds the knight to the attack. Rook, knight and bishop now gather around the seventh file, with a pawn in hand.',
                            },
                            asks: {
                              0: '後手は次に、歩を打ってあなたの強い駒を追ってきます。打たれる前に、守りにも役立つ場所へ下げてください。',
                              2: '攻めに参加していない駒が、まだ一枚残っています。前へ跳ねさせてください。',
                            },
                            asksEn: {
                              0: 'Gote will soon drop a pawn to chase your strongest piece. Step back first, to a square where it also helps the defense.',
                              2: 'One attacker is still asleep on its starting square. Let it jump forward.',
                            },
                            comment:
                              '７筋の歩を持ち駒に変え、飛車と桂を攻めの位置に置きました。次は▲８六歩から▲８五歩と、後手玉の上へ攻めを広げます。後手も３筋の交換を残しているので、３七の守りは崩しません。',
                            commentEn:
                              'The seventh-file pawn has become a pawn in hand, and rook and knight are in attacking positions. Next, widen the attack above Gote’s king with ▲8六歩 and ▲8五歩. Gote can still trade on the third file, so keep 3g guarded.',
                          },
                          {
                            kind: 'deviation',
                            moves: '7d6d 5c6d',
                            punishNote: '▲６四飛と横の歩を取ると、△同銀と飛車を取られます。５三の銀が、斜め前のこの歩を守っていました。',
                            punishNoteEn: 'Taking the pawn beside the rook with ▲6四飛 loses it to △同銀. The silver on 5c was guarding that pawn diagonally.',
                            notes: {
                              0: '▲６四飛。もう一枚、歩が取れそうに見えました。',
                              1: '△同銀。歩一枚のために飛車がなくなりました。',
                            },
                            notesEn: {
                              0: '▲6四飛. One more pawn seemed free to take.',
                              1: '△同銀. The rook is gone for a single pawn.',
                            },
                            comment: '飛車が敵陣の近くにいるときほど、取れそうな歩には守りが付いています。取る前に、銀と桂の動けるマスを確かめます。',
                            commentEn:
                              'The closer the rook stands to the enemy camp, the more likely a pawn there is guarded. Before taking, check where the silvers and knights can move.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        moves: 'P*7c 7d7f 6a5b 8i7g',
                        notes: {
                          0: '△７三歩。後手は手に入れた歩をすぐに打ち、飛車を追い返しました。',
                          1: '▲７六飛。二つ引きます。ここなら、横にいる６六の歩も守れます。',
                          2: '△５二金右。後手は囲いを固めました。',
                          3: '▲７七桂。桂も攻めに加えます。先手には持ち歩が残り、後手の持ち歩はもうありません。',
                        },
                        notesEn: {
                          0: '△7三歩 drops the new pawn at once to chase the rook.',
                          1: '▲7六飛 steps back two squares, where it also guards the pawn on 6f beside it.',
                          2: '△5二金右 strengthens the castle.',
                          3: '▲7七桂 brings the knight into the attack. Sente still has a pawn in hand, and Gote has none left.',
                        },
                        asks: {
                          1: '歩を打たれて追われました。攻める筋に残り、自分の歩も横から守れる場所へ下げてください。',
                          3: '相手は守りに一手使いました。まだ最初の場所にいる駒を、攻めに加えてください。',
                        },
                        asksEn: {
                          1: 'A dropped pawn chases you. Step back to a square where you stay on the attacking file and guard one of your own pawns sideways.',
                          3: 'Gote spent a move on defense. Bring in a piece that is still on its starting square.',
                        },
                        comment: '同じ歩の交換でも、持ち歩が残ったのは先手だけです。次は８筋の歩を伸ばし、歩をぶつける場所を増やします。',
                        commentEn:
                          'After an equal trade, only Sente still has a pawn in hand. Next, push the eighth-file pawn to create another place to clash.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '3e3f 7d7c+ 6b7c P*7d 3f3g+ 3h3g',
                    notes: {
                      0: '△３六歩。後手は７筋を受けずに、３筋で攻め合ってきました。',
                      1: '▲７三歩成。歩が成って、玉に王手がかかりました。守りの駒を前へ引き出します。',
                      2: '△同銀。後手は銀で取りましたが、銀が玉のそばから離れました。',
                      3: '▲７四歩。飛車が守るマスへ歩を打ち直し、前へ出た銀に当てます。',
                      4: '△３七歩成。後手も、と金（成った歩）を作って王手をかけてきました。',
                      5: '▲同銀。あわてずに取ります。３三の角が後手の飛車の前をふさいでいるので、続く攻めがありません。',
                    },
                    notesEn: {
                      0: '△3六歩 leaves the seventh file alone and attacks on the third.',
                      1: '▲7三歩成 promotes with check and pulls a defender forward.',
                      2: '△同銀 takes, but the silver has left the king’s side.',
                      3: '▲7四歩 drops a new pawn against that silver, on a square the rook guards.',
                      4: '△3七歩成. Gote makes a tokin, a promoted pawn, and gives check as well.',
                      5: '▲同銀 calmly takes. Gote’s bishop on 3c still blocks its own rook, so no further attack follows.',
                    },
                    asks: {
                      1: '後手は受けずに攻めてきました。角の道を先に通したあなたのほうが早いはずです。玉に響く手で先に攻めてください。',
                      3: '守りの銀が前へ引き出されました。戻られる前に、飛車の後押しがあるマスで攻めてください。',
                      5: 'と金が玉のすぐそばに来ました。後手の飛車の前には何がいますか？続きの攻めがあるかを確かめて、受けてください。',
                    },
                    asksEn: {
                      1: 'Gote attacked instead of defending. Your file was opened first, so you should be faster. Strike with something that reaches the king.',
                      3: 'A defending silver has been pulled forward. Attack it before it goes home, on a square your rook supports.',
                      5: 'A tokin has arrived next to your king. What stands in front of Gote’s rook? See whether the attack can go on, then defend.',
                    },
                    comment: '同じように歩を成り合いましたが、続きがあるのは飛車の道を通していた先手だけです。後手の銀は、まだ７四の歩に当たっています。',
                    commentEn:
                      'Both sides promoted a pawn, but only Sente, whose rook file is open, can continue. Gote’s silver is still attacked by the pawn on 7d.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            moves: '7e7d 7c7d 7g6h 7d7e 7h7e',
            notes: {
              0: '▲７四歩。角を引く前にぶつけました。飛車の前は、まだ角でふさがっています。',
              1: '△同歩。先手は飛車で取り返せないので、後手に一手の余裕ができました。',
              2: '▲６八角。ここで飛車の道を開け、７四の歩に当てます。',
              3: '△７五歩。もらった一手で、歩が前へ逃げました。',
              4: '▲同飛。歩は取り返せましたが、飛車は本線より一つ手前で止まりました。その代わり、横の３五の歩に当たっています。',
            },
            notesEn: {
              0: '▲7四歩 clashes before the bishop has moved, and it still blocks the rook.',
              1: '△同歩 takes. The rook cannot take back yet, so Gote gains a free move.',
              2: '▲6八角 opens the file now and attacks the pawn on 7d.',
              3: '△7五歩 uses the free move to run the pawn forward.',
              4: '▲同飛 wins the pawn back, but the rook stops one square short of the main line. In return it attacks the pawn on 3e sideways.',
            },
            asks: {
              2: '歩を取られましたが、飛車ではまだ取り返せません。じゃまな駒を、空けておいた後ろのマスへ引いて、その歩に当ててください。',
              4: '歩が自分から近づいてきました。じゃまな駒をどけた効果を、ここで生かしてください。',
            },
            asksEn: {
              2: 'Your pawn was taken, but the rook cannot take back yet. Pull the obstacle back to the square you emptied earlier, so that the rook attacks that pawn.',
              4: 'The pawn has come closer by itself. Use what you gained by clearing the way.',
            },
            comment: '大きな失敗ではありませんが、後手に歩を逃がす一手を与えました。角を先に引けば、飛車は７四まで一気に進めます。',
            commentEn: 'It is not a disaster, but Gote got a free move to run the pawn. With the bishop back first, the rook reaches 7d in one go.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '3e3f 3g3f 3c2d 6i5h 3b3f P*3g 3f3e 7g6h',
        notes: {
          0: '△３六歩。後手は、角が飛車の前にいるまま歩をぶつけてきました。',
          1: '▲同歩。後手の飛車は、味方の角に前をふさがれています。すぐには取り返されないので、安心して取れます。',
          2: '△２四角。後手は遅れて飛車の道を開けました。角は５七の銀にも当たっています。',
          3: '▲５八金左。狙われた銀を金で守ります。玉のそばに守りも増えました。',
          4: '△３六飛。後手はようやく歩を取り返しました。',
          5: '▲３七歩。先に取っておいた歩を打ち、玉の前を閉じながら飛車を追います。',
          6: '△３五飛。飛車は一つ引き、今度は横から７五の歩を狙っています。',
          7: '▲６八角。角を引くと飛車の道が通り、７五の歩が守られます。自分の攻めの準備にもなる一手です。',
        },
        notesEn: {
          0: '△3六歩 clashes while Gote’s bishop still stands in front of its rook.',
          1: '▲同歩 is safe. Gote’s rook stands behind its own bishop, so it cannot take back at once.',
          2: '△2四角 opens the rook’s file late. The bishop also attacks the silver on 5g.',
          3: '▲5八金左 guards the silver and adds a defender near the king.',
          4: '△3六飛 finally wins the pawn back.',
          5: '▲3七歩 drops the pawn Sente took earlier. It closes the front of the king and chases the rook.',
          6: '△3五飛 steps back one square and now eyes the pawn on 7e sideways.',
          7: '▲6八角 opens Sente’s own rook file, so the pawn on 7e is guarded. It also prepares Sente’s attack.',
        },
        asks: {
          1: '後手は歩をぶつけてきましたが、飛車の前に何がいますか？取り返されるかどうかを確かめて応じてください。',
          3: '角が動き、斜めの先にあなたの駒がいます。玉から遠いほうの守りの駒を玉へ近づけて、狙われた駒を守ってください。',
          5: '飛車が玉の近くまで来ました。先に手に入れた駒で、玉の前を閉じながら追い返してください。',
          7: '後手の飛車が、横から７筋の歩を狙っています。その歩を守り、自分の攻めの準備にもなる手を探してください。',
        },
        asksEn: {
          1: 'Gote clashed pawns, but what stands in front of its rook? See whether your capture can be taken back, then answer.',
          3: 'The bishop moved, and one of your pieces is on its new diagonal. Protect that piece by bringing the defender farther from your king closer to it.',
          5: 'The rook has come close to your king. Use what you gained earlier to close the front and chase it away.',
          7: 'Gote’s rook eyes your seventh-file pawn from the side. Find a move that guards it and prepares your own attack.',
        },
        comment: '後手は角を引く順番を間違え、飛車が中途半端な場所で止まりました。先手は次に▲７四歩とぶつけ、すぐに飛車で取り返せます。',
        commentEn: 'Gote moved the bishop too late, so its rook stopped halfway. Sente can clash with ▲7四歩 next and take back with the rook at once.',
      },
    ],
  },
}
