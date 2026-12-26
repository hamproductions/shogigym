export default {
  kind: 'main',
  moves: '4c3d',
  notes: {
    0: '△同銀で、銀が飛車の間の壁になりました。',
  },
  notesEn: {
    0: '△同銀 makes the silver a wall between the rooks.',
  },
  branches: [
    {
      kind: 'main',
      moves: '4f4e',
      notes: {
        0: '▲４五歩が誘いです。銀で取れば３筋が開き、先手の飛車が３二まで届きます。放っておけば▲４四歩と進みます。',
      },
      notesEn: {
        0: '▲4五歩 is the lure. If the silver takes, Sente’s rook reaches 3b. If Gote ignores it, ▲4四歩 comes next.',
      },
      asks: {
        0: '飛車どうしを隔てているのは、相手の銀だけです。その銀が動きたくなる誘いを作ってください。',
      },
      asksEn: {
        0: 'Only their silver separates the rooks. Give it a reason to move.',
      },
      comment: '３四の銀が動くと、飛車どうしの道が開きます。４五の歩を取る手、角を引く手、待つ手。それぞれの後に、どの道が開いたかを確かめてください。',
      commentEn:
        'If the silver on 3d moves, the line between the rooks opens. After each Gote reply, whether it takes on 4e, moves the bishop or waits, check which line has opened.',
      branches: [
        {
          kind: 'alt',
          slip: true,
          moves: '4b3a',
          notes: {
            0: '△３一角と引きました。２四を守っていた角の利きがなくなり、４四の歩にも守りがいません。',
          },
          notesEn: {
            0: '△3一角 retreats. The bishop no longer covers 2d, and nothing protects the pawn on 4d.',
          },
          branches: [
            {
              kind: 'main',
              moves: '2f1e 9c9d',
              notes: {
                0: '▲１五銀は、２筋へ切り替えるゆっくりした攻めです。すぐ▲４四歩と取る手のほうが厳しく、本当はそちらが勝ります。',
                1: '△９四歩は、２筋の攻めに気づいていない手です。',
              },
              notesEn: {
                0: '▲1五銀 is a slower plan that switches to the second file. Taking at once with ▲4四歩 is sharper and really the better move.',
                1: '△9四歩 does not notice the attack on the second file.',
              },
              branches: [
                {
                  kind: 'main',
                  slip: [1],
                  moves: '2e2d 2c2d',
                  notes: {
                    0: '▲２四歩とぶつけます。角が３一へ引いたので、歩でしか取り返されません。ここでも▲４四歩と取る手があり、そちらが厳しい攻めです。',
                  },
                  notesEn: {
                    0: '▲2四歩 makes contact. With the bishop on 3a, only a pawn can recapture. Here too, taking with ▲4四歩 would be the stronger attack.',
                  },
                  branches: [
                    {
                      kind: 'main',
                      moves: '3h2h 8c8d 2h2d',
                      notes: {
                        0: '▲２八飛と戻り、２四の歩を狙います。指せる手ですが、▲３三歩と打って銀の守りを切るほうが厳しい攻めです。',
                        1: '△８四歩と、また別の場所を動かしました。',
                        2: '▲２四飛で歩を取り返し、２一の桂と３四の銀を狙います。１五の銀が飛車を守りますが、▲同銀と攻めるほうが強力です。',
                      },
                      notesEn: {
                        0: '▲2八飛 returns and aims at the pawn on 2d. It is playable, but dropping a pawn with ▲3三歩 to cut the silver’s protection is stronger.',
                        1: '△8四歩 again moves somewhere else.',
                        2: '▲2四飛 regains the pawn and eyes the knight on 2a and the silver on 3d. The silver on 1e protects the rook, though ▲同銀 would have been the stronger recapture.',
                      },
                      comment:
                        '飛車が前へ出て、桂と銀を同時に狙っています。ただし相手が受けなかったおかげです。次に同じ形になったら、角が引いた直後の▲４四歩を試してください。',
                      commentEn:
                        'The rook eyes a knight and a silver at once, but only because Gote did not defend. Next time, try ▲4四歩 right after the bishop retreats.',
                    },
                    {
                      kind: 'alt',
                      slip: [1],
                      moves: 'P*3c 2a3c 3h3d 2d2e 1e2d',
                      notes: {
                        0: '▲３三歩と打つのが厳しい攻めです。相手の飛車と銀の間に入り、銀を守る線を途中で切ります。',
                        1: '△同桂と取りました。今度は自分の桂が、飛車と銀の間に入っています。',
                        2: '▲３四飛で銀を取りました。相手の飛車は桂が邪魔をして取り返せません。',
                        3: '△２五歩と、取られそうな歩が逃げました。',
                        4: '▲２四銀と出ます。飛車と銀の二枚で、３三の桂を狙っています。',
                      },
                      notesEn: {
                        0: '▲3三歩 is the sharp attack. The pawn lands between Gote’s rook and silver and cuts the line that protects the silver.',
                        1: '△同桂 captures, and now Gote’s own knight stands between rook and silver.',
                        2: '▲3四飛 takes the silver. Gote’s rook cannot recapture because its own knight is in the way.',
                        3: '△2五歩 moves the pawn out of danger.',
                        4: '▲2四銀 comes forward. Rook and silver now both aim at the knight on 3c.',
                      },
                      asks: {
                        2: '相手の銀を守る線が切れました。いま守られていない駒はどれですか。',
                        4: '飛車の攻めを一枚で終わらせないでください。端で待っている駒も、同じ的に向けられます。',
                      },
                      asksEn: {
                        2: 'The line protecting their silver is cut. Which piece has lost its protection?',
                        4: 'Do not let the rook attack alone. The piece waiting at the edge can aim at the same target.',
                      },
                      comment: '歩二枚で銀が手に入り、飛車と銀がそろって前へ出ました。次は３三の桂を取って、守りをはがします。',
                      commentEn: 'Sente won a silver, and rook and silver are both far forward. Next, take the knight on 3c and strip the defense.',
                    },
                  ],
                },
                {
                  kind: 'alt',
                  moves: '4e4d 3a5c P*3e 3b4b 3e3d',
                  notes: {
                    0: '▲４四歩と取り込みます。次に▲４三歩成とすれば、と金（成った歩）が３二の飛車に当たります。',
                    1: '△５三角。角で４四の歩を狙い返してきました。',
                    2: '▲３五歩と打ち、３四の銀に当てます。後ろに３八の飛車がいるので、取られても取り返せます。',
                    3: '△４二飛と、飛車も４四の歩を狙いました。でも、銀は当たられたままです。',
                    4: '▲３四歩で銀を取りました。歩を使って、銀が手に入りました。',
                  },
                  notesEn: {
                    0: '▲4四歩 takes a pawn. Next, ▲4三歩成 would make a tokin, a promoted pawn, that attacks the rook on 3b.',
                    1: '△5三角 aims back at the pawn on 4d.',
                    2: '▲3五歩 is dropped to attack the silver on 3d. The rook on 3h stands behind it and can take back.',
                    3: '△4二飛 aims the rook at the pawn on 4d too, but the silver is still under attack.',
                    4: '▲3四歩 takes the silver. A pawn has won a silver.',
                  },
                  comment: '△４四角から角を交換されても、銀の得は残ります。次は▲４六歩と打ち、後手の飛車が入ってくる道を止めます。',
                  commentEn:
                    'Even if △4四角 leads to a bishop trade, Sente keeps the extra silver. After that, drop a pawn with ▲4六歩 to stop Gote’s rook from coming in.',
                },
              ],
            },
            {
              kind: 'alt',
              slip: [1],
              moves: '4e4d 9c9d P*3e 3d4e 4d4c+ 3b1b 3e3d',
              notes: {
                0: '▲４四歩と取り込むのが一番厳しい手です。次に４三へ成れば、３二の飛車に当たります。',
                1: '△９四歩と様子を見ました。先手の歩がどこまで来ているか、見落としています。',
                2: '▲３五歩と打ち、銀に当てます。銀が動けば、守りがさらにばらばらになります。',
                3: '△４五銀と、当てられた銀が前へ逃げました。',
                4: '▲４三歩成。と金（成った歩で、金と同じ動き）が飛車に当たります。取り返せる駒は近くにいません。',
                5: '△１二飛と逃げました。飛車が端に追いやられ、守りにも攻めにも働きません。',
                6: '▲３四歩と進めます。３筋にもう一枚と金を作る狙いで、後ろの飛車の道も開きます。',
              },
              notesEn: {
                0: '▲4四歩 is the sharpest move. Its next step, promoting on 4c, will attack the rook on 3b.',
                1: '△9四歩 waits and overlooks how far Sente’s pawn has come.',
                2: '▲3五歩 is dropped to attack the silver. If it moves, Gote’s defense falls apart further.',
                3: '△4五銀 escapes forward.',
                4: '▲4三歩成 makes a tokin, a promoted pawn that moves like a gold. It attacks the rook, and nothing nearby can take it.',
                5: '△1二飛 runs to the edge, where the rook neither attacks nor defends.',
                6: '▲3四歩 pushes on to make a second tokin, and the rook behind gets more room.',
              },
              asks: {
                2: '相手は待っています。３筋に立つ壁の銀を、安い駒でどかせてください。',
                4: '銀がいなくなって、進んだ歩を止める駒が減りました。その歩を一番働く形にしてください。',
                6: '飛車が端へ逃げました。後ろの飛車に押されている歩を見てください。',
              },
              asksEn: {
                2: 'They are waiting. Push away the silver that forms the wall, using something cheap.',
                4: 'With the silver gone, little can stop your advanced pawn. Make it as strong as it can be.',
                6: 'Their rook has fled to the edge. Look at the pawn that has your rook behind it.',
              },
              comment: 'と金が相手の陣地に残り、飛車は端へ追われました。次は▲３三歩成で、と金を二枚にして玉へ近づきます。',
              commentEn: 'A tokin sits in Gote’s camp and the rook has been driven to the edge. Next, ▲3三歩成 makes a second tokin and moves toward the king.',
            },
          ],
        },
        {
          kind: 'alt',
          slip: true,
          moves: '3d4e 3h3b+ 6d6e 3b4b',
          notes: {
            0: '△同銀と歩を取りました。３筋の壁が、自分から横へ動きました。',
            1: '▲３二飛成で飛車を取り、龍（成った飛車）になりました。隣の角にも当たっています。',
            2: '△６五歩と反撃しましたが、角が当たられたままです。',
            3: '▲同龍で角も取りました。守りの駒がいないので、龍はそのまま残ります。',
          },
          notesEn: {
            0: '△同銀 takes the pawn, and the wall on the third file has moved aside by itself.',
            1: '▲3二飛成 takes the rook and makes a dragon, a promoted rook. It also attacks the bishop beside it.',
            2: '△6五歩 tries to counterattack but leaves the bishop under attack.',
            3: '▲4二龍 takes the bishop too. Nothing protects it, so the dragon stays safe.',
          },
          asks: {
            1: '相手の銀が誘いに応じました。飛車どうしの間に何が残っているか見てください。',
            3: '相手は別の場所で攻めを始めました。その前に、龍の隣を確かめてください。',
          },
          asksEn: {
            1: 'Their silver accepted the lure. Look at what is left between the rooks.',
            3: 'They started something elsewhere. First, check the square beside your dragon.',
          },
          comment: '歩一枚から、飛車と角の両方を取りました。次は持ち駒の飛車を相手の陣地に打ち、龍と二枚で玉を攻めます。',
          commentEn: 'One pawn has brought in both a rook and a bishop. Next, drop the rook in Gote’s camp and attack the king with rook and dragon.',
        },
        {
          kind: 'alt',
          slip: true,
          moves: '4d4e 8h1a+ 2a3c 3h3d',
          notes: {
            0: '△同歩と、歩で取りました。銀の壁は残りますが、４四が空いて先手の角の道が通りました。',
            1: '▲１一角成で香を取り、馬（成った角）を作ります。隅を守っている駒はいません。',
            2: '△３三桂と逃げました。でも、この桂が飛車と銀の間に入ってしまいました。',
            3: '▲３四飛で銀を取りました。相手の飛車の利きは桂で止まるので、取り返されません。',
          },
          notesEn: {
            0: '△同歩 takes with the pawn. The silver wall remains, but 4d is empty and Sente’s diagonal is open.',
            1: '▲1一角成 takes the lance and makes a horse, a promoted bishop. Nothing guards the corner.',
            2: '△3三桂 saves the knight but puts it between Gote’s rook and silver.',
            3: '▲3四飛 takes the silver. Gote’s rook is blocked by the knight and cannot recapture.',
          },
          asks: {
            1: '銀は動きませんでしたが、別の道が開きました。遠くにいる自分の駒から線をたどってください。',
            3: '桂が動いて、銀を守る線が切れました。いま取れる駒はどれですか。',
          },
          asksEn: {
            1: 'The silver stayed, but another line opened. Trace it from your piece that stands far away.',
            3: 'The knight’s move cut a line of protection. What can you take now?',
          },
          comment: '香と銀を得して、馬と飛車が両方働いています。次は▲２一馬で、３二の飛車に当てながら攻めを続けます。',
          commentEn: 'Sente has won a lance and a silver, and horse and rook are both active. Next, ▲2一馬 attacks the rook on 3b and keeps the pressure on.',
        },
      ],
    },
    {
      kind: 'deviation',
      slip: [2],
      moves: '2f3e 3d3e 3h3e 3b3e',
      punishNote: '３五で銀を取り合うと、飛車の間にいた駒がなくなり、後手が先に飛車を取ります。先に▲４五歩と誘い、銀で取ってくれれば３筋が開きます。',
      punishNoteEn:
        'The silver trade on 3e leaves the rooks facing each other. Gote gets the first capture. Try ▲4五歩 first. If the silver takes the pawn, the third file opens.',
      notes: {
        0: '▲３五銀と、すぐ銀をぶつけました。飛車が守っているので安全に見えます。',
        1: '△同銀。３五で銀を取ると、その銀を３二の飛車が守ります。',
        2: '▲同飛と取り返すと、飛車どうしの間に駒がいなくなりました。',
        3: '△同飛で飛車を取られました。先手が得たのは銀の交換だけです。',
      },
      notesEn: {
        0: '▲3五銀 offers a silver trade at once. It looks safe because the rook protects it.',
        1: '△同銀 takes the silver on 3e. From 3b the rook protects the silver that made the capture.',
        2: '▲同飛 recaptures, and now nothing stands between the rooks.',
        3: '△同飛 takes the rook. All Sente has is an even trade of silvers.',
      },
      comment: '飛車を丸ごと損しました。間の駒がなくなった瞬間に、どちらの手番になるかを先に数えます。',
      commentEn: 'Sente is a whole rook down. Count in advance whose turn it is when the last piece between the rooks disappears.',
    },
  ],
}
