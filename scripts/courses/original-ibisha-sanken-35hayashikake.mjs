export default {
  id: 'ibisha-vs-sankenbisha--35hayashikake',
  title: '三間飛車への早い３五歩：左の銀で角を追い払う',
  titleEn: 'Early Attack vs Third File Rook: The Left Silver Chases the Bishop',
  myStrategy: 'ibisha',
  opponentStrategy: 'sankenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source: '三間飛車に対する３五歩早仕掛けの標準的な歩と左銀の配置から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '左の銀が７九・６八・５七・４六と進み、歩を取り返しながら３五へ出る。３六の歩が銀を支え、後手の角は５一まで引いている。玉は７八、右の銀は４八で守りに残る。',
  goalLabel: '銀を３五まで進めて角を追い払う',
  ideas: [
    {
      ja: '相手の角の前にその歩がいたら、歩を突いて角道を開け、あなたの銀の行き先も消す反撃があります。そのときは角を交換し、守りの減った筋で飛車を主役にします。',
      en: 'When the enemy bishop stands behind its own pawn, expect a push that opens the diagonal and takes away your silver’s square. Then trade bishops and let the rook lead, because its file has lost a guard.',
    },
    {
      ja: 'ぶつけた歩を取られたら、前へ出てきたその歩を銀で追います。守りから離れた歩は助けにくく、取り返したときには銀も前へ進んでいます。',
      en: 'When your pawn push is accepted, go after the capturing pawn with your silver. It has left its defenders behind, and by the time you win it back your silver has moved forward too.',
    },
    {
      ja: '歩をぶつけたのに相手が別の場所で動いたら、角に当たる取り込みをすぐ実行します。角が逃げる一手の間に、銀を攻めに加えられます。',
      en: 'When you make contact and the opponent plays somewhere else, carry out the capture that attacks the bishop. While the bishop runs, your silver gets a move to join the attack.',
    },
  ],
  goalSfen: 'ln1gb2nl/1ks1g1r2/ppp2s1pp/3ppp3/6SP1/2P1P1P2/PP1P1P2P/1BKGGS1R1/LN5NL w p 1',
  rootComment:
    '相手は飛車を３筋へ動かす「三間飛車」です。先手は、相手の銀が守りにつく前に３五の歩をぶつけて攻めます。主役は左の銀です。相手の応じ方は、守る、取る、角の道を開ける、放っておく、の四通りです。それぞれで、銀と飛車のどちらが攻めの主役になるかを見てください。',
  rootCommentEn:
    'Gote swings the rook to the third file, which is called Third File Rook. Sente strikes with a pawn on 3e before Gote’s silver can guard the spot. The left silver is the star. Gote can protect, capture, open the bishop’s diagonal or ignore the attack. In each case, see whether the silver or the rook takes the lead.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b3b 5g5f 3a4b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 6i6h 6c6d 3g3f',
    notes: {
      0: '▲２六歩。飛車の前の歩を進めます。３筋を攻める時も、この筋の圧力が助けになります。',
      2: '▲７六歩。角の道を開けます。相手の角と向かい合う大切な線です。',
      4: '▲２五歩。次に▲２四歩を見せて、相手の角を守りに使わせます。',
      5: '△３三角で２四を守ります。角の頭にあたる３四の歩が、先手の攻める目標になります。',
      6: '▲４八銀は右の銀です。攻めには使わず、玉の側の守りに残します。',
      7: '△３二飛で三間飛車です。３四の歩を後ろから支える形になります。',
      8: '▲５六歩で５七を空け、左の銀が中央へ出る道を作ります。',
      10: '▲６八玉。これから右側で戦うので、玉を反対側へ動かします。',
      12: '▲７八玉と、攻める右側から離れた位置に玉を置きます。',
      14: '▲５八金で中央を守ります。早く攻めるので、囲いはこの程度で済ませます。',
      16: '▲６八銀で左の銀を攻めに向かわせます。右の銀は４八で守りに残ります。',
      18: '▲５七銀で４六へあと一歩になりました。歩を交換した直後に、すぐ応援へ行けます。',
      20: '▲６八金で玉の横を補強します。仕掛けたあとは守りに手を戻す余裕がなくなります。',
      22: '▲３六歩。次に３五へ進めて、相手の角の前にいる歩へぶつける準備です。',
    },
    notesEn: {
      0: '▲2六歩 pushes the pawn in front of the rook. Pressure on this file also helps the attack on the third.',
      2: '▲7六歩 opens the bishop’s diagonal, the line on which it faces Gote’s bishop.',
      4: '▲2五歩 threatens ▲2四歩 and ties Gote’s bishop to defense.',
      5: '△3三角 guards 2d. The pawn on 3d in front of the bishop becomes Sente’s target.',
      6: '▲4八銀 is the right silver. It does not join the attack and stays as a defender.',
      7: '△3二飛 is Third File Rook, positioned behind the pawn on 3d.',
      8: '▲5六歩 frees 5g as the left silver’s route to the center.',
      10: '▲6八玉. The fight will be on the right, so the king moves the other way.',
      12: '▲7八玉 places the king away from the side Sente will attack.',
      14: '▲5八金 guards the center. The attack starts early, so the castle stays this small.',
      16: '▲6八銀 sends the left silver toward the attack. The right silver stays on 4h as a defender.',
      18: '▲5七銀 is one step from 4f, ready to help right after the pawns meet.',
      20: '▲6八金 reinforces the king’s side. After the attack starts there will be little time for defense.',
      22: '▲3六歩 prepares the push to 3e against the pawn in front of Gote’s bishop.',
    },
    asks: {
      18: '右の銀は守りに残します。３筋の攻めに間に合わせたい銀を、中央の出発点まで進めてください。',
    },
    asksEn: {
      18: 'The right silver stays home. Bring the silver that must reach the third file in time to its central starting point.',
    },
    branches: [
      {
        kind: 'main',
        moves: '5c5d 3f3e',
        notes: {
          1: '▲３五歩と早めに仕掛けます。後手の銀が４三へ来る前なので、応じ方を選ばせながら攻めを始められます。',
        },
        notesEn: {
          1: '▲3五歩 strikes early. Gote’s silver has not reached 4c, so Sente starts the attack and makes Gote choose a reply.',
        },
        asks: {
          1: '後手の銀はまだ４二にいて、角の前の歩を守れません。後手が守りを足す前に、その歩に働きかけてください。',
        },
        asksEn: {
          1: 'Gote’s silver is still on 4b and does not guard the pawn in front of the bishop. Challenge that pawn before help arrives.',
        },
        branches: [
          {
            kind: 'main',
            moves: '4b4c 5g4f',
            notes: {
              0: '△４三銀で３四の歩を守りました。後手は歩を取らず、形を整える応手です。',
              1: '▲４六銀で３五の歩を後ろから支えます。次に歩を取り合えば、銀が３五へ進む道が開きます。',
            },
            notesEn: {
              0: '△4三銀 protects the pawn on 3d and improves Gote’s shape instead of capturing.',
              1: '▲4六銀 supports the pawn on 3e. If the pawns are exchanged, the silver gets a path to that square.',
            },
            asks: {
              1: '後手は守りを一枚増やしました。こちらも、ぶつかっている歩を後ろから支える駒を増やしてください。',
            },
            asksEn: {
              1: 'Gote has added a defender. Add a piece behind the point of contact on your side too.',
            },
            branches: [
              {
                kind: 'main',
                moves: '3d3e 4f3e 3c5a P*3f',
                notes: {
                  0: '△同歩と取りました。先手の銀が前へ出るのを待っていた形です。',
                  1: '▲同銀。歩を取り返しながら一歩前へ出て、３三の角に迫ります。',
                  2: '△５一角。角が逃げて、３二の飛車が３五の銀まで届くようになりました。',
                  3: '▲３六歩と打って銀を支えます。飛車に銀を取られても、この歩で飛車を取り返せます。',
                },
                notesEn: {
                  0: '△同歩 captures, but this is what Sente’s silver was waiting for.',
                  1: '▲同銀 takes the pawn back while moving forward and closes in on the bishop on 3c.',
                  2: '△5一角. The bishop runs, and now the rook on 3b reaches the silver on 3e.',
                  3: '▲3六歩 is dropped to support the silver. If the rook takes it, this pawn takes the rook.',
                },
                asks: {
                  1: '歩を取られました。この時のために前へ出しておいた駒で取り返してください。',
                  3: '角がどいて、相手の飛車の道が開きました。前に出た銀を、安い駒で後ろから支えてください。',
                },
                asksEn: {
                  1: 'They took the pawn. Recapture with the piece you brought forward for this moment.',
                  3: 'The bishop has left, so Gote’s rook sees further. Support your advanced silver from behind with something cheap.',
                },
                comment:
                  '左の銀が３五まで進み、相手の角を５一へ追い払いました。次は▲４四銀と歩を取って進む手や、守りの減った２筋を▲２四歩と攻める手があります。',
                commentEn:
                  'The left silver has reached 3e and driven the bishop back to 5a. Next, it can take the pawn on 4d, or Sente can push ▲2四歩 on the second file, which has lost a guard.',
              },
              {
                kind: 'alt',
                moves: '4d4e 8h3c+ 2a3c',
                notes: {
                  0: '△４五歩。角の道を開け、同時に４六の銀にも当ててきました。',
                  1: '▲３三角成と先に交換します。銀が逃げるだけだと、相手から角を取られます。',
                  2: '△同桂。跳んだ桂が、４五の歩を守っています。',
                },
                notesEn: {
                  0: '△4五歩 opens the diagonal and attacks the silver on 4f at the same time.',
                  1: '▲3三角成 trades first. If the silver only runs away, Gote takes the bishop.',
                  2: '△同桂. The knight now protects the pawn on 4e.',
                },
                asks: {
                  1: '銀が狙われ、角どうしも向かい合いました。先に済ませる手はどちらですか？',
                },
                asksEn: {
                  1: 'Your silver is attacked and the bishops face each other. Which one do you deal with first?',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '4f3g 3d3e 2e2d 2c2d 2h2d',
                    notes: {
                      0: '▲３七銀と引きます。４五の歩は桂に守られているので、銀で取りに行くと損をします。',
                      1: '△同歩と、３五の歩を取りました。',
                      2: '▲２四歩。角がいなくなった２筋から攻めます。',
                      3: '△同歩と取ります。',
                      4: '▲同飛。飛車が前に出て、次は▲２三飛成や▲２一飛成を狙えます。',
                    },
                    notesEn: {
                      0: '▲3七銀 steps back. The knight protects the pawn on 4e, so taking it with the silver would lose material.',
                      1: '△同歩 takes the pawn on 3e.',
                      2: '▲2四歩 attacks on the second file, which the bishop no longer guards.',
                      3: '△同歩 captures.',
                      4: '▲同飛. The rook is out and threatens to promote on 2c or 2a.',
                    },
                    asks: {
                      0: '今度は銀を助ける番です。前の歩を取るか、下がるか、守りの枚数を数えて決めてください。',
                      2: '銀は助かりました。角の交換で守りが減った筋を攻めてください。',
                    },
                    asksEn: {
                      0: 'Now save the silver. Take the pawn in front or step back? Count the defenders first.',
                      2: 'Your silver is safe. Attack the file that lost its guard in the bishop trade.',
                    },
                    comment: '銀を無事に引いて、飛車が一番働く場所へ出ました。次に飛車が成れれば、攻めは大成功です。',
                    commentEn: 'The silver got home safely and the rook reached its best spot. If it can promote next, the attack has worked.',
                  },
                  {
                    kind: 'deviation',
                    moves: '4f4e 3c4e',
                    notes: {
                      0: '▲４五銀。狙われた銀で、狙ってきた歩を取りました。',
                      1: '△同桂で銀を取られました。',
                    },
                    notesEn: {
                      0: '▲4五銀 takes the pawn that attacked it.',
                      1: '△同桂 takes the silver.',
                    },
                    punishNote: '４五の歩は、３三へ跳んだ桂が守っています。△同桂で銀を取られ、歩一枚と交換になります。',
                    punishNoteEn: 'The knight that jumped to 3c protects the pawn on 4e. △同桂 takes the silver, and Sente got only a pawn for it.',
                    comment: '銀を失い、相手の桂が中央へ跳び出しました。取る前に、そのマスに届く相手の駒を数えます。',
                    commentEn:
                      'The silver is gone and Gote’s knight has jumped into the center. Before capturing, count the enemy pieces that reach that square.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            moves: '3d3e 2e2d 2c2d 5g4f 4b4c 4f3e 3c4b P*3f',
            notes: {
              0: '△同歩。すぐに取ってきました。３四が空き、歩は前へつり出されました。',
              1: '▲２四歩。先に２筋の歩も突いて、相手の歩を２四へ誘い出します。',
              2: '△同歩。２三が空いて、角の足元に穴ができました。',
              3: '▲４六銀で３五の歩を狙います。渡した歩は、銀が進みながら取り返します。',
              4: '△４三銀と守りを足しましたが、３五の歩には届いていません。',
              5: '▲３五銀と歩を取り返しました。２四の歩にも当たっています。',
              6: '△４二角と逃げました。角がどいて、３二の飛車の道が開いています。',
              7: '▲３六歩。すぐ攻めずに、取った歩で銀を支えます。これで飛車が３筋を破ることはできません。',
            },
            notesEn: {
              0: '△同歩 takes at once. The pawn has been pulled forward and 3d is empty.',
              1: '▲2四歩 pushes here too, to draw another Gote pawn forward to 2d.',
              2: '△同歩 leaves 2c empty, a hole next to the bishop.',
              3: '▲4六銀 aims at the pawn on 3e. The silver will win pawns back as it advances.',
              4: '△4三銀 adds a defender, but it does not reach the pawn on 3e.',
              5: '▲3五銀 wins a pawn back and attacks the pawn on 2d as well.',
              6: '△4二角 steps away and opens the road of the rook on 3b.',
              7: '▲3六歩. Before attacking, Sente supports the silver with the pawn just won, so the rook cannot break through on the third file.',
            },
            asks: {
              1: '相手の歩が一枚、前へ誘い出されました。隣の飛車の筋でも、同じことをしてください。',
              3: '歩を二枚渡しました。その歩を取り返しながら進める駒を、前へ出してください。',
              5: '相手の前へ出た歩には、守りが届いていません。角に近づきながら取り返してください。',
              7: '２四の歩も取りたくなりますが、相手の飛車の前にいる銀が動くとどうなりますか？先に備えてください。',
            },
            asksEn: {
              1: 'One of Gote’s pawns has been drawn forward. Do the same thing on the next file, where your rook stands.',
              3: 'You gave up two pawns. Bring up the piece that can win them back on its way forward.',
              5: 'Nothing guards Gote’s advanced pawn. Win it back while getting closer to the bishop.',
              7: 'The pawn on 2d looks tempting, but what happens on the rook’s file if your silver leaves? Prepare for that first.',
            },
            comment: '銀が３五に進み、相手の角は下がりました。守りが先に入ったので、次は２四の歩を安心して狙えます。',
            commentEn: 'The silver has reached 3e and the bishop had to retreat. With the defense in place, Sente can go after the pawn on 2d safely.',
          },
          {
            kind: 'alt',
            slip: true,
            moves: '4d4e',
            notes: {
              0: '△４五歩。角の道を開き、先手の銀が４六へ出られないようにしました。',
            },
            notesEn: {
              0: '△4五歩 opens the bishop’s diagonal and keeps Sente’s silver out of 4f.',
            },
            branches: [
              {
                kind: 'main',
                moves: '8h3c+ 2a3c 2e2d 2c2d 2h2d P*2b B*2a 3b3a 2a5d+',
                notes: {
                  0: '▲３三角成と交換します。２四を守っていた角が消え、飛車の出番になりました。',
                  1: '△同桂。桂で取り返したので、２一が空きました。',
                  2: '▲２四歩。守りの角がいないので、飛車の道を開けます。',
                  3: '△同歩と取ります。',
                  4: '▲同飛。飛車が前へ出て、２三で成る手を狙います。',
                  5: '△２二歩と打って受けました。下からの守りで、飛車の成り込みを防ぐつもりです。',
                  6: '▲２一角。桂がいなくなったマスに打って、３二の飛車に当てます。',
                  7: '△３一飛と逃げながら、角に当て返しました。',
                  8: '▲５四角成。歩を取りながら逃げて、馬（成った角）ができました。',
                },
                notesEn: {
                  0: '▲3三角成 trades bishops. The guard of 2d is gone, and it is the rook’s turn.',
                  1: '△同桂 recaptures and leaves 2a empty.',
                  2: '▲2四歩 opens the rook’s road now that the bishop is gone.',
                  3: '△同歩 captures.',
                  4: '▲同飛. The rook comes forward and wants to promote on 2c.',
                  5: '△2二歩 is dropped low to guard against the rook’s promotion.',
                  6: '▲2一角 lands where the knight used to be and attacks the rook on 3b.',
                  7: '△3一飛 escapes and attacks the bishop.',
                  8: '▲5四角成 escapes, takes a pawn and becomes a horse, a promoted bishop.',
                },
                asks: {
                  0: '銀の行き先は押さえられましたが、別の線が開きました。攻めの主役を切り替えてください。',
                  2: '角の交換で守りが減った筋はどこですか？',
                  6: '持っている角の出番です。相手の桂が動いて空いた場所を使えませんか？',
                  8: '角が狙われました。逃げる道の途中に、取れる駒と成れるマスがないか見てください。',
                },
                asksEn: {
                  0: 'The silver’s square is covered, but another line has opened. Switch to a different attacker.',
                  2: 'Which file lost a guard in the bishop trade?',
                  6: 'Time for the bishop in your hand. Can you use the square Gote’s knight left behind?',
                  8: 'Your bishop is attacked. Along its way out, is there something to take and a chance to promote?',
                },
                comment: '馬ができて、飛車も前に出ました。相手の攻めの駒は、まだ一枚もこちらに届いていません。次は飛車も成り込みます。',
                commentEn: 'Sente has a horse and an active rook, while none of Gote’s pieces has reached Sente’s camp. Next, promote the rook too.',
              },
              {
                kind: 'deviation',
                moves: '5g4f 4e4f 8h3c+ 4b3c 4g4f',
                notes: {
                  0: '▲４六銀。予定していた通りの手ですが、相手の一手で状況が変わっています。',
                  1: '△同歩で銀を取られました。',
                  2: '▲３三角成と交換しても、失った銀は戻りません。',
                  3: '△同銀と取り返しました。',
                  4: '▲４六歩。取れたのは歩だけです。',
                },
                notesEn: {
                  0: '▲4六銀 is the move Sente had planned, but Gote’s last move changed the situation.',
                  1: '△同歩 takes the silver.',
                  2: '▲3三角成 trades bishops, but the silver does not come back.',
                  3: '△同銀 recaptures.',
                  4: '▲4六歩. All Sente gets is a pawn.',
                },
                punishNote: '相手の歩が４五へ来たので、４六はもう安全ではありません。△４六歩と銀をただで取られます。開いた角の線を使うのが正しい切り替えです。',
                punishNoteEn:
                  'With Gote’s pawn on 4e, the square 4f is no longer safe. △4六歩 takes the silver. Sente should have switched plans and used the open bishop line.',
                comment: '銀を歩一枚と交換してしまいました。予定の手を指す前に、相手の最後の手で行き先が危なくなっていないかを確かめます。',
                commentEn: 'Sente lost a silver for a pawn. Before you play the move you planned, check whether the last move made that square dangerous.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: true,
            moves: '6d6e 3e3d 3c2b 2e2d 2c2d 2h2d 4b4c 2d2c+',
            notes: {
              0: '△６五歩。３筋を放っておいて、別の場所で反撃を急ぎました。',
              1: '▲３四歩と取り込み、３三の角に当てます。',
              2: '△２二角と逃げました。角が下がり、２四を守る駒が減りました。',
              3: '▲２四歩。守りの薄くなった筋を、続けて攻めます。',
              4: '△同歩と取ります。',
              5: '▲同飛と前へ出ました。２三はもうがら空きです。',
              6: '△４三銀と３四の歩を狙いましたが、飛車を止める手ではありません。',
              7: '▲２三飛成。飛車が龍（成った飛車）になり、２二の角にも当たっています。',
            },
            notesEn: {
              0: '△6五歩 ignores the third file and hurries a counterattack.',
              1: '▲3四歩 captures and attacks the bishop on 3c.',
              2: '△2二角 retreats, and 2d has lost its guard.',
              3: '▲2四歩 strikes at once on the weakened file.',
              4: '△同歩 captures.',
              5: '▲同飛 comes forward. The square 2c is wide open.',
              6: '△4三銀 attacks the pawn on 3d but does not stop the rook.',
              7: '▲2三飛成. The rook becomes a dragon, a promoted rook, and attacks the bishop on 2b.',
            },
            asks: {
              1: '相手はぶつかった歩を放っておきました。大きな駒に当たる手を選んでください。',
              3: '角が下がって、守りのなくなった場所があります。手を休めずに続けてください。',
              7: '飛車の前には何もありません。一番強い形にしてください。',
            },
            asksEn: {
              1: 'Gote ignored the contact. Choose the move that attacks a big piece.',
              3: 'The bishop’s retreat left something unguarded. Keep going without a pause.',
              7: 'Nothing stands in front of your rook. Turn it into its strongest form.',
            },
            comment: '龍ができ、３四の歩も相手の陣地を押さえています。相手の△６五歩は、まだ何も取っていません。次は龍と歩で角を追い詰めます。',
            commentEn:
              'Sente has a dragon, and the pawn on 3d cramps Gote. Gote’s own push has not won anything yet. Next, hunt the bishop with dragon and pawn.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '3d3e 3f3e 4b4c 5g4f',
        notes: {
          0: '△３五歩。自分から歩をぶつけてきました。飛車が後ろにいるので大丈夫だと思っています。',
          1: '▲同歩で一歩得です。相手の飛車の前には３三の角がいるので、取り返されません。',
          2: '△４三銀と守りに回りました。',
          3: '▲４六銀。得をした３五の歩を守り、次の▲３四歩を狙います。',
        },
        notesEn: {
          0: '△3五歩 offers a pawn, trusting the rook behind it.',
          1: '▲同歩 wins a pawn. The bishop on 3c stands in front of Gote’s rook, so nothing recaptures.',
          2: '△4三銀 turns to defense.',
          3: '▲4六銀 protects the pawn on 3e and prepares ▲3四歩.',
        },
        asks: {
          1: '取っても平気でしょうか。相手の飛車がどこまで届いているか、線をたどってください。',
          3: '得をした歩を守りながら、攻めの駒を増やしてください。',
        },
        asksEn: {
          1: 'Is it safe to take? Follow the line of Gote’s rook and see how far it reaches.',
          3: 'Protect the pawn you won and add an attacker at the same time.',
        },
        comment: '一歩得をしたうえに、攻めの形もできました。次は▲３四歩と進め、角に当てて攻めます。',
        commentEn: 'Sente is a pawn up and the attack is already set up. Next, ▲3四歩 attacks the bishop.',
      },
    ],
  },
}
