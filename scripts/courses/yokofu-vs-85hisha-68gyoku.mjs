export default {
  id: 'yokofu-vs-85hisha--68gyoku',
  title: '横歩取り対△８五飛：角を打って飛車を追い返す',
  titleEn: 'Side Pawn Capture vs the Rook on 8e: Drive It Away with a Bishop Drop',
  myStrategy: 'yokofudori',
  opponentStrategy: 'yoko-85hi',
  mySide: 'sente',
  userSide: 'sente',
  source: '横歩取りと△８五飛の基本配置をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '先手は玉を６八に寄せ、２筋へ回った後手の飛車を角１六で追い返した。８筋は銀８八と金７八、中央寄りは桂７七が支える。後手の攻めの足場だった２七の歩を角で取り、歩を二枚得して互角の戦いに入る局面。',
  goalLabel: '角を打って飛車を追い返し、２七の歩を取る',
  ideas: [
    {
      ja: '歩で入口をこじ開けられそうになったら、受けるだけでなく、その歩の後ろにいる飛車を狙う駒を探します。飛車が逃げれば、歩の攻めは止まります。',
      en: 'When a pawn is about to force open your camp, do not only defend. Look for a piece that can hit the rook behind that pawn. Once the rook has to run, the pawn’s attack stops.',
    },
    {
      ja: '角を交換したら、自分の角がいた筋を見ます。そこが空くと、相手の飛車が奥の桂まで見通せます。銀を一つ上げれば閉じられます。',
      en: 'After a bishop trade, look at the file your bishop was standing on. Now that it is empty, their rook may see all the way to your knight. One step with the silver closes it.',
    },
    {
      ja: '取れる歩があっても、先に自分の陣地の入口を閉じます。守りのない歩は後でも取れますが、飛車に入り込まれると元には戻せません。',
      en: 'Even when a pawn is free to take, close the way into your camp first. A loose pawn will still be there later, but you cannot undo a rook breaking in.',
    },
  ],
  goalSfen: 'lnsg1g1nl/4k4/p1pppp1sp/1r7/9/2P3R2/P1NPPPPBP/1SGK3P1/L4GSNL w 3Pbp 1',
  rootComment:
    '８五に構えた後手の飛車に対して、玉を左の６八へ寄せる形です。玉は７八の金と並んで堅くなりますが、右側の２筋が手薄になります。後手の飛車はそこへ回ってきます。歩で道をふさぎ、角を交換して、打った角で飛車を追い返してください。',
  rootCommentEn:
    'Gote’s rook sits on 8e, and Sente answers by moving the king left to 6h. Next to the gold on 7h the king is solid, but the second file on the right becomes thin, and that is where Gote’s rook will go. Sente blocks the file with a pawn, trades bishops and drives the rook away with a bishop drop.',
  line: {
    moves: '7g7f 3c3d 2g2f 8c8d 2f2e 8d8e 6i7h 8e8f 8g8f 8b8f 2e2d 2c2d 2h2d 8f8b 2d3d 8b8e',
    notes: {
      0: '▲７六歩。角の前を開けます。この角は、後で交換して別の場所へ打ち直します。',
      1: '△３四歩。後手も角の道を開け、角どうしが向かい合いました。',
      2: '▲２六歩。飛車の前の歩を進め、飛車を使う準備をします。',
      3: '△８四歩。後手も同じ準備をします。',
      4: '▲２五歩。次にぶつければ、飛車の前が開くところまで来ました。',
      5: '△８五歩。後手も、あと一つでぶつけられます。',
      6: '▲７八金。８八の角と８七の歩を守ります。玉も後で、この金の隣へ寄ります。',
      7: '△８六歩。後手から歩をぶつけました。',
      8: '▲同歩。取らないと、８七で歩に成り込まれます。',
      9: '△同飛。どちらも歩を一枚ずつ手に入れました。',
      10: '▲２四歩。先手も飛車の前を開けにいきます。',
      11: '△同歩と取りました。',
      12: '▲同飛。飛車が前へ出ました。ここからは横へも動けます。',
      13: '△８二飛。後手は飛車を戻して、次の構えを考えます。',
      14: '▲３四飛。横にいた歩を取って、歩の得です。その分、後手に攻める順番が回ります。',
      15: '△８五飛。飛車を真ん中の高さに構え、横へ回る攻めを見せました。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s path. Later Sente will trade this bishop and drop it somewhere better.',
      1: '△3四歩 opens Gote’s bishop too, and the bishops face each other.',
      2: '▲2六歩 moves the pawn in front of the rook to get the rook ready.',
      3: '△8四歩 makes the same preparation for Gote.',
      4: '▲2五歩. One more push and the file in front of the rook opens.',
      5: '△8五歩. Gote is one step from contact as well.',
      6: '▲7八金 guards the bishop on 8h and the pawn on 8g. Later the king will come next to this gold.',
      7: '△8六歩. Gote pushes into Sente’s pawn first.',
      8: '▲同歩 has to take, or the pawn promotes on 8g.',
      9: '△同飛. Each side has picked up one pawn.',
      10: '▲2四歩. Sente opens the file in front of the rook too.',
      11: '△同歩 takes.',
      12: '▲同飛 brings the rook forward. From here it can also move sideways.',
      13: '△8二飛 brings the rook home while Gote decides on a setup.',
      14: '▲3四飛 takes the pawn beside it. Sente is a pawn ahead, and in return Gote gets to attack first.',
      15: '△8五飛 places the rook in the middle of the board, ready to swing sideways.',
    },
    asks: {
      6: 'もうすぐ８筋で歩がぶつかります。角とその前の歩を、一枚で守ってください。',
      14: '前へ出た駒の横に、守りのない獲物がいます。',
    },
    asksEn: {
      6: 'Pawns are about to meet on the eighth file. Protect the bishop and the pawn in front of it with one piece.',
      14: 'Beside your advanced piece stands a target that nothing protects.',
    },
    branches: [
      {
        kind: 'main',
        moves: '5i6h',
        notes: {
          0: '▲６八玉。７八の金の隣へ寄り、左側を固めます。その代わり右側が薄くなるので、歩と角で守ります。先に▲２四飛と戻す、もっと手堅い手もあります。',
        },
        notesEn: {
          0: '▲6八玉 moves next to the gold on 7h and firms up the left. The right side gets thinner, so a pawn and the bishop will guard it. ▲2四飛 first is a safer choice.',
        },
        asks: {
          0: '後手の飛車が動き出す前に、いちばん大事な駒を、左の守りの駒のすぐ横へ寄せてください。',
        },
        asksEn: {
          0: 'Before Gote’s rook starts moving, bring your most important piece right beside the defender on your left.',
        },
        branches: [
          {
            kind: 'main',
            moves: '8e2e P*2h P*2g',
            notes: {
              0: '△２五飛。玉から遠い２筋へ回り、２九の桂を狙ってきました。',
              1: '▲２八歩。持っていた歩で、飛車の道をふさぎます。後ろの３九の銀が支えています。',
              2: '△２七歩。ふさいだ歩に、もう一枚ぶつけてきました。次に△２八歩成と入ってくる狙いです。',
            },
            notesEn: {
              0: '△2五飛 swings to the second file, far from the king, and aims at the knight on 2i.',
              1: '▲2八歩 uses the pawn in hand to block the rook’s road. The silver on 3i supports it.',
              2: '△2七歩 drops another pawn against the block. The threat is △2八歩成.',
            },
            asks: {
              1: '飛車が、あなたの陣地の奥まで見通しています。得した駒を使い、銀が後ろから支える場所で道をふさいでください。',
            },
            asksEn: {
              1: 'The rook sees deep into your camp. Block the road with the piece you won, on a square your silver supports.',
            },
            branches: [
              {
                kind: 'main',
                moves: '8h2b+',
                notes: {
                  0: '▲２二角成。守ってばかりでは、後手の攻めが続きます。角を交換し、反撃に使う駒を手に入れます。',
                },
                notesEn: {
                  0: '▲2二角成. If Sente only defends, Gote keeps attacking. The bishop trade gives Sente a piece for the counterattack.',
                },
                asks: {
                  0: '受けてばかりでは、後手の攻めが続きます。反撃に使える、どこへでも打てる駒を手に入れてください。',
                },
                asksEn: {
                  0: 'If you only defend, Gote keeps attacking. Get a piece for your counterattack, one that you can drop anywhere.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '3a2b B*1f',
                    notes: {
                      0: '△同銀。取り返さなければ、成った角に銀や桂を取られてしまいます。',
                      1: '▲１六角。打った角が、２五の飛車と２七の歩の両方に当たっています。攻めてきた二枚を一度に狙いました。',
                    },
                    notesEn: {
                      0: '△同銀 takes back. Otherwise the promoted bishop would eat a silver or a knight.',
                      1: '▲1六角 hits the rook on 2e and the pawn on 2g together, the two pieces that came to attack.',
                    },
                    asks: {
                      1: '強い駒が手に入りました。飛車があとで引く３六は空けたまま、攻めてきた二枚を一度に狙える場所へ打ってください。',
                    },
                    asksEn: {
                      1: 'You have a strong piece in hand. Drop it where it hits both of the attackers at once, but keep 3f free for your rook to retreat to later.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '2e8e',
                        notes: {
                          0: '△８五飛。飛車は逃げながら、８九の桂を狙ってきました。角がいなくなった８筋が空いています。',
                        },
                        notesEn: {
                          0: '△8五飛 escapes and aims at the knight on 8i. With Sente’s bishop gone, the eighth file is open.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '7i8h 2b2c 3d3f 5a5b 8i7g 8e8d 1f2g',
                            notes: {
                              0: '▲８八銀。２七の歩を取る前に、角のいた場所へ銀を上げて道を閉じます。７八の金が銀を支えます。',
                              1: '△２三銀。今度は銀で、３四の飛車を追ってきました。',
                              2: '▲３六飛。安全な高さまで引きます。３四から飛車がどいたので、１六の角が４三の歩まで届くようになりました。',
                              3: '△５二玉。玉を真ん中へ上げ、４三の歩を守りました。',
                              4: '▲７七桂。８五の飛車に当てます。銀が８八にいるので、桂が跳ねても左側は崩れません。',
                              5: '△８四飛。飛車は一つ下がりました。今度は先手が好きな手を指せます。',
                              6: '▲２七角。ずっと２八を狙っていた歩を取りました。右側も安心です。',
                            },
                            notesEn: {
                              0: '▲8八銀 closes the road where the bishop used to stand, before Sente takes the pawn on 2g. The gold on 7h supports the silver.',
                              1: '△2三銀 now chases the rook on 3d with a silver.',
                              2: '▲3六飛 steps back to a safer height. With 3d empty, the bishop on 1f reaches the pawn on 4c.',
                              3: '△5二玉 brings the king to the middle and guards 4c.',
                              4: '▲7七桂 attacks the rook on 8e. The silver is on 8h, so the left side stays firm after the knight leaves.',
                              5: '△8四飛 steps back once, and it is Sente’s turn to use the time.',
                              6: '▲2七角 takes the pawn that had been aiming at 2h all along. The right side is safe now.',
                            },
                            asks: {
                              0: '飛車は逃げながら、角のいなくなった側を狙っています。欲しい歩がありますが、持ち駒は使わずに、先に道を閉じてください。',
                              2: '強い駒が銀に追われました。味方の斜めの道をふさがない場所まで引いてください。',
                              4: '左側の守りはできています。まだ働いていない駒を使って、もう一度飛車を追ってください。',
                              6: '飛車が離れ、あなたの番です。ずっと邪魔だった駒を、ここで片づけてください。',
                            },
                            asksEn: {
                              0: 'The rook ran, and now it aims at the side your bishop left. You want that pawn, but close the road first, without spending anything from your hand.',
                              2: 'A silver chases your strong piece. Step back to a square where it does not block your own diagonal.',
                              4: 'Your left side is firm. Chase the rook once more with a piece that has not worked yet.',
                              6: 'The rook has backed off and it is your turn. Now clear away the piece that has been bothering you all along.',
                            },
                            comment:
                              '攻めの足場だった歩が消え、先手は歩を二枚得しています。形勢は互角に近いので、次は▲２六飛と元の筋へ戻し、落ち着いて駒をまとめます。',
                            commentEn:
                              'The pawn that led Gote’s attack is gone and Sente is two pawns ahead. The game is still close to even, so bring the rook back to its file with ▲2六飛 and tidy up calmly.',
                          },
                          {
                            kind: 'deviation',
                            moves: '1f2g 8e8i+',
                            punishNote:
                              '先に▲２七角と歩を取ると、△８九飛成と桂を取られ、龍（成った飛車）を作られます。歩は後でも取れるので、先に８筋を閉じます。',
                            punishNoteEn:
                              'If ▲2七角 takes the pawn first, △8九飛成 takes the knight and makes a dragon, a promoted rook. The pawn can wait. Close the eighth file first.',
                            notes: {
                              1: '△８九飛成。角がいなくなった８筋を、飛車がまっすぐ入ってきました。玉のすぐ近くに龍ができています。',
                            },
                            notesEn: {
                              1: '△8九飛成. The rook came straight down the file the bishop had left. A dragon now stands close to Sente’s king.',
                            },
                            comment: '相手の駒が逃げた時は、逃げた先から何を狙っているかを見ます。得をするのは、その狙いを止めてからです。',
                            commentEn: 'When a piece runs away, look at what it threatens from its new square. Stop that first, then collect your gains.',
                          },
                        ],
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '2g2h+ 1f2e 2h3i 4i3i',
                        notes: {
                          0: '△２八歩成。飛車を助けずに、と金（成った歩）を作ってきました。３九の銀と２九の桂が狙われています。',
                          1: '▲２五角。と金に構わず、大きい飛車を取ります。',
                          2: '△３九と。銀を取ってきました。',
                          3: '▲同金。と金を取り返しました。先手は飛車と歩を、後手は銀と歩を手に入れました。',
                        },
                        notesEn: {
                          0: '△2八歩成 leaves the rook hanging and makes a tokin, a promoted pawn. It attacks the silver on 3i and the knight on 2i.',
                          1: '▲2五角 ignores the tokin and takes the bigger piece, the rook.',
                          2: '△3九と takes the silver.',
                          3: '▲同金 takes the tokin back. Sente got a rook and a pawn, Gote a silver and a pawn.',
                        },
                        asks: {
                          1: '後手は飛車を助けずに攻めてきました。守る手と、今取れる駒の大きさを比べてください。',
                          3: '銀を取られました。取り返して、相手の攻め駒を残さないようにしてください。',
                        },
                        asksEn: {
                          1: 'Gote attacked instead of saving the rook. Compare defending with the size of what you can take right now.',
                          3: 'You lost a silver. Take back, so that no attacker is left in your camp.',
                        },
                        comment: '銀を渡して飛車を取ったので、大きな得です。次は、取った飛車を打ち込める場所を後手の陣地に探します。',
                        commentEn: 'A rook for a silver is a big gain. Next, look for a square in Gote’s camp where the captured rook can be dropped.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '2e2b 4i3h 2g2h+ 3i2h',
                    notes: {
                      0: '△同飛。銀ではなく飛車で取り返しました。飛車が２五から離れたので、▲１六角と打っても飛車には当たりません。',
                      1: '▲３八金。反撃の的がなくなったので、今度はしっかり受けます。２八を金と銀の二枚で守ります。',
                      2: '△２八歩成。予定どおり、歩を取って成ってきました。',
                      3: '▲同銀。銀で取り、金は３八に残します。金で取ると、空いた３八に歩を打たれてしまいます。後手の攻めは、ここで一度止まります。',
                    },
                    notesEn: {
                      0: '△同飛 takes back with the rook instead of the silver. The rook has left 2e, so ▲1六角 would no longer hit it.',
                      1: '▲3八金. With no target for a counterattack, Sente defends properly. A gold and a silver now guard 2h.',
                      2: '△2八歩成 takes the pawn and promotes as planned.',
                      3: '▲同銀 takes with the silver and leaves the gold on 3h. If the gold took, Gote could drop a pawn on the empty 3h. The attack comes to a stop here.',
                    },
                    asks: {
                      1: '飛車が動き、打ちたかった場所には的がありません。成り込まれても取り返せるように、守りを一枚増やしてください。',
                      3: '取れる駒は二枚あります。空いた場所へ次の歩を打たれて困らないのは、どちらの取り方ですか？',
                    },
                    asksEn: {
                      1: 'The rook has moved, and your planned drop has no target. Add a defender so that you can take back whatever promotes.',
                      3: 'Two pieces can take. Which capture does not leave a hole where Gote can drop another pawn?',
                    },
                    comment: '歩を一枚得したまま、右側の守りができました。形勢は互角です。△３三歩と飛車を追われたら、▲３六飛と安全な高さへ引きます。',
                    commentEn:
                      'Sente keeps the extra pawn and the right side is defended. The game is even. If △3三歩 chases the rook, step back to a safe height with ▲3六飛.',
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '4i3h 2g2h+ 3i2h',
                notes: {
                  0: '▲３八金。先に右側を固める手もあります。２八を守る駒が、金と銀の二枚になりました。',
                  1: '△２八歩成。歩を取って成ってきました。',
                  2: '▲同銀。金を３八に残して、銀で取ります。金と銀が支え合い、２筋は破られません。',
                },
                notesEn: {
                  0: '▲3八金 is good as well. It firms up the right side first, and a gold and a silver now guard 2h.',
                  1: '△2八歩成 takes the pawn and promotes.',
                  2: '▲同銀 takes with the silver and leaves the gold on 3h. They support each other and the second file holds.',
                },
                asks: {
                  2: '取れる駒は二枚あります。取った後に、空いた場所へ歩を打たれないほうを選んでください。',
                },
                asksEn: {
                  2: 'Two pieces can take. Choose the capture that leaves no hole for a pawn drop.',
                },
                comment:
                  '右側は守れましたが、後手の飛車は２筋に残り、形勢は互角です。落ち着いて受けたいならこの形、飛車を追い返したいなら本線の▲２二角成を選びます。',
                commentEn:
                  'The right side holds, but Gote’s rook stays on the second file and the game is even. Choose this if you like a calm defense, or ▲2二角成 in the main line if you want to drive the rook away.',
              },
              {
                kind: 'deviation',
                moves: '2h2g 2e2g+ P*2h 2g2e',
                punishNote: '▲同歩と取ると、△同飛成と飛車が成って入ってきます。ぶつけられた歩の後ろに飛車がいる時は、反射的に取りません。',
                punishNoteEn:
                  'If ▲同歩 takes, △同飛成 brings the rook in as a dragon. When a rook stands behind the pawn that touches yours, do not take by reflex.',
                notes: {
                  1: '△同飛成。歩の後ろにいた飛車が、龍（成った飛車）になって入ってきました。２九の桂も狙われています。',
                  2: '▲２八歩。桂を守って龍を追い返しますが、持ち歩をまた一枚使いました。',
                  3: '△２五龍。引いても龍は龍のままです。飛車より強い駒が、盤の真ん中で働き続けます。',
                },
                notesEn: {
                  1: '△同飛成. The rook behind the pawn comes in as a dragon, a promoted rook, and aims at the knight on 2i.',
                  2: '▲2八歩 saves the knight and drives the dragon back, but costs another pawn from hand.',
                  3: '△2五龍 retreats, but it stays a dragon. A piece stronger than a rook now works in the middle of the board.',
                },
                comment: '歩を一枚取る間に、後手は龍を作りました。歩に当てられたら、取った後にどの駒が前へ出てくるかを見てください。',
                commentEn: 'Sente took one pawn and Gote made a dragon. When a pawn touches yours, look at which piece comes forward after you take.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '2b4d 8h4d 4c4d',
            notes: {
              0: '△４四角。先手の角に、自分の角をぶつけてきました。後ろの４三の歩が支えています。',
              1: '▲同角。飛車でも取れますが、歩で取り返されると飛車を失います。角で取れば、角どうしの交換で済みます。',
              2: '△同歩。４四へ出た歩には、守りがいません。でも、先手の角がいた８筋も空いています。',
            },
            notesEn: {
              0: '△4四角 pushes Gote’s bishop into Sente’s, with the pawn on 4c behind it.',
              1: '▲同角. The rook could take too, but the pawn would then win a rook. With the bishop it is an even trade.',
              2: '△同歩. Nothing protects the pawn on 4d. But the eighth file, where Sente’s bishop stood, is open as well.',
            },
            asks: {
              1: '飛び出してきた角は、二枚の駒で取れます。歩で取り返された時に、損をしないのはどちらですか？',
            },
            asksEn: {
              1: 'Two of your pieces can take this bishop. Which one does not cost you anything when the pawn takes back?',
            },
            branches: [
              {
                kind: 'main',
                moves: '7i8h 8e2e P*2h 3a4b 3d4d',
                notes: {
                  0: '▲８八銀。守りのない歩には手を出さず、８筋を先に閉じます。これで８九の桂は取られません。',
                  1: '△２五飛。閉じた８筋をあきらめ、反対側の２筋へ回ってきました。',
                  2: '▲２八歩。こちらも歩で閉じます。両側の入口がふさがりました。',
                  3: '△４二銀。後手は玉のまわりを固めました。',
                  4: '▲４四飛。入口を二つとも閉じてから、歩を取ります。歩は逃げていませんでした。',
                },
                notesEn: {
                  0: '▲8八銀 leaves the loose pawn alone and closes the eighth file first, so the knight on 8i cannot be taken.',
                  1: '△2五飛 gives up on the closed eighth file and swings to the second.',
                  2: '▲2八歩 closes this side as well. Both entrances are shut.',
                  3: '△4二銀 firms up the area around Gote’s king.',
                  4: '▲4四飛 takes the pawn once both doors are closed. The pawn had not gone anywhere.',
                },
                asks: {
                  0: '守りのない歩が目の前にいます。でも、後手の飛車は何を狙っていますか？先にその道を閉じてください。',
                  2: '今度は反対側へ回ってきました。同じように、銀が支える場所で入口をふさいでください。',
                  4: '左右とも入口が閉じました。待たせておいた獲物を取ってください。',
                },
                asksEn: {
                  0: 'A pawn stands there with no protection. But what is Gote’s rook aiming at? Close that road first.',
                  2: 'Now the rook has swung to the other side. Shut the entrance there too, on a square a silver supports.',
                  4: 'Both entrances are closed. Collect the prize that has been waiting for you.',
                },
                comment: '歩を二枚得し、どちらの入口も閉じています。次は▲７七桂と、左側で眠っている桂を使います。',
                commentEn: 'Sente is two pawns ahead and both entrances are closed. Next, bring in the sleeping knight on the left with ▲7七桂.',
              },
              {
                kind: 'deviation',
                moves: '3d4d 8e8i+',
                punishNote: 'すぐに▲４四飛と歩を取ると、△８九飛成と桂を取られて龍を作られます。角がいなくなった８筋を、先に▲８八銀と閉じます。',
                punishNoteEn:
                  'If ▲4四飛 grabs the pawn at once, △8九飛成 takes the knight and makes a dragon. Close the file the bishop left with ▲8八銀 first.',
                notes: {
                  1: '△８九飛成。歩一枚の代わりに桂を取られ、玉のそばに龍（成った飛車）ができました。',
                },
                notesEn: {
                  1: '△8九飛成. For one pawn Sente lost a knight, and a dragon, a promoted rook, stands beside the king.',
                },
                comment: '守りのない歩は、後でも取れます。取る前に、相手の飛車が次にどこへ入れるかを見てください。',
                commentEn: 'A loose pawn can be taken later. Before you grab it, look at where their rook can enter next.',
              },
            ],
          },
        ],
      },
      {
        kind: 'alt',
        moves: '3d2d',
        notes: {
          0: '▲２四飛。玉より先に、飛車を２筋へ戻します。後手の飛車は２五へ回れなくなり、右側が薄くなりません。',
        },
        notesEn: {
          0: '▲2四飛 brings the rook back to the second file before the king moves. Gote’s rook can no longer swing to 2e, so the right side does not get thin.',
        },
        branches: [
          {
            kind: 'main',
            moves: '4a3b 2d2h 7a7b 5i6h',
            notes: {
              0: '△３二金。２筋から成り込まれないように、２二の角と２三を守りました。',
              1: '▲２八飛。歩を一枚得したまま、飛車を元の場所へ帰します。飛車が自分で２筋を守るので、歩を打つ必要がありません。',
              2: '△７二銀。後手も陣地を整えます。',
              3: '▲６八玉。飛車が右側を見張っているので、安心して玉を左へ寄せられます。',
            },
            notesEn: {
              0: '△3二金 guards the bishop on 2b and the square 2c, so the rook cannot promote there.',
              1: '▲2八飛 goes home with the extra pawn. The rook itself guards the second file, so no pawn has to be dropped there.',
              2: '△7二銀 tidies up Gote’s camp.',
              3: '▲6八玉. The rook now watches the right side, so the king can move left without worry.',
            },
            asks: {
              1: '後手は守りを固めました。取った歩を持ったまま、前へ出た駒を安全な場所へ帰してください。',
              3: '右側は、もう強い駒が見張っています。いちばん大事な駒を、左の守りの駒のすぐ横へ寄せてください。',
            },
            asksEn: {
              1: 'Gote has strengthened the defense. Keep the pawn you won and bring your advanced piece back to safety.',
              3: 'A strong piece already watches your right side. Now bring your most important piece right beside the defender on your left.',
            },
            comment:
              '同じ▲６八玉でも、飛車が２八にいれば右側は手薄になりません。歩を一枚得した先手が、少し指しやすい形です。次は▲３八銀と、右の銀も使い始めます。',
            commentEn:
              'It is the same ▲6八玉, but with the rook on 2h the right side is no longer thin. Sente is a pawn ahead and slightly better. Next, bring in the right silver with ▲3八銀.',
          },
          {
            kind: 'alt',
            slip: true,
            moves: 'P*2c 2d2c+ 2b8h+ 7i8h',
            notes: {
              0: '△２三歩。飛車の前に歩を打って、止めにきました。でも、この歩を守る駒がいません。',
              1: '▲同飛成。歩を取って、龍（成った飛車）ができました。すぐ前の２二の角にも当たっています。',
              2: '△８八角成。取られそうな角を、先に交換しました。',
              3: '▲同銀。角を取り返します。先手の龍だけが、相手の陣地の中で働いています。',
            },
            notesEn: {
              0: '△2三歩 drops a pawn in front of the rook to stop it. But nothing protects this pawn.',
              1: '▲同飛成 takes the pawn and makes a dragon, a promoted rook. It also attacks the bishop right in front of it on 2b.',
              2: '△8八角成 trades off the bishop that was about to be lost.',
              3: '▲同銀 takes back. Only Sente has a dragon, and it works inside Gote’s camp.',
            },
            asks: {
              1: '歩で止められたように見えます。その歩を守っている駒がいるか、確かめてください。',
              3: '角を取られました。守りの要を動かさずに取り返してください。',
            },
            asksEn: {
              1: 'It looks as if a pawn has stopped you. Check whether anything protects that pawn.',
              3: 'Your bishop was taken. Take back without moving your key defender.',
            },
            comment: '歩を一枚打たれただけで、先手に龍ができました。次は▲６八玉と玉を寄せ、龍で２一の桂を狙います。',
            commentEn: 'One careless pawn drop gave Sente a dragon. Next, tuck the king away with ▲6八玉 and aim the dragon at the knight on 2a.',
          },
        ],
      },
    ],
  },
}
