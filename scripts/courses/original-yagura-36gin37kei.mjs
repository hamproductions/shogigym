export default {
  id: 'yagura--36gin37kei',
  title: '矢倉の３六銀・３七桂：歩を一枚持ってから攻める',
  titleEn: 'Yagura, Silver 3f and Knight 3g: Get a Pawn in Hand First',
  myStrategy: 'yagura',
  opponentStrategy: 'yagura',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '矢倉の３筋交換、３六銀・３七桂という標準的な構想を新ペタショック定跡（MIT）の候補手と照合。２筋の歩の再投入、６筋での角交換と打ち直しを独立した比較として新しく構成。',
  goalFormation:
    '矢倉から３筋の歩を角で取り返して持ち歩を得る。角４六が玉の道を空け、相手飛車への斜めの線は相手の桂７三で遮られる。玉８八・銀３六・桂３七を整え、２筋の継ぎ歩、角交換後に守りの外れた駒を取る手を比べる。',
  goalLabel: '歩の補充・駒の配置・角の活用',
  ideas: [
    {
      ja: '損をせずに歩を交換できる筋があれば、本格的に攻める前に済ませます。持ち歩が一枚あると、突いた歩を取られてももう一度ぶつけられ、攻めが続きます。',
      en: 'When a pawn trade costs you nothing, make it before the main attack. With a pawn in hand you can renew the contact after your first pawn is taken, so the attack keeps going.',
    },
    {
      ja: '角を引くときは、新しい斜めの線を盤の端までたどります。遠くに相手の飛車がいれば、静かに見える一手がそのまま飛車取りになります。',
      en: 'When you pull your bishop back, follow its new diagonal to the far edge. If their rook stands at the end of it, a quiet retreat is also a threat.',
    },
    {
      ja: '当たりをかけた駒が逃げたら、その駒が何を守っていたかを見ます。守りを失った駒が残っていれば、逃げた駒を追うよりそちらを取るほうが得です。',
      en: 'When a piece you attacked runs away, look at what it had been guarding. If something is left unprotected, taking it is better than chasing the piece that ran.',
    },
  ],
  goalSfen: 'l6nl/1r3bgk1/2ns1gspp/pppppp3/9/P1PPPBSP1/1PSG1PN1P/1KG4R1/LN6L w Pp 1',
  rootComment:
    '金銀を玉の前に並べる「矢倉」に囲ったあと、右の銀を３六、桂を３七に並べて２筋と３筋から攻める戦い方です。攻めには持ち歩が欠かせないので、先に３筋で歩を交換しておきます。後手も桂や飛車で反撃してくるため、玉が８八へ入るまで攻めを急がないようにします。',
  rootCommentEn:
    'After castling in Yagura, with golds and silver in front of the king, line up the silver on 3f and the knight on 3g and attack on the second and third files. The attack needs a pawn in hand, so trade one on the third file first. Gote has counterplay with the knight and rook; do not rush before Sente’s king reaches 8h.',
  line: {
    moves:
      '7g7f 8c8d 6g6f 3c3d 7i6h 7a6b 5g5f 5c5d 6i7h 3a4b 3i4h 4a3b 4i5h 5a4a 5h6g 7c7d 6h7g 6a5b 8h7i 4b3c 5i6i 2b3a 3g3f 4c4d 4h3g 5b4c 3f3e 3d3e 7i3e 9c9d 3e4f',
    notes: {
      0: '▲７六歩で角道を開け、後で銀が上がる７七も空けます。',
      2: '▲６六歩で角道を一度閉じます。角交換を避け、時間のかかる囲いを作るためです。',
      4: '▲６八銀は７七へ上がる準備です。８筋を守る銀になります。',
      6: '▲５六歩で５七を空け、中央に場所を作ります。',
      8: '▲７八金で８七を守ります。玉が８八へ入った後も、すぐ隣で守り続けます。',
      10: '▲４八銀と右の銀を動かします。この銀が、後で３筋の攻めの先頭に立ちます。',
      12: '▲５八金で右の金を左へ寄せます。次に６七へ上がります。',
      14: '▲６七金で６六の歩を支えます。角が動いても、この歩は守られたままです。',
      16: '▲７七銀で８六に利かせます。これで後手は、飛車の前の歩を簡単には交換できません。',
      18: '▲７九角で玉の入る８八を空けます。角は右側の斜めの線に乗り、３五まで見通せます。',
      20: '▲６九玉と囲いへ近づきます。角が７九からどくまで、ここで待ちます。',
      22: '▲３六歩で３七を空け、３五で歩をぶつける準備をします。',
      23: '駒組みの骨組みができました。ここから、攻めに必要な持ち歩と右側の銀桂を用意していきます。',
      24: '▲３七銀で３筋の歩を後押しします。後で３六へ出る銀です。',
      26: '▲３五歩とぶつけます。△同歩なら角で取り返せるので、駒損なしで持ち歩が手に入ります。',
      28: '▲同角で歩を取り返します。角が７九を離れたので、玉の通り道も開きました。',
      30: '▲４六角は５五・６四・７三を通して８二の飛車に当たります。同時に△３四歩と打たれる当たりも先に避けています。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s diagonal and empties 7g for a silver.',
      2: '▲6六歩 closes the diagonal for now. Avoiding a bishop trade buys time for a slow castle.',
      4: '▲6八銀 is on its way to 7g, where it will guard the eighth file.',
      6: '▲5六歩 empties 5g and gains some room in the center.',
      8: '▲7八金 guards 8g and will stay beside the king once it reaches 8h.',
      10: '▲4八銀 develops the right silver, the piece that will lead the attack on the third file.',
      12: '▲5八金 brings the right gold toward the left. Its next stop is 6g.',
      14: '▲6七金 supports the pawn on 6f, so it stays guarded even after the bishop moves.',
      16: '▲7七銀 covers 8f, so Gote cannot easily trade the pawn in front of the rook.',
      18: '▲7九角 empties 8h for the king. On its new diagonal the bishop looks all the way to 3e.',
      20: '▲6九玉 moves toward the castle and waits here until the bishop leaves 7i.',
      22: '▲3六歩 empties 3g and prepares pawn contact on 3e.',
      23: 'The framework is ready. From here Sente needs a pawn in hand and an active silver and knight on the right.',
      24: '▲3七銀 backs up the third-file pawn. The silver will later step to 3f.',
      26: '▲3五歩 offers the trade. If △同歩, the bishop recaptures, so Sente gains a pawn in hand at no cost.',
      28: '▲同角 regains the pawn. With the bishop off 7i, the king’s path is open too.',
      30: '▲4六角 attacks the rook on 8b through 5e, 6d and 7c. It also sidesteps a pawn drop on 3d in advance.',
    },
    asks: {
      26: '攻めに使う歩を一枚手に入れたいところです。７九の角の斜めの線が届いている場所で、交換を仕掛けてください。',
      30: '角は歩を打たれると追われる場所にいます。相手の飛車をにらめる、落ち着いた位置へ引いてください。',
    },
    asksEn: {
      26: 'You want a pawn in hand for the attack. Offer a trade where your bishop on 7i already reaches.',
      30: 'Your bishop stands where a pawn drop could chase it. Pull it back to a steadier post that eyes the enemy rook.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8a7c 6i7i 3a4b 7i8h 4a3a 2g2f 3a2b 3g3f 6c6d 2i3g 6b6c 9g9f',
        notes: {
          0: '△７三桂で飛車への斜めの線を止めました。後手の桂も使える形になっています。',
          1: '▲７九玉と、角のいなくなったマスを通ります。',
          3: '▲８八玉で、玉が囲いに入りました。これで右側の駒を前へ出しても、玉が中央に取り残されません。',
          5: '▲２六歩で飛車の前の歩を動かします。２五まで伸ばすと、２四での戦いに飛車が加わります。',
          7: '▲３六銀で銀を前へ出し、桂に３七を譲ります。銀は２五と４五にも出られるようになりました。',
          8: '△６四歩は４六の角の道を止め、６三へ銀を上げる準備にもなります。',
          9: '▲３七桂で２五と４五に利きます。２五で歩を取り返せる駒が、飛車・銀・桂の三枚になりました。',
          11: '▲９六歩は端の逃げ道を作る手です。攻めの形ができたので、後手の動きを待つ余裕があります。',
        },
        notesEn: {
          0: '△7三桂 blocks the line to the rook and develops Gote’s knight at the same time.',
          1: '▲7九玉 goes through the square the bishop left.',
          3: '▲8八玉 completes the castle. Now the right-side pieces can advance without leaving the king in the center.',
          5: '▲2六歩 starts the rook’s pawn. Once it reaches 2e, the rook can join a fight on 2d.',
          7: '▲3六銀 advances the silver and hands 3g to the knight. The silver can now step to 2e or 4e as well.',
          8: '△6四歩 blocks the bishop on 4f and makes room for a silver on 6c.',
          9: '▲3七桂 covers 2e and 4e. Rook, silver and knight can now all recapture on 2e.',
          11: '▲9六歩 gives the king air on the edge. With the formation complete, Sente can afford to wait for Gote’s move.',
        },
        asks: {
          7: '右の銀と桂を両方とも攻めに使いたいのに、銀が桂の跳ねる場所をふさいでいます。銀はどこへ移しますか？',
          9: '２五での取り合いに参加できる駒を増やします。空いた場所を使って攻めの形を完成させてください。',
        },
        asksEn: {
          7: 'You want both the silver and the knight in the attack, but the silver sits on the knight’s square. Where should the silver go?',
          9: 'Add a piece that can join a fight on 2e. Use the freed square to complete the attacking formation.',
        },
        comment: '玉が８八に入り、右の銀と桂が攻めの位置につきました。持ち歩も一枚あります。準備は終わったので、次は２筋か６筋で歩をぶつけます。',
        commentEn:
          'The king is on 8h, and the right silver and knight are in place. Sente also has a pawn in hand. The preparation is over: next, make contact on the second or the sixth file.',
        branches: [
          {
            kind: 'alt',
            moves: '8d8e 2f2e 7d7e',
            notes: {
              1: '▲２五歩で飛車先を伸ばし、次に２四で歩をぶつける準備をします。',
              2: '△７五歩で後手も７筋から攻めてきました。攻め合いなので、手を抜かれたときの速さが大切です。',
            },
            notesEn: {
              1: '▲2五歩 extends the rook’s pawn toward contact on 2d.',
              2: '△7五歩 opens Gote’s own attack. In a mutual attack, the speed of each side’s threats matters.',
            },
            branches: [
              {
                kind: 'main',
                moves: '2e2d',
                notes: {
                  0: '▲２四歩とぶつけます。２筋が開けば、飛車・角・銀・桂がまとめて働きます。先に▲７五歩と取って後手の攻めを止める手は、さらに有力です。',
                },
                notesEn: {
                  0: '▲2四歩 makes contact. Opening the second file brings the rook, bishop, silver and knight into play together. Taking on 7e first with ▲7五歩 to stop Gote’s attack is even stronger.',
                },
                comment: '２筋で歩がぶつかりました。後手も７筋から攻めてきているので、速さの勝負です。後手が２四の歩を取るかどうかで、次の手が変わります。',
                commentEn:
                  'Pawns have met on the second file. Gote is attacking on the seventh file too, so speed matters. Sente’s next move depends on whether Gote takes the pawn on 2d.',
                branches: [
                  {
                    kind: 'alt',
                    moves: '2c2d',
                    branches: [
                      {
                        kind: 'main',
                        moves: 'P*2e',
                        notes: {
                          0: '▲２五歩の継ぎ歩です。△同歩なら桂が跳ね出し、取らなければ▲２四歩と取り込みます。最初の歩交換はこの一手のためでした。',
                        },
                        notesEn: {
                          0: '▲2五歩 follows up with a dropped pawn. If △同歩, the knight jumps in; otherwise ▲2四歩 captures. This is what the earlier pawn trade was for.',
                        },
                        asks: {
                          0: '２四の歩には守りの銀が利いていて、飛車や角で取ると取り返されます。ためておいた持ち歩を打って、もう一度ぶつけてください。',
                        },
                        asksEn: {
                          0: 'The silver guards the pawn on 2d and would recapture your rook or bishop. Use the pawn you saved to create a second point of contact.',
                        },
                        comment:
                          '２筋にいた自分の歩は交換で消えたので、同じ筋に歩を二枚置く反則にはなりません。３筋でためた持ち歩が、ここで攻めをつなぎました。',
                        commentEn:
                          'Sente’s own second-file pawn is gone, so this does not break the rule against two pawns on one file. The pawn saved on the third file keeps the attack going.',
                        branches: [
                          {
                            kind: 'alt',
                            moves: '2d2e 3g2e 3c2d P*3c P*2c 3c3b+ 2b3b',
                            notes: {
                              1: '▲同桂と跳ねて３三の銀に当てます。飛車や銀で取るより、一手得をしながら攻めが続きます。',
                              2: '△２四銀とかわしながら桂に当てました。その代わり、銀が金のそばを離れました。',
                              3: '▲３三歩で３二の金に当てます。２五の桂が守っているので、取られても桂で取り返せます。',
                              5: '▲３二歩成で金を取り、王手にもなります。△同玉と取られても、歩一枚が金に換わりました。',
                            },
                            notesEn: {
                              1: '▲同桂 hits the silver on 3c. Capturing with the rook or silver would not carry that threat.',
                              2: '△2四銀 sidesteps and attacks the knight, but it weakens the defense around the gold.',
                              3: '▲3三歩 attacks the gold on 3b. The knight on 2e supports it and can recapture.',
                              5: '▲3二歩成 captures the gold with check. Even after △同玉, a pawn has been turned into a gold.',
                            },
                            asks: {
                              1: '三枚の駒で歩を取り返せます。守りの要である３三の銀に、そのまま当たる取り方はどれですか？',
                              3: '守りの銀が持ち場を離れました。２五の桂に支えられた場所へ、金取りになる一手を打ち込んでください。',
                            },
                            asksEn: {
                              1: 'Three pieces can recapture. Which one also attacks the silver on 3c, the key defender?',
                              3: 'The defending silver has left its post. Drop something, backed by your knight on 2e, that threatens the gold.',
                            },
                            comment:
                              '歩を使って金を一枚手に入れ、後手玉を前へ引き出しました。７筋では後手の歩がぶつかったままなので、次は▲７五歩と取って守りも固めます。',
                            commentEn:
                              'Sente used pawns to win a gold and drew Gote’s king forward. Gote’s pawn is still making contact on the seventh file, so next take it with ▲7五歩 and keep the defense solid.',
                          },
                          {
                            kind: 'alt',
                            moves: '8b8a 2e2d',
                            comment: '歩を取られなければ、▲２四歩と取り込めます。持ち歩が一枚戻り、次は２三への成り込みが狙いです。',
                            commentEn:
                              'If Gote leaves the dropped pawn alone, ▲2四歩 captures. Sente gets a pawn back, and the next threat is to promote on 2c.',
                            notes: {
                              1: '▲２四歩と取り込みます。歩が一枚戻り、次は２三への成り込みが狙えます。',
                            },
                            notesEn: {
                              1: '▲2四歩 captures and gets a pawn back. Promotion on 2c is the next threat.',
                            },
                            asks: {
                              1: '後手は、ぶつけた歩を放っておきました。一歩取り戻しながら、敵陣の入口へ近づいてください。',
                            },
                            asksEn: {
                              1: 'Gote left the contact alone. Win a pawn back and step up to the entrance of the enemy camp.',
                            },
                          },
                        ],
                      },
                      {
                        kind: 'deviation',
                        slip: [2],
                        moves: '4f2d 3c2d 2h2d 4b2d',
                        punishNote: '２四には３三の銀が利いています。▲同角と取ると△同銀で角を失い、飛車で取り返しても４二の角に取られます。',
                        punishNoteEn:
                          'The silver on 3c covers 2d. After ▲同角 △同銀 the bishop is gone, and if the rook recaptures, the bishop on 4b takes it too.',
                        notes: {
                          0: '▲同角は歩を取り返す手ですが、守りの銀が待っている場所です。',
                          1: '△同銀。角を取りながら３三を空け、４二の角の道も開きました。',
                          2: '▲同飛と銀を取り返しましたが、銀が動いたので４二の角の道が２四まで通っています。',
                          3: '△同角で飛車まで取られました。角と飛車を渡し、手に入れたのは銀と歩だけです。',
                        },
                        notesEn: {
                          0: '▲同角 regains the pawn, but the defending silver is waiting there.',
                          1: '△同銀 takes the bishop and clears 3c, opening a diagonal for Gote’s bishop on 4b.',
                          2: '▲同飛 takes the silver back. But the silver’s move has opened the line from Gote’s bishop on 4b to 2d.',
                          3: '△同角 takes the rook as well. Sente has given up a bishop and a rook for a silver and a pawn.',
                        },
                        comment: '取られた歩をすぐ取り返す必要はありません。持ち歩を２五に打てば、角も飛車も渡さずに攻めを続けられます。',
                        commentEn:
                          'There is no need to take the pawn back at once. Dropping the pawn in hand on 2e keeps the attack going without giving up a big piece.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '4b5c 2d2c+ 3b2c',
                    notes: {
                      1: '▲２三歩成で歩を取り、王手になります。成った歩（と金）は取られますが、後手の金が２三へつり出されます。',
                      2: '△同金で飛車の前に金が立ちました。金が３二を離れ、玉の横が空いています。',
                    },
                    notesEn: {
                      1: '▲2三歩成 takes a pawn with check. The tokin will fall, but it drags Gote’s gold up to 2c.',
                      2: '△同金 leaves the gold facing Sente’s rook. It has left 3b, so the king’s side is open.',
                    },
                    asks: {
                      1: '後手は２筋に応じませんでした。王手をかけながら、玉の横にいる守りの駒を前へ誘い出してください。',
                    },
                    asksEn: {
                      1: 'Gote did not answer on the second file. Give check, and draw the guard beside the king forward.',
                    },
                    comment: '歩を成り捨てて、玉の横にいた金を前へ引き出しました。次は▲７五歩と相手の攻めを止め、薄くなった２筋を攻める機会を待ちます。',
                    commentEn:
                      'Giving up the promoted pawn pulled the gold away from the king’s side. Next, stop Gote’s attack with ▲7五歩 and wait for a chance on the weakened second file.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '7f7e P*3d 6g7f',
                notes: {
                  0: '▲同歩と、ぶつかった歩を取ります。△７六歩と取り込まれて銀に当てられる手がなくなり、持ち歩も二枚になりました。',
                  1: '△３四歩と打ち、後手は３筋を守りました。',
                  2: '▲７六金と上がり、７五の歩を後ろから支えます。金と銀が玉の前に集まりました。',
                },
                notesEn: {
                  0: '▲同歩 takes the pawn. Gote can no longer capture on 7f and hit the silver, and Sente has two pawns in hand.',
                  1: '△3四歩 is dropped to guard the third file.',
                  2: '▲7六金 steps up and supports the pawn on 7e from behind. Gold and silver now stand together in front of the king.',
                },
                comment: '歩を一枚得して、後手の攻めを止めました。右側の攻めの形は残っているので、急がずに２筋で戦いを始める機会を待ちます。',
                commentEn:
                  'Sente is a pawn ahead and has stopped Gote’s attack. The attacking shape on the right is still there, so wait calmly for the right moment on the second file.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '1c1d',
            branches: [
              {
                kind: 'main',
                slip: [7, 9],
                moves: '6f6e 4b5c 6e6d 5c6d 4f6d 6c6d B*4a 1d1e 4a7d+ 6d6e 7d7c 8b9b P*6f 6e7f 7g7f',
                notes: {
                  0: '▲６五歩で６筋を開き、４六の角を働かせます。２筋だけでなく、角の通る側からも攻められます。先に▲３五歩と打って右側を固める手は、さらに有力です。',
                  1: '△５三角は６四を守り、取り返せる形を作っています。',
                  2: '▲６四歩と取り込み、６三の銀に当てます。後手が角で取り返せば、角交換へ進みます。',
                  4: '▲同角と角を取ります。後手は銀で取り返すので、６三の守りがなくなります。',
                  5: '△同角▲同角△同銀まで数え、双方が角を持ちます。',
                  6: '▲４一角は３二の金に当たります。反対側では、７四の歩を取って成る道も開いています。',
                  7: '△１五歩と、後手は端の歩を伸ばしました。角が成る手を受けていません。',
                  8: '▲７四角成で歩を取り、角が強い「馬」に成ります。すぐ隣の６四の銀に当たっています。７三の桂は、今はその銀が守っています。',
                  9: '△６五銀は銀取りを避ける手ですが、桂の守りも外れました。△５三金と受ける手もあるところです。',
                  10: '▲７三馬で桂を取り、８二の飛車にも当てます。守り駒が動いた直後に、何が浮いたかを見る習慣が役立ちます。',
                  11: '△９二飛で馬の利きから逃げました。',
                  12: '▲６六歩打で銀に当てます。５四には後手の歩がいて、７四は馬が見張っているので、銀には安全な逃げ場がありません。',
                  13: '△７六銀と、せめて歩を一枚取ってきました。',
                  14: '▲同銀で銀も取りました。桂に続いて二つ目の得です。',
                },
                notesEn: {
                  0: '▲6五歩 opens the sixth file for the bishop on 4f. The attack does not have to come only on the second file. Dropping a pawn first with ▲3五歩 to take space on the right is even stronger.',
                  1: '△5三角 guards 6d so that Gote can recapture there.',
                  2: '▲6四歩 captures and hits the silver on 6c. If the bishop recaptures, the bishops come off.',
                  4: '▲同角 trades bishops. Gote recaptures with the silver, which then leaves 6c.',
                  5: 'Count △同角 ▲同角 △同銀; each side holds a bishop.',
                  6: '▲4一角 attacks the gold on 3b. In the other direction, the way is open to take the pawn on 7d and promote.',
                  7: '△1五歩 pushes the edge pawn and does nothing about the bishop’s promotion.',
                  8: '▲7四角成 takes a pawn, makes a horse and attacks the silver next to it on 6d. For now, that silver guards the knight on 7c.',
                  9: '△6五銀 saves the silver but leaves the knight unguarded. △5三金 was another defense.',
                  10: '▲7三馬 takes the knight and attacks the rook on 8b. Whenever a defender moves, check what it was guarding.',
                  11: '△9二飛 moves out of the horse’s range.',
                  12: '▲6六歩打 attacks the silver. Gote’s own pawn fills 5d and the horse watches 7d, so the silver has nowhere safe to go.',
                  13: '△7六銀 at least takes a pawn.',
                  14: '▲同銀 takes the silver too, the second gain after the knight.',
                },
                asks: {
                  0: 'あなたの角は、もう後手の歩を一枚にらんでいます。その歩に、もう一つ力を加えてください。',
                  6: '角を持ち合い、６筋の銀が前へ出ました。金に当てながら、反対側では成り込みも狙える打ち場所を探してください。',
                  10: '後手の銀が逃げたことで、守られなくなった駒があります。飛車にも当たる取り方で得をしてください。',
                  12: '前へ出てきた銀が、逃げ場をなくしています。持ち駒でその銀を捕まえてください。',
                },
                asksEn: {
                  0: 'Your bishop already looks at one of Gote’s pawns. Put more pressure on that pawn.',
                  6: 'Both sides hold a bishop, and Gote’s silver has come forward. Find a drop that attacks a gold and also threatens to promote in the other direction.',
                  10: 'When Gote’s silver ran, it left something undefended. Win it in a way that also attacks the rook.',
                  12: 'Gote’s advanced silver has run out of safe squares. Use a piece in hand to catch it.',
                },
                comment:
                  '角を打ち込んで馬を作り、守りの外れた桂と、逃げ場のない銀を取りました。相手の駒が動くたびに「何が守られなくなったか」を見るのがこつです。次は馬と飛車で２筋と３筋を攻めます。',
                commentEn:
                  'Sente dropped a bishop, made a horse, and won an unguarded knight and a trapped silver. Each time an enemy piece moves, ask what has lost its protection. Next, attack on the second and third files with horse and rook.',
              },
              {
                kind: 'alt',
                moves: 'P*3e 1d1e 2f2e',
                notes: {
                  0: '▲３五歩と持ち歩を打ちます。ここを空けておくと、後手に△３五歩と打たれ、３六の銀を狙われます。先に場所を取る手です。',
                  1: '△１五歩と、後手は端の歩を伸ばしました。',
                  2: '▲２五歩。二枚の歩が横に並び、後手の銀や歩は前へ出にくくなりました。銀・桂・飛車が後ろから支えています。',
                },
                notesEn: {
                  0: '▲3五歩 drops the pawn in hand. If this square stays empty, Gote can drop a pawn there and attack the silver on 3f. Sente takes the space first.',
                  1: '△1五歩 pushes the edge pawn.',
                  2: '▲2五歩 puts two pawns side by side, so Gote’s silver and pawns can hardly come forward. Silver, knight and rook support them from behind.',
                },
                comment: '右側で広い場所を取りました。すぐに２四でぶつけず、次は▲２六飛と浮いて、並んだ歩をしっかり支えます。',
                commentEn:
                  'Sente has gained space on the right. Do not push to 2d at once. Next, lift the rook with ▲2六飛 and give the two pawns solid support.',
              },
            ],
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: 'P*3d 4f8b+ 3a6d 8b8a',
        notes: {
          0: '△３四歩打と、３筋の傷を直しました。しかし飛車が角ににらまれたままです。',
          1: '▲８二角成で飛車を取り、馬も作ります。４六から８二まで、間に駒はありません。',
          2: '△６四角で馬に当ててきました。',
          3: '▲８一馬と、桂を取りながらかわします。',
        },
        notesEn: {
          0: '△3四歩打 repairs the third file, but the rook is still in the bishop’s line.',
          1: '▲8二角成 takes the rook and makes a horse. Nothing stood between 4f and 8b.',
          2: '△6四角 attacks the horse.',
          3: '▲8一馬 steps away and takes a knight on the way.',
        },
        asks: {
          1: '後手は３筋を守りました。では、あなたの駒の長い利きは、どこまで届いていますか？',
          3: '攻め込んだ駒に当てられました。ただ逃げるだけでなく、得をしながら動ける場所を探してください。',
        },
        asksEn: {
          1: 'Gote guarded the third file. How far does your longest line reach now?',
          3: 'The piece that broke in is attacked. Do not only run; look for a square that wins something as well.',
        },
        comment: '飛車と桂を手に入れました。角を引いた手には、相手の飛車をにらむ狙いが隠れていました。次は馬を自陣へ近づけると、攻めにも守りにも使えます。',
        commentEn:
          'Sente has won a rook and a knight. The bishop’s quiet retreat was hiding a threat to the rook. Next, bring the horse closer to home, where it both attacks and defends.',
      },
    ],
  },
}
