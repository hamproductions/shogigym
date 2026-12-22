export default {
  id: 'ibisha-vs-shikenbisha--45hayashikake',
  title: '四間飛車への４五歩：角道と交換する駒',
  titleEn: '▲4五歩 against Fourth File Rook: Bishop Lines and Exchanges',
  myStrategy: 'ibisha',
  opponentStrategy: 'shikenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '４五歩早仕掛けの標準的な角道を開く構想と、歩打ちで銀を動かす交換の考え方から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '先手が４五歩で接触し、後手が取った場合に角を交換する。比較枝では歩４五の打ち直しと銀・桂の交換を切り分ける。角交換後の枝では、飛車２四と歩６七に守られた角６六の配置を確かめる。',
  goalLabel: '４筋の歩を動かしたあとの角道を読む',
  ideas: [
    {
      ja: '飛車先を守る角が自分の歩で角道を閉じていたら、その歩に歩をぶつけます。取られれば角を交換でき、飛車先の守りも一緒に消えます。',
      en: 'When the bishop guarding against your rook has closed its own diagonal with a pawn, challenge that pawn. If it captures, you can trade bishops, and the guard of your rook’s file goes too.',
    },
    {
      ja: '前へ出た飛車の後ろに桂が跳んできたら、退路を断って次に角を打つ狙いです。まず桂に守りがあるかを見て、なければすぐ飛車で取ります。',
      en: 'When a knight jumps in behind your advanced rook, it is cutting off the retreat before a bishop drop. Check whether the knight is protected, and if it is not, take it with the rook right away.',
    },
    {
      ja: '別の筋の交換で守りの角が動きそうなら、先に飛車先の歩を突き捨てておきます。角がいなくなった瞬間に、飛車が一手早く前へ出られます。',
      en: 'When a trade elsewhere is about to draw away the bishop guarding your rook’s file, push the pawn on that file first. The moment the guard is gone, your rook comes forward a move sooner.',
    },
  ],
  goalSfen: 'ln1g4l/1ks1gr3/ppp2sn1p/3pp1pR1/5p3/2P1P1P2/PP1PS3P/2KGGS3/LN5NL w BPb2p 1',
  rootComment:
    '四間飛車に対して、４筋の歩を４五へ突き、角道を開いて攻める急戦です。歩を取られれば角交換から飛車先を突破する狙い、取られなければ４四で取り合う狙いがあります。角、銀、桂が続けて交換されるので、取り返しが終わるまで数えてから次の攻めを選んでください。',
  rootCommentEn:
    'Against Fourth File Rook, push a pawn to 4e and open the bishop’s diagonal. If Gote takes, Sente trades bishops and breaks through on the rook’s file; if not, Sente exchanges on 4d. Bishops, silvers and knights may come off in a row, so count until the recaptures end before choosing the next attack.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e',
    notes: {
      3: '△４四歩で角道が止まりました。先手はこの歩を動かして角道を開き直すことを狙います。',
    },
    notesEn: {
      3: '△4四歩 closes the diagonal. Sente’s plan is to dislodge this pawn and reopen it.',
    },
    branches: [
      {
        kind: 'main',
        moves: '2b3c 3i4h 8b4b 5g5f 3a3b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 6i6h 6c6d 3g3f 5c5d 4g4f 3b4c 4f4e',
        notes: {
          0: '△３三角で２四を守ります。先手がこの角を交換で消せれば、２筋の守りも消えます。',
          1: '▲４八銀で中央と右側を支えます。左銀が前へ出たあとも守りに残る銀です。',
          2: '△４二飛で四間飛車です。４筋の歩がなくなると、この飛車が前まで利いてくることに注意します。',
          7: '▲７八玉で戦場の右側から離れます。急戦なので囲いはこの程度で切り上げます。',
          9: '▲５八金で中央を守り、４七にも利かせます。４筋で戦うための準備です。',
          11: '▲６八銀で左銀を攻めの中心へ運び始めます。',
          13: '▲５七銀で中央に銀を加えます。４六にも進めるので、４五の歩を突いたあとの応援ができます。',
          17: '▲３六歩で３七を空け、桂が跳ねて４五を支える道を作ります。',
          19: '▲４六歩で、次の４五歩を用意します。５七の銀と５八の金がいるので、４筋を開いても受けがききます。',
          20: '△４三銀で４四の歩を支えました。',
          21: '▲４五歩と仕掛けます。△同歩なら４四が空き、８八の角が３三の角まで届きます。',
        },
        notesEn: {
          0: '△3三角 guards 2d. If Sente can trade this bishop off, that guard disappears too.',
          1: '▲4八銀 supports the center and right side, and stays home after the left silver advances.',
          2: '△4二飛 is Fourth File Rook. If the pawns leave the fourth file, this rook will bear down on Sente’s camp.',
          7: '▲7八玉 leaves the battle area. In a quick attack this much castling is enough.',
          9: '▲5八金 guards the center and 4g, preparing for a fight on the fourth file.',
          11: '▲6八銀 starts the left silver toward the center.',
          13: '▲5七銀 brings a silver to the center. It can go to 4f to support the pawn once it reaches 4e.',
          17: '▲3六歩 vacates 3g so the knight can jump there and support 4e.',
          19: '▲4六歩 prepares the push to 4e. The silver on 5g and gold on 5h make opening this file safe enough.',
          20: '△4三銀 supports the pawn on 4d.',
          21: '▲4五歩 opens the attack. After △同歩 the square 4d is empty and the bishop on 8h reaches the one on 3c.',
        },
        asks: {
          13: '４筋で戦いを起こす前に、中央の守りと攻めの両方に使える駒を前へ出してください。',
          19: '後手の角道をふさいでいる４筋の歩に触れたいところです。まず一歩、仕掛けの準備をしてください。',
          21: '準備は整いました。後手の角道を閉じている歩に、どう応じるかを迫ってください。',
        },
        asksEn: {
          13: 'Before opening the fourth file, advance a piece that will serve both defense and attack in the center.',
          19: 'You want to challenge the fourth-file pawn that closes the diagonal. Take the first preparatory step.',
          21: 'You are ready. Force a decision from the pawn that keeps the diagonal closed.',
        },
        branches: [
          {
            kind: 'main',
            moves: '4d4e 8h3c+ 2a3c 2e2d 2c2d 2h2d',
            notes: {
              0: '△同歩で一歩得しましたが、４四が空いて角どうしが向かい合いました。',
              1: '▲３三角成と交換します。２四を守っていた角が消えるので、飛車先が破りやすくなります。',
              2: '△同桂と取り返しましたが、桂では先手の飛車先を守れません。',
              3: '▲２四歩で飛車先を開きます。４五で渡した歩の代わりに、飛車を敵陣へ近づける攻めです。',
              5: '▲同飛で飛車が前線に出ました。２三に歩がなく、次に成り込む狙いがあります。',
            },
            notesEn: {
              0: '△同歩 wins a pawn, but emptying 4d brings the bishops face to face.',
              1: '▲3三角成 trades bishops. With the guard of 2d gone, the second file is easier to break.',
              2: '△同桂 recaptures, but a knight there does not defend against Sente’s rook.',
              3: '▲2四歩 opens the rook’s file, using the time gained to bring the rook toward Gote’s camp.',
              5: '▲同飛 brings the rook forward. There is no pawn on 2c, so promotion is the next threat.',
            },
            asks: {
              1: '角の斜線が通りました。２四を守っている駒を、盤上から消してください。',
              3: '角が消えて、２筋の守りが薄くなりました。飛車の力をすぐに使ってください。',
            },
            asksEn: {
              1: 'The diagonal is open. Remove the piece that has been guarding 2d.',
              3: 'With the bishops off, the second file is thinly defended. Put your rook to use at once.',
            },
            comment:
              '先手飛車が２四へ出て、後手歩は４五に残り、双方に角の持ち駒があります。元の角道だけでなく、角打ちの候補も加わりました。相手玉８二への攻めと自玉７八の守りの両方を読みます。',
            commentEn:
              'Sente’s rook has reached 2d, Gote’s pawn remains on 4e, and both sides have a bishop in hand. Bishop drops now join the original diagonals as candidates. Read both attacks against king 8b and defense around king 7h.',
            branches: [
              {
                kind: 'alt',
                moves: '3c2e',
                notes: {
                  0: '△２五桂と跳ねて、飛車が２八へ戻る道をふさぎました。ただし、桂を守る駒はありません。',
                },
                notesEn: {
                  0: '△2五桂 blocks the rook’s way back to 2h, but nothing protects the knight.',
                },
                comment: 'この桂を飛車で取る手と、捕獲を見送って飛車交換を待つ弱い比較を分けます。',
                commentEn: 'Separate capturing this knight from the weaker comparison that waits for a rook exchange.',
                branches: [
                  {
                    kind: 'alt',
                    moves: '2d2e',
                    comment: '▲２五飛で桂を取れます。後手の盤上の駒では、この飛車を直ちに取り返せません。端歩で待つ前に、この捕獲を優先して比較します。',
                    commentEn:
                      '▲2五飛 captures the knight without an immediate recapture by a Gote board piece. Compare prioritizing that capture before waiting with an edge pawn.',
                  },
                  {
                    kind: 'deviation',
                    moves: '1g1f 4c4d',
                    notes: {
                      0: '▲１六歩は桂を取る機会を見送る弱い選択です。',
                      1: '△４四銀で３三を守る準備をします。銀４四は後ろ斜めの３三にも利きます。',
                    },
                    notesEn: {
                      0: '▲1六歩 is weaker because it misses the knight capture.',
                      1: '△4四銀 prepares control of 3c, a backward diagonal square for this silver.',
                    },
                    comment: '銀４四が３三を守っても、桂２五を飛車２四で取る手はまだ残っています。',
                    commentEn: 'Although silver 4d now guards 3c, rook 2d can still capture knight 2e.',
                    branches: [
                      {
                        kind: 'alt',
                        moves: '2d2e',
                        comment: '▲２五飛で桂を取れます。後手の盤上の駒では、この飛車を直ちに取り返せません。端歩で待つ前に、この捕獲を優先して比較します。',
                        commentEn:
                          '▲2五飛 captures the knight without an immediate recapture by a Gote board piece. Compare prioritizing that capture before waiting with an edge pawn.',
                      },
                      {
                        kind: 'deviation',
                        moves: '9g9f B*3c 2d2c+ 4b2b 2c2b 3c2b R*2a',
                        notes: {
                          0: '▲９六歩も桂２五を飛車で取る機会を見送る弱い待ち手です。以下はその選択を仮定して飛車交換の仕組みだけを比べます。',
                          1: '△３三角打は銀４四に守られ、２二を角が守ります。',
                          2: '▲２三飛成で角３三の当たりから外れます。桂２五がいるため、２八へは引けません。',
                          3: '△２二飛で飛車をぶつけます。角３三が取り返しを用意し、その角も銀４四が守ります。',
                          4: '▲同竜に△同角で飛車交換です。双方に飛車の持ち駒が入りました。',
                          6: '▲２一飛打で、交換した飛車を盤上へ戻します。後手の角２二に当たりますが、後手にも飛車の持ち駒があります。',
                        },
                        notesEn: {
                          0: '▲9六歩 is another weaker wait that misses the knight capture. The continuation assumes that choice to compare the rook-exchange mechanism.',
                          1: '△3三角打 is protected by silver 4d and guards 2b.',
                          2: '▲2三飛成 escapes the bishop attack. Knight 2e prevents a retreat through that square to 2h.',
                          3: '△2二飛 offers a rook exchange, with bishop 3c ready to recapture and silver 4d protecting that bishop.',
                          4: '▲同竜 and △同角 exchange rooks, giving each side a rook in hand.',
                          6: '▲2一飛打 returns the exchanged rook to the board and attacks the bishop on 2b. Gote still has a rook in hand too.',
                        },
                        comment:
                          '先手は角と歩、後手は飛車と歩二枚を持っています。先手飛車２一と後手角２二を確認します。飛車を交換したあとも相手の大駒の打ち込みは残るので、飛車打ちだけで攻めが決まるとはしていません。',
                        commentEn:
                          'Sente holds a bishop and pawn; Gote holds a rook and two pawns. Locate Sente’s rook on 2a and Gote’s bishop on 2b. Gote’s major-piece drops remain possible, so the rook drop alone is not a winning conclusion.',
                      },
                    ],
                  },
                ],
              },
              {
                kind: 'alt',
                moves: '4c3b B*6f',
                notes: {
                  0: '△３二銀で２三を守り、飛車の成り込みを防ぎました。３三の桂は守りが薄くなっています。',
                  1: '▲６六角と据え、桂取りを見せます。４四の歩がいなくなったので斜線は３三まで届き、６七の歩が後ろで角を守っています。',
                },
                notesEn: {
                  0: '△3二銀 guards 2c against promotion.',
                  1: '▲6六角 attacks the knight on 3c through 5e and 4d. The pawn on 6g protects the bishop.',
                },
                asks: {
                  1: '飛車の成り込みは受けられました。持ち駒を加え、３三の桂にも圧力をかけてください。',
                },
                asksEn: {
                  1: 'Gote has stopped the rook from promoting. Add a piece from your hand and put pressure on the knight on 3c.',
                },
                comment:
                  '飛車２四は２三へ、角６六は３三へ利きます。飛車の横の最初の升３四には後手歩があり、その歩を取る候補はあっても、その先へ飛び越すことはできません。角６六の守りは先手歩６七で確認します。選んだ銀の後退に対する配置例で、相手の応手をすべて退けた結論ではありません。',
                commentEn:
                  'Rook 2d controls 2c while bishop 6f controls 3c. Gote’s pawn on 3d is the first blocker sideways: the rook can consider capturing it but cannot jump beyond it. Sente’s pawn on 6g guards bishop 6f. This illustrates a placement after the selected silver retreat, not a conclusion against every defense.',
              },
              {
                kind: 'deviation',
                moves: '4b4a 2d2b+',
                notes: {
                  0: '△４一飛は横から一段目を守りますが、２筋の入口は空いたままです。',
                  1: '▲２二飛成で龍を作り、３三の桂と１一の香に当てます。５二の金まで横に利き、攻めの選択肢が増えました。',
                },
                notesEn: {
                  0: '△4一飛 guards the back rank sideways but leaves the second file open.',
                  1: '▲2二飛成 makes a dragon that attacks the knight on 3c and the lance on 1a, and bears sideways on the gold on 5b.',
                },
                asks: {
                  1: '飛車の前に、歩も守りの駒もいません。敵陣へ入り、桂と香にも当てられる場所を選んでください。',
                },
                asksEn: {
                  1: 'No pawn or defender stands in front of your rook. Enter the camp on a square that also attacks the knight and lance.',
                },
                comment:
                  '先手竜２二と後手飛車４一を確認します。この応手では飛車の成り込みを許しましたが、後手の角の持ち駒も残っています。竜を作ったことだけで勝ちとはせず、その後の王手と駒取りを読みます。',
                commentEn:
                  'Locate Sente’s dragon on 2b and Gote’s rook on 4a. This reply allowed promotion, but Gote still holds a bishop. Making a dragon alone is not a winning conclusion; continue reading checks and captures.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '1c1d 2i3g 1d1e 4e4d 4c4d P*4e 4d4e 3g4e 4b4e',
            notes: {
              0: '△１四歩は４五の歩を取らずに様子を見る手です。',
              1: '▲３七桂で４五を支えます。４筋の取り合いで、桂も取り返しに参加できます。',
              3: '▲４四歩と取り込み、４三の銀に当てます。',
              4: '△同銀で銀が４四へ出てきました。前へ出た銀は歩で狙えます。',
              5: '▲４五歩と打って銀に当てます。取られれば３七の桂で取り返せるので、銀は引くか取るかを迫られます。',
              7: '▲同桂で銀を取り、３三の角にも当てます。',
              8: '△同飛で桂を取られました。銀と桂の交換に歩が絡み、先手は銀、後手は桂を手にしています。',
            },
            notesEn: {
              0: '△1四歩 leaves the pawn on 4e alone and waits.',
              1: '▲3七桂 supports 4e, so the knight can take part in the recaptures.',
              3: '▲4四歩 captures and attacks the silver on 4c.',
              4: '△同銀 brings the silver to 4d, where a pawn can attack it.',
              5: '▲4五歩 attacks the silver. The knight on 3g can recapture, so the silver must retreat or accept an exchange.',
              7: '▲同桂 wins the silver and attacks the bishop on 3c.',
              8: '△同飛 takes the knight. Sente has gained a silver and Gote a knight, with pawns included in the exchange.',
            },
            asks: {
              5: '銀が前に出てきました。桂の利きを頼りに、手に入れた歩でその銀に働きかけてください。',
            },
            asksEn: {
              5: 'The silver has come forward. Use the pawn you gained, backed by your knight, to challenge it.',
            },
            comment:
              '先手は銀を持ち、後手は桂と歩二枚を持っています。飛車４五と角３三は盤上に残っています。ここでは歩の打ち直しと銀・桂の交換だけを確認し、勝ち手順とはしていません。',
            commentEn:
              'Sente holds a silver; Gote holds a knight and two pawns. Gote’s rook on 4e and bishop on 3c remain on the board. This example isolates the pawn drop and silver–knight exchange without claiming a winning continuation.',
          },
          {
            kind: 'alt',
            moves: '6d6e 2e2d 2c2d 4e4d 3c4d 8h4d 4c4d 2h2d',
            notes: {
              0: '△６五歩は４五の歩に触れず、６筋から反撃を見せる手です。',
              1: '▲２四歩を先に入れます。４筋で角が動いたときに、２四の歩を飛車で取れるようにするためです。',
              3: '▲４四歩と取り込み、角か銀で取り返させます。',
              4: '△同角と角で取りました。角が３三から離れ、８八の角と直接ぶつかっています。',
              5: '▲同角と交換します。２四を守っていた角を盤上から消すのが狙いです。',
              7: '▲２四飛で歩を取り、２一の桂にも当てます。先に２筋を突いておいたので、交換後すぐに飛車が働きました。',
            },
            notesEn: {
              0: '△6五歩 ignores the contact and hints at counterplay on the sixth file.',
              1: '▲2四歩 comes first. If the bishop is later drawn away on the fourth file, Sente’s rook can take on 2d.',
              3: '▲4四歩 captures and asks whether the bishop or silver will recapture.',
              4: '△同角 leaves 3c and puts the bishop directly opposite Sente’s.',
              5: '▲同角 trades off the bishop that was guarding 2d.',
              7: '▲2四飛 takes the pawn and attacks the knight on 2a. The earlier push lets the rook join in right after the trade.',
            },
            asks: {
              7: '角交換で、飛車の前を見張る駒がいなくなりました。先に突いておいた歩の効果を生かしてください。',
            },
            asksEn: {
              7: 'After the bishop trade nothing guards the file in front of your rook. Make use of the pawn push you inserted earlier.',
            },
            comment:
              '双方が角を持ち、後手銀は４四、先手飛車は２四にいます。取り返す駒を角に変えたことで、その後に２四を守る角がなくなりました。銀で取る枝との違いを盤面で確かめます。',
            commentEn:
              'Both sides hold a bishop, with Gote’s silver on 4d and Sente’s rook on 2d. Choosing the bishop recapture changed the subsequent defense of 2d. Compare the actual board with the silver-capture branch.',
          },
        ],
      },
      {
        kind: 'deviation',
        moves: '8b4b 2e2d 2c2d 2h2d',
        notes: {
          0: '△４二飛と先に飛車を振ると、角が２二にいるので２四を守れません。',
          1: '▲２四歩とすぐ仕掛けます。角が３三へ上がる前だけに生じるチャンスです。',
          3: '▲同飛で飛車が前線に出て、２二の角と３四の歩に当たりました。',
        },
        notesEn: {
          0: '△4二飛 moves the rook first. With the bishop still on 2b, nothing guards 2d.',
          1: '▲2四歩 strikes at once, a chance that exists only before the bishop reaches 3c.',
          3: '▲同飛 brings the rook forward, attacking the bishop on 2b and the pawn on 3d.',
        },
        comment:
          '飛車２四まで進めた早い比較例です。後手がどの駒で２四を守るかが、歩交換後の取り返しを変えます。歩を取る応手を選んだ例であり、後手にほかの応手がないという意味ではありません。',
        commentEn:
          'This early comparison reaches rook 2d. The defender Gote chooses for 2d changes the recaptures after the pawn exchange. The example selects a pawn capture rather than claiming Gote has no other reply.',
      },
    ],
  },
}
