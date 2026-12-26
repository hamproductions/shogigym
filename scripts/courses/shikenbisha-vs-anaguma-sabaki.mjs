export default {
  id: 'shikenbisha-vs-anaguma--sabaki',
  title: '四間飛車対穴熊：６筋から飛車と角を働かせる',
  titleEn: 'Fourth File Rook vs Anaguma: Open the Sixth File for Rook and Bishop',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha-anaguma',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '四間飛車と居飛車穴熊の基本形をもとに、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。６筋の交換と角交換の順序はエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は６八飛で６筋の歩を交換し、６五から飛車を６八へ引いた。６六の歩が前進して角道が開く。後手は１一玉・１二香・３二金の穴熊を築き、２二銀で角を取り返して３三へ出る。双方が角を持つため、飛車の位置と打ち込みのマスを改めて確認する。',
  goalLabel: '６筋の歩を交換し、角を持って飛車を引く',
  ideas: [
    {
      ja: '前に出た飛車が歩と角の交換を済ませたら、狙われる前に自陣へ引きます。歩のいない筋なら、離れていても敵陣まで利きが届きます。',
      en: 'When your advanced rook has done its job and the pawns and bishops are traded, bring it home before it is attacked. On a file with no pawns it still reaches their camp from a distance.',
    },
    {
      ja: '角を持ったら、すぐに打たず、相手の飛車か銀が前へ出るのを待ちます。前に出た駒は支えが薄く、当てながら守る一打や、逃げた後に成り込める一打が見つかりやすくなります。',
      en: 'When you have a bishop in hand, wait for their rook or silver to come forward before dropping it. Pieces that step out have less support, so one drop can attack them and also defend you, or promote once they move away.',
    },
    {
      ja: '穴熊の銀が角を取り返して前へ出たら、次にどちらへ動くかを見ます。元の場所へ戻れば守り、さらに中央へ出れば攻めの合図で、そのとき玉の守りは一枚減っています。',
      en: 'When an Anaguma silver recaptures and leaves the king, watch where it goes next. Back means defense; further toward the center means attack, and then the king has one guard fewer.',
    },
  ],
  goalSfen: 'ln1g3nk/1rs3g1l/p1p1ppspp/6p2/1p7/P1P6/1P2PPPPP/2SRG1SK1/LNG4NL w BPbp 1',
  rootComment:
    '穴熊に対して、６筋の歩をぶつけて飛車と角を軽く動かす「さばき」を学びます。穴熊の守り駒を直接はがすより先に、眠っている大駒を交換や前進で働かせるのが目的です。飛車が前に出たら角の打ち込みを警戒し、８筋で反撃されたときに角をどこへ打てるかも考えておきます。',
  rootCommentEn:
    'Learn sabaki against the Anaguma: a pawn break on the sixth file that frees Sente’s rook and bishop. The aim is to activate the idle big pieces through exchanges and advances before trying to strip the castle’s defenders. Once the rook comes forward, watch for bishop drops, and know where Sente’s own bishop belongs if Gote counterattacks on the eighth file.',
  line: {
    moves: '7g7f 3c3d 6g6f 8c8d 7i7h 8d8e',
    notes: {
      0: '▲７六歩で角の道を開けます。この角が、後で穴熊の守り駒を引き出す働きをします。',
      2: '▲６六歩で角交換を避け、囲いを作る時間を得ます。',
      4: '▲７八銀で７七を支えます。角を交換されたとき、銀で取り返せます。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s line. Later this bishop will draw a defender out of the Anaguma.',
      2: '▲6六歩 avoids a bishop trade and gains time for the castle.',
      4: '▲7八銀 supports 7g, so the silver can recapture if the bishops are traded there.',
    },
    branches: [
      {
        moves: '8h7g',
        notes: {
          0: '▲７七角で８六に利かせます。△８六歩▲同歩△同飛なら、角で飛車を取れます。',
        },
        notesEn: {
          0: '▲7七角 covers 8f. After △8六歩 ▲同歩 △同飛 the bishop could take the rook.',
        },
        asks: {
          0: '後手は８筋で歩を交換しようとしています。その場所を守りながら、後で交換にも使える手はどれですか？',
        },
        asksEn: {
          0: 'Gote wants to trade pawns on the eighth file. Which move guards that square and prepares an exchange for later?',
        },
        branches: [
          {
            slip: [16],
            moves: '2b3c 2h6h 5a4b 5i4h 4b3b 4h3h 3b2b 3h2h 1a1b 4i5h 2b1a 3i3h 3a2b 6i7i 4a3b 9g9f 6c6d 6f6e',
            notes: {
              1: '▲６八飛。６筋の歩を突けば、飛車がそのまま前へ働く形です。',
              3: '▲４八玉と、戦いが起きる６筋から玉を遠ざけます。飛車と反対の右側へ囲います。',
              5: '▲３八玉と、もう一つ右へ進みます。美濃囲いは玉が２八に入るので、あと一歩です。',
              7: '▲２八玉。穴熊の完成より先に戦えるよう、こちらは短い手数で囲います。',
              9: '▲５八金で中央を固めます。銀が３八に上がれば、金と銀が横に並んで玉を守ります。',
              10: '△１一玉と隅に入りました。王手のかかりにくい場所ですが、金銀を引き寄せる手数がまだ必要です。',
              11: '▲３八銀で美濃囲いの形になり、飛車を交換しても耐えられる準備ができました。',
              12: '△２二銀で入口をふさぎます。３三の角が交換されたときに取り返す駒でもあります。',
              13: '▲７九金で８八と７八を支えます。８筋から飛車や角に入られにくくなります。',
              15: '▲９六歩で端に余裕を作り、相手の出方を見ます。',
              17: '▲６五歩で開戦です。６六が空いて角が向かい合い、飛車も歩の後ろから押しています。',
            },
            notesEn: {
              1: '▲6八飛 sets the rook behind the sixth-file pawn, ready to act when it advances.',
              3: '▲4八玉 moves the king away from the sixth file, where the fight will start, and toward the right side.',
              5: '▲3八玉 goes one step further. In the Mino castle the king stands on 2h, so one more step remains.',
              7: '▲2八玉 castles in few moves, so that Sente can be ready to fight early.',
              9: '▲5八金 firms up the center. Once the silver reaches 3h, gold and silver guard the king from the side.',
              10: '△1一玉 enters the corner, where checks are hard to give. Gote still needs moves to bring in the golds and silvers.',
              11: '▲3八銀 forms the Mino, preparing the king for a possible rook exchange.',
              12: '△2二銀 closes the entrance and can also recapture if the bishop on 3c is traded.',
              13: '▲7九金 supports 8h and 7h, so a rook or bishop finds it harder to break in on the eighth file.',
              15: '▲9六歩 makes room on the edge and waits for Gote’s plan.',
              17: '▲6五歩 starts the fight. The bishops face each other through 6f, and the rook pushes from behind.',
            },
            asks: {
              11: '後手玉は隅に入りました。こちらも戦いの前に、玉の横を守る手はどれですか？',
              17: '後手が６筋を受けてきました。後ろに控える二枚の大駒を同時に働かせるには、どう戦いを始めますか？',
            },
            asksEn: {
              11: 'Gote’s king is in the corner. Which move guards the side of your own king before the fight?',
              17: 'Gote has answered on the sixth file. How do you start the fight so that both of your big pieces come alive?',
            },
            branches: [
              {
                moves: '6d6e 6h6e',
                notes: {
                  1: '▲同飛で歩を取り返しました。飛車は横で８五の歩に当たり、縦では６一の金をにらみます。',
                },
                notesEn: {
                  1: '▲同飛 regains the pawn. The rook attacks the pawn on 8e along the rank and eyes the gold on 6a down the file.',
                },
                asks: {
                  1: '前への道が開きました。取られた分を取り返しながら、控えていた駒を中央の段へ出すには？',
                },
                asksEn: {
                  1: 'The way forward is open. How do you regain what you lost and bring the waiting piece to the middle rank?',
                },
                branches: [
                  {
                    moves: '7a7b 7g3c+ 2b3c 6e6h',
                    notes: {
                      0: '△７二銀は６一の金を守り、飛車の成り込みに備えた手です。',
                      1: '▲３三角成と交換します。働きの重かった角を、好きな場所に打てる持ち駒に変えました。',
                      2: '△同銀と取り返したので、穴熊の入口をふさいでいた銀が２二から離れました。',
                      3: '▲６八飛と引き、角で両取りをかけられる危険を避けます。６筋に歩がいなくなり、飛車は６一の金まで直接にらんでいます。',
                    },
                    notesEn: {
                      0: '△7二銀 protects the gold on 6a against the rook.',
                      1: '▲3三角成 trades the bishop, turning a clumsy piece into one that can be dropped anywhere.',
                      2: '△同銀 recaptures, and the silver that closed the castle has left 2b.',
                      3: '▲6八飛 retreats before a bishop drop can fork it. With no pawns left on the file, the rook still bears directly on the gold on 6a.',
                    },
                    asks: {
                      1: '大駒どうしが向かい合っています。穴熊の守り駒を一枚前へ引き出すには？',
                      3: '前に出たままの大駒は、打ち込みの的になります。敵陣をにらんだまま落ち着ける場所はどこですか？',
                    },
                    asksEn: {
                      1: 'Two big pieces face each other. How do you draw one of the castle’s defenders forward?',
                      3: 'A big piece left out in front is a target for drops. Where is it safe and still looking into Gote’s camp?',
                    },
                    comment:
                      '６筋の歩と角を交換し、飛車は６八から敵陣をまっすぐ見ています。穴熊の金銀はまだ残っているので、急がず、相手の駒が前に出た瞬間に角を打つか▲６三歩と打って攻めます。',
                    commentEn:
                      'The sixth-file pawns and the bishops are traded, and the rook on 6h looks straight into Gote’s camp. The Anaguma still has its defenders, so wait: when a piece steps forward, hit it with a bishop drop or ▲6三歩打.',
                    branches: [
                      {
                        kind: 'alt',
                        moves: '8e8f 8g8f 8b8f B*9g 8f8b 9g5c+',
                        asks: {
                          3: '後手の大駒が前へ出てきました。前に端の歩を突いて空けておいたマスを使い、当てながら成り込みも狙うには？',
                        },
                        asksEn: {
                          3: 'A big piece has come forward. Use the square your edge pawn opened earlier. What attacks it from there and can promote once it runs away?',
                        },
                        notes: {
                          0: '△８六歩で反撃です。角が７七からいなくなったので、８筋は手薄になっています。',
                          1: '▲同歩で、△８七歩成と成り込まれるのを防ぎます。',
                          2: '△同飛と走り、７六や９六の歩にも横から当てています。',
                          3: '▲９七角打。端の歩を突いておいたので、ここに角を打てます。飛車の後ろには７五、６四、５三と空いた斜めの線が続きます。',
                          4: '△８二飛と自陣へ戻りました。飛車がどいたので、角の道が開いています。',
                          5: '▲５三角成。歩を取って角が強い「馬」になり、後手陣の中央に攻めの拠点ができました。',
                        },
                        notesEn: {
                          0: '△8六歩 counterattacks. With the bishop gone from 7g, the eighth file is thinly defended.',
                          1: '▲同歩 prevents △8七歩成.',
                          2: '△同飛 rushes forward and attacks the pawns on 7f and 9f from the side.',
                          3: '▲9七角打. The edge pawn moved earlier, so this square is free. Behind the rook the diagonal runs through 7e and 6d to 5c.',
                          4: '△8二飛 goes home, and that opens the bishop’s line.',
                          5: '▲5三角成 takes a pawn and becomes a horse, a promoted bishop, giving Sente a base in the middle of Gote’s camp.',
                        },
                        comment:
                          '飛車は取れませんが、逃げた後に馬ができました。▲７七角打も飛車に当たりますが、△８二飛と引かれると続く狙いが乏しくなります。角を打つときは、当てた駒が逃げた後に何が残るかで場所を選びます。',
                        commentEn:
                          'The rook got away, but its escape let Sente make a horse. ▲7七角打 would also attack the rook, yet after △8二飛 there is little to follow up with. Choose the square for a bishop drop by what remains after the attacked piece has moved.',
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '3c4d P*6c',
                        notes: {
                          0: '△４四銀と中央へ出てきました。玉の周りから守り駒が一枚離れました。',
                          1: '▲６三歩と打ちます。後ろに６八の飛車がいるので、△同銀なら▲同飛成と銀を取れます。',
                        },
                        notesEn: {
                          0: '△4四銀 steps to the center and takes a defender away from the king.',
                          1: '▲6三歩 drops a pawn in front of the rook on 6h. If △同銀, the rook takes the silver.',
                        },
                        asks: {
                          1: '飛車が６筋の奥まで利いています。その力を借りて、後手の銀と金を困らせる打ち場所はどこですか？',
                        },
                        asksEn: {
                          1: 'Your rook bears down the whole sixth file. Where can you drop something in its line to trouble Gote’s silver and gold?',
                        },
                        branches: [
                          {
                            moves: '7b8c 6c6b+ 8b6b 6h6b+ 6a6b B*8b',
                            notes: {
                              0: '△８三銀と逃げました。',
                              1: '▲６二歩成と成り捨てます。金と飛車が、ここで取り合いに巻き込まれます。',
                              2: '△同飛と取り、飛車どうしが向かい合いました。',
                              3: '▲同飛成で飛車を交換します。美濃囲いは飛車を持ち合う戦いに強い形です。',
                              4: '△同金と取り、金が玉からさらに離れました。',
                              5: '▲８二角と、飛車がいなくなった場所に打ちます。９一の香を取って馬を作れます。',
                            },
                            notesEn: {
                              0: '△8三銀 runs away.',
                              1: '▲6二歩成 promotes and gives itself up to force a trade.',
                              2: '△同飛 takes, and the rooks now face each other.',
                              3: '▲同飛成 trades rooks. The Mino castle holds up well when both sides have a rook in hand.',
                              4: '△同金 recaptures, and the gold drifts further from its king.',
                              5: '▲8二角 drops where the rook used to be. It will take the lance on 9a and make a horse.',
                            },
                            asks: {
                              5: '後手の飛車がいなくなりました。守りのない左の隅を狙うには、何をどこへ打ちますか？',
                            },
                            asksEn: {
                              5: 'Gote’s rook is gone. What do you drop, and where, to go after the unguarded left corner?',
                            },
                            comment: '飛車を持ち駒にし、次は▲９一角成で香も取れます。後手の守りは散らばり、先手の美濃囲いはそのまま残っています。',
                            commentEn: 'Sente has a rook in hand and ▲9一角成 comes next. Gote’s pieces are scattered while the Mino is untouched.',
                          },
                          {
                            kind: 'alt',
                            slip: true,
                            moves: '7b6c 6h6c+ 6a5a 6c6i',
                            notes: {
                              0: '△同銀と、打った歩を取ってきました。',
                              1: '▲同飛成で銀を取り、龍ができました。６一の金にも当たっています。',
                              2: '△５一金と逃げました。',
                              3: '▲６九龍と自陣まで引きます。銀を得したので、龍を安全な場所で守りにも使えば十分です。',
                            },
                            notesEn: {
                              0: '△同銀 takes the dropped pawn.',
                              1: '▲同飛成 takes the silver and makes a dragon that also attacks the gold on 6a.',
                              2: '△5一金 moves the gold away.',
                              3: '▲6九龍 comes all the way home. Sente is a silver ahead, so the dragon can be safe and help defend.',
                            },
                            asks: {
                              1: '打った歩が取られました。後ろに控えていた駒で、どう取り返しますか？',
                            },
                            asksEn: {
                              1: 'The dropped pawn was taken. How does the piece waiting behind it answer?',
                            },
                            comment: '歩一枚で銀を取り、龍もできました。次は▲１六歩と玉の逃げ道を作り、持ち駒の角と銀で攻める場所を探します。',
                            commentEn:
                              'Sente won a silver for a pawn and made a dragon. Next give the king room with ▲1六歩 and look for a target for the bishop and silver in hand.',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '8e8f',
                    notes: {
                      0: '△８六歩と、８筋で反撃してきました。６一の金を守る手を忘れています。',
                    },
                    notesEn: {
                      0: '△8六歩 counterattacks on the eighth file but forgets the gold on 6a.',
                    },
                    branches: [
                      {
                        moves: '6e6a+ 7a6b 8g8f',
                        notes: {
                          0: '▲６一飛成。金を取りながら敵陣に入り、飛車が強い「龍」に成りました。',
                          1: '△６二銀と、銀を逃げながら龍の縦の道をふさぎました。',
                          2: '▲８六歩と、ここで落ち着いて取ります。金を得したので、守りに一手使っても十分です。',
                        },
                        notesEn: {
                          0: '▲6一飛成 takes the gold, enters the camp and becomes a dragon.',
                          1: '△6二銀 saves the silver and blocks the dragon’s file.',
                          2: '▲8六歩 now takes calmly. Sente is a gold ahead and can afford a defensive move.',
                        },
                        asks: {
                          0: '８筋で歩がぶつかりました。すぐ取り返す前に、前へ出ている自分の大駒が何に当たっているか見てください。',
                        },
                        asksEn: {
                          0: 'Pawns met on the eighth file. Before you answer there, look at what your advanced piece is attacking.',
                        },
                        comment: '金を得して龍もできました。次は角を交換し、龍と持ち駒の金で穴熊の横から攻めます。',
                        commentEn:
                          'Sente has won a gold and made a dragon. Next trade bishops and attack the Anaguma from the side with the dragon and the gold in hand.',
                      },
                      {
                        kind: 'deviation',
                        punishNote:
                          '▲同歩と反射的に取ると、△６二銀で飛車の道をふさがれ、６一の金を取る機会が消えます。相手が突いてきても、もっと大きな得がないか先に見ます。',
                        punishNoteEn:
                          'If ▲同歩 answers by reflex, △6二銀 closes the rook’s file and the chance to take the gold on 6a is gone. When something is attacked, first look for a bigger gain.',
                        moves: '8g8f 7a6b',
                        notes: {
                          1: '△６二銀で６筋がふさがり、金に手が届かなくなりました。',
                        },
                        notesEn: {
                          1: '△6二銀 blocks the sixth file, and the gold is out of reach.',
                        },
                        comment: '形勢はまだ悪くありませんが、金と龍を手に入れる機会を逃しました。',
                        commentEn: 'Sente is not worse, but the chance to win a gold and make a dragon is gone.',
                      },
                    ],
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '8b6b 7g3c+ 3b3c 6e6d 7a7b B*8b',
                notes: {
                  0: '△６二飛と、飛車を６筋に回して守りに来ました。８二が空きます。',
                  1: '▲３三角成と角を交換します。飛車がいなくなった８筋側に、角を打つ場所ができました。',
                  2: '△同金と、玉のそばの金で取り返しました。',
                  3: '▲６四歩と取り込みます。次に▲６三歩成と、歩を金と同じ動きの「と金」にする狙いです。',
                  4: '△７二銀で６三を守りました。',
                  5: '▲８二角と打ちます。９一の香を取りながら、馬を作る狙いです。',
                },
                notesEn: {
                  0: '△6二飛 swings the rook over to defend the sixth file and leaves 8b empty.',
                  1: '▲3三角成 trades bishops. With the rook gone from 8b, there is room for a bishop drop on that side.',
                  2: '△同金 recaptures with a gold from beside the king.',
                  3: '▲6四歩 takes and threatens ▲6三歩成. The pawn would become a tokin, which moves like a gold.',
                  4: '△7二銀 guards 6c.',
                  5: '▲8二角 drops behind Gote’s lines. It aims to take the lance on 9a and become a horse.',
                },
                asks: {
                  1: '後手の飛車が動いて、左側が手薄になりました。打ち込みに使う駒を先に手に入れるにはどうしますか？',
                  5: '後手の飛車が元いた場所の近くは守りがありません。持ち駒をどこへ打ちますか？',
                },
                asksEn: {
                  1: 'Gote’s rook has moved and the left side is thin. How do you first get a piece in hand to drop there?',
                  5: 'The area Gote’s rook left has no guard. Where do you drop the piece in your hand?',
                },
                comment: '次に▲９一角成で香を取り、馬ができます。後手の飛車が６筋の守りに縛られているので、空いた側を攻めるのが得です。',
                commentEn: 'Next ▲9一角成 wins the lance and makes a horse. Gote’s rook is tied to the sixth file, so attack the side it left.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: [2],
            moves: '8e8f 8g8f 8b8f 7g8f 2b6f 8f7g',
            notes: {
              0: '△８六歩と突いてきました。角で守った場所でも、構わず歩を交換するつもりです。',
              1: '▲同歩と取ります。８六には７七の角が利いています。',
              2: '△同飛は、斜めにいる角を見落とした手です。',
              3: '▲同角で飛車を取りました。',
              4: '△６六角と歩を取り、９九の香のほうをにらんできました。',
              5: '▲７七角と引いてぶつけます。角の道をふさぎ、交換になっても飛車の得は残ります。',
            },
            notesEn: {
              0: '△8六歩 strikes anyway, even though the bishop guards that square.',
              1: '▲同歩 takes. The bishop on 7g covers 8f.',
              2: '△同飛 overlooks the bishop on the diagonal.',
              3: '▲同角 wins the rook.',
              4: '△6六角 takes a pawn and looks toward the lance on 9i.',
              5: '▲7七角 comes back and blocks the line. Even if bishops are traded, Sente stays a rook ahead.',
            },
            asks: {
              1: 'ぶつかったマスには、あなたの駒が二枚利いています。飛車が続いて来たときのために、強いほうを残して応じてください。',
              3: '後手の飛車が前へ出てきました。その場所に利いている駒はありませんか？',
              5: '歩を取った駒が、左の隅を狙っています。道をふさぎながら交換を迫る手はどれですか？',
            },
            asksEn: {
              1: 'Two of your pieces cover the square where the pawns met. Answer, and keep the stronger one ready in case the rook follows.',
              3: 'Gote’s rook has come forward. Does one of your pieces cover the square it stands on?',
              5: 'Gote’s last move aims at your left corner. Which move blocks the line and offers a trade?',
            },
            comment: '飛車を一枚得しました。急いで攻めず、角を交換してから持ち駒の飛車を敵陣に打ちます。',
            commentEn: 'Sente is a rook ahead. There is no hurry: trade the bishops, then drop the rook in Gote’s camp.',
          },
        ],
      },
      {
        kind: 'deviation',
        punishNote:
          '▲６八飛を急ぐと、８六へは歩でしか取りに行けません。△８六歩から歩を交換された後、▲８七歩と打つと△７六飛と隣の歩を取られます。先に角を７七へ上げましょう。',
        punishNoteEn:
          '▲6八飛 leaves only the pawn on 8g covering 8f. After △8六歩 and the pawn trade, ▲8七歩 drives the rook sideways to take the pawn on 7f. Bring the bishop to 7g first.',
        slip: [4],
        moves: '2h6h 8e8f 8g8f 8b8f P*8g 8f7f',
        notes: {
          1: '△８六歩とすぐに突かれました。',
          2: '▲同歩。８七の歩で取ると、８六へ出てくる飛車を角で取れません。',
          3: '△同飛で、後手の飛車が安全に出てきました。',
          4: '▲８七歩打。７八の銀が守る場所に打ちましたが、飛車は横へ逃げられます。',
          5: '△７六飛で、隣の歩まで取られました。',
        },
        notesEn: {
          1: '△8六歩 strikes at once.',
          2: '▲同歩 takes with the pawn from 8g. The bishop cannot take the rook when it comes to 8f.',
          3: '△同飛 brings the rook out safely.',
          4: '▲8七歩打 is protected by the silver on 7h, but the rook can still escape sideways.',
          5: '△7六飛 takes the pawn next door.',
        },
        comment: '先手は歩を一枚損しました。攻めの形を作る前に、相手の歩がぶつかる場所を一つ守ります。',
        commentEn: 'Sente is a pawn down. Before setting up an attack, guard the square where the other side is about to strike.',
      },
    ],
  },
}
