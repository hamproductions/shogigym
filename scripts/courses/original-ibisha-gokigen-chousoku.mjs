export default {
  id: 'ibisha-vs-gokigen--chousoku',
  title: '超速の二枚銀：角を誘い出して真ん中の歩を取る',
  titleEn: 'Super-fast Two Silvers: Lure the Bishop, Win the Center Pawn',
  myStrategy: 'ibisha',
  opponentStrategy: 'nakabisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    'ゴキゲン中飛車に対する超速３七銀と２枚銀の標準的な配置から独立して構成。新ペタショック定跡（MIT）で候補手を参照し、説明はこのアプリのために書き下ろし。',
  goalFormation:
    '玉は７八、金は５八で守り、銀は６六に戻って角の道を止めている。５五の取り合いで飛車を手に入れ、相手の中央の歩もなくなった。相手の角は３三へ引いている。',
  goalLabel: '角を誘い出し、５五の取り合いに勝つ',
  ideas: [
    {
      ja: '狙うマスの守りが多くて破れないときは、離れた筋の歩を差し出し、守りの角を誘い出します。守りが一枚減れば、さっきまで損だった取り合いが得に変わります。',
      en: 'When a square has too many defenders, offer a pawn on another file and lure the defending bishop away. With one defender gone, the exchange that was losing a move ago can work.',
    },
    {
      ja: '角の前に立つ銀は、動いた瞬間に後ろの角の道を開けます。攻めの枚数にはその角も入れます。相手の銀の後ろに角がいるときも、同じように守りに入れて数えます。',
      en: 'A silver standing in front of a bishop opens the line as soon as it moves, so count that hidden bishop as an attacker. Do the same for them: a bishop behind their silver is a hidden defender.',
    },
    {
      ja: '相手が飛車を平気で取れる場所へ出してきたら、あなたの角をそこへ呼ぶのが狙いです。飛車を守っている駒を探し、取り返されたあと、次に何が狙われるかまで見ます。',
      en: 'When they calmly put a rook where you can take it, they want your bishop on that square. Find the piece that guards the rook, then see what it will attack after it recaptures.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks3g2/pppp1pbpp/6p2/9/2PS2P2/PP1PPP2P/2K1G2R1/LN1G3NL w RSPbsp 1',
  rootComment:
    '相手は角の道を開けたまま飛車を真ん中へ動かす「ゴキゲン中飛車」です。先手は二枚の銀を４六と６六へ急いで出し、５五の歩を左右から攻めます。すぐに取ると、飛車と角に取り返されて失敗します。先に相手の角を別の場所へ誘い出してから取るのが、この作戦のこつです。',
  rootCommentEn:
    'Gote moves the rook to the center while keeping the bishop’s diagonal open, a strategy called Gokigen Central Rook. Sente rushes two silvers to 4f and 6f and attacks the pawn on 5e from both sides. Taking at once fails, because rook and bishop both recapture. The trick is to lure the bishop away first and take afterwards.',
  line: {
    moves: '2g2f 3c3d 7g7f 5c5d 2f2e',
    notes: {
      0: '▲２六歩。飛車の前の歩を進めます。後でこの筋の歩が、相手の角を誘い出すえさになります。',
      2: '▲７六歩。角の道を開けます。中央の５五まで、まっすぐ利く大事な線です。',
      3: '△５四歩で中央の歩を伸ばします。角道を開けたまま中飛車にする構想です。',
      4: '▲２五歩。次に▲２四歩を見せて、相手の角を３三に上がらせます。',
    },
    notesEn: {
      0: '▲2六歩 pushes the pawn in front of the rook. Later a pawn on this file will be the bait for Gote’s bishop.',
      2: '▲7六歩 opens the bishop’s diagonal, which leads straight to 5e in the center.',
      3: '△5四歩 advances in the center, planning Central Rook with the bishop’s diagonal still open.',
      4: '▲2五歩 threatens ▲2四歩 and makes Gote bring the bishop to 3c.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8b5b 3i4h 5d5e 3g3f 2b3c 4h3g 3a4b 3g4f 4b5c 5i6h 5c4d',
        notes: {
          0: '△５二飛で中飛車になりました。５筋の歩を飛車が後ろから支えます。',
          1: '▲４八銀で右の銀を起こします。中央の歩が伸びてきたときに攻める駒になります。',
          2: '△５五歩で中央の拠点を作り、角道も自分で止めました。この歩が先手の攻める目標です。',
          3: '▲３六歩で３七を空けます。銀が３七から４六へ、最短で進むための準備です。玉を囲うより先に銀を急ぐのが超速です。',
          4: '△３三角で２四を守り、飛車先の歩交換を防ぎました。',
          5: '▲３七銀で、次に中央の歩を狙える位置へ出ます。',
          7: '▲４六銀で５五の歩に当てます。８八の角も５五に利いているので、後手はすぐに守る必要があります。',
          8: '△５三銀は４四へ出て５五を守るための一手です。',
          9: '▲６八玉で飛車のいる右側から離れます。中央の正面にいる玉は、５筋が開くと危険です。',
          10: '△４四銀で５五を守り、先手の右銀と向かい合いました。攻めにはもう一枚の駒が必要です。',
        },
        notesEn: {
          0: '△5二飛 is Central Rook. The rook supports the fifth-file pawn from behind.',
          1: '▲4八銀 activates the right silver, which will attack the central pawn if it advances.',
          2: '△5五歩 gains space and blocks the bishops’ diagonal. This pawn is Sente’s target.',
          3: '▲3六歩 vacates 3g so the silver can reach 4f as fast as possible. Hurrying the silver before castling is the point of this plan.',
          4: '△3三角 guards 2d against a trade on the rook’s file.',
          5: '▲3七銀 is one step from attacking the central pawn.',
          7: '▲4六銀 attacks the pawn on 5e. The bishop on 8h also bears on it, so Gote must defend at once.',
          8: '△5三銀 is heading for 4d to defend 5e.',
          9: '▲6八玉 steps away from the center, where the king would be exposed if the fifth file opened.',
          10: '△4四銀 defends 5e and faces Sente’s right silver. Sente needs another attacker.',
        },
        asks: {
          3: '後手は中央に歩を伸ばしました。右の銀が少ない手数でその歩に迫れる道を開けてください。',
          7: '後手の銀が中央の守りに来る前に、５五の歩へ直接利く位置を取ってください。',
          9: '後手の守りが間に合い、すぐに歩は取れません。戦いが中央で起こる前に、玉を動かし始めてください。',
        },
        asksEn: {
          3: 'Gote has pushed a pawn into the center. Open the shortest route for your right silver to approach it.',
          7: 'Take up a post that attacks 5e directly before Gote’s silver arrives to defend.',
          9: 'Gote’s defense arrives in time, so the pawn cannot be taken yet. Start moving your king before the center opens.',
        },
        branches: [
          {
            kind: 'main',
            moves: '6h7h 5a6b 7i6h 6b7b 6h7g 7b8b 7g6f',
            notes: {
              0: '▲７八玉で玉の位置を決め、空いた６八を左銀が通れるようにします。',
              2: '▲６八銀で二枚目の銀を動かします。右銀だけでは破れない５五に、応援を送ります。',
              4: '▲７七銀と進みます。角道は一時的に止まりますが、次に６六へ出るための通り道です。',
              6: '▲６六銀で二枚の銀が５五に当たりました。銀が５五へ動けば角道が開くので、角も隠れた攻め駒です。',
            },
            notesEn: {
              0: '▲7八玉 settles the king and frees 6h for the left silver.',
              2: '▲6八銀 starts the second silver as reinforcement against 5e.',
              4: '▲7七銀 blocks the bishop for a moment on its way to 6f.',
              6: '▲6六銀 puts both silvers on 5e. When this silver captures, the bishop behind it joins in too.',
            },
            asks: {
              6: '右の銀と左右から挟むように、もう一枚の銀を５五の歩に当ててください。',
            },
            asksEn: {
              6: 'Bring the other silver to bear on 5e as well, so the pawn is attacked from both sides.',
            },
            branches: [
              {
                kind: 'main',
                moves: '7a7b 4i5h',
                notes: {
                  0: '△７二銀で後手は美濃囲いの形になり、中央の戦いに備えました。',
                  1: '▲５八金で５筋と玉の横を守ります。銀を交換したあと、飛車に中央を突破されにくくなります。',
                },
                notesEn: {
                  0: '△7二銀 completes Gote’s Mino-style shape before the central fight.',
                  1: '▲5八金 guards the fifth file and the king’s side, making a breakthrough by Gote’s rook harder after silvers are traded.',
                },
                asks: {
                  1: '銀は二枚とも前へ出ました。中央が開く前に、手薄になった玉の横へ守りを寄せてください。',
                },
                asksEn: {
                  1: 'Both silvers have gone forward. Before the center opens, bring a defender toward the thin area beside your king.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '4a3b',
                    notes: {
                      0: '△３二金で２三を守り、角が動いたあとの２筋にも備えました。',
                    },
                    notesEn: {
                      0: '△3二金 guards 2c in case the bishop leaves.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '2e2d 3c2d 6f5e 4d5e 8h5e 5b5e 4f5e 2d3c 5e6f',
                        notes: {
                          0: '▲２四歩は、３三の角を動かすための誘いです。５五の取り合いに角が参加できなくなれば、攻めが成立しやすくなります。',
                          1: '△同角と取ると、角は４六の銀に当たりますが、３三から５五への斜めの線を離れました。',
                          2: '▲５五銀で歩を取ります。５五に利く後手の駒は銀と飛車だけになり、先手は銀と角で取り返せます。',
                          3: '△同銀と取り、その銀は４六の銀にも当たっています。',
                          4: '▲同角と取り、１一の香にも当てます。４六の銀が角を支えているので、飛車で取られても取り返せます。',
                          5: '△同飛と角を取りました。飛車が、銀の目の前に出てきています。',
                          6: '▲同銀で飛車を取りました。角を誘い出しておいたので、もう取り返す駒がいません。',
                          7: '△３三角と戻り、５五の銀に当てました。',
                          8: '▲６六銀と引いて、銀を助けながら角の長い道もふさぎます。',
                        },
                        notesEn: {
                          0: '▲2四歩 invites the bishop on 3c to move. If it can no longer recapture on 5e, Sente’s attack has a better chance.',
                          1: '△同角 attacks the silver on 4f but leaves the diagonal from 3c to 5e.',
                          2: '▲5五銀 takes the pawn. Gote now has only silver and rook covering 5e, while Sente’s silver and bishop can recapture.',
                          3: '△同銀 recaptures and attacks Sente’s silver on 4f.',
                          4: '▲同角 also attacks the lance on 1a. The silver on 4f supports the bishop if the rook captures.',
                          5: '△同飛 takes the bishop, but the rook now stands right in front of Sente’s silver.',
                          6: '▲同銀 takes the rook. With the bishop lured away, nothing can recapture.',
                          7: '△3三角 goes back and attacks the silver on 5e.',
                          8: '▲6六銀 saves the silver and closes the bishop’s long diagonal too.',
                        },
                        asks: {
                          0: '５五は、飛車と角に守られています。攻める前に、守りを一枚減らす方法はありませんか？',
                          2: '後手の角が持ち場を離れました。取り返しの枚数が減った場所へ、動くと自分の角の道も開く駒を進めてください。',
                          4: '取り返せる駒は銀と角の二枚です。隅の香まで利きを伸ばし、銀を支えに残せるのはどちらですか？',
                          6: '最後まで残しておいた駒の出番です。角を取った駒に届くのはどれですか？',
                          8: '銀が角に狙われました。その角の線を、同時に止められる場所へ引いてください。',
                        },
                        asksEn: {
                          0: 'Rook and bishop both guard 5e. Is there a way to remove one of them before you attack?',
                          2: 'Gote’s bishop has left its post. Start the fight where Gote now has one fewer recapture, with the piece whose move also opens your own bishop’s line.',
                          4: 'Silver and bishop can both recapture. Which one gains a line to the corner lance and keeps the other as support?',
                          6: 'Now for the piece you kept in reserve. Which one reaches the piece that took your bishop?',
                          8: 'The bishop attacks your silver. Step back to a square that also shuts the bishop’s line.',
                        },
                        comment:
                          '角を渡して飛車を取り、５五の歩もなくしました。相手の守りを一枚はがしただけで、取り合いの結果が変わりました。次は飛車を４一あたりに打って攻めます。',
                        commentEn:
                          'Sente traded a bishop for a rook and removed the pawn on 5e. Luring away a single defender changed the whole exchange. Next, drop the rook deep in Gote’s camp, for example on 4a.',
                      },
                      {
                        kind: 'deviation',
                        moves: '6f5e 4d5e 4f5e',
                        notes: {
                          0: '▲５五銀。角を誘い出す準備をとばして、すぐに取りました。',
                          1: '△同銀と取り、３三の角の道も通りました。',
                          2: '▲同銀と取り返します。',
                        },
                        notesEn: {
                          0: '▲5五銀 skips the bait and captures at once.',
                          1: '△同銀 captures and opens the line of the bishop on 3c.',
                          2: '▲同銀 recaptures.',
                        },
                        punishNote: '３三の角が残っている間は、５五の取り合いに相手の飛車と角が両方参加します。数で負けて、銀を余計に失います。',
                        punishNoteEn:
                          'While the bishop is still on 3c, both Gote’s rook and bishop join the captures on 5e. Sente is outnumbered and loses an extra silver.',
                        branches: [
                          {
                            kind: 'main',
                            moves: '3c5e 8h5e 5b5e',
                            notes: {
                              0: '△同角で二枚目の銀を取られ、２八の飛車にも当たっています。',
                              1: '▲同角と取り返しても、後ろに５二の飛車が控えています。',
                              2: '△同飛で交換が終わりました。先手は銀を一枚余計に失っています。',
                            },
                            notesEn: {
                              0: '△同角 takes the second silver and attacks the rook on 2h.',
                              1: '▲同角 recaptures, but the rook on 5b is waiting behind.',
                              2: '△同飛 ends the exchange. Sente has lost one silver too many.',
                            },
                            comment: '相手の守りは銀、角、飛車の三枚でした。先に▲２四歩で角を誘い出していれば、同じ取り合いに勝てました。',
                            commentEn:
                              'Gote had three defenders: silver, bishop and rook. If ▲2四歩 had lured the bishop away first, Sente would have won the same exchange.',
                          },
                          {
                            kind: 'alt',
                            slip: [1],
                            moves: '5b5e 8h5e 3c5e',
                            notes: {
                              0: '△同飛。飛車が、先手の角の目の前に出てきました。３三の角がこの飛車を守っています。',
                              1: '▲同角と飛車に飛びつくと、３三の角が５五へ出てきます。８八に角を残せば、９九の香への道はまだふさがっています。',
                              2: '△同角。取り返した角が、そのまま２八の飛車と９九の香に当たっています。',
                            },
                            notesEn: {
                              0: '△同飛. The rook walks into the line of Sente’s bishop, but the bishop on 3c protects it.',
                              1: '▲同角 grabs the rook and invites the bishop on 3c to come to 5e. Leaving your bishop on 8h would keep the diagonal to your lance closed.',
                              2: '△同角. The recapturing bishop also attacks the rook on 2h and the lance on 9i.',
                            },
                            comment:
                              '飛車と銀と歩を取った代わりに、角と銀二枚を渡しました。今度は飛車と香が両方狙われています。大きな駒をただで取れそうな時は、誰が守っているかを先に見ます。',
                            commentEn:
                              'Sente got a rook, a silver and a pawn for a bishop and two silvers. Now the rook and lance are both under attack. Before you take a rook, check where the defending piece will land.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    moves: '5e5f 5g5f 5b5f P*5e',
                    notes: {
                      0: '△５六歩。攻められる前に、中央から仕掛けてきました。',
                      1: '▲同歩と取ります。５五にいた歩がいなくなり、中央が開きました。',
                      2: '△同飛と前へ出てきました。左右を先手の銀にはさまれています。',
                      3: '▲５五歩と打って、飛車の帰り道をふさぎました。',
                    },
                    notesEn: {
                      0: '△5六歩 opens the center before Sente can attack it.',
                      1: '▲同歩 captures. The pawn that held 5e is gone and the center is open.',
                      2: '△同飛 comes forward, between Sente’s two silvers.',
                      3: '▲5五歩 is dropped behind the rook and cuts off its way home.',
                    },
                    asks: {
                      1: '相手から歩をぶつけてきました。取ると相手の飛車が出てきますが、そのあと何ができますか？',
                      3: '相手の飛車が深く入ってきました。戻れなくするには、どこに歩を打ちますか？',
                    },
                    asksEn: {
                      1: 'Gote starts the fight. If you take, the rook comes out. What can you do after that?',
                      3: 'The rook has come in deep. Where does a pawn stop it from going back?',
                    },
                    comment: '相手の飛車は帰り道がなくなりました。次は▲５七金と当てて、飛車を捕まえに行きます。',
                    commentEn: 'Gote’s rook has no way home. Next, attack it with ▲5七金 and try to trap it.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '4d3e 3f3e 3d3e S*3d 3c5a 3d4c+',
                notes: {
                  0: '△３五銀とぶつけてきました。でもそこには、先手の歩と銀が利いています。',
                  1: '▲同歩で銀を得しました。一番安い駒で取るので、４六の銀は攻めに残ります。',
                  2: '△同歩と取り返し、３四が空きました。',
                  3: '▲３四銀と打って、３三の角に当てます。',
                  4: '△５一角と逃げました。',
                  5: '▲４三銀成。５二の飛車に当たり、相手の陣地に攻めの足場ができました。',
                },
                notesEn: {
                  0: '△3五銀 pushes forward, but Sente’s pawn and silver both cover that square.',
                  1: '▲同歩 wins a silver. Taking with the cheapest piece leaves the silver on 4f in place.',
                  2: '△同歩 recaptures and leaves 3d empty.',
                  3: '▲3四銀 is dropped to attack the bishop on 3c.',
                  4: '△5一角 runs away.',
                  5: '▲4三銀成 attacks the rook on 5b and sets up a base inside Gote’s camp.',
                },
                asks: {
                  1: '歩でも銀でも取れます。攻めの形が崩れないのはどちらですか？',
                  3: '取ったばかりの銀があります。相手の歩がいなくなった場所を使って、角を攻めてください。',
                  5: '相手の角が下がりました。進みながら成って、次の大きな駒に当ててください。',
                },
                asksEn: {
                  1: 'A pawn or a silver can take. Which one keeps your attacking shape?',
                  3: 'You have a fresh silver in hand. Use the square Gote’s pawn left to attack the bishop.',
                  5: 'The bishop has gone back. Move in, promote and attack the next big piece.',
                },
                comment: '銀を一枚得したうえに、成った銀が飛車を追い回します。５五の歩を守る銀もいなくなったので、次は▲５五銀と中央も破れます。',
                commentEn:
                  'Sente is a silver ahead, and the promoted silver chases the rook. The silver that guarded 5e is gone, so ▲5五銀 can break the center next.',
              },
            ],
          },
          {
            kind: 'deviation',
            slip: [2],
            moves: '4f5e 4d5e 8h5e 3c5e',
            notes: {
              0: '▲５五銀。応援が来る前に、一枚で取りに行きました。',
              1: '△同銀と取られます。',
              2: '▲同角と銀を取り返すと、８八が空きます。３三の角に取り返されると、９九の香にも当たります。',
              3: '△同角で角も取られました。２八の飛車と９九の香が、両方狙われています。',
            },
            notesEn: {
              0: '▲5五銀 captures alone, before help has arrived.',
              1: '△同銀 captures.',
              2: '▲同角 takes the silver but leaves 8h empty. If the bishop on 3c takes back, it will also attack the lance on 9i.',
              3: '△同角 takes the bishop too. The rook on 2h and the lance on 9i are both under attack.',
            },
            punishNote: '５五は銀、角、飛車の三枚に守られています。攻める駒が銀と角だけでは足りず、銀と角を続けて取られます。',
            punishNoteEn: 'Silver, bishop and rook all guard 5e. A silver and a bishop are not enough attackers, and Sente loses both.',
            comment: '攻めは二枚、守りは三枚でした。取り合いを始める前に、そのマスに届く駒を両方とも数えます。足りなければ、もう一枚の銀を待ちます。',
            commentEn:
              'It was two attackers against three defenders. Before starting an exchange, count both sides’ pieces that reach the square. If you are short, wait for the second silver.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '2b8h+ 7i8h 8b2b B*5c 3a4b 5c8f+',
        notes: {
          0: '△８八角成と、いきなり角を交換してきました。',
          1: '▲同銀と取り返します。角は両方の持ち駒になりました。',
          2: '△２二飛と、飛車を２筋へ回して守りました。',
          3: '▲５三角。相手が中央の歩を突いたので、このマスに穴ができています。８六と２六の両方へ成って戻れます。',
          4: '△４二銀と角に当てました。',
          5: '▲８六角成。安全な場所へ戻りながら、馬（成った角）ができました。',
        },
        notesEn: {
          0: '△8八角成 trades bishops right away.',
          1: '▲同銀 recaptures. Both sides now hold a bishop.',
          2: '△2二飛 brings the rook across to defend the second file.',
          3: '▲5三角. Gote’s central pawn push left a hole here. From 5c the bishop can promote by going back to either 8f or 2f.',
          4: '△4二銀 attacks the bishop.',
          5: '▲8六角成 returns to safety and becomes a horse, a promoted bishop.',
        },
        asks: {
          1: '角を取られました。飛車の持ち場を変えずに取り返してください。',
          3: '相手は中央の歩を突いています。その後ろに、持っている角を打てる穴はありませんか？',
          5: '角が狙われました。相手の陣地から出る時も成れます。飛車のいない側へ、できるだけ遠くまで引いてください。',
        },
        asksEn: {
          1: 'Your bishop was taken. Recapture without giving up your rook’s post.',
          3: 'Gote pushed the central pawn. Is there a hole behind it for the bishop in your hand?',
          5: 'Your bishop is attacked. A piece can also promote when it leaves the enemy camp. Go back as far as you can on the side away from your rook.',
        },
        comment: '馬は守りにも攻めにも強い駒です。相手の角はまだ持ち駒なので、次は打ち込まれる隙を作らないように玉を囲います。',
        commentEn: 'A horse is strong in defense and attack. Gote still has a bishop in hand, so next castle carefully and leave no holes for it.',
      },
    ],
  },
}
