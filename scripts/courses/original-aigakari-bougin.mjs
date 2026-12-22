export default {
  id: 'aigakari--bougin',
  title: '相掛かりのUFO銀：２五までの道と角の守り',
  titleEn: 'Aigakari UFO Silver: The Route to 2e and the Bishop Defense',
  myStrategy: 'aigakari',
  opponentStrategy: 'aigakari',
  mySide: 'sente',
  userSide: 'sente',
  source: '相掛かりの標準的な歩交換とUFO銀の考え方を参考に独立して構成。序盤の候補手は新ペタショック定跡（MIT）で照合し、解説はこのアプリのために書き下ろし。',
  goalFormation:
    '先手の銀は３八・２七・３六を通って２五へ進む。後手角３三が２四を守った場合と、後手が別の駒を動かして歩交換を許す例を比べる。銀の進出だけで突破を断定しない。',
  goalLabel: '銀の進路と２四の守備駒を確認する',
  ideas: [
    {
      ja: '相手の飛車先の歩が真ん中の段まで伸びたら、次は歩交換で、飛車があなたの角に当たります。先に角の横へ金を上げておけば、歩を打って追い返せます。',
      en: 'When the pawn in front of the opponent’s rook reaches the middle rank, a trade comes next and the rook will hit your bishop. Put a gold beside the bishop first, and a dropped pawn can then drive the rook away.',
    },
    {
      ja: '銀と飛車で狙った升を角に守られたら、無理に突っ込まず、自分の角道を開けて交換を迫ります。守りの角が消えれば、同じ攻めがまた通りやすくなります。',
      en: 'When a bishop steps up to guard the square your silver and rook are aiming at, do not force your way in. Open your own bishop’s line and offer a trade, because the attack gains strength again once that guard is gone.',
    },
    {
      ja: '金が筋を守っていたら、と金を捨てて前へ誘い出します。上がってきた金には飛車に支えられた銀をぶつけられ、銀と金の交換なら得です。',
      en: 'When a gold is holding a file, give up a promoted pawn to pull it forward. You can then hit the gold with a silver your rook supports, and silver for gold is a good trade.',
    },
    {
      ja: '飛車で歩を取る手と敵陣に成り込む手があるときは、まず成り込みを考えます。守り駒に次々と当たる龍は、歩一枚よりずっと大きな得を生みます。',
      en: 'When your rook can either take a loose pawn or promote inside the enemy camp, look at promotion first. A dragon that attacks one defender after another is worth far more than a pawn.',
    },
  ],
  goalSfen: 'ln1gk1snl/1rs3gb1/p1pppp1p1/6p1p/7S1/9/PPPPPPP1P/1BG4R1/LNS1KG1NL w Pp 1',
  rootComment:
    '互いに飛車先の歩を伸ばし、角道を開けないまま戦う相掛かりです。先手は右の銀を２七、３六、２五と進め、飛車と協力して２四を破ろうとします。後手の角が３三へ上がると２四が守られるので、歩を打つ前に、２四に利く駒を数えてください。',
  rootCommentEn:
    'In Aigakari both sides push the rook’s pawn before opening the bishop diagonals. Sente brings the right silver through 2g and 3f to 2e and teams it with the rook against 2d. If Gote’s bishop comes to 3c, that square is defended; count who controls 2d before dropping a pawn there.',
  line: {
    moves: '2g2f 8c8d 2f2e',
    notes: {
      2: '▲２五歩で飛車先を伸ばし、２四での歩交換を狙います。',
    },
    notesEn: {
      2: '▲2五歩 extends the rook’s pawn and aims for a trade on 2d.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8d8e 6i7h 4a3b 2e2d 2c2d 2h2d 1c1d 3i3h P*2c 2d2h 8e8f 8g8f 8b8f P*8g 8f8b 3h2g 3c3d 2g3f 7a7b 3f2e',
        notes: {
          1: '▲７八金で８七と８八の角を守ります。これで安心して２筋の歩を交換できます。',
          2: '△３二金も同じ理由で２三を守る手です。',
          3: '▲２四歩で歩を交換し、飛車の道を開いて持ち歩を作ります。',
          5: '▲同飛で歩を取り返し、双方が一歩ずつ持ちました。飛車は２二の角にも当たっています。',
          6: '後手は△１四歩を選びました。２三への歩打ちはまだ指していません。',
          7: '▲３八銀で攻めの銀を動かします。まだ飛車が追われていないので、先に銀へ手をかけました。',
          8: '△２三歩で飛車を追いました。',
          9: '▲２八飛と元の位置まで引きます。２六に引く形もありますが、銀が前へ出る場所を空けておく選択です。',
          12: '△同飛で後手も歩を交換し、飛車が８八の角に当たっています。',
          13: '▲８七歩で角への利きを止め、飛車にも当てます。７八の金が歩を支えています。',
          15: '▲２七銀と前へ出ます。２筋の歩は交換済みなので、銀の前をふさぐ歩がありません。',
          17: '▲３六銀は飛車の利きを通しながら前へ出る手です。次に２五へも４五へも進めます。',
          19: '▲２五銀で２四・３四・１四に利かせます。飛車と縦に並び、２四を攻める準備ができました。',
        },
        notesEn: {
          1: '▲7八金 guards 8g and the bishop on 8h, so Sente can trade pawns on the second file safely.',
          2: '△3二金 guards 2c for the same reason.',
          3: '▲2四歩 trades pawns to open the rook’s file and gain a pawn in hand.',
          5: '▲同飛 regains the pawn; each side has one in hand. The rook also bears on the bishop on 2b.',
          6: 'Gote chooses △1四歩 and has not yet dropped the pawn on 2c.',
          7: '▲3八銀 develops the attacking silver while the rook has not yet been chased.',
          8: '△2三歩 chases the rook.',
          9: '▲2八飛 returns all the way. 2f is another post, but this leaves the squares in front free for the silver.',
          12: '△同飛 completes Gote’s pawn trade, and the rook now hits the bishop on 8h.',
          13: '▲8七歩 shuts the line to the bishop and attacks the rook. The gold on 7h supports the pawn.',
          15: '▲2七銀 advances. The second-file pawn is gone, so no Sente pawn blocks the silver.',
          17: '▲3六銀 reopens the rook’s file while advancing. Next it can go to 2e or 4e.',
          19: '▲2五銀 covers 2d, 3d and 1d. Lined up with the rook, it is ready to attack 2d.',
        },
        asks: {
          1: '後手の歩も８五まで伸び、８筋の交換が迫っています。自分の攻めを急ぐ前に、８七を守ってください。',
          9: '飛車が歩に追われました。右の銀がこれから前へ出ることを考え、銀の進路をふさがない位置まで戻してください。',
          13: '後手の飛車が角をにらんでいます。手に入れた歩を使い、飛車を追いながら受けてください。',
          17: '銀が飛車の前に立ち、縦の利きを止めています。飛車の道を開けながら、銀をさらに前へ出してください。',
          19: '次に２四へ歩を打ったとき、すぐ支えられる場所が欲しいところです。銀をそこまで進めてください。',
        },
        asksEn: {
          1: 'Gote’s pawn has also reached 8e, and a trade on the eighth file is coming. Protect 8g before you hurry your own attack.',
          9: 'A pawn chases your rook. The right silver will be advancing soon, so bring the rook back to where it stays out of its way.',
          13: 'Gote’s rook is eyeing your bishop. Use a pawn from your hand to defend while chasing the rook.',
          17: 'Your silver stands in front of the rook and blocks its file. Advance the silver again in a way that reopens it.',
          19: 'You want your silver where it can support a pawn dropped on 2d. Advance it to that post.',
        },
        comment:
          '銀は２五、飛車は２八、持ち歩は一枚です。後手にはまだ角２二と歩２三があります。ここを攻めの準備ができた局面として観察し、角の展開によって２四の守りが変わる点を次の枝で確かめます。',
        commentEn:
          'The silver is on 2e, the rook on 2h, and Sente holds one pawn. Gote still has the bishop on 2b and pawn on 2c. Treat this as an attacking setup, then use the branches to examine how bishop development changes the defense of 2d.',
        branches: [
          {
            kind: 'alt',
            moves: '2b3c 7g7f',
            notes: {
              0: '△３三角で２四に利きを足しました。歩を打っても角で取られる形です。',
              1: '▲７六歩で角道を開き、３三の角と向かい合います。角交換になれば、２四の守りが一枚減ります。',
            },
            notesEn: {
              0: '△3三角 adds a guard to 2d, so a dropped pawn could be taken by the bishop.',
              1: '▲7六歩 opens the diagonal and faces the bishop on 3c. If the bishops are traded, 2d loses a defender.',
            },
            asks: {
              1: '後手の角が３三へ出て、銀の攻めを受けています。力ずくで進まず、眠っている大駒を働かせてその角に対抗してください。',
            },
            asksEn: {
              1: 'Gote’s bishop on 3c is holding off your silver. Instead of forcing matters, activate a sleeping major piece to oppose it.',
            },
            comment: '後手角３三が２四を守り、先手角８八も角道を開けました。歩を打てることと、そのあと銀で安全に取り返せることは同じではありません。',
            commentEn:
              'Gote’s bishop on 3c defends 2d, while Sente has opened the bishop on 8h. Being able to drop a pawn does not by itself prove that a later silver capture is safe.',
          },
          {
            kind: 'deviation',
            moves: '6c6d P*2d 2c2d 2e2d',
            notes: {
              0: '△６四歩は飛車先を受けない手です。角も２二にいたままです。',
              1: '▲２四歩と打ち、２三の歩にぶつけます。２五の銀が支えるので、取られれば銀が前へ出ます。▲３四銀と歩を取る手もあります。',
              2: '△同歩と取れば、銀が２四へ出る道が開きます。',
              3: '▲同銀で前線に出ました。後ろの飛車が銀を支え、２三へ進む狙いがあります。',
            },
            notesEn: {
              0: '△6四歩 does nothing to defend against Sente’s rook, and the bishop is still on 2b.',
              1: '▲2四歩 drops a pawn against the one on 2c. The silver on 2e supports it and advances if Gote captures. ▲3四銀, taking a pawn, is also possible.',
              2: '△同歩 captures and lets the silver come to 2d.',
              3: '▲同銀 reaches the front. The rook supports it from behind, and 2c is the next target.',
            },
            asks: {
              1: '後手は飛車先の守りを増やしませんでした。銀の利きを支えに、持ち駒で攻めの拠点を作ってください。',
            },
            asksEn: {
              1: 'Gote did not add a defender on your rook’s file. Use a piece in hand to build an attacking foothold supported by your silver.',
            },
            comment: '銀が２四まで進みました。後手が選んだ歩の捕獲に応じた一例です。実戦では、相手の角の位置と王手の有無も調べながら続きを読みます。',
            commentEn:
              'The silver has reached 2d after Gote’s chosen pawn capture. In a game, continue reading with the bishop’s position and possible checks in view.',
            branches: [
              {
                kind: 'alt',
                moves: '7b6c 7g7f 9c9d',
                notes: {
                  1: '▲７六歩で角道を開き、２二の角と向かい合います。３三の守りの枚数はまだ後手が多いので、突入は急げません。',
                },
                notesEn: {
                  1: '▲7六歩 opens the diagonal to face the bishop on 2b. Gote still has more pieces guarding 3c, so it is too early to break in.',
                },
                comment:
                  '先手角８八の道は開きましたが、３三は後手角２二・金３二・桂２一に守られています。角で銀を守るだけでは、この守備駒の組合せを越えられません。',
                commentEn:
                  'Sente’s bishop diagonal is open, but Gote’s bishop 2b, gold 3b and knight 2a all control 3c. Bishop support alone does not overcome that combination of defenders.',
                branches: [
                  {
                    kind: 'deviation',
                    moves: '2d3c 2a3c',
                    comment:
                      '▲３三銀は△同桂で銀を取られる間違いです。銀を角で守っていても、後手角２二と金３二まで含む取り返しを確認する必要があります。さらに角で桂を取る手の問題を次の失敗例で読みます。',
                    commentEn:
                      '▲3三銀 is a mistake because △同桂 captures the silver. Bishop support alone does not account for Gote’s bishop on 2b and gold on 3b. The next mistaken comparison examines additionally capturing the knight with the bishop.',
                    branches: [
                      {
                        kind: 'deviation',
                        moves: '8h3c+ 2b3c',
                        comment:
                          '▲３三銀は△同桂で銀を取られる間違いです。さらに▲同角成と桂を取る手も選ぶと、△同角で馬まで取られ、先手は銀と角を桂と交換してしまいます。角で取り返すことは強制ではありません。桂が１三へ動いた前の比較と、守備駒の違いを確かめます。',
                        commentEn:
                          '▲3三銀 is a mistake because △同桂 captures the silver. If Sente additionally chooses ▲同角成, △同角 takes the horse: Sente has spent a silver and bishop for a knight. The bishop recapture is optional. Compare the defenders with the earlier position where the knight had moved to 1c.',
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            moves: '9c9d P*2d 6a6b 2d2c+ 3b2c 2e2d 2c2d 2h2d',
            notes: {
              0: '△９四歩を選ぶ比較です。',
              1: '▲２四歩と、銀の利きに支えられた歩を打ちます。',
              2: '△６二金は歩の攻めに直接は応じず、玉の横を補強した手です。',
              3: '▲２三歩成で歩を取り、と金が３二の金と２二の角に当たります。',
              4: '△同金でと金は消えましたが、金が三段目へ引き出されました。',
              5: '▲２四銀で金に当てます。飛車が後ろにいるので、△同金なら▲同飛と金を取り返せます。',
              6: '△同金と銀を取りました。',
              7: '▲同飛で金を取り返します。銀と金の交換で駒得になり、飛車も敵陣の目前まで出ました。',
            },
            notesEn: {
              0: 'This comparison selects △9四歩.',
              1: '▲2四歩 drops a pawn supported by the silver.',
              2: '△6二金 does not answer the pawn directly but strengthens the king’s side.',
              3: '▲2三歩成 takes a pawn, and the tokin attacks both the gold on 3b and the bishop on 2b.',
              4: '△同金 removes the tokin, but the gold has been drawn up to the third rank.',
              5: '▲2四銀 attacks the gold. With the rook behind it, △同金 is met by ▲同飛, winning the gold back.',
              6: '△同金 takes the silver.',
              7: '▲同飛 regains the gold. Sente has traded a silver for a gold, and the rook stands at the edge of enemy territory.',
            },
            asks: {
              3: '打った歩は取られずに残りました。この歩を使って、守りの要である金に働きかけてください。',
              5: '引き出された金が目の前にいます。飛車に支えられた駒をぶつけて、金との交換を迫ってください。',
            },
            asksEn: {
              3: 'Your dropped pawn has survived. Use it to put pressure on the gold, the key defender.',
              5: 'The gold has been drawn out in front of you. Offer a trade with a piece that your rook supports.',
            },
            comment:
              '飛車２四と金の持ち駒を確認します。歩の成りで金を３二から２三へ動かし、銀を２四へ進めて金と交換しました。相手が歩を放置し、その後金で取る応手を選んだ仕組みの比較で、強制手順ではありません。',
            commentEn:
              'Locate rook 2d and the gold in hand. The pawn promotion drew the gold from 3b to 2c, and the silver advanced to 2d to exchange for it. This compares the mechanism against selected replies that leave the pawn and later capture with the gold; it is not forced.',
            branches: [
              {
                kind: 'alt',
                moves: '2a1c 7g7f 2b8h+ 7i8h',
                notes: {
                  1: '▲７六歩で角道を開き、２二の角に当てます。２二の角は飛車の利きにも入っています。',
                  2: '△８八角成と交換し、狙われていた角を逃がしました。',
                  3: '▲同銀で角を手に入れます。飛車は２四に残り、２一への成り込みが見えています。',
                },
                notesEn: {
                  1: '▲7六歩 opens the diagonal onto the bishop on 2b, which the rook attacks as well.',
                  2: '△8八角成 trades off the bishop that was under attack.',
                  3: '▲同銀 gains a bishop in hand. The rook remains on 2d with an open path to promote on 2a.',
                },
                comment:
                  '後手が△１三桂を選び、▲７六歩の後に角を交換する比較です。▲同銀で双方が角を持ち、先手銀は８八へ移ります。ここでは飛車２四を残し、持ち角を使う準備をします。',
                commentEn:
                  'Gote selects △1三桂, then exchanges bishops after ▲7六歩. ▲同銀 gives each side a bishop and puts Sente’s silver on 8h. Keep rook 2d while preparing to use the bishop in hand.',
                branches: [
                  {
                    kind: 'alt',
                    moves: '1d1e',
                    notes: {
                      0: '△１五歩は強い飛車の成りを見送る弱い応手の例です。後手は持ち銀を△２二銀と使う別案もあります。',
                    },
                    notesEn: {
                      0: '△1五歩 is a weak reply that permits a stronger rook promotion. Gote can also consider using the silver in hand with △2二銀.',
                    },
                    comment:
                      '２四の飛車は２一へ成る手と、３四の歩を取る手を選べます。まず成りながら銀３一へ当てる手を優先する枝と、歩取りを優先した弱い比較を分けます。',
                    commentEn:
                      'Rook 2d can promote on 2a or capture the pawn on 3d. Separate prioritizing promotion with an attack on silver 3a from the weaker pawn-capture comparison.',
                    branches: [
                      {
                        kind: 'alt',
                        moves: '2d2a+ 6b6a 2a3a',
                        notes: {
                          0: '▲２一飛成で３一の銀に当たる龍ができます。歩を取るより先に、敵陣へ入って王手を狙える形を作ります。',
                          2: '▲３一龍で銀を取り、王手になります。守りの駒が一枚減りました。',
                        },
                        notesEn: {
                          0: '▲2一飛成 makes a dragon that attacks the silver on 3a. Entering with threats against the king is worth more than taking a pawn.',
                          2: 'The dragon takes the silver on 3a with check, removing a defender.',
                        },
                        comment:
                          '▲２一飛成で銀３一へ当てます。この例で後手が△６一金と動かすと、▲３一龍で銀を取り、玉５一へ王手します。成りと相手玉への当たりを優先した比較です。△６一金やこの続きが強制とはせず、詰みも断定しません。',
                        commentEn:
                          '▲2一飛成 attacks silver 3a. If Gote selects △6一金, ▲3一龍 captures that silver and checks king 5a. This prioritizes promotion and forcing contact with the king, without claiming the gold move is forced or asserting mate.',
                      },
                      {
                        kind: 'deviation',
                        moves: '2d3d 9d9e',
                        comment:
                          '▲３四飛は歩を取りますが、先に▲２一飛成と銀へ当てる機会を見送る弱い選択です。さらに後手が△９五歩を選ぶと、今度は▲３一飛成で銀を王手で取れます。後手には△４二銀打と銀３一を守る別案もあります。',
                        commentEn:
                          '▲3四飛 gains a pawn but is weaker because it misses the earlier promotion against the silver. If Gote additionally selects △9五歩, ▲3一飛成 can now capture silver 3a with check. Gote also has the defensive alternative △4二銀打, guarding silver 3a.',
                        branches: [
                          {
                            kind: 'alt',
                            moves: '3d3a+ B*4a S*4b',
                            comment:
                              '▲３一飛成は銀を取りながら王手です。△４一角打と合駒する応手には、▲４二銀打も王手になります。龍３一が銀４二を斜め一升で守ります。この王手の継続を、次の角打ちの比較と区別します。',
                            commentEn:
                              '▲3一飛成 captures a silver with check. Against the selected interposition △4一角打, ▲4二銀打 checks again. Dragon 3a guards silver 4b with its one-square diagonal move. Distinguish this forcing continuation from the bishop-drop comparison.',
                          },
                          {
                            kind: 'deviation',
                            moves: 'B*3c 3a4b',
                            comment: '角３三を銀４二で受ける応手を選びます。角を使う次の手では、２二への成りだけでなく銀４二を王手で取る手を比べます。',
                            commentEn: 'This selects the silver move to 4b against bishop 3c. Compare promotion on 2b with capturing silver 4b with check.',
                            branches: [
                              {
                                kind: 'alt',
                                moves: '3c4b+',
                                comment: '▲４二角成は銀を取って王手します。静かな２二角成より先に読む、駒を取りながら玉へ迫る手です。',
                                commentEn: '▲4二角成 captures the silver with check. Read this forcing capture before the quieter promotion on 2b.',
                              },
                              {
                                kind: 'deviation',
                                moves: '3c2b+',
                                comment:
                                  '▲２二角成は馬を作りますが、銀４二を王手で取る強い手を見送る比較です。馬の守りだけでなく、その前に指せた王手と駒取りも確認します。',
                                commentEn:
                                  '▲2二角成 makes a horse but passes up the stronger checking capture of silver 4b. Check the available forcing capture as well as the promoted piece’s protection.',
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: 'alt',
        moves: '7a6b 2e2d 2c2d 2h2d',
        notes: {
          0: '後手が銀を６二へ出し、２四を角などで守らない早い比較です。',
          1: '▲２四歩とすぐ仕掛けます。後手は２三を金で守っていません。',
          3: '▲同飛で歩を取り返し、２二の角と８四の歩に当たります。守りが一手遅れると、飛車がすぐ働く例です。',
        },
        notesEn: {
          0: 'Compare Gote developing the silver to 6b before adding a defender of 2d.',
          1: '▲2四歩 strikes at once, since Gote has no gold guarding 2c.',
          3: '▲同飛 regains the pawn and attacks the bishop on 2b and the pawn on 8d. When the defense is one move late, the rook becomes active at once.',
        },
        comment:
          '双方が歩を一枚ずつ持ち、先手飛車が２四へ出ました。後手の選んだ銀の進出と歩の捕獲に対する、守りのない升を使う比較です。歩を取る以外の応手がないという主張ではありません。',
        commentEn:
          'Each side holds one pawn and Sente’s rook reaches 2d. This uses the unguarded square against the selected silver development and pawn capture, without claiming the capture is forced.',
      },
    ],
  },
}
