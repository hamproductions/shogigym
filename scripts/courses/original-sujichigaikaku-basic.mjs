export default {
  id: 'sujichigaikaku--basic',
  title: '筋違い角：角の目標と向かい飛車の準備',
  titleEn: 'Wrong-Diagonal Bishop: Targets and Opposing Rook Preparation',
  myStrategy: 'sujichigaikaku',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '早い角交換と４五角打という標準的な戦法の定義を新ペタショック定跡（MIT）の収録手と照合。歩を取る角、守る飛車・銀、向かい飛車の駒組みを独立した比較に組み直し、説明を新しく執筆。',
  goalFormation:
    '早い角交換から角４五で３四と６三を狙う。歩を取った角は５六へ戻し、銀６六・桂７七と飛車８八を組み合わせる。中央の銀による歩取りと、銀に支えられた８筋の歩交換・歩打ちを別の枝で読む。',
  goalLabel: '角の目標と銀の支えを分けて読む',
  ideas: [
    {
      ja: '早く角を交換したら、守りのない歩を二つ同時に狙える升へ打ちます。相手は一手で両方を守りにくく、残ったほうを取れます。どちらも守られなければ、成れるほうを選びます。',
      en: 'After an early bishop trade, drop yours where it hits two unguarded pawns. They can hardly cover both in one move, so you take the other. If they guard neither, take the one that lets you promote.',
    },
    {
      ja: '敵陣の近くで歩を取った角は、次に歩や飛車で追われます。追われるたびに相手の駒が前へ出るので、早めに自陣へ戻します。戻り先は、相手の弱い歩をまだにらめる升にします。',
      en: 'A bishop that has grabbed a pawn near their camp will be chased, and every chase brings one of their pieces forward. Bring it home early, to a square where it still eyes a weak pawn.',
    },
    {
      ja: '自分の角に歩が当たったら、逃げる前に、その歩を取れる味方を探します。銀で取れるなら、角は動かずに済み、持ち歩まで増えます。',
      en: 'When a pawn attacks your bishop, look for a piece that can take the pawn before you move away. If a silver can, the bishop stays where it is and you gain a pawn in hand.',
    },
    {
      ja: '角が遠くからにらんでいる升へ、飛車や銀の力も重ねます。角に守られた升なら、玉のすぐ前に歩を打っても玉では取れません。遠くの駒が支えると、歩一枚でも玉に迫れます。',
      en: 'Point your rook and silver at the square your distant bishop already eyes. A pawn dropped there, right in front of the king, cannot be taken by the king. With far-off support, even one pawn is a real threat.',
    },
  ],
  goalSfen: 'lnkg3nl/2s1gr3/pppp2spp/4pp3/9/1PPSB4/P1NPPPPPP/1RG6/L3KGSNL w Pb 1',
  rootComment:
    '早い段階で角を交換し、４五に打ち直して３四か６三の歩を狙う作戦です。普通とは違う斜線に角がいるので、歩を取ったあとの戻り場所を考えておく必要があります。歩得をしたら飛車を８八へ回し、５六の角と銀と桂を合わせて、８筋から攻める形を目指してください。',
  rootCommentEn:
    'Sente trades bishops at once, then drops one on 4e to go after the pawn on 3d or 6c. The bishop now lives on the other set of diagonals, so plan where it will settle after taking a pawn. With the extra pawn, Sente swings the rook to 8h and combines it with the bishop on 5f, a silver and a knight for an attack on the eighth file.',
  line: {
    moves: '7g7f 3c3d 8h2b+ 3a2b B*4e',
    notes: {
      2: '▲２二角成と交換し、すぐに使える角を手に入れます。',
      3: '△同銀で双方が角を持ちます。',
      4: '▲４五角は３四と６三の両方に利きます。後手は一度に両方を守りにくく、先手は歩を一枚得られます。',
    },
    notesEn: {
      2: '▲2二角成 trades to get a bishop Sente can use immediately.',
      3: '△同銀 gives each side a bishop in hand.',
      4: '▲4五角 hits both 3d and 6c. Gote can hardly guard both in one move, so Sente wins a pawn.',
    },
    asks: {
      4: '後手陣には、守りの利いていない歩が二枚あります。両方を同時に狙える打ち場所を見つけてください。',
    },
    asksEn: {
      4: 'Gote has two unguarded pawns. Find the drop that targets both at once.',
    },
    comment: '角４五から３四と６三の二方向を盤上で追ってください。後手がどちらの歩を守るかで、先手角の進路が変わります。',
    commentEn: 'Trace both diagonals from bishop 4e to 3d and 6c. Gote’s choice of which pawn to defend changes the bishop’s route.',
    branches: [
      {
        kind: 'main',
        moves: '8b6b 4e3d 6b4b 3d5f',
        notes: {
          0: '△６二飛で６三への成り込みを防ぎました。もう一方の歩は守れていません。',
          1: '▲３四角で歩得しました。角は２三と４三の歩にも当たっています。',
          2: '△４二飛で４三を守りました。次に４筋の歩を突いて角を追う準備にもなります。',
          3: '▲５六角は自陣で安定し、６五と７四を通して８三をにらみます。８筋を攻める作戦の軸になる位置です。',
        },
        notesEn: {
          0: '△6二飛 stops a promotion on 6c but leaves the other pawn unprotected.',
          1: '▲3四角 wins the pawn. The bishop also attacks the pawns on 2c and 4c.',
          2: '△4二飛 protects 4c and supports a later push on that file against Sente’s bishop.',
          3: '▲5六角 is secure and eyes 8c through 6e and 7d. It will anchor the attack on the eighth file.',
        },
        asks: {
          1: '後手は成り込まれる方を守りました。残ったもう一つの狙いを実行してください。',
          3: '敵陣の近くにいる角は、このままだと追われます。歩得を守りながら、８筋方面もにらめる場所へ戻してください。',
        },
        asksEn: {
          1: 'Gote guarded against the promotion. Carry out your other threat.',
          3: 'A bishop this close to Gote’s camp will be chased. Bring it back to a safe square that also looks toward the eighth file.',
        },
        branches: [
          {
            kind: 'main',
            moves: '7a7b 7i8h 5a6b 8h7g 6b7a 2h8h 4a5b 8g8f 5c5d 7g6f 4c4d 8i7g 2b3c 6i7h',
            notes: {
              0: '△７二銀で８三の歩を守りました。',
              1: '▲８八銀は７七を経由して６六へ向かう銀の第一歩です。',
              3: '▲７七銀で８八が空き、飛車を回れるようになりました。',
              5: '▲８八飛で向かい飛車です。角と飛車が８三で交わるので、８筋の歩を進める攻めに力が出ます。',
              7: '▲８六歩で８筋の歩を伸ばし始めます。',
              9: '▲６六銀で桂に７七を譲り、銀は中央にも７五にも出られるようになります。',
              11: '▲７七桂で８五に利かせます。飛車、角、銀、桂が左側に集まりました。',
              13: '▲７八金で飛車のいる８八を守り、角を打ち込まれる隙を減らします。',
            },
            notesEn: {
              0: '△7二銀 protects the pawn on 8c.',
              1: '▲8八銀 is the first step of a silver bound for 6f via 7g.',
              3: '▲7七銀 vacates 8h so that the rook can move there.',
              5: '▲8八飛 is Opposing Rook. Rook and bishop now converge on 8c, giving weight to an eighth-file pawn advance.',
              7: '▲8六歩 starts the eighth-file pawn forward.',
              9: '▲6六銀 hands 7g to the knight and can step to the center or to 7e.',
              11: '▲7七桂 covers 8e. Rook, bishop, silver and knight are now all working on the left.',
              13: '▲7八金 protects 8h where the rook stands and reduces the room for bishop drops.',
            },
            asks: {
              5: '角は８三をにらんでいます。飛車の力もその筋に加えて、攻める場所を一つに絞ってください。',
              11: '銀が場所を譲りました。８五の歩を後ろから応援できる駒を、そこへ跳ねさせてください。',
            },
            asksEn: {
              5: 'Your bishop eyes 8c. Add the rook’s power on the same file and concentrate the attack.',
              11: 'The silver has made room. Develop the piece that can support a pawn on 8e from there.',
            },
            comment:
              '角の歩取りと飛車の配置替えは別の仕事です。銀６六が６五・５五・７五へ、桂７七が６五・８五へ利くことを確認します。次は中央の歩取りと８筋への銀の支えを比較します。',
            commentEn:
              'The bishop’s pawn capture and the rook transfer are separate jobs. Silver 6f controls 6e, 5e and 7e; knight 7g controls 6e and 8e. Next compare a central pawn capture with silver support on the eighth file.',
            branches: [
              {
                kind: 'alt',
                moves: '5d5e 6f5e 4b4c 5e6f',
                notes: {
                  0: '△５五歩は５六の角に当てて追い払おうとする手です。',
                  1: '▲同銀で歩を取ります。角を逃げずに済み、持ち歩も二枚になりました。銀は４四の歩にも当たっています。',
                  2: '△４三飛で浮いた歩を守りました。',
                  3: '▲６六銀と戻り、攻めの形を作り直します。歩得を増やしたので無理をしません。',
                },
                notesEn: {
                  0: '△5五歩 tries to drive away the bishop on 5f.',
                  1: '▲同銀 takes the pawn, so the bishop can stay and Sente holds two pawns. The silver also attacks the pawn on 4d.',
                  2: '△4三飛 protects the pawn on 4d.',
                  3: '▲6六銀 returns to rebuild the formation. With the extra pawn there is no need to force matters.',
                },
                asks: {
                  1: '角が歩で狙われました。その歩に利いている駒があるかを確かめて、得な応じ方を選んでください。',
                },
                asksEn: {
                  1: 'A pawn attacks your bishop. Check whether one of your pieces reaches that pawn, and choose the profitable reply.',
                },
                comment:
                  '△５五歩を▲同銀で取る比較です。△４三飛に銀は６六へ戻り、先手の持ち歩は二枚です。銀５五は角５六の斜線上にはいなかったため、この後退で角道が新しく開いたとは数えません。',
                commentEn:
                  'Compare △5五歩 ▲同銀. Against △4三飛 the silver returns to 6f, leaving Sente two pawns in hand. Silver 5e was not on bishop 5f’s diagonal, so the retreat does not newly open that bishop line.',
                branches: [
                  {
                    kind: 'alt',
                    moves: '7a8b 6f7e 1c1d 8f8e 2c2d 8e8d 8c8d P*8c',
                    notes: {
                      1: '▲７五銀で８四に利かせます。８筋で歩がぶつかったときに、銀が後ろから支えます。',
                      3: '▲８五歩で８四での接触を準備します。',
                      5: '▲８四歩とぶつけます。角・銀・飛車の利きが８筋に集まった時を選びました。',
                      7: '▲８三歩の王手です。５六の角が支えているので玉では取れず、銀で取られても角で取り返せます。',
                    },
                    notesEn: {
                      1: '▲7五銀 covers 8d, ready to back up contact on the eighth file.',
                      3: '▲8五歩 prepares contact on 8d.',
                      5: '▲8四歩 makes contact now that bishop, silver and rook are all aimed at the eighth file.',
                      7: '▲8三歩 gives check. The bishop on 5f protects the pawn, so the king cannot take it; if the silver does, the bishop can capture there.',
                    },
                    asks: {
                      7: '歩を取り返す前に、もっと厳しい手があります。遠くから利いている角を頼りに、玉へ迫ってください。',
                    },
                    asksEn: {
                      7: 'There is something sharper than recapturing the pawn. Trust your distant bishop and go straight at the king.',
                    },
                    comment:
                      '先手は銀を７五へ運んでから８筋を接触させます。後手が１四歩・２四歩と別の筋を進める間に、銀７五で８四を支える形を作ります。△８四同歩には、銀で取る前に▲８三歩打の王手を選びます。角５六が６五・７四を通って歩８三を守っています。後手の歩８四はまだ残り、飛車８八の線を遮っています。先手の元の８筋の歩は取られたので二歩ではありません。ここからの受けも必要で、突破を断定する図ではありません。',
                    commentEn:
                      'Develop the silver to 7e before contact on the eighth file. The selected △1四歩 and △2四歩 let Sente arrange silver support for 8d. After △同歩 on 8d, choose the checking ▲8三歩打 before a silver recapture. Bishop 5f guards pawn 8c through 6e and 7d. Gote’s pawn remains on 8d, blocking rook 8h’s file. The drop is not nifu because Sente’s original eighth-file pawn was captured. Gote must still answer the check; this diagram does not establish a breakthrough.',
                  },
                  {
                    kind: 'alt',
                    moves: '4c4b 8f8e B*3b 9g9f 3b7f',
                    notes: {
                      0: '△４二飛は金５二に守られます。',
                      1: '▲８五歩で８筋の歩を伸ばします。',
                      2: '△３二角は遠くから７六の歩を狙う打ち込みです。',
                      3: '▲９六歩はこの比較で選んだ応手です。',
                      4: '△７六角で歩を取られましたが、後手の角も先手陣の近くまで出てきています。',
                    },
                    notesEn: {
                      0: '△4二飛 is guarded by gold 5b.',
                      1: '▲8五歩 advances the eighth-file pawn.',
                      2: '△3二角 aims at the pawn on 7f from a distance.',
                      3: '▲9六歩 is the selected reply for this comparison.',
                      4: '△7六角 takes the pawn, bringing Gote’s bishop close to Sente’s camp.',
                    },
                    comment:
                      '中央の歩５五を銀で取った後の別の比較です。後手角は飛車４二に守られた３二へ打たれ、４三・５四・６五を通って７六の歩を取る応手を選びます。ここで先手が歩を進める手と、飛車で角へ当てる手を区別します。',
                    commentEn:
                      'This comparison follows the silver’s capture of pawn 5e. Gote drops the bishop on 3b, guarded by rook 4b, then selects the pawn capture on 7f through 4c, 5d and 6e. Distinguish Sente advancing the pawn from using the rook to attack the bishop.',
                    branches: [
                      {
                        kind: 'deviation',
                        moves: '8h8f 7f4c',
                        comment:
                          '▲８六飛は横の角７六へ当たる手ですが、この比較では８四歩から歩を交換する攻めを先にする手より評価を落とします。角への当たりだけで最善とは数えません。△４三角と飛車４二に守られる升へ戻る応手を選ぶと、角を追っただけで駒を取ったわけではありません。',
                        commentEn:
                          '▲8六飛 attacks bishop 7f along the rank, but is weaker here than first making contact with ▲8四歩. An attack on the bishop does not establish the best move. The selected △4三角 retreats to a square guarded by rook 4b; chasing the bishop has not won a piece.',
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            kind: 'deviation',
            moves: '1c1d 5f8c+',
            notes: {
              0: '△１四歩は８三の守りを省いた手です。',
              1: '▲８三角成で歩を取り、馬を作ります。守りの銀が７二に来る前だけのチャンスです。',
            },
            notesEn: {
              0: '△1四歩 neglects the defense of 8c.',
              1: '▲8三角成 takes a pawn and makes a horse, a chance that exists only before the silver reaches 7b.',
            },
            asks: {
              1: '後手は８筋を守りませんでした。戻した角がどこをにらんでいたかを思い出してください。',
            },
            asksEn: {
              1: 'Gote left the eighth file undefended. Recall what your withdrawn bishop has been looking at.',
            },
            comment: '△１四歩と７二銀の守りを省く例です。▲８三角成で歩を取って成れます。後手銀７一は８三へ届かず、飛車４二も８三を守っていません。',
            commentEn:
              '△1四歩 omits the silver’s guard from 7b. ▲8三角成 captures the pawn and promotes. Silver 7a cannot reach 8c, and rook 4b does not guard it.',
          },
        ],
      },
      {
        kind: 'deviation',
        moves: '9c9d 4e6c+',
        notes: {
          0: '△９四歩は二つの狙いのどちらも守っていません。',
          1: '▲６三角成で歩を取りながら馬を作ります。３四の歩を取るより、敵陣で成れる方が大きな得です。',
        },
        notesEn: {
          0: '△9四歩 defends against neither of Sente’s threats.',
          1: '▲6三角成 takes a pawn and makes a horse. Promoting in Gote’s camp is worth more than taking on 3d.',
        },
        asks: {
          1: 'どちらの歩も取れます。取ったあとに角が強くなるのはどちらかを考えてください。',
        },
        asksEn: {
          1: 'You can take either pawn. Consider which capture leaves your bishop stronger.',
        },
        comment:
          '△９四歩と６三を守らない例には▲６三角成があります。６二の升を空けたままなので、飛車８二は歩６三を守っていません。相手が守る手を指した本筋と区別します。',
        commentEn:
          'After △9四歩 omits the defense of 6c, ▲6三角成 captures and promotes. Rook 8b does not guard pawn 6c with 6b still empty. Distinguish this omission from the defended main example.',
      },
    ],
  },
}
