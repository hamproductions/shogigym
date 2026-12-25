const seg = (kind, rows, extra = {}) => {
  const s = { kind, moves: rows.map((r) => r[0]).join(' '), notes: {}, notesEn: {} }
  rows.forEach(([, ja, en, askJa, askEn], i) => {
    if (ja) ((s.notes[i] = ja), (s.notesEn[i] = en))
    if (askJa) (((s.asks ??= {})[i] = askJa), ((s.asksEn ??= {})[i] = askEn))
  })
  return { ...s, ...extra }
}
const end = (comment, commentEn) => ({ comment, commentEn })

const bishopDrop = seg(
  'main',
  [
    [
      'B*7d',
      '△７四角と打ち返します。８三の歩を守り、相手の角が動けば４七まで道が開きます。',
      '△7四角 answers with a bishop. It guards the pawn on 8c, and if Sente’s bishop moves, the line to 4g opens.',
      '相手の角は、二つの歩を狙っています。片方を守りながら、反撃の道も作れる手を探してください。',
      'Their bishop aims at two pawns. Find a move that guards one of them and prepares a counterattack too.',
    ],
  ],
  {
    branches: [
      seg('main', [['6e4c+', '▲４三角成と、守りのないほうの歩を取って馬を作ります。', '▲4三角成 takes the unguarded pawn and makes a horse.']], {
        branches: [
          seg(
            'main',
            [
              [
                '7d4g+',
                '△４七角成と、同じように歩を取って馬を作ります。歩も馬も一枚ずつです。',
                '△4七角成 does the same. One pawn and one horse each.',
                '角がどいて、斜めの道が開きました。受けるより、同じことをお返ししましょう。',
                'Their bishop has left the diagonal. Rather than defend, pay them back in kind.',
              ],
            ],
            {
              branches: [
                seg(
                  'main',
                  [
                    ['4i5h', '▲５八金と、馬を追い払います。落ち着いたよい手です。', '▲5八金 chases the horse. A calm, good move.'],
                    [
                      '4g7d',
                      '△７四馬と引きます。玉のそばで守り、遠くの２九の桂も見ています。',
                      '△7四馬 steps back. It guards the king and looks at the knight on 2i from afar.',
                      '馬が金に当てられました。玉の近くで守りにも働く所まで引いてください。',
                      'A gold attacks your horse. Bring it back to where it also helps guard your king.',
                    ],
                    ['5i6h', '▲６八玉と、玉を戦いの場所から離します。', '▲6八玉 walks the king away from the fight.'],
                    [
                      '6a5b',
                      '△５二金と上がります。４三の馬に当てながら、玉の隣を固めます。',
                      '△5二金 attacks the horse on 4c and stands right beside the king.',
                      '自分の陣に相手の馬がいます。右の金を玉の隣へ寄せて、追い払ってください。',
                      'There is a horse in your camp. Bring the gold on your right beside the king and chase it away.',
                    ],
                    ['4c4d', '▲４四馬と逃げます。', '▲4四馬 runs.'],
                    [
                      '3b4b',
                      '△４二飛と回り、馬の後ろから４筋を通します。馬がどけば、飛車が敵陣まで通ります。',
                      '△4二飛 lines the rook up behind the horse. If the horse steps aside, the rook sees all the way into Sente’s camp.',
                      '４筋には歩がなくなりました。飛車を働かせながら、もう一度馬に当ててください。',
                      'There are no pawns left on file 4. Put your rook to work and attack the horse again.',
                    ],
                  ],
                  end(
                    '形勢はほぼ五分です。後手の玉は、金と馬に守られています。次は△３三銀と、銀を前へ出しながら馬を追います。',
                    'The game is about level. Gote’s king has a gold and a horse beside it. Next, △3三銀 brings the silver forward and chases Sente’s horse again.',
                  ),
                ),
                seg(
                  'alt',
                  [
                    [
                      '2h4h',
                      '▲４八飛と、飛車を馬にぶつけてきました。先手の強い手の一つです。',
                      '▲4八飛 attacks the horse with the rook. It is one of Sente’s strongest moves.',
                    ],
                    [
                      'P*4f',
                      '△４六歩と、馬の後ろを支えます。馬を取られても、歩が敵陣で成れます。',
                      '△4六歩 supports the horse. If it is taken, the pawn takes back and promotes.',
                      '馬を逃がすと、相手の飛車が働きます。安い駒で馬を支えてください。',
                      'If the horse runs, their rook gets to work. Support the horse with your cheapest piece.',
                    ],
                    ['3i3h', '▲３八銀と、馬を取る駒を増やします。', '▲3八銀 adds another attacker against the horse.'],
                    [
                      '4g5g',
                      '△５七馬と歩を取って、かわします。飛車にも当たっています。',
                      '△5七馬 takes a pawn and slips away, still attacking the rook.',
                      '馬が二枚に狙われました。得をしながらよけて、飛車に当て続けてください。',
                      'Two pieces attack your horse. Dodge with a profit and keep hitting the rook.',
                    ],
                    ['7i6h', '▲６八銀と、馬を追います。', '▲6八銀 chases the horse.'],
                    ['5g4h', '△４八馬と、飛車を取ります。馬と飛車の交換です。', '△4八馬 takes the rook. It is a horse for a rook.'],
                    ['4i4h', '▲同金と取り返します。', '▲同金 takes back.'],
                    [
                      '4f4g+',
                      '△４七歩成と、支えていた歩が成ります。',
                      '△4七歩成 promotes the pawn that supported the horse.',
                      '馬を支えた歩が残っています。金を動かすために、もう一歩進めてください。',
                      'The pawn that supported the horse is still there. Push it once more and disturb the gold.',
                    ],
                    ['4h4g', '▲同金と取りました。金が玉から離れます。', '▲同金 takes, and the gold leaves the king.'],
                    ['R*3i', '△３九飛と打ち込みます。王手しながら、桂や香も狙います。', '△3九飛 drops the rook in with check and eyes the knight and lance.'],
                  ],
                  end(
                    '先手がきちんと受けると、少しだけ先手が指しやすい戦いです。それでも後手には、敵陣に飛車があります。次は３二の飛車を△４二飛と回し、４三の馬と４七の金を狙います。',
                    'If Sente defends exactly, Sente is a little better. Still, Gote has a rook deep in the camp. Next, △4二飛 aims at the horse on 4c and the gold behind it.',
                  ),
                ),
                seg(
                  'alt',
                  [
                    [
                      '4c3b',
                      '▲３二馬と、飛車を取ってきました。飛車は大きな駒ですが、急いで取るのは損です。',
                      '▲3二馬 grabs the rook. A rook is a big prize, but taking it in a hurry is a mistake.',
                    ],
                    ['4a3b', '△同金と取り返します。角が手に入りました。', '△同金 takes back. Gote has a bishop in hand now.'],
                    ['2h4h', '▲４八飛と、飛車で馬を狙ってきました。', '▲4八飛 attacks the horse.'],
                  ],
                  {
                    branches: [
                      seg(
                        'main',
                        [
                          [
                            '4g4h',
                            '△４八馬と、飛車を取ります。',
                            '△4八馬 takes the rook.',
                            '飛車が馬の目の前に来て、取ろうとしています。先に取れるのは、あなたのほうです。',
                            'Their rook came right up to your horse and wants to take it. But it is your turn first.',
                          ],
                          ['3i4h', '▲同銀と取り返します。', '▲同銀 takes back.'],
                        ],
                        end(
                          '馬と飛車の交換です。大駒は二枚ずつで、後手が少し指しやすい形です。次は△３三角と打って、隅の９九の香を狙います。',
                          'A horse for a rook. Both sides have two big pieces, and Gote is a little better. Next, △3三角 aims at the lance in the corner on 9i.',
                        ),
                      ),
                      seg(
                        'alt',
                        [
                          [
                            '4g6e',
                            '△６五馬と、中央へ引く手もあります。７六の歩にも当たり、自分の陣も見ています。',
                            '△6五馬, back to the center, is playable too. It attacks the pawn on 7f and watches over its own camp.',
                          ],
                        ],
                        end(
                          '大駒は二枚ずつですが、中央の馬がよく働き、後手が少し指しやすい形です。次は△７六馬と歩を取り、相手の飛車の打ち込みには△３一金や△５一金で備えます。',
                          'Both sides have two big pieces, but the horse in the center makes Gote a little better. Next, take the pawn on 7f, and answer rook drops by pulling a gold back to 3a or 5a.',
                        ),
                      ),
                    ],
                  },
                ),
                seg(
                  'alt',
                  [
                    ['4c5c', '▲５三馬と、もう一枚歩を取ってきました。大きな間違いです。', '▲5三馬 takes one more pawn. That is a big mistake.'],
                    [
                      '6b5c',
                      '△同玉と取ります。６二に上がった玉が、この歩を守っていました。',
                      '△同玉 takes it. The king on 6b was guarding this pawn all along.',
                      '馬が飛び込んできました。その歩を守っていた駒はどれですか。',
                      'The horse jumped in. Which of your pieces was guarding that pawn?',
                    ],
                    ['2h4h', '▲４八飛と、馬に当ててきました。', '▲4八飛 attacks the horse.'],
                    [
                      '4g4h',
                      '△同馬と、飛車と交換します。相手の大駒は盤から消えます。',
                      '△同馬 trades the horse for the rook. Sente has no big piece left on the board.',
                      '大駒を一枚得しています。飛車と交換して、相手の攻めを減らしてください。',
                      'You are a big piece ahead. Trade for their rook and weaken their attack.',
                    ],
                    ['3i4h', '▲同銀と取り返します。', '▲同銀 takes back.'],
                    [
                      '5c6b',
                      '△６二玉と、安全な所へ戻ります。',
                      '△6二玉 steps back to safety.',
                      '持ち駒は十分です。次に攻める前に、出ていった玉を戻してください。',
                      'You have plenty in hand. Before you attack, bring your king back home.',
                    ],
                  ],
                  {
                    slip: [0],
                    ...end(
                      '大駒を一枚まるごと得しました。次は持ち駒の飛車を敵陣に打ちます。',
                      'Gote is a whole big piece ahead. Next, drop the rook in hand deep in Sente’s camp.',
                    ),
                  },
                ),
              ],
            },
          ),
          seg(
            'deviation',
            [
              ['2b3c', '△３三銀と、左の銀を上げました。', '△3三銀 moves the left silver up.'],
              ['3i4h', '▲４八銀で、４七の歩に守りがつきました。', '▲4八銀 guards the pawn on 4g.'],
            ],
            {
              punishNote:
                '角の道は開いたのに、その先の歩を守られました。いま取りに行くと、銀に取り返されます。３二の飛車も、馬に狙われたままです。先に△４七角成とお返しする所でした。',
              punishNoteEn:
                'The bishop’s line was open, but now the pawn at its end is guarded. If Gote takes it, the silver takes back. The horse still attacks the rook on 3b too. △4七角成 had to come first.',
            },
          ),
        ],
      }),
      seg(
        'alt',
        [
          ['6e7d', '▲７四同角と、角を交換しました。', '▲同角 trades the bishops.'],
          ['7c7d', '△同歩と取り返します。', '△同歩 takes back.'],
          [
            'B*5e',
            '▲５五角と打ち直し、９一の香を狙います。７三の歩が動いて、斜めの道ができました。',
            '▲5五角 drops the bishop again and aims at the lance on 9a. The pawn’s move from 7c opened that diagonal.',
          ],
          [
            'B*7c',
            '△７三角と、途中で受けます。支えは玉と桂の二枚です。',
            '△7三角 blocks the line. King and knight both support it.',
            '相手の角は、隅の香を見ています。玉と桂の両方が支えるマスに、同じ駒を打って止めてください。',
            'Their bishop looks at the lance in the corner. Block it with the same kind of piece, on the square that both your king and your knight support.',
          ],
          ['5e7c+', '▲同角成と取りました。', '▲同角成 takes.'],
          [
            '6b7c',
            '△同玉と取ります。桂は動かさず、相手は歩一枚も取れていません。',
            '△同玉 takes back with the king. The knight stays home, and Sente has not won a single pawn.',
            '王手です。桂の形をくずさずに取り返してください。',
            'You are in check. Take back without moving your knight.',
          ],
        ],
        end(
          '角を何度打たれても、損はありません。形勢はほぼ五分です。次は△８二玉と深く入り、△３三銀から△２二飛と、２筋で反撃します。',
          'All those bishop drops won nothing, and the game is about level. Next, tuck the king in on 8b, then hit back on file 2 with △3三銀 and △2二飛.',
        ),
      ),
    ],
  },
)

const bishopTrade = seg(
  'alt',
  [
    ['8h2b+', '▲２二角成と、先手から角を交換してきました。', '▲2二角成 trades bishops at once.'],
    [
      '3a2b',
      '△同銀と取ります。飛車は３二に残り、３筋で働き続けます。',
      '△同銀 takes back with the silver, so the rook keeps working on file 3.',
      '取り返せる駒は二つあります。飛車を今の筋に残すほうを選んでください。',
      'Two pieces can take back. Choose the one that leaves your rook on its file.',
    ],
    ['B*6e', '▲６五角と打ちました。８三と４三の両方で、歩を取って成る狙いです。', '▲6五角 aims to take a pawn and promote on 8c or on 4c.'],
  ],
  {
    branches: [
      bishopDrop,
      seg(
        'alt',
        [
          [
            '4a5b',
            '△５二金左と、４三の歩だけを守る手もあります。８三の歩は取られますが、まだ大きくは崩れません。',
            '△5二金左 guards only the pawn on 4c. It gives up the one on 8c, but the position holds together.',
          ],
          ['6e8c+', '▲８三角成と、守りのないほうで馬を作ります。', '▲8三角成 promotes on the side nobody guards.'],
          [
            'B*7d',
            '△７四角と、ここで馬に角をぶつけます。',
            '△7四角 now challenges the horse.',
            '馬を作られました。持ち駒の角を馬にぶつけて、交換を迫ってください。',
            'They made a horse. Challenge it with the bishop in your hand and offer a trade.',
          ],
          ['8c7d', '▲同馬と取りました。', '▲同馬 takes.'],
          ['7c7d', '△同歩と取り返します。', '△同歩 takes back.'],
        ],
        end(
          '馬は消えましたが、歩を一枚損して、後手が少し苦しい形です。先に△７四角と打てば、歩を一枚ずつ取り合えました。次は△３五歩と伸ばし、飛車を働かせます。',
          'The horse is gone, but Gote is a pawn down and stands a little worse. With △7四角 one move earlier, each side wins a pawn. Next, △3五歩 gives the rook more room.',
        ),
      ),
    ],
  },
)

const earlyRush = seg(
  'alt',
  [
    ['2e2d', '▲２四歩と、すぐに攻めてきました。', '▲2四歩 attacks right away.'],
    ['2c2d', '△同歩と取ります。', '△同歩 takes.'],
    ['2h2d', '▲同飛と出て、２二の角を狙っています。', '▲同飛 comes out and attacks the bishop on 2b.'],
    [
      '2b8h+',
      '△８八角成と、先に角を取ります。角の道が開いているので、逃げなくてよいのです。',
      '△8八角成 takes the bishop first. The line is open, so there is no need to run.',
      '角が飛車に当てられました。開いている道を使って、逃げずに切り返してください。',
      'Their rook attacks your bishop. Your line is open, so do not run. Hit back.',
    ],
    ['7i8h', '▲同銀と取り返しました。この銀には守りがありません。', '▲同銀 takes back. Nothing guards this silver.'],
    [
      'B*3c',
      '△３三角と打ち、２四の飛車と８八の銀を同時に狙います。',
      '△3三角 attacks the rook on 2d and the silver on 8h at the same time.',
      '相手の飛車と銀には、守りがありません。持ち駒一枚で、両方を狙ってください。',
      'Neither their rook nor the silver is guarded. Attack both with one drop.',
    ],
    ['2d2h', '▲２八飛と戻り、横から銀を守りました。', '▲2八飛 goes home and guards the silver from the side.'],
    [
      'P*2f',
      '△２六歩と打ちます。飛車が取れば、８八の銀の守りが外れます。',
      '△2六歩 tempts the rook. If it takes, the silver on 8h loses its guard.',
      '銀を守っているのは飛車だけです。飛車の前に一マスあけて歩を打ち、誘い出してください。',
      'Only the rook guards the silver. Drop a pawn in front of the rook, with one empty square between, to lure it out.',
    ],
  ],
  {
    branches: [
      seg(
        'main',
        [
          ['8i7g', '▲７七桂と跳ねて、角の道をふさぎました。よい受けです。', '▲7七桂 blocks the bishop’s line. Good defense.'],
          [
            '3b2b',
            '△２二飛と、打った歩の後ろに回ります。次は△２七歩成が狙いです。',
            '△2二飛 goes behind the dropped pawn. The threat is to promote on 2g.',
            '銀はもう取れません。打った歩を生かすため、後ろから押す駒を連れてきてください。',
            'You cannot win the silver any more. Bring a piece behind your dropped pawn to push it.',
          ],
        ],
        {
          branches: [
            seg('main', [['3i3h', '▲３八銀と、２七を守りました。', '▲3八銀 guards 2g.']], {
              branches: [
                seg(
                  'main',
                  [
                    [
                      '6b7b',
                      '△７二玉と、囲いに戻ります。歩は２六に残したまま、相手の飛車と銀をしばります。',
                      '△7二玉 goes back to castling. The pawn stays on 2f and ties down Sente’s rook and silver.',
                      '攻めと守りが同じ数になりました。歩はそのままにして、玉を一歩、囲いのほうへ動かしてください。',
                      'Attackers and defenders are equal now. Leave the pawn where it is and take your king one step closer to its castle.',
                    ],
                    ['5i6h', '▲６八玉と、先手も玉を動かします。', '▲6八玉 moves Sente’s king too.'],
                    ['7b8b', '△８二玉と、もとは飛車がいたマスへ入ります。', '△8二玉 reaches the square where the rook began.'],
                    ['6h7h', '▲７八玉と囲います。', '▲7八玉 castles.'],
                    ['7a7b', '△７二銀と、玉の横に壁を作ります。', '△7二銀 builds a wall beside the king.'],
                  ],
                  end(
                    '２筋を攻めたのは先手ですが、今は後手の歩と飛車が押さえています。形勢はほぼ五分です。次は△５二金左で美濃囲いを完成させます。',
                    'Sente attacked on file 2, but now Gote’s pawn and rook hold it. The game is about level. Next, △5二金左 completes the Mino castle.',
                  ),
                ),
                seg(
                  'deviation',
                  [
                    ['2f2g+', '△２七歩成と、すぐに成りました。', '△2七歩成 promotes at once.'],
                    [
                      '3h2g',
                      '▲同銀と取られました。飛車で取り返すと、２八の飛車に取られます。',
                      '▲同銀 takes. If the rook takes back, the rook on 2h captures it.',
                    ],
                  ],
                  {
                    punishNote: '攻めは歩と飛車の二枚、守りも銀と飛車の二枚でした。同じ数では破れません。相手をしばっていた歩を、ただで渡しています。',
                    punishNoteEn:
                      'Pawn and rook attacked, silver and rook defended. Equal numbers do not break through. The pawn that tied Sente down is gone for nothing.',
                  },
                ),
              ],
            }),
            seg(
              'alt',
              [
                ['5i6h', '▲６八玉と、狙いに気づかず囲いました。', '▲6八玉 castles and misses the threat.'],
                [
                  '2f2g+',
                  '△２七歩成と成り込みます。守りは飛車一枚だけです。',
                  '△2七歩成 breaks in. Only the rook guards that square.',
                  '歩の前のマスを、守る駒の数と攻める駒の数で比べてください。',
                  'Look at the square in front of your pawn. Count who attacks it and who defends it.',
                ],
                ['2h2g', '▲同飛と取りました。飛車を逃がすほうが粘れました。', '▲同飛 takes. Moving the rook away would have held out longer.'],
                ['2b2g+', '△同飛成と、飛車を取って龍を作ります。', '△同飛成 takes the rook and makes a dragon.'],
              ],
              {
                slip: [0, 2],
                ...end(
                  '飛車を取り、龍もできました。後手の勝ちが近い形です。次は持ち駒の飛車も敵陣に打ちます。',
                  'Gote won a rook and has a dragon, a winning position. Next, drop the captured rook in their camp too.',
                ),
              },
            ),
          ],
        },
      ),
      seg(
        'alt',
        [
          ['2h2f', '▲同飛と、歩を取りました。銀の守りが外れます。', '▲同飛 takes the pawn and leaves the silver without a guard.'],
          [
            '3c8h+',
            '△８八角成と、銀を取って馬を作ります。',
            '△8八角成 takes the silver and makes a horse.',
            '飛車が誘いに乗りました。守りの外れた駒を取ってください。',
            'The rook took the bait. Take the piece that has lost its guard.',
          ],
          ['B*7g', '▲７七角と、馬に当ててきました。', '▲7七角 attacks the horse.'],
          [
            '8h7g',
            '△同馬と、角と交換します。銀を得したままなので、交換は歓迎です。',
            '△同馬 trades the horse for the bishop. Gote is a silver ahead, so trades are welcome.',
            '馬に角をぶつけられました。あなたは銀を一枚得しています。交換を怖がらなくて大丈夫です。',
            'A bishop challenges your horse. You are a silver ahead, so you need not fear a trade.',
          ],
          ['8i7g', '▲同桂と取り返しました。', '▲同桂 takes back.'],
          [
            'B*4d',
            '△４四角と打ち、２六の飛車と７七の桂を同時に狙います。',
            '△4四角 attacks the rook on 2f and the knight on 7g at the same time.',
            '相手の飛車と桂には、守りがありません。もう一度、一枚で両方を狙ってください。',
            'Neither their rook nor the knight is guarded. Once more, attack both with one drop.',
          ],
        ],
        {
          slip: [0],
          ...end(
            '歩一枚で銀を取り、二度目の両取りもかかりました。後手がはっきり優勢です。飛車が逃げたら、次は△７七角成と桂を取ります。',
            'One pawn won a silver, and a second fork is on the board, a clear advantage. When the rook runs, take the knight on 7g and promote.',
          ),
        },
      ),
    ],
  },
)

const lateRush = seg(
  'alt',
  [
    [
      '2e2d',
      '▲２四歩と、銀を上げてから攻めてきました。この形では無理な攻めです。',
      '▲2四歩 attacks after the silver has moved up. In this shape it is a mistake.',
    ],
    ['2c2d', '△同歩と取ります。', '△同歩 takes.'],
    ['2h2d', '▲同飛と出ます。４八の銀が、飛車の帰り道を悪くしています。', '▲同飛 comes out. The silver on 4h will soon be in its way.'],
    [
      '2b8h+',
      '△８八角成と、先に角を取ります。',
      '△8八角成 takes the bishop first.',
      '角が飛車に当てられました。逃げる以外の手がありませんか。',
      'Their rook attacks your bishop. Is there something better than running?',
    ],
    ['7i8h', '▲同銀と取り返しました。', '▲同銀 takes back.'],
  ],
  {
    slip: [0, 2],
    branches: [
      seg(
        'main',
        [
          [
            'B*3c',
            '△３三角と打って、飛車と銀の両取りです。',
            '△3三角 forks the rook and the silver.',
            '守りのない駒が二つあります。一枚で両方を狙ってください。',
            'Two of their pieces have no guard. Attack both with one drop.',
          ],
          ['2d2h', '▲２八飛と戻りました。でも、４八の銀が横の道をふさいでいます。', '▲2八飛 goes home, but the silver on 4h blocks its way along the rank.'],
          [
            '3c8h+',
            '△８八角成と、今度はただで銀を取れます。',
            '△8八角成 takes the silver, and this time it is free.',
            '飛車から銀まで、横に見てください。本当に守られていますか。',
            'Look along the rank from the rook to the silver. Is it really guarded?',
          ],
        ],
        end(
          '銀を一枚得して、敵陣に馬がいます。相手の銀の位置が一つ違うだけで、同じ両取りが決まりました。次は△３三桂や△２二飛で、相手の飛車が成るのを防ぎます。',
          'Gote is a silver ahead with a horse in the camp. One silver on a different square made the same fork work. Next, stop their rook from breaking in with △3三桂 or △2二飛.',
        ),
      ),
      seg(
        'deviation',
        [
          ['3b2b', '△２二飛と、飛車をぶつけました。', '△2二飛 offers a rook trade.'],
          ['P*2c', '▲２三歩と、飛車の頭を押さえられました。', '▲2三歩 stops the rook with a pawn.'],
          ['2b4b', '△４二飛と逃げます。', '△4二飛 has to run.'],
          ['2d2h', '▲２八飛と、悠々と戻られました。', '▲2八飛 goes home in peace.'],
        ],
        {
          punishNote: '相手の飛車と銀に守りがないのは、この一瞬だけです。飛車を動かしたので、両取りの機会を逃しました。先に、同時に狙える手を探します。',
          punishNoteEn:
            'Rook and silver are unguarded only at this moment. Moving your rook let the fork slip away. Look first for a move that attacks two pieces.',
        },
      ),
    ],
  },
)

const mainEnd = seg(
  'main',
  [
    ['9g9f', '▲９六歩と、玉の逃げ道を作ります。', '▲9六歩 gives the king a way out.'],
    ['9c9d', '△９四歩と突き返します。９五まで伸ばされると、玉が狭くなります。', '△9四歩 answers. If Sente’s pawn reached 9e, Gote’s king would be cramped.'],
    ['3g3f', '▲３六歩と、浮いた飛車の前の歩にぶつけてきました。', '▲3六歩 strikes at the pawn in front of the floating rook.'],
    [
      '3e3f',
      '△同歩と取り、飛車の前を開けます。▲３五歩と取られると、飛車が苦しくなります。',
      '△同歩 takes and opens the file for the rook. If Sente got to take on 3e first, the rook would be in trouble.',
      '飛車の前で歩がぶつかりました。取られる前に、飛車の道を開けてください。',
      'Pawns meet in front of your rook. Open the road for the rook before they take.',
    ],
  ],
  {
    branches: [
      seg(
        'main',
        [
          ['4g3f', '▲同銀と取りました。これが間違いです。この銀を守る駒がいません。', '▲同銀 takes, and that is the mistake. Nothing guards this silver.'],
          [
            '3d3f',
            '△同飛と、浮いた飛車が走って銀を取ります。',
            '△同飛 sends the floating rook forward to take the silver.',
            'いま前へ出てきた駒を、守っている駒はいますか。',
            'Look at the piece that just came forward. Does anything guard it?',
          ],
        ],
        {
          slip: true,
          branches: [
            seg(
              'main',
              [
                [
                  'P*3g',
                  '▲３七歩と、飛車を追います。▲２四歩と攻め合うほうが粘れました。',
                  '▲3七歩 chases the rook. Fighting back with ▲2四歩 would have held out longer.',
                ],
              ],
              {
                branches: [
                  seg(
                    'main',
                    [
                      [
                        '3f3d',
                        '△３四飛と、元の所へ戻ります。銀を一枚得したまま、石田流の形も残りました。',
                        '△3四飛 returns to its post. Gote is a silver ahead and still has the Ishida shape.',
                        '欲張らずに、得をしたまま飛車を元いた所へ帰してください。',
                        'Do not get greedy. Take your profit and bring the rook back to its post.',
                      ],
                    ],
                    end(
                      '銀を一枚、ただで取りました。飛車は石田流の位置に戻り、玉も８二で安全です。次は△５二金左と囲いを仕上げ、△２五桂から攻めます。',
                      'Gote won a silver for free. The rook is back on its Ishida square and the king is safe. Next, finish the castle with △5二金左, then attack with △2五桂.',
                    ),
                  ),
                  seg(
                    'alt',
                    [
                      ['3f4f', '△４六飛と、歩も取って攻め続ける手もあります。', '△4六飛 takes a pawn as well and goes on attacking.'],
                      ['4i5h', '▲５八金と、中央を守りました。', '▲5八金 guards the center.'],
                      ['4f4i+', '△４九飛成と入り、龍を作ります。', '△4九飛成 breaks in and makes a dragon.'],
                    ],
                    end(
                      '銀を得したうえに、敵陣に龍もできました。後手の勝ちが近い形です。元の所へ戻っても十分ですが、攻めるならこの道です。',
                      'Gote is a silver ahead and has a dragon in the camp, close to winning. Going back home is good too. This is the way for those who want to attack.',
                    ),
                  ),
                ],
              },
            ),
            seg(
              'alt',
              [
                ['2e2d', '▲２四歩と攻め合ってきました。いちばん手ごわい返しです。', '▲2四歩 fights back. It is the toughest answer.'],
                [
                  '3c4e',
                  '△４五桂と跳ねます。桂は取られますが、２二の角の道が開きます。',
                  '△4五桂 jumps. The knight can be taken, but the bishop on 2b wakes up.',
                  'あなたの角の前に、桂がいます。攻めながら角の道を開けてください。',
                  'Your own knight stands in front of your bishop. Open the line while you attack.',
                ],
                ['4f4e', '▲同歩と、桂を取りました。', '▲同歩 takes the knight.'],
                [
                  '2b8h+',
                  '△８八角成と、開いた道で角を取ります。',
                  '△8八角成 takes the bishop along the open line.',
                  '桂が跳ねて、角の道が開きました。その道の先にいる駒を取ってください。',
                  'The knight has cleared your bishop’s line. Take the piece at the far end of it.',
                ],
                ['7i8h', '▲同銀と取り返します。', '▲同銀 takes back.'],
                [
                  'B*5e',
                  '△５五角と、真ん中から２八の飛車と８八の銀の両方をにらみます。',
                  '△5五角 looks at the rook on 2h and the silver on 8h from the middle of the board.',
                  '相手の飛車と銀を、盤の中央から同時に見られるマスがあります。',
                  'One square in the middle of the board lets you look at their rook and silver at once.',
                ],
              ],
              end(
                '銀と桂の交換で得をして、中央の角と前へ出た飛車が敵陣に迫っています。後手がはっきり優勢です。次は△７六飛と回って、玉の頭も攻めます。',
                'Gote is ahead in pieces, and bishop and rook press on the camp. That is a clear advantage. Next, the rook can swing to 7f and attack above the king.',
              ),
            ),
          ],
        },
      ),
      seg(
        'alt',
        [
          ['4i3h', '▲３八金と、歩を取らずに守りを足しました。よい受けです。', '▲3八金 adds a guard and leaves the pawn alone. Good defense.'],
          [
            '4a3b',
            '△３二金と、角と飛車の後ろを固めます。飛車を交換しても、打ち込まれにくくなります。',
            '△3二金 firms up the area behind bishop and rook, so a rook trade is less dangerous.',
            '攻めを急ぐ所ではありません。左に残った金で、角の隣のすき間を埋めてください。',
            'Do not rush. Use the gold that is still on the left to fill the gap beside your bishop.',
          ],
          ['3h2g', '▲２七金と、金で３六の歩を取りに来ました。', '▲2七金 comes for the pawn on 3f.'],
          [
            '3c2e',
            '△２五桂と歩を取って跳ねます。角の道も同時に開きました。',
            '△2五桂 takes a pawn, and it opens the bishop’s line as well.',
            '金が玉から離れました。歩を取りながら、角の道も開ける手があります。',
            'The gold has left the king. One move takes a pawn and opens your bishop’s line.',
          ],
          ['2g3f', '▲３六金と、歩を取りました。', '▲3六金 takes the pawn.'],
          ['2b8h+', '△８八角成と、角を交換します。', '△8八角成 trades bishops.'],
          ['7i8h', '▲同銀と取り返します。', '▲同銀 takes back.'],
          [
            '2c2d',
            '△２四歩と、跳ねた桂を支えます。',
            '△2四歩 supports the knight that jumped.',
            '前へ出た桂は、後ろへ戻れません。取られないように支えてください。',
            'The knight cannot go back. Support it so that it is not lost.',
          ],
        ],
        end(
          '相手がよく受けたので、形勢はほぼ五分です。後手は玉が堅く、先手の金は玉から離れています。次は△４二銀と、残った銀も使います。',
          'Sente defended well, so the game is about level. Gote’s king is safe, while Sente’s gold has strayed from the king. Next, bring in the last silver with △4二銀.',
        ),
      ),
    ],
  },
)

const rookSnatch = seg(
  'alt',
  [
    ['2e2d', '▲２四歩と、飛車の交換を狙ってきました。', '▲2四歩 aims at a rook trade.'],
    ['2c2d', '△同歩と取ります。', '△同歩 takes.'],
    ['2h2d', '▲同飛は大きな間違いです。３四の飛車が、横から２四を見ています。', '▲同飛 is a big mistake. The rook on 3d watches 2d from the side.'],
    [
      '3d2d',
      '△同飛と、飛車をただで取ります。',
      '△同飛 wins a rook for free.',
      '相手の飛車が横に並びました。逃げる前に、だれの手番かを確かめてください。',
      'Their rook now stands beside yours. Before you run, check whose turn it is.',
    ],
  ],
  {
    slip: [2],
    ...end(
      '飛車をまるごと得して、後手の勝ちが近い形です。浮いた飛車は、前だけでなく横も守っています。次は２筋から敵陣に成り込みます。',
      'Gote is a whole rook ahead, a winning position. A floating rook guards sideways as well as forward. Next, break in on file 2.',
    ),
  },
)

const ishida = seg(
  'main',
  [
    ['5i6h', '▲６八玉と、先手も玉を囲いにいきます。', '▲6八玉 starts to castle.'],
    [
      '3d3e',
      '△３五歩と伸ばします。飛車が浮くための場所を作る、石田流の大事な一手です。',
      '△3五歩 makes room for the rook to float. It is the key pawn move of the Ishida.',
      '相手は攻めてきません。飛車が前へ出られるように、場所を作ってください。',
      'They are not attacking. Make room for your rook to come forward.',
    ],
    ['6h7h', '▲７八玉と囲います。', '▲7八玉 castles.'],
    ['7b8b', '△８二玉と、戦いからいちばん遠い所へ入ります。', '△8二玉 is as far from the fight as the king can comfortably go.'],
    ['4g4f', '▲４六歩と、銀の出る道を作ります。', '▲4六歩 makes a road for the silver.'],
    [
      '7a7b',
      '△７二銀と、玉の横に壁を作ります。これで横からの攻めに強くなります。',
      '△7二銀 builds a wall beside the king against attacks from the side.',
      '玉の横があいています。銀で壁を作ってください。',
      'The side of your king is open. Build a wall with a silver.',
    ],
    ['4h4g', '▲４七銀と、銀を前へ出します。', '▲4七銀 brings the silver forward.'],
    [
      '3b3d',
      '△３四飛と浮きます。前へも横へも動ける、石田流の飛車です。',
      '△3四飛 floats the rook. From here it moves forward and sideways. This is the Ishida.',
      '飛車の前に場所ができました。伸ばした歩のすぐ後ろまで、飛車を出してください。',
      'There is room now. Bring your rook up right behind the pawn you pushed.',
    ],
    ['6i6h', '▲６八金と、玉の近くを固めます。', '▲6八金 firms up the king.'],
    [
      '2a3c',
      '△３三桂と跳ねて、２五と４五へ出る準備をします。３一の銀が角を守っています。',
      '△3三桂 prepares to jump to 2e or 4e. The silver on 3a still guards the bishop.',
      '飛車だけでは攻めきれません。左の桂も、攻めに加えてください。',
      'A rook alone cannot do it. Let your left knight join the attack.',
    ],
  ],
  { branches: [mainEnd, rookSnatch] },
)

export default {
  id: 'sankenbisha--2te32hi',
  title: '２手目△３二飛：早い攻めも角交換もこわくない',
  titleEn: 'Third File Rook on Move Two: Ready for the Rush and the Bishop Trade',
  myStrategy: 'sanken-32hi',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '初手から６手目までと、角交換から▲６五角△７四角の応酬は、公開されている解説（https://ja.wikipedia.org/wiki/2%E6%89%8B%E7%9B%AE%E2%96%B33%E4%BA%8C%E9%A3%9B 、https://thirdfilerook.jp/about-second-move-rook-32-strategy/ ）で手順の事実だけを確認。出だしは新ペタショック定跡（やねうら王、MIT、https://github.com/yaneurao/YaneuraOu）とも照合し、その先はこのアプリ用に組み立ててエンジンで検証。２手目△３二飛は、ふつうの出だしより後手が少し苦しいと評価される作戦。説明はすべて書き下ろし。',
  goalFormation: '後手が銀を一枚得し、飛車は３四、桂は３三、玉は８二。石田流の形のまま、相手の攻めが止まった形。',
  goalLabel: '石田流に組み、銀を一枚得する',
  ideas: [
    {
      ja: '角の道が開いていれば、飛車が出てきても反撃できます。逃げる前に、先に角を取って両取りを打てないかを見ます。',
      en: 'With your bishop’s line open, a rook that comes out can be punished. Before you run, see if you can take their bishop first and drop yours as a fork.',
    },
    {
      ja: '狙いが二つあるときは、守るだけでは足りません。片方を守りながら、自分も攻められる手を探します。',
      en: 'Against two threats, defending alone is not enough. Look for a move that guards one and starts a threat of your own.',
    },
    {
      ja: '前へ出てきた駒を見たら、だれが守っているかを数えます。守りがなければ、遠くにいる飛車や角で取れます。',
      en: 'When a piece comes forward, count who guards it. If nobody does, a rook or bishop far away may be able to take it.',
    },
    {
      ja: 'うまく守られたら、無理に破りません。相手をしばる駒を残して、その間に玉を囲います。',
      en: 'If they defend well, do not force it. Leave the piece that ties them down where it is, and use the time to castle.',
    },
  ],
  goalSfen: 'ln1g1gs1l/1ks4b1/1pppppnpp/p5r2/7P1/P1P2P3/1P1PP1P1P/1BKG3R1/LNS2G1NL b sp 1',
  rootComment:
    '相手が角の道を開けたら、後手の最初の一手で飛車を三間に振ります。目標は、飛車を３四に浮かせる石田流（いしだりゅう）です。飛車の行き先を早く見せるので、ふつうの出だしより少しだけ苦しい作戦ですが、すぐに攻められても、角を交換されても、返し技があります。相手の初手が▲２六歩のときは使えません。',
  rootCommentEn:
    'Sente opens the bishop’s line, and Gote swings the rook to the third file with the very first move. The goal is the Ishida, with the rook floating on 3d. Showing the plan so early makes it slightly worse than a normal opening, but Gote has an answer to the quick attack and to the bishop trade. Do not play it when Sente starts with ▲2六歩.',
  line: seg(
    'main',
    [
      [
        '7g7f',
        '▲７六歩と、先手が角の道を開けました。この手を見てから飛車を振ります。',
        '▲7六歩 opens Sente’s bishop line. Gote waits for exactly this before swinging the rook.',
      ],
      [
        '8b3b',
        '△３二飛と、すぐに三間へ振ります。石田流で使う筋へ、最初の一手で飛車を運びます。',
        '△3二飛 swings at once. The very first move puts the rook on the file the Ishida needs.',
      ],
      ['2g2f', '▲２六歩と、飛車の前の歩を進めます。', '▲2六歩 pushes the pawn in front of the rook.'],
      [
        '5a6b',
        '△６二玉と、先に玉を動かします。戦いの場所から離れながら、５三の歩も守っています。',
        '△6二玉 moves the king first. It leaves the danger zone and also guards the pawn on 5c.',
        '角の道を開けると、すぐに戦いになるかもしれません。その前に、玉を一歩安全なほうへ動かしてください。',
        'Once you open your bishop’s line, a fight may start at once. First take your king one step toward safety.',
      ],
      ['2f2e', '▲２五歩と伸ばし、次に▲２四歩を狙います。', '▲2五歩 gets ready to strike on 2d.'],
      [
        '3c3d',
        '△３四歩と、角の道を開けます。２筋を攻められても、角の交換から反撃できます。',
        '△3四歩 opens the bishop’s line. If Sente attacks on file 2, Gote hits back with a bishop trade.',
        '相手の歩が迫っています。受けるのではなく、反撃の道を開けてください。',
        'Their pawn is close. Instead of defending, open the line for a counterattack.',
      ],
    ],
    {
      branches: [
        seg(
          'main',
          [
            ['3i4h', '▲４八銀と、ゆっくり駒組みを進めます。', '▲4八銀 develops calmly.'],
            ['6b7b', '△７二玉と、もう一歩囲いへ近づきます。', '△7二玉 takes another step toward the castle.'],
          ],
          { branches: [ishida, lateRush] },
        ),
        earlyRush,
        bishopTrade,
      ],
    },
  ),
}
