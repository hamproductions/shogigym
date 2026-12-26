export default {
  id: 'nakabisha-vs-chousoku--gote',
  title: '後手ゴキゲン中飛車対超速：二枚の銀と桂を受け止める',
  titleEn: 'Gote Gokigen Central Rook vs Super-fast Silver: Hold Off Silvers and Knight',
  myStrategy: 'nakabisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source: 'ゴキゲン中飛車の銀対抗と超速二枚銀の標準的な配置から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '後手は飛車５二・歩５五・銀４四が縦に並び、角２二を金３二が守る。桂と飛車に攻められても、歩を２三に打って２筋を閉じ、先手の飛車を２五まで下げさせた。',
  goalLabel: '二枚の銀と桂の攻めを受け止めた形',
  ideas: [
    {
      ja: '相手の桂が一つ上がったら、次に跳ねてあなたの角を追うつもりです。角がどくと、角の守っていた筋を突かれます。追われる前に、角が今どのマスを守っているかを確かめておきます。',
      en: 'When their knight comes up one jump, the next jump will chase your bishop, and the file it was guarding gets hit as soon as it leaves. Know which square your bishop is holding before that happens.',
    },
    {
      ja: '銀を中央の守りに運ぶ途中、自分の飛車の前に立つ間は、かえって歩の守りが減ります。そこで止めずにもう一手進めれば、銀と飛車の両方が歩を支えます。',
      en: 'On its way to defend the center, a silver standing in front of your own rook makes the pawn weaker for a moment. Do not stop there: one more step and both silver and rook support it.',
    },
    {
      ja: '取り合いの途中で飛車を取られるとわかっても、そこで読むのをやめません。最後に取り返す角が、守りのない駒二つに当たるなら、渡した分を取り返す手が続きます。',
      en: 'If a line of captures costs you the rook, keep reading. When your bishop makes the last capture and hits two unguarded pieces from there, you have a way to win the material back.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks1r1gb1/1pp2p1pp/p2p1sp2/4pN1R1/2PS1SP2/PP1PPP2P/1BK1G4/LN1G4L b P 1',
  rootComment:
    '後手のゴキゲン中飛車で５五に歩を伸ばし、中央に拠点を作ります。先手の超速は右銀を急いで４六へ出し、左銀も加えてこの歩を取りに来る作戦です。５五に利く駒を両方の側で数え、銀や角を動かすたびに利きがどう変わるかを確かめてください。',
  rootCommentEn:
    'Gote plays Gokigen Central Rook and pushes a pawn to 5e as a foothold. Sente’s rapid silver plan hurries the right silver to 4f, then adds the left silver to win that pawn. Count the pieces on both sides that control 5e, and recount whenever a silver or bishop moves.',
  line: {
    moves: '2g2f 3c3d 7g7f 5c5d 2f2e 8b5b 3i4h 5d5e 3g3f 2b3c 4h3g 3a4b 3g4f 4b5c 5i6h',
    notes: {
      1: '△３四歩で角の道を開けます。中飛車でもこの道は閉じず、角も攻めに使います。',
      3: '△５四歩と、飛車が来る筋の歩を先に伸ばします。',
      5: '△５二飛。角道を開けたまま５四の歩を後ろから支え、中央から動ける構えにします。',
      6: '▲４八銀。３七から４六へ進み、中央を狙う超速の始まりです。',
      7: '△５五歩。角どうしの斜めの線を自分の歩で止め、中央の拠点を作ります。その代わり、この歩は先手の標的になります。',
      9: '△３三角。２四に利かせて、飛車先の歩交換を防ぎます。５五の歩も斜めに支えています。',
      11: '△４二銀。５三から４四へ出て、中央の守りに加わるための一歩です。',
      12: '▲４六銀。８八の角と合わせて、５五の歩を二枚で狙います。',
      13: '△５三銀。４四を目指します。途中の今は自分の銀が飛車の利きを止め、５五を守るのは角だけです。',
    },
    notesEn: {
      1: '△3四歩 opens the bishop’s line. This Central Rook keeps it open so the bishop can attack too.',
      3: '△5四歩 advances the pawn on the file where the rook will come.',
      5: '△5二飛 backs the pawn on 5d with the diagonal still open, ready to act in the center.',
      6: '▲4八銀 starts the rapid plan: the silver heads through 3g to 4f to pressure the center.',
      7: '△5五歩 blocks the line between the bishops and gains a central foothold. In return, this pawn becomes Sente’s target.',
      9: '△3三角 covers 2d against the rook-pawn exchange and also supports the pawn on 5e along the diagonal.',
      11: '△4二銀 is the first step toward 5c and 4d, where the silver will defend the center.',
      12: '▲4六銀 joins the bishop on 8h, so two pieces now attack the pawn on 5e.',
      13: '△5三銀 is on its way to 4d. For the moment it blocks the rook, leaving only the bishop to guard 5e.',
    },
    asks: {
      5: '角道を開けたまま中央で戦います。先に伸ばした歩を攻めの足場にする手はどれですか？',
      7: '先手の銀はまだ中央に届いていません。今のうちに角どうしの斜めの線を止め、中央に拠点を作る手はどれですか？',
      9: '先手の２五の歩は、次に２筋の交換を狙っています。中央の歩も支えながら受けるにはどうしますか？',
    },
    asksEn: {
      5: 'You want to fight in the center with your bishop’s line open. Which move turns the pawn you advanced into a base for that?',
      7: 'Sente’s silver has not reached the center yet. Which move uses that time to block the line between the bishops and claim space?',
      9: 'Sente’s pawn on 2e is ready to force an exchange on the second file. How do you stop it while also supporting your central pawn?',
    },
    branches: [
      {
        moves: '5c4d',
        notes: {
          0: '△４四銀。銀が５五を直接守り、５三が空いたので飛車の縦の利きも戻りました。３三の角の斜めの線は銀で止まりますが、守りは二枚になります。',
        },
        notesEn: {
          0: '△4四銀 guards 5e directly and reopens the rook’s file by leaving 5c. It blocks the bishop on 3c, but the pawn now has two defenders.',
        },
        asks: {
          0: '５五の足場は二枚の駒に狙われ、飛車の利きは自分の駒で止まっています。守りの枚数を増やす手はどれですか？',
        },
        asksEn: {
          0: 'Two pieces attack your foothold on 5e, and your own piece blocks your rook. Which move raises the number of defenders?',
        },
        branches: [
          {
            moves: '6h7h 5a6b 7i6h 6b7b 6h7g 7b8b 7g6f 7a7b 4i5h 4a3b',
            notes: {
              1: '△６二玉と、戦いが起きる５筋から玉を外します。中央の守りが先に済んだので、安心して動けます。',
              3: '△７二玉と、もう一つ遠ざけます。先手が左の銀を運ぶ間に、こちらは囲いを進めます。',
              5: '△８二玉。戦いになる中央と２筋から、遠い位置まで玉を運びました。',
              6: '▲６六銀。左右の銀が５五に利きます。この銀は８八の角の斜めの線を止めているので、動いた瞬間に角も攻めに加わります。',
              7: '△７二銀。８二の玉の横を固めます。中央で駒を交換する前に、玉の守りを一枚増やしました。',
              9: '△３二金。３三の角と２三の歩を支え、銀と飛車が離れた２筋と３筋を金で守ります。',
            },
            notesEn: {
              1: '△6二玉 takes the king off the fifth file. The center is guarded already, so there is time.',
              3: '△7二玉 goes one step further. While Sente brings the left silver, Gote builds the castle.',
              5: '△8二玉 takes the king far from the center and second file, where the fighting will happen.',
              6: '▲6六銀 aims both silvers at 5e. It also blocks the bishop on 8h, so the bishop joins the attack the moment this silver moves.',
              7: '△7二銀 closes the side of the king on 8b, adding a defender before pieces are exchanged in the center.',
              9: '△3二金 supports the bishop on 3c and the pawn on 2c, guarding the side that the silver and rook have left.',
            },
            asks: {
              7: '中央で駒がぶつかりそうですが、玉の横がまだ空いています。戦いの前に守りを一枚寄せる手はどれですか？',
              9: '先手は桂を跳ねて角を攻める余地があります。２筋の守りも兼ねて、角を支える手はどれですか？',
            },
            asksEn: {
              7: 'Pieces are about to clash in the center, but the space beside your king is still open. Which move adds a defender before the fight?',
              9: 'Sente may bring a knight forward to attack your bishop. Which move supports the bishop and helps the second file as well?',
            },
            branches: [
              {
                moves: '2i3g 6c6d 3g4e',
                notes: {
                  0: '▲３七桂。次に４五へ跳ね、３三の角を攻める準備です。',
                  1: '△６四歩と、玉の側に余裕を作ります。桂が跳ねてきたら、角を引いて受けるつもりです。',
                  2: '▲４五桂。３三の角に当て、５三にも利きます。４六の銀がこの桂を守っています。',
                },
                notesEn: {
                  0: '▲3七桂 prepares a jump to 4e against the bishop on 3c.',
                  1: '△6四歩 gives the king’s side more room. If the knight jumps, the bishop will step back.',
                  2: '▲4五桂 attacks the bishop on 3c and also covers 5c. The silver on 4f protects the knight.',
                },
                branches: [
                  {
                    moves: '3c2b',
                    notes: {
                      0: '△２二角と引きます。桂の当たりを避け、金に守られた場所から中央もにらんでいます。',
                    },
                    notesEn: {
                      0: '△2二角 steps away from the knight. The gold protects it there, and it still points at the center.',
                    },
                    asks: {
                      0: '桂に大駒が狙われました。取り合いにせず、味方に守られた場所へ逃げるには？',
                    },
                    asksEn: {
                      0: 'A knight attacks your big piece. Without starting a trade, where does it go to stay protected?',
                    },
                    branches: [
                      {
                        moves: '2e2d 2c2d 2h2d P*2c 2d2e 9c9d',
                        notes: {
                          0: '▲２四歩。３三の角が２二へ引いて、２四に利くのは後手の歩だけになりました。',
                          1: '△同歩と取ります。取らなければ▲２三歩成と入られます。',
                          2: '▲同飛。飛車が前へ出て、３四の歩にも横から当たっています。',
                          3: '△２三歩と打ち、飛車が成る道をふさぎます。２三は３二の金が守っているので、飛車では取れません。',
                          4: '▲２五飛と、桂を支える場所へ引きました。',
                          5: '△９四歩と、玉の逃げ道を広げます。中央も２筋も守れているので、落ち着いて待てます。',
                        },
                        notesEn: {
                          0: '▲2四歩 strikes the square the bishop stopped guarding.',
                          1: '△同歩 takes. Otherwise ▲2三歩成 breaks in.',
                          2: '▲同飛 brings the rook out, and it also attacks the pawn on 3d sideways.',
                          3: '△2三歩 blocks the rook. The gold on 3b protects that square, so the rook cannot take.',
                          4: '▲2五飛 drops back to where it supports the knight.',
                          5: '△9四歩 gives the king an escape route. The center and the second file both hold, so Gote can wait.',
                        },
                        asks: {
                          3: '先手の飛車が目の前まで出てきました。持ち駒を使って、２筋をしっかり閉じるには？',
                        },
                        asksEn: {
                          3: 'Sente’s rook has come right up to you. How do you use your hand to shut the second file?',
                        },
                        comment:
                          '先手は桂と飛車で攻めてきましたが、２筋は歩と金で閉じ、中央の歩も銀と飛車が守っています。次は△１四歩で桂や角の活躍を抑え、先手が無理に攻めてきたら駒を取って反撃します。',
                        commentEn:
                          'Sente attacked with a knight and the rook, but a pawn and a gold hold the second file, and silver and rook hold the center. Next △1四歩 is useful. If Sente forces matters, take the pieces and hit back.',
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '5g5f 5e5f 2e2d 2c2d 2h2d P*2c P*5c 5b5a',
                        notes: {
                          0: '▲５六歩と、二枚の銀が利く中央に歩も加えてきました。',
                          1: '△同歩と取ります。５六の歩は飛車が後ろから支えていて、次に△５七歩成があります。',
                          2: '▲２四歩と、２筋でも戦いを起こしてきました。',
                          3: '△同歩と取ります。',
                          4: '▲同飛と出てきました。',
                          5: '△２三歩で２筋を閉じます。３二の金が支えています。',
                          6: '▲５三歩打と、飛車の前に打ってきました。',
                          7: '△５一飛と一つ引きます。５筋に残っていれば、５六の歩を支え続けられます。',
                        },
                        notesEn: {
                          0: '▲5六歩 adds a pawn to the pressure on the center.',
                          1: '△同歩 takes. The rook supports the pawn on 5f, and △5七歩成 is now a threat.',
                          2: '▲2四歩 opens a second front.',
                          3: '△同歩 takes.',
                          4: '▲同飛 brings the rook out.',
                          5: '△2三歩 shuts the file, supported by the gold on 3b.',
                          6: '▲5三歩打 drops a pawn in front of the rook.',
                          7: '△5一飛 steps back one square. Staying on the fifth file keeps the pawn on 5f supported.',
                        },
                        asks: {
                          1: '中央でぶつけられました。後ろからの支えを生かして、どう応じますか？',
                          7: '大駒が追われました。前に進んだ歩を支えたまま逃げるには？',
                        },
                        asksEn: {
                          1: 'Sente makes contact in the center. How do you use the support from behind?',
                          7: 'Your big piece is attacked. How does it get away and still support what went forward?',
                        },
                        comment: '５六の歩が先手陣に刺さったままです。次は△３三桂と桂をぶつけて交換し、△５七歩成のチャンスを待ちます。',
                        commentEn:
                          'The pawn on 5f stays stuck in Sente’s position. Next offer a knight trade with △3三桂 and wait for the chance to play △5七歩成.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    punishNote:
                      '桂を銀で取ると、▲同銀と取り返されて銀と桂の交換です。４四の銀がいなくなり、中央の守りも減ります。▲３四銀と歩まで取られ、角が狙われます。',
                    punishNoteEn:
                      'Taking the knight costs a silver after ▲同銀. The silver also leaves 4d, so the center has fewer defenders, and ▲3四銀 takes a pawn and attacks the bishop.',
                    moves: '4d4e 4f4e 9c9d 4e3d',
                    notes: {
                      1: '▲同銀と取り返されました。',
                      2: '△９四歩と待ちますが、守りの銀がもういません。',
                      3: '▲３四銀と歩を取られ、３三の角に当てられました。',
                    },
                    notesEn: {
                      1: '▲同銀 takes back.',
                      2: '△9四歩 waits, but the defending silver is gone.',
                      3: '▲3四銀 takes a pawn and attacks the bishop on 3c.',
                    },
                    comment: '銀を失って桂だけが手に入り、先手の銀に攻め込まれました。角を△２二角と引けば、銀を中央に残せました。',
                    commentEn: 'A silver went for a knight, and Sente’s silver broke in. Stepping back with △2二角 would have kept the silver in the center.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: [0, 4],
                moves: '6f5e 4d5e 4f5e 5b5e 8h5e 3c5e S*4f 5e9i+',
                notes: {
                  0: '▲５五銀左。歩を取って４四の銀にも当てます。６六が空き、８八の角も５五に利きました。',
                  1: '△同銀と取り返し、４六の銀に当てます。４四が空いたので、３三の角の道も５五まで通ります。',
                  2: '▲同銀と、もう一枚の銀で取り返しました。この銀は８八の角が守っています。',
                  3: '△同飛。飛車を渡しますが、３三の角で取り返せることを読んだ交換です。',
                  4: '▲同角と飛車を取りに行くと、後手の角も５五へ出られます。先に▲４六銀打なら、８八の角を残して飛車を追えました。',
                  5: '△同角。角を取り返し、２八の飛車と９九の香を同時に狙います。',
                  6: '▲４六銀打で、飛車への道を止めてきました。',
                  7: '△９九角成と香を取り、角が強い「馬」に成りました。',
                },
                notesEn: {
                  0: '▲5五銀左 takes the pawn and attacks the silver on 4d. With 6f empty, the bishop on 8h now covers 5e as well.',
                  1: '△同銀 recaptures and attacks the silver on 4f. With 4d empty, the bishop on 3c also reaches 5e.',
                  2: '▲同銀 recaptures with the other silver, protected by the bishop on 8h.',
                  3: '△同飛 gives up the rook, counting on the bishop on 3c to take back.',
                  4: '▲同角 grabs the rook and lets Gote’s bishop come to 5e. With ▲4六銀打, Sente could have attacked the rook while keeping the bishop on 8h.',
                  5: '△同角 wins the bishop back and attacks the rook on 2h and the lance on 9i together.',
                  6: '▲4六銀打 blocks the line to the rook.',
                  7: '△9九角成 takes the lance, and the bishop becomes a horse.',
                },
                asks: {
                  1: '中央の足場が取られました。取り返しながら、先手のもう一枚の攻め駒にも当てるにはどうしますか？',
                  3: 'どちらの大駒でも銀を取れます。取り合いの最後に残る駒が、二か所を狙える順はどちらですか？',
                  5: '斜めの道が通っています。取り返したあと、いくつの駒に当たるか数えてください。',
                  7: '片方の道は止められました。もう片方には何がありますか？',
                },
                asksEn: {
                  1: 'Your foothold was taken. Which recapture also attacks Sente’s other attacker?',
                  3: 'Either big piece can take the silver. Which order leaves your last piece aiming at two targets when the captures end?',
                  5: 'A diagonal is open. Take back, and count how many pieces you attack from there.',
                  7: 'One line is blocked. What stands at the end of the other?',
                },
                comment:
                  '飛車は渡しましたが、角・銀二枚・香を手に入れ、馬もできました。後手玉は美濃の形で堅いので、次は△７四香打のように、玉の頭を狙って攻められます。',
                commentEn:
                  'Gote gave up a rook but gained a bishop, two silvers and a lance, and has a horse. Gote’s king is solid, so a move like △7四香打 can go straight for Sente’s king.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: [0, 2],
            moves: '4f5e 4d5e 8h5e 3c5e S*4f 5e9i+',
            notes: {
              0: '▲５五銀と、すぐに歩を取ってきました。５五には後手の銀と飛車が利いています。',
              1: '△同銀と、銀で取り返します。４四が空き、３三の角の道も通りました。',
              2: '▲同角と、先手も取り返してきました。',
              3: '△同角で角を取ります。５五の角は、２八の飛車と９九の香を同時に狙っています。',
              4: '▲４六銀打と、飛車への道を止めながら角に当ててきました。',
              5: '△９九角成。もう片方の香を取り、角が強い「馬」に成りました。',
            },
            notesEn: {
              0: '▲5五銀 grabs the pawn at once, but Gote’s silver and rook both cover 5e.',
              1: '△同銀 takes with the silver. That empties 4d and opens the bishop’s line from 3c.',
              2: '▲同角 takes back.',
              3: '△同角 wins the bishop. From 5e it attacks the rook on 2h and the lance on 9i together.',
              4: '▲4六銀打 blocks the line to the rook and attacks the bishop.',
              5: '△9九角成 takes the other target, the lance, and the bishop becomes a horse.',
            },
            asks: {
              1: '中央の歩が取られました。取り返したあと、角の道も開くのはどの取り方ですか？',
              3: '先手の大駒が目の前に来ました。取った後に、次の狙いが二つできる取り方はどれですか？',
              5: '二つの狙いのうち、一つは止められました。残ったもう一つはどこですか？',
            },
            asksEn: {
              1: 'Your central pawn was taken. Which recapture also opens your bishop’s line?',
              3: 'A big piece has landed in front of you. Which capture leaves you with two new targets?',
              5: 'One of your two targets has been covered. Where is the other one?',
            },
            comment: '角と香を得して、馬もできました。次は馬を自陣の近くへ引くか、持ち駒の香を飛車の前に打って攻めます。',
            commentEn: 'Gote has won a bishop and a lance and made a horse. Next bring the horse back toward home or drop the lance in front of the rook.',
          },
        ],
      },
      {
        kind: 'deviation',
        punishNote:
          '玉を囲う前に、５五の歩を守る駒を数えます。５三の銀が飛車の前をふさいでいるので、守りは角だけです。▲５五銀と歩をただで取られます。先に△４四銀です。',
        punishNoteEn:
          'Count the defenders of 5e before castling. The silver on 5c blocks the rook, so only the bishop guards it, and ▲5五銀 wins the pawn. △4四銀 had to come first.',
        moves: '5a6b 4f5e 5c5d 5e4f',
        notes: {
          1: '▲５五銀で、中央の歩を取られました。先手の角がこの銀を支えています。',
          2: '△５四銀と追い返します。',
          3: '▲４六銀と引かれ、歩を一枚取られただけになりました。',
        },
        notesEn: {
          1: '▲5五銀 takes the central pawn. Sente’s bishop supports the silver.',
          2: '△5四銀 pushes it back.',
          3: '▲4六銀 retreats, and Sente has won a pawn for nothing.',
        },
        comment: '中央の足場が消え、歩も一枚損しました。攻められている場所の守りを増やしてから玉を動かします。',
        commentEn: 'The central foothold is gone and so is a pawn. Add a defender where the attack is aimed, then move the king.',
      },
    ],
  },
}
