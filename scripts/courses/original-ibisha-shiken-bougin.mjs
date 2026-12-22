export default {
  id: 'ibisha-vs-shikenbisha--bougin',
  title: '四間飛車への棒銀：３筋の遮断と飛車の道',
  titleEn: 'Climbing Silver against Fourth File Rook: Blockers on the Third File',
  myStrategy: 'ibisha',
  opponentStrategy: 'shikenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source: '四間飛車に対する棒銀の銀３七・２六と３筋の歩交換の構想から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '右銀２六、左銀５七、飛車３八で３筋に向き合う。後手も飛車を４二から３二へ移し、銀３四が飛車同士の間に残る。比較枝は銀がそれたときの飛車捕獲と、その後の歩成り・取り返しを扱う。',
  goalLabel: '飛車の間に残る銀を確認する',
  ideas: [
    {
      ja: '飛車の前に歩を打たれたら、次はと金を作って飛車を追う狙いです。と金ができたら飛車で取れるかを先に見ます。逃げると、と金が何度でも追ってきます。',
      en: 'When a pawn is dropped in front of your rook, the plan is to make a tokin and chase the rook. See in advance whether the rook can take that tokin, because if you run it will keep coming after you.',
    },
    {
      ja: '相手が飛車で歩を取り返して前へ出てきたら、自分の飛車に守られた銀を当てます。飛車は銀と交換できず引くしかないので、銀が手損なしで進みます。',
      en: 'When the opponent recaptures a pawn with the rook, hit it with a silver your own rook protects. The rook cannot afford that trade and has to go back, so your silver has moved up at no cost.',
    },
    {
      ja: '持ち歩を打って攻めたくなったら、先に盤上の駒で取れるものがないか見ます。取り返してきたばかりの駒は、開いた筋で飛車の利きに入っていることがあります。',
      en: 'When you want to drop a pawn to keep an attack going, first look for something your pieces can already take. A piece that has just recaptured may be standing in front of your rook on the file that opened.',
    },
  ],
  goalSfen: 'ln5nl/1ksggbr2/ppp4pp/3ppps2/5P1P1/2P1P2S1/PP1PS3P/1BK1G1R2/LN1G3NL w Pp 1',
  rootComment:
    '四間飛車に対して右銀を２六へ進め、３五の歩から３筋を攻める棒銀です。後手は飛車を３二へ回して受けるので、３筋で飛車どうしが向かい合います。間に立っている後手の銀がどく瞬間に、飛車が成り込めるかを見逃さないでください。',
  rootCommentEn:
    'Against Fourth File Rook, Climbing Silver sends the right silver to 2f and attacks the third file with a push to 3e. Gote shifts the rook to 3b, so the rooks face each other. Watch Gote’s silver standing between them: the moment it steps aside, Sente’s rook may break through.',
  line: {
    moves:
      '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b4b 5i6h 3a3b 6h7h 5a6b 5g5f 6b7b 3g3f 4a5b 4i5h 7b8b 4h3g 7a7b 3g2f 3b4c 7i6h 6c6d 6h5g 5c5d 4g4f 6a6b 3f3e 4b3b 2h3h 3c4b 3e3d',
    notes: {
      3: '△４四歩で角道を止め、角交換を避けています。',
      5: '△３三角で２四を守ります。２筋を直接攻めても破れないため、先手は３筋からの攻めを考えます。',
      6: '▲４八銀が棒銀の出発点です。３七を通って２六へ向かいます。',
      7: '△４二飛で四間飛車です。',
      10: '▲７八玉で舟囲いに入りました。戦いの起こる右側から離れています。',
      14: '▲３六歩で３七を空け、同時に３五での仕掛けも準備します。',
      16: '▲５八金で中央を守ります。攻めの銀が出ていく前に、最低限の守りをそろえます。',
      18: '▲３七銀と空いた升へ進みます。次に２六へ出れば、３五への仕掛けを支えられます。',
      20: '▲２六銀で３五に利かせます。△同歩と取られたときに、銀が前へ出て取り返せます。',
      21: '△４三銀で３四の歩を守ります。３筋の攻めを受ける後手の主役です。',
      24: '▲５七銀で左銀も中央に出します。右銀だけで足りないとき、後から応援に行けます。',
      26: '▲４六歩で４五に歩を進める手を用意します。後手の銀をどかす材料になります。',
      28: '▲３五歩と仕掛けます。△同歩なら▲同銀と前へ出て、３三の角を攻められます。',
      29: '△３二飛で争点の筋に飛車を回し、守りを厚くしました。',
      30: '▲３八飛で飛車を向かい合わせます。３筋が開けば飛車が直接働くので、後手は間の駒を動かしにくくなります。',
      31: '△４二角と引き、角の頭を攻められるのを避けました。',
      32: '▲３四歩と取り込みます。後手は銀か飛車で取り返すことになります。',
    },
    notesEn: {
      3: '△4四歩 closes the diagonal and avoids a bishop trade.',
      5: '△3三角 guards 2d. A direct attack on the second file will not work, so Sente turns to the third.',
      6: '▲4八銀 is the starting point. The silver will go through 3g to 2f.',
      7: '△4二飛 is Fourth File Rook.',
      10: '▲7八玉 enters the Boat Castle, away from the right side where the fight will start.',
      14: '▲3六歩 frees 3g and also prepares contact on 3e.',
      16: '▲5八金 guards the center before the attacking silver leaves.',
      18: '▲3七銀 uses the vacated square. From 2f it will support a push to 3e.',
      20: '▲2六銀 covers 3e, so the silver can recapture there and move forward.',
      21: '△4三銀 protects the pawn on 3d and leads Gote’s defense of the third file.',
      24: '▲5七銀 brings the left silver to the center as a reserve for the attack.',
      26: '▲4六歩 prepares a push to 4e, a way to dislodge Gote’s silver later.',
      28: '▲3五歩 opens the attack. If △同歩, ▲同銀 advances against the bishop on 3c.',
      29: '△3二飛 shifts the rook to the contested file.',
      30: '▲3八飛 faces Gote’s rook. If the file opens it acts at once, so Gote’s pieces in between are tied down.',
      31: '△4二角 steps back before the bishop can be attacked.',
      32: '▲3四歩 captures. Gote will recapture with the silver or the rook.',
    },
    asks: {
      18: '玉の守りは足りています。右の銀を、飛車と協力して３筋を攻められる場所へ運び始めてください。',
      20: '銀をもう一歩進めれば、３五での歩のぶつかりを支えられます。飛車先の歩の後ろに控える位置へ進めてください。',
      28: '二枚の銀と飛車の準備ができました。銀が支えている場所から戦いを始めてください。',
      30: '後手の飛車が３筋へ来て、守りの枚数が増えました。こちらも同じ筋に力を足してください。',
    },
    asksEn: {
      18: 'Your king is safe enough. Start bringing the right silver to where it can attack the third file together with the rook.',
      20: 'One more step and the silver will support contact on 3e. Take it to the square behind your rook’s pawn.',
      28: 'Both silvers and the rook are ready. Open the fight on the square your silver supports.',
      30: 'Gote’s rook has joined the defense on this file. Add your own strength to the same file.',
    },
    branches: [
      {
        kind: 'main',
        moves: '4c3d 4f4e',
        notes: {
          0: '△同銀と取りました。この銀が飛車どうしの間に立ち、後手の飛車を守る壁になっています。',
          1: '▲４五歩が誘いの一手です。銀で取れば３筋が空き、先手の飛車が３二の飛車に届きます。',
        },
        notesEn: {
          0: '△同銀 recaptures. The silver stands between the rooks and shields Gote’s rook.',
          1: '▲4五歩 is the bait. If the silver takes, the third file opens and Sente’s rook reaches the one on 3b.',
        },
        asks: {
          1: '飛車どうしの間に、後手の銀が一枚だけ立っています。その銀を持ち場から誘い出してください。',
        },
        asksEn: {
          1: 'One of Gote’s silvers stands alone between the two rooks. Lure it away from its post.',
        },
        comment:
          '銀３四が残っているので、先手飛車３八はまだ後手飛車３二を取れません。歩４五を取れるかは、取る駒を動かしたあとの盤面で判断します。比較枝では銀で取る具体的な失敗を追います。',
        commentEn:
          'The silver on 3d still blocks Sente’s rook from capturing the rook on 3b. Assess a capture of the pawn on 4e from the resulting position. The comparison follows the concrete mistake of capturing with the silver.',
        branches: [
          {
            kind: 'deviation',
            moves: '3d4e 3h3b+ 2c2d P*3d 1c1d',
            notes: {
              0: '△同銀と取ると、３筋の壁がなくなります。',
              1: '▲３二飛成で飛車を取り、龍を作ります。▲４五歩の狙いがそのまま実現しました。',
              2: '△２四歩は２筋の歩に働きかける手ですが、龍の攻めは止まりません。',
              3: '▲３四歩と打ち、３三へ成る手を見せます。角や桂の近くに攻めの拠点ができました。',
            },
            notesEn: {
              0: '△同銀 removes the wall on the third file.',
              1: '▲3二飛成 takes the rook and makes a dragon, exactly what the push to 4e was aiming for.',
              2: '△2四歩 plays on the second file but does nothing about the dragon.',
              3: '▲3四歩 threatens to promote on 3c, building a foothold near the bishop and knight.',
            },
            asks: {
              1: '銀が誘いに乗って横へ動きました。開いた筋を使って、一番大きな得をしてください。',
            },
            asksEn: {
              1: 'The silver took the bait and moved aside. Use the open file for the biggest possible gain.',
            },
            comment: '竜３二と持ち飛車があります。次の角の展開と、と金を作る比較を分けます。と金や竜への桂２一の取り返しも数えます。',
            commentEn:
              'Sente has a dragon on 3b and a rook in hand. Compare developing the bishop with making a tokin, including knight 2a’s captures of the resulting pieces.',
            branches: [
              {
                kind: 'alt',
                moves: '8h4d',
                comment: '▲４四角と角を中央へ使う選択です。持ち飛車も残し、と金を急ぐ手と比べます。',
                commentEn: '▲4四角 develops the bishop centrally while retaining the rook in hand. Compare this with rushing the pawn promotion.',
              },
              {
                kind: 'deviation',
                moves: '3d3c+ 4b3c',
                comment: '▲３三歩成は、この比較では角の展開を見送る弱い手です。△同角でと金は残りません。続けて角を取る場合も桂２一を数えます。',
                commentEn:
                  '▲3三歩成 is the weaker comparison here, passing up bishop development. △同角 removes the tokin. Also count knight 2a before recapturing that bishop.',
                branches: [
                  {
                    kind: 'alt',
                    moves: 'R*3a',
                    comment: '▲３一飛打で持ち飛車を使い、桂２一へ横に当てます。竜３二も残っています。',
                    commentEn: '▲3一飛打 uses the rook in hand to attack knight 2a horizontally, while retaining the dragon on 3b.',
                  },
                  {
                    kind: 'deviation',
                    moves: '3b3c 2a3c',
                    comment:
                      '▲同竜は△同桂まで数えます。竜は残らず、先手は飛車と角、後手は飛車と歩三枚を持ちます。先に後手飛車を取った分の交換も含め、今の竜だけを見て駒得を決めません。',
                    commentEn:
                      'Count ▲同竜 through △同桂. The dragon is gone: Sente holds a rook and bishop, and Gote a rook and three pawns. Include the earlier capture of Gote’s rook when counting the entire exchange.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            moves: 'P*3f 4e4d 3f3g+',
            notes: {
              0: '△３六歩は先手の飛車の利きを止める反撃です。放っておくと３七で成られます。',
              1: '▲４四歩と攻め合いを選びました。歩を取りながら４三への成りを狙います。',
              2: '△３七歩成で、と金が飛車に当たりました。',
            },
            notesEn: {
              0: '△3六歩 cuts the file of Sente’s rook and threatens to promote on 3g.',
              1: '▲4四歩 chooses a race, taking a pawn and aiming to promote on 4c.',
              2: '△3七歩成 makes a tokin that attacks the rook.',
            },
            comment: 'と金が飛車に当たっています。攻め合いを続ける前に、このと金を取れるか、逃げるとどうなるかを比べます。',
            commentEn: 'The tokin attacks Sente’s rook. Before going on with the race, compare capturing it with moving the rook away.',
            branches: [
              {
                kind: 'main',
                moves: '3h3g',
                notes: {
                  0: '▲３七同飛。飛車に当たっていたと金を、そのまま飛車で取り除きます。４四の歩は残り、４三への成りも狙えます。',
                },
                notesEn: {
                  0: '▲3七同飛 removes the tokin with the very rook it attacked. The pawn stays on 4d and still threatens to promote on 4c.',
                },
                asks: {
                  0: 'と金が飛車に当たっています。逃げると追われ続けます。どう応じますか？',
                },
                asksEn: {
                  0: 'The tokin attacks your rook, and it will keep chasing if the rook runs. How do you answer?',
                },
              },
              {
                kind: 'deviation',
                moves: '3h3i 3g3h',
                punishNote: '▲３九飛と逃げても、と金は残って△３八とと追ってきます。３七で取っておけば、反撃はそこで終わっていました。',
                punishNoteEn: '▲3九飛 leaves the tokin alive, and it chases again with △3八と. Taking it on 3g would have ended the counterattack.',
                notes: {
                  0: '▲３九飛と引くと、と金が残ります。３七で取れた駒を見逃した手です。',
                  1: '△３八とと追ってきました。と金を守る後手の駒はありません。',
                },
                notesEn: {
                  0: '▲3九飛 leaves the tokin on the board. It missed the capture on 3g.',
                  1: 'The tokin follows to 3h, where none of Gote’s pieces protects it.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '3i3h',
                    notes: {
                      0: '▲３八同飛。追ってきたと金には守りがないので、ここで取り切れます。',
                    },
                    notesEn: {
                      0: '▲3八同飛 takes the tokin. It came forward without protection, so there is a second chance to remove it.',
                    },
                  },
                  {
                    kind: 'deviation',
                    moves: '3i5i 3h4i',
                    punishNote: '▲５九飛とまた逃げると、と金が４九へ寄って飛車に当たり続けます。守りのない３八のと金を取れば解決していました。',
                    punishNoteEn:
                      '▲5九飛 runs again, and the tokin steps to 4i to keep attacking the rook. Taking the unprotected tokin on 3h would have solved the problem.',
                    notes: {
                      0: '▲５九飛と中央へ逃げました。３八のと金は守られていなかったので、取るべきところです。',
                      1: '△４九とと飛車に当て続けますが、このと金も守られていません。',
                    },
                    notesEn: {
                      0: '▲5九飛 runs to the center. The tokin on 3h was unprotected and should have been taken.',
                      1: 'The tokin attacks the rook again from 4i, still without protection.',
                    },
                    comment:
                      '後手と金４九は飛車５九へ横に利いています。先手歩４四を先に成ると、その間に飛車を取られるため、攻めの歩と自分の飛車への当たりを一緒に確認します。',
                    commentEn:
                      'Gote’s tokin on 4i attacks rook 5i sideways. Promoting the pawn on 4d first allows that rook capture; read the attack on Sente’s rook alongside the attacking pawn.',
                    branches: [
                      {
                        kind: 'alt',
                        moves: '5i4i',
                        notes: {
                          0: '▲同飛でと金を消します。攻めの歩を成る前に、自分の飛車を狙う駒を片づけました。',
                        },
                        notesEn: {
                          0: '▲同飛 eliminates the tokin, removing the threat to Sente’s rook before the pawn promotes.',
                        },
                        comment:
                          '▲４九飛で先に反撃のと金を取ります。飛車は４筋へ移り、歩４四を後ろから守ります。歩の成りを急ぐ前に、自分の飛車を取る駒を取り除いた順です。',
                        commentEn:
                          '▲4九飛 first removes the counterattacking tokin. The rook transfers to the fourth file and guards pawn 4d from behind. Remove the attacker of the rook before rushing the pawn promotion.',
                        branches: [
                          {
                            kind: 'deviation',
                            moves: '5b4c 4d4c+ 3d4c',
                            notes: {
                              0: '△４三金は歩の成りを防ごうとした手ですが、歩の前に金を差し出しています。',
                              1: '▲同歩成で金を取り、と金が飛車と角にも当たります。歩一枚の働きとしては十分な成果です。',
                              2: '△同銀でと金を取り返しましたが、銀が４九の飛車の利きに入りました。',
                            },
                            notesEn: {
                              0: '△4三金 tries to stop the promotion but offers a gold to the pawn.',
                              1: '▲同歩成 wins the gold, and the tokin attacks the rook and bishop as well.',
                              2: '△同銀 removes the tokin, but the silver is now in range of the rook on 4i.',
                            },
                            asks: {
                              1: '後手の金が、攻めの拠点の正面に出てきました。得をしながら敵陣へ入ってください。',
                            },
                            asksEn: {
                              1: 'Gote’s gold has stepped in front of your advanced pawn. Enter enemy territory with a gain.',
                            },
                            comment: '後手銀４三が最初のと金を取りました。飛車４九から銀４三を取れるため、歩を打ち直す前にその捕獲を比べます。',
                            commentEn:
                              'Gote’s silver on 4c has captured the first tokin. Rook 4i can now capture that silver, so compare the capture before redropping a pawn.',
                            branches: [
                              {
                                kind: 'alt',
                                moves: '4i4c+',
                                comment: '▲４三飛成で銀を取り、竜になります。持ち歩を打つ前に、すでに取れる駒を確認した例です。',
                                commentEn: '▲4三飛成 captures the silver and promotes. Check existing captures before spending a pawn from hand.',
                              },
                              {
                                kind: 'deviation',
                                moves: 'P*4d 4c5b 4d4c+',
                                comment:
                                  '▲４四歩打は銀をすぐ取る手を見送る弱い比較です。△５二銀を選んだ後は▲４三歩成で拠点を作り直し、飛車３二と角４二へ当てます。飛車４九がと金を守り、先手は金と歩二枚、後手は歩一枚を持ちます。',
                                commentEn:
                                  '▲4四歩打 is the weaker comparison, passing up the immediate silver capture. After the selected △5二銀, ▲4三歩成 rebuilds an anchor attacking rook 3b and bishop 4b. Rook 4i guards the tokin. Sente holds a gold and two pawns; Gote holds one pawn.',
                              },
                            ],
                          },
                        ],
                      },
                      {
                        kind: 'deviation',
                        moves: '4d4c+ 4i5i 4c3b 5i5h 6i5h',
                        comment:
                          '▲４三歩成を急ぐと、△５九とで飛車を取られます。▲３二とで後手飛車を取り返しても、△５八とで金を取られ、▲同金まで進むと飛車交換に加えて金を歩と交換した損が残ります。先に▲４九飛と反撃のと金を取る順と比較します。',
                        commentEn:
                          'Rushing ▲4三歩成 allows △5九と to capture the rook. Even after ▲3二と takes Gote’s rook, △5八と captures a gold. After ▲同金, the rooks have been exchanged but Sente has additionally lost a gold for a pawn. Compare first removing the counterattacking tokin with ▲4九飛.',
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            moves: '5b5c 5g4f',
            notes: {
              0: '△５三金で４四の歩を守り、中央を厚くしました。',
              1: '▲４六銀で４五の歩を支えます。控えていた左銀が、右銀と並んで攻めに加わりました。',
            },
            notesEn: {
              0: '△5三金 protects the pawn on 4d and thickens the center.',
              1: '▲4六銀 supports the pawn on 4e. The reserve silver joins the attack beside the right one.',
            },
            asks: {
              1: '右の銀と飛車だけでは、４筋の攻めが足りません。突き出した歩を支える駒を増やしてください。',
            },
            asksEn: {
              1: 'The right silver and rook alone are not enough on the fourth file. Add support to the pawn you pushed there.',
            },
            comment:
              '先手は銀二枚を２六と４六へ出しました。後手の４四歩が４五の先手歩を取ると銀４六への当たりにもなるため、銀を加えただけで攻めの成功とは決めません。',
            commentEn:
              'Sente now has silvers on 2f and 4f. Gote’s pawn capture from 4d to 4e would also attack the silver on 4f. Adding another silver alone does not prove the attack succeeds.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '3b3d 2f3e 3d3b',
        notes: {
          0: '△同飛と飛車で取ると、３四に大駒が出てきます。',
          1: '▲３五銀で飛車に当てます。３八の飛車が銀を支えているので、△同飛なら▲同飛と取り返せます。',
          2: '△３二飛と引かせたことで、先手は銀を前へ進めながら手番を得ました。',
        },
        notesEn: {
          0: '△同飛 recaptures with the rook, bringing a major piece out to 3d.',
          1: '▲3五銀 attacks the rook. Sente’s rook on 3h supports the silver, so △同飛 is met by ▲同飛.',
          2: '△3二飛 retreats, so Sente’s silver advanced with a gain of time.',
        },
        asks: {
          1: '後手は飛車で取り返してきました。味方の飛車に守られた場所へ進み、その大駒を攻めてください。',
        },
        asksEn: {
          1: 'Gote recaptured with the rook. Step to a square your own rook protects and attack it.',
        },
        comment:
          '後手飛車が３二へ戻り、先手銀は３五へ進みました。銀で取る本線では３四銀が残ります。取り返す駒を変えると、安い駒で大駒へ当てる手が生まれる違いを確認します。',
        commentEn:
          'Gote’s rook returns to 3b while Sente’s silver develops to 3e. The silver-recapture main line instead leaves a silver on 3d. Changing the recapturing piece allows a cheaper piece to attack the major piece.',
      },
    ],
  },
}
