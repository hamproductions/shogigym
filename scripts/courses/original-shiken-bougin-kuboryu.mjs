export default {
  id: 'shikenbisha-vs-bougin--kuboryu',
  title: '久保流の四間飛車：６五歩から角を使い直す',
  titleEn: 'Kubo-Style Fourth File Rook: From △6五歩 to a Redeployed Bishop',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '棒銀に対する６五歩と３筋への飛車転換を新ペタショック定跡（MIT）の候補と照合。角交換後の打ち直し、銀の活動と飛車の再配置を独立した比較として構成し、説明を新しく執筆。',
  goalFormation:
    '後手四間飛車から飛車を３二へ移し、先手棒銀の３五歩に６五歩で応じる。比較枝で４五歩による角道の開通、角の交換と２七への打ち直し、馬４九と銀４五の活動を読む。',
  goalLabel: '歩の接触から大駒の交換後まで数える',
  ideas: [
    {
      ja: '相手の銀が飛車の前に出て、隣の歩も一つ上がっていたら、次はその隣の筋で仕掛けてきます。ぶつかる前に飛車をその筋へ回しておけば、交換で開いた筋を自分の飛車も使えます。',
      en: 'When their silver is out in front of the rook and the next pawn has stepped up, that neighboring file is where they will strike. Move your rook there first, and a file opened by trades is yours to use as well.',
    },
    {
      ja: '角道を開く前に、相手が歩や銀で線を止める升へ自分の歩を利かせます。止めに来た駒を取れるので、開いた角道が閉じにくくなります。',
      en: 'Before you open your bishop’s line, post a pawn so that it covers the square where they would block. Whatever they put in the way can be captured, so the line stays open.',
    },
    {
      ja: '銀が飛車に狙われたとき、逃げずに角道を開いて相手の角に当てる手があります。銀を取られても角を取り、角が去った筋に飛車の利きも通るなら、逃げるより得です。',
      en: 'When a rook attacks your silver, you may be able to ignore it and open your bishop onto theirs. If you win the bishop in return and your own rook’s file opens as it leaves, that beats retreating.',
    },
    {
      ja: '攻めの銀が前へ出たら、銀が通ってきた後ろの升を見ます。銀は離れた升を守れないので、空いた升に角を打つと、飛車に当てながら馬を作る狙いができます。',
      en: 'When an attacking silver has climbed forward, look at what it left behind. It no longer guards those squares, so a bishop dropped there can hit the rook and prepare to promote.',
    },
  ],
  goalSfen: 'ln1g3n1/1ks1g1r1l/ppp2sbpp/4ppp2/3p2PP1/2P1PP1S1/PP1PS3P/1BKGG2R1/LN5NL b - 1',
  rootComment:
    '先手の棒銀が３筋から攻めてくるのを、後手四間飛車が飛車の転回と６筋の歩で迎え撃つ指し方です。６筋の歩を伸ばしておくと、角道を開いたときに先手が歩や銀で斜線を止めにくくなります。前に出た銀の背後にできる隙と、角の打ち込み場所を探しながら進めてください。',
  rootCommentEn:
    'Gote’s Fourth File Rook meets a Climbing Silver attack on the third file by redeploying the rook and advancing the sixth-file pawn. That pawn makes it hard for Sente to block the bishop diagonal once it opens. Look for the gaps behind the advanced silver and for squares where a bishop can be dropped.',
  line: {
    moves:
      '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b4b 5g5f 3a3b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 6i6h 5c5d 3g3f 3b4c 4g4f 6c6d 4h3g 1a1b 3g2f 4b3b 3f3e 6d6e',
    asks: {
      29: '先手は３筋の歩を突いて銀を進める構えです。戦いが始まる前に、飛車をそこへ備える手はどれですか？',
      31: '後で角道を開くつもりです。先手が歩や銀で斜線を止められないよう、先に指しておく手はどれですか？',
    },
    asksEn: {
      29: 'Sente is ready to push on the third file and bring the silver through. Which rook move prepares for that fight in advance?',
      31: 'You plan to open the bishop diagonal soon. Which move first makes it hard for Sente to block that line with a pawn or silver?',
    },
    notes: {
      3: '△４四歩で角道を閉じ、囲いを作る時間を得ます。',
      5: '△３三角で２四を守り、２筋の歩交換を受けます。',
      7: '△４二飛で４四の歩を支えます。この飛車は、棒銀が来た筋へ回り直すこともできます。',
      17: '△７二銀で玉の横を守り、美濃囲いの形にします。',
      23: '△４三銀で３四と４四の歩を守ります。棒銀が狙う筋を先に補強しました。',
      25: '△６四歩。棒銀と反対側にも、反撃に使う歩を用意します。',
      27: '△１二香は、角の斜線にある１一から香を先に逃がす手です。',
      28: '▲２六銀。次に▲３五歩と突き、銀を前へ出す狙いです。',
      29: '△３二飛で３筋を後ろから支えます。先手が歩を交換すると、その筋で飛車が働きます。',
      30: '▲３五歩。△同歩なら▲同銀と、棒銀が勢いよく出てきます。',
      31: '△６五歩で６六に利かせます。後で△４五歩と角道を開いても、▲６六歩や▲６六銀には歩で取れるため、先手は斜線を止めにくくなります。',
    },
    notesEn: {
      3: '△4四歩 closes the diagonal and gains time to build the castle.',
      5: '△3三角 guards 2d against the pawn trade on the second file.',
      7: '△4二飛 backs the pawn on 4d. From here the rook can also shift to whichever file the silver attacks.',
      17: '△7二銀 guards the king’s side and forms the Mino shape.',
      23: '△4三銀 protects the pawns on 3d and 4d, reinforcing the area Climbing Silver will attack.',
      25: '△6四歩 prepares a pawn for counterplay on the side away from the silver.',
      27: '△1二香 moves the lance off 1a, which lies on Sente’s long bishop diagonal.',
      28: '▲2六銀 prepares ▲3五歩 and a further silver advance.',
      29: '△3二飛 supports the third file from behind. If Sente trades pawns there, the rook will become active.',
      30: '▲3五歩 invites △同歩 ▲同銀, which would let the silver advance with tempo.',
      31: '△6五歩 covers 6f. When △4五歩 opens the diagonal later, ▲6六歩 or ▲6六銀 can be captured by this pawn, so the line is hard to block.',
    },
    comment:
      '後手の飛車３二・銀４三と歩６五、先手の銀２六・歩３五を確認します。次の枝では３四で歩を交換してから４五歩で角道を開けます。歩が動くたびに、角８八と３三の間の駒を確かめます。',
    commentEn:
      'Locate Gote’s rook on 3b, silver on 4c and pawn on 6e against Sente’s silver on 2f and pawn on 3e. The comparison exchanges pawns on 3d and opens the bishop diagonal with △4五歩. Recheck the blockers between bishops 8h and 3c after each pawn move.',
    branches: [
      {
        kind: 'alt',
        moves: '3e3d 4c3d 9g9f 9c9d 2h3h 4d4e',
        asks: {
          5: '前に出た銀が飛車に狙われました。銀を逃がす代わりに、角道を開いて反撃する手はどれですか？',
        },
        asksEn: {
          5: 'The rook now attacks your advanced silver. Instead of retreating, which move opens the diagonal and strikes back?',
        },
        notes: {
          0: '▲３四歩と取り込み、３三の角に当てます。',
          1: '△同銀で歩を取り返し、２五の歩にも当たりをつけます。歩は一枚ずつの交換です。',
          3: '９筋の歩を双方が一つ進める比較です。',
          4: '▲３八飛で３四の銀を狙います。３二の飛車は３三の角に遮られ、まだ銀を守れていません。',
          5: '△４五歩で８八の角に当てます。▲３四飛と銀を取れば、△８八角成で角を取り、角が去った筋では３二の飛車も３四の飛車に当たります。',
        },
        notesEn: {
          0: '▲3四歩 captures and attacks the bishop on 3c.',
          1: '△同銀 recaptures and also eyes the pawn on 2e. Each side has gained one pawn.',
          3: 'Both sides advance their ninth-file pawn in this comparison.',
          4: '▲3八飛 attacks the silver on 3d. The bishop on 3c blocks Gote’s own rook, so the silver is not protected yet.',
          5: '△4五歩 attacks the bishop on 8h. If ▲3四飛 takes the silver, △8八角成 takes the bishop, and the file opens so that Gote’s rook on 3b hits the rook on 3d.',
        },
        comment: '銀３四が３筋にいるため、飛車３二と３八の間はまだ通っていません。ここでは先手が角を取るか、４五歩を取って角交換を見送るかを比較します。',
        commentEn:
          'Silver 3d still blocks the file between rooks 3b and 3h. Compare Sente capturing the bishop with taking the pawn on 4e and postponing that exchange.',
        branches: [
          {
            kind: 'alt',
            moves: '4f4e 3c8h+ 7h8h B*2g',
            asks: {
              3: '先手の銀が前に出た後ろには隙があります。持ち角で飛車に当て、成り込みも見る打ち場所はどこですか？',
            },
            asksEn: {
              3: 'The advanced silver has left a gap behind it. Where can you drop the bishop to attack the rook and prepare a promotion?',
            },
            notes: {
              0: '▲４五歩は角を取らずに歩を得る手で、３四の銀にも当たります。',
              1: '△８八角成は王手です。角が３三から離れたので、３四の銀は３二の飛車に守られました。',
              2: '▲同玉で、先手の玉は囲いの中心から一つ外へ引き出されました。',
              3: '△２七角は３八の飛車に当たります。飛車が逃げれば、３八を通って△４九角成と馬を作れます。',
            },
            notesEn: {
              0: '▲4五歩 wins a pawn instead of trading bishops and attacks the silver on 3d.',
              1: '△8八角成 is check. With the bishop gone from 3c, the rook on 3b now protects the silver on 3d.',
              2: '▲同玉 recaptures, drawing the king one step out of its castle.',
              3: '△2七角 attacks the rook on 3h. If the rook leaves, the bishop can pass through 3h and promote on 4i.',
            },
            comment:
              '先手は▲４五歩で角交換を見送る応手を選びます。△８八角成▲同玉で双方が角を持ち、△２七角打で飛車３八へ当てます。銀３四はまだ飛車３二と３八の間にいるため、先に角の当たりへ応じる場面です。',
            commentEn:
              'Sente selects ▲4五歩 instead of exchanging bishops. △8八角成 ▲同玉 gives each side a bishop; △2七角打 attacks rook 3h. Silver 3d still blocks the rook file. Address the bishop attack before moving that silver.',
            branches: [
              {
                kind: 'main',
                moves: '3h2h 2g4i+ 2f3g 3d4e',
                asks: {
                  1: '飛車が角を狙い返してきました。逃げながら敵陣で強い駒に変わる手はどれですか？',
                  3: '先手の歩をただで取り、同時に３筋の飛車の道も開く手はどれですか？',
                },
                asksEn: {
                  1: 'The rook has moved and attacks your bishop. Which move escapes and turns the bishop into a stronger piece?',
                  3: 'Which move wins a pawn for free and opens the third file for your rook at the same time?',
                },
                notes: {
                  0: '▲２八飛は飛車を逃がしながら、２七の角に当てる手です。',
                  1: '△４九角成で馬ができ、５八の金に当たります。金は守られていますが、馬は先手陣の中に残ります。',
                  2: '▲３七銀と戻り、３筋の守りを補います。',
                  3: '△４五銀で歩を取り、３二の飛車が３七の銀まで届きました。銀は５六の歩もにらんでいます。',
                },
                notesEn: {
                  0: '▲2八飛 saves the rook and attacks the bishop on 2g.',
                  1: '△4九角成 makes a horse that attacks the gold on 5h. The gold is protected, but the horse stays inside Sente’s camp.',
                  2: '▲3七銀 returns to cover the third file.',
                  3: '△4五銀 takes the pawn, and the rook on 3b now reaches the silver on 3g. Gote’s silver also eyes the pawn on 5f.',
                },
                comment:
                  '▲２八飛と飛車が逃げてから、△４九角成で馬を作ります。▲３七銀の応手に△４五銀で歩を取ります。銀が３筋を離れても、先手飛車は２八なので飛車３二を直ちに取れません。後手は馬４九と銀４五、歩二枚を持ち、先手は角と歩二枚を持ちます。',
                commentEn:
                  'After ▲2八飛 escapes, △4九角成 creates a horse. Against ▲3七銀, △4五銀 captures the pawn. The silver can leave the third file because Sente’s rook is now on 2h and cannot immediately capture rook 3b. Gote has horse 4i, silver 4e and two pawns in hand; Sente holds a bishop and two pawns.',
                branches: [
                  {
                    kind: 'alt',
                    moves: 'B*2f 5d5e 2e2d 4e5f 5g5f 5e5f',
                    asks: {
                      1: '次に銀で５六の歩を取りに行きます。取り返されても続きがあるように、先に支えを作る手はどれですか？',
                    },
                    asksEn: {
                      1: 'You want to capture on 5f with the silver next. Which move first builds support, so that you can answer a recapture?',
                    },
                    notes: {
                      0: '▲２六角は、３二の飛車に狙われた３七の銀を守る打ち方です。',
                      1: '△５五歩で５六に利きを足します。銀が５六で取られても、この歩で取り返せます。',
                      3: '△５六銀と歩を取り、銀の交換を迫ります。',
                      5: '△同歩で銀を取り返しました。５六に残った歩は、先手の金の正面で拠点になります。',
                    },
                    notesEn: {
                      0: '▲2六角 protects the silver on 3g, which the rook on 3b was attacking.',
                      1: '△5五歩 adds a second attacker to 5f. If the silver is captured there, the pawn can recapture.',
                      3: '△5六銀 takes the pawn and offers a silver trade.',
                      5: '△同歩 regains the silver. The pawn left on 5f becomes a foothold in front of Sente’s golds.',
                    },
                    comment:
                      '双方が銀を持ち、後手歩は５六です。先手角２六は飛車２八に守られています。後手銀の歩取り、先手銀の取り返し、後手歩の取り返しを最後まで数えました。次は飛車を中央へ回す別の段階です。',
                    commentEn:
                      'Each side holds a silver and Gote’s pawn is on 5f. Sente’s bishop on 2f is guarded by rook 2h. Count the opposing silver capture, Sente’s silver recapture and Gote’s pawn recapture through to the end. The rook’s central transfer is a separate next stage.',
                    branches: [
                      {
                        kind: 'alt',
                        moves: '1g1f 3b3c 2f1e 3c5c P*5d 5c5d S*4e 5d8d 4e5f 8d7d 5f4e 7d7f P*3i',
                        asks: {
                          7: '銀に飛車を狙われました。横へ大きく逃げながら、先手玉のいる筋へ回る手はどれですか？',
                        },
                        asksEn: {
                          7: 'The silver attacks your rook. Which long sideways move escapes and lines the rook up with Sente’s king?',
                        },
                        notes: {
                          1: '△３三飛は３段目から飛車を横へ使う準備です。先手の角が動けば、別の筋へ回れます。',
                          2: '▲１五角は２四の歩を守る手です。角が２六から離れ、３七の銀の守りは桂だけになりました。',
                          3: '△５三飛で中央へ回り、５六の歩を後ろから支えます。',
                          4: '▲５四歩は飛車の前をふさぎ、歩で飛車に当てる手です。',
                          5: '△同飛で歩を取り、５六の歩への支えも保ちます。',
                          6: '▲４五銀は飛車に当たり、５六の歩も狙っています。',
                          7: '△８四飛で銀の当たりを外し、８八の玉と同じ筋に立ちます。５六の歩は渡しますが、攻めの方向を玉へ変えました。',
                          8: '▲５六銀で残った歩を取る応手を選びます。',
                          9: '△７四飛で、次に７六の歩を取る狙いを作ります。',
                          10: '▲４五銀と銀を戻し、飛車７四が次に７六へ入っても５六の銀を横に取られない配置へ移ります。',
                          11: '△７六飛で７筋の歩を取ります。',
                          12: '▲３九歩打は３八を守りますが、この局面では強い王手の△７九銀打を許す弱い応手です。７七歩打なら飛車７六への当たりと７筋の遮断になります。',
                        },
                        notesEn: {
                          1: '△3三飛 lifts the rook to the third rank so that it can slide to another file.',
                          2: '▲1五角 protects the pawn on 2d. It leaves 2f, so only the knight still guards the silver on 3g.',
                          3: '△5三飛 swings to the center and backs the pawn on 5f.',
                          4: '▲5四歩 blocks the rook and attacks it with a pawn.',
                          5: '△同飛 takes the pawn and keeps supporting the pawn on 5f.',
                          6: '▲4五銀 attacks the rook and also aims at the pawn on 5f.',
                          7: '△8四飛 leaves the silver’s reach and lines up with the king on 8h. The pawn on 5f is lost, but the attack now points at the king.',
                          8: 'Sente selects ▲5六銀, capturing the remaining pawn.',
                          9: '△7四飛 prepares to capture the pawn on 7f.',
                          10: '▲4五銀 retreats the silver, avoiding a sideways rook capture of it after △7六飛.',
                          11: '△7六飛 captures the seventh-file pawn.',
                          12: '▲3九歩打 controls 3h but is weak here because it allows the strong checking △7九銀打. ▲7七歩打 instead attacks rook 7f and blocks its file.',
                        },
                        comment:
                          '飛車７六は７七・７八を通って７九を守ります。△７九銀打なら玉８八への王手と金６八への当たりになります。馬で３九の歩を取れることと、この王手を優先することを次の枝で比較します。',
                        commentEn:
                          'Rook 7f guards 7i through 7g and 7h. △7九銀打 checks king 8h and attacks gold 6h. Next compare prioritizing that check with capturing the pawn on 3i using the horse.',
                        branches: [
                          {
                            kind: 'alt',
                            moves: 'S*7i 8h9g',
                            comment:
                              '△７九銀打は王手です。飛車７六が銀を守るため、玉で銀を取れません。▲９七玉と逃げる応手を例にします。金６八への銀の利きも残りますが、ここで詰みや唯一の逃げ道を断定はしません。',
                            commentEn:
                              '△7九銀打 checks. Rook 7f guards the silver, preventing the king from taking it. This selects the escape ▲9七玉. The silver still attacks gold 6h, without asserting mate or a unique king escape.',
                          },
                          {
                            kind: 'deviation',
                            moves: '4i3i',
                            comment:
                              '△３九馬は歩を取れますが、守られた王手の△７九銀打を見送る弱い選択です。馬の追加の横一升の利きを確かめる失敗例として比べます。後手飛車７六・馬３九、先手角１五・銀４五を確認します。中央へ回る、歩の壁を取る、銀の当たりから横へ逃げる、残った歩へ戻る、馬で守備の歩を取る、という別々の仕事を比べました。相手の静かな応手を含む比較で、最善手や強制順を示すものではありません。',
                            commentEn:
                              '△3九馬 captures a pawn but is weaker because it misses the protected checking △7九銀打. Treat it as a mistaken comparison illustrating the horse’s additional one-square sideways move. Locate Gote’s rook on 7f and horse on 3i against Sente’s bishop on 1e and silver on 4e. Compare separate jobs: transfer centrally, capture a pawn blockade, escape a silver attack sideways, return to a remaining pawn and capture a defensive pawn with the horse. The comparison includes selected quiet replies and does not assert best play or a forced line.',
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '5h4h 2g3h+ 4h3h',
                asks: {
                  1: '先手は飛車を逃がしませんでした。そのまま取ってください。',
                },
                asksEn: {
                  1: 'Sente left the rook where it was. Take it.',
                },
                notes: {
                  0: '▲４八金は飛車を守っただけの手です。角で飛車を取られる損は防げません。',
                  1: '△３八角成で飛車を取ります。▲同金と取り返されても、角と飛車の交換なら後手の得です。',
                },
                notesEn: {
                  0: '▲4八金 only protects the rook. It does not prevent the loss of the rook for a bishop.',
                  1: '△3八角成 takes the rook. Even after ▲同金, giving a bishop for a rook favors Gote.',
                },
                comment:
                  '▲４八金は飛車への当たりを見送る間違いです。△３八角成▲同金まで数えると、後手は角と引き換えに飛車を取っています。馬が残るという説明ではありません。',
                commentEn:
                  '▲4八金 is a mistake that ignores the attack on the rook. After △3八角成 ▲同金, Gote has exchanged a bishop for a rook. The horse does not remain on the board.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '8h3c+ 3b3c',
            notes: {
              0: '▲３三角成は、角を取られる前に先手から交換する選択です。',
              1: '△同飛で取り返すと、飛車が３三から３四の銀を守ります。',
            },
            notesEn: {
              0: '▲3三角成 trades first, before Gote can take the bishop.',
              1: 'After △同飛 the rook on 3c protects the silver on 3d.',
            },
            comment:
              '双方は角と歩を一枚ずつ持ちます。後手飛車３三と先手飛車３八の間には、まだ後手銀３四がいます。角交換の有無と、飛車の道が開いたかどうかを別々に判定します。',
            commentEn:
              'Each side holds a bishop and pawn. Gote’s silver on 3d still blocks the line between rooks 3c and 3h. Judge the bishop exchange separately from whether the rook file has opened.',
          },
        ],
      },
    ],
  },
}
