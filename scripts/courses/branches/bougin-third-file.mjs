export default {
  kind: 'main',
  slip: [2],
  moves: '4b3b 2h3h 3c4b',
  notes: {
    0: '△３二飛。攻められた３筋へ、飛車が応援に来ました。',
    1: '▲３八飛。飛車どうしが向かい合いました。間の駒がなくなれば、相手の飛車を直接取れます。',
    2: '△４二角で３筋を空けました。後手の角は先手の角の正面から外れ、１一の香までの斜めの道を止めているのは４四の歩だけです。',
  },
  notesEn: {
    0: '△3二飛 sends the rook to help on the file under attack.',
    1: '▲3八飛 makes the rooks face each other. If the pieces between them disappear, Sente can take Gote’s rook.',
    2: '△4二角 steps away from the third file. Now only the pawn on 4d blocks the diagonal from Sente’s bishop to the lance on 1a.',
  },
  asks: {
    1: '相手は大きな駒を守りに回しました。こちらも同じ筋に力を足してください。',
  },
  asksEn: {
    1: 'They moved a big piece over to defend. Add your own strength to the same file.',
  },
  branches: [
    {
      kind: 'main',
      moves: '3e3d',
      notes: { 0: '▲３四歩と先に歩を取りました。銀と飛車、どちらで取り返してくるでしょうか。' },
      notesEn: { 0: '▲3四歩 takes the pawn first. Will Gote take back with the silver or the rook?' },
      asks: { 0: '二つの筋で歩がぶつかりそうです。今のうちに角道を開く準備をするか、そのまま歩を取るか、比べてみましょう。' },
      asksEn: { 0: 'The bishop has moved. Can you put pressure on its old diagonal, or would you take the pawn first?' },
      branches: [
        {
          kind: 'main',
          moves: '4c3d 4f4e',
          notes: {
            0: '△同銀。この銀が、飛車どうしの間に立つただ一枚の壁です。',
            1: '▲４五歩は誘いの歩です。△同銀と取れば壁がなくなり、先手の飛車が３二の飛車を取れます。',
          },
          notesEn: {
            0: '△同銀 recaptures. This silver is now the only wall between the two rooks.',
            1: '▲4五歩 is bait. If the silver takes it, the wall is gone and Sente’s rook captures the rook on 3b.',
          },
          asks: {
            1: '飛車どうしの間に、相手の銀が一枚だけ立っています。その銀が動きたくなる誘いを作ってください。',
          },
          asksEn: {
            1: 'One silver stands alone between the two rooks. Give it a reason to leave its post.',
          },
          comment: '３四の銀がいる間は、まだ相手の飛車を取れません。ただし銀も歩も、動けば後ろの道が開きます。相手の次の手が何の道を開けるかを見てください。',
          commentEn:
            'While the silver stands on 3d, the rook on 3b is still safe. But when Gote’s silver or fourth-file pawn moves, a line opens behind it. Watch which line the next move opens.',
          branches: [
            {
              kind: 'alt',
              slip: true,
              moves: 'P*3f 4e4d 3f3g+',
              notes: {
                0: '△３六歩と打ち、先手の飛車の道を止めました。次に３七へ成って、飛車に当てる狙いです。',
                1: '▲４四歩と取り、次に４三へ成って飛車と角の両方に当てる狙いです。相手より大きな狙いで競争します。',
                2: '△３七歩成。と金（歩が成った駒で、金と同じ動き）が飛車に当たりました。',
              },
              notesEn: {
                0: '△3六歩 blocks Sente’s rook and plans to promote on 3g with an attack on it.',
                1: '▲4四歩 takes a pawn. Its next step, promoting on 4c, would attack rook and bishop at once, a bigger threat than Gote’s.',
                2: '△3七歩成 makes a tokin, a promoted pawn that moves like a gold, and attacks the rook.',
              },
              asks: {
                1: '飛車の道を止められました。守りに回らず、相手の飛車と角の両方に迫る方法を探してください。',
              },
              asksEn: {
                1: 'Your rook is blocked. Rather than defend, look for a way to close in on their rook and bishop together.',
              },
              branches: [
                {
                  kind: 'main',
                  slip: [1],
                  moves: '3h3g 3d4e 3g3b+',
                  notes: {
                    0: '▲同飛。と金を守る駒はいないので、飛車で取れます。４四の歩の狙いも残りました。',
                    1: '△４五銀。二枚の飛車の間から銀が動き、後手の飛車が狙われました。',
                    2: '▲３二飛成で飛車を取り、龍（成った飛車）になりました。相手はこの龍を取り返せません。',
                  },
                  notesEn: {
                    0: '▲同飛 simply takes the tokin, because nothing protects it. The threat from the pawn on 4d is still there.',
                    1: '△4五銀 moves the last piece between the rooks, exposing Gote’s rook on 3b.',
                    2: '▲3二飛成 takes the rook and makes a dragon, a promoted rook. Gote cannot recapture it.',
                  },
                  asks: {
                    0: 'と金が飛車に当たっています。逃げる前に、そのと金を守る駒がいるか見てください。',
                    2: '間に立っていた駒が動きました。自分の飛車の前に、いま何が見えますか。',
                  },
                  asksEn: {
                    0: 'The tokin attacks your rook. Before running, check whether anything protects it.',
                    2: 'The piece in between has moved. What does your rook see in front of it now?',
                  },
                  comment: '飛車を得して龍ができました。次は、龍が当たっている２一の桂を取るか、▲４三歩成で角にも迫ります。',
                  commentEn: 'Sente won a rook and has a dragon. Next, take the knight on 2a, which the dragon attacks, or promote on 4c to press the bishop.',
                },
                {
                  kind: 'deviation',
                  moves: '3h3i 3g2g',
                  punishNote: '３七のと金はただで取れました。逃げると△２七とで、今度は２六の銀が狙われます。飛車からはもう届きません。',
                  punishNoteEn: 'The tokin on 3g was free to take. After the retreat, △2七と goes after the silver on 2f, out of the rook’s reach.',
                  notes: {
                    0: '▲３九飛と逃げると、と金が盤の上に残ります。',
                    1: '△２七とと寄り、銀に当たりました。先手はまた守りの手を考えなければなりません。',
                  },
                  notesEn: {
                    0: '▲3九飛 runs away and leaves the tokin on the board.',
                    1: '△2七と steps over and attacks the silver. Sente has to find yet another defensive move.',
                  },
                  comment: 'と金が一枚残っただけで、飛車の次は銀と、順に追われます。取れる時に取っておけば、反撃はそこで終わっていました。',
                  commentEn: 'One surviving tokin chases the rook and then the silver. Taking it in time would have ended the counterattack.',
                },
              ],
            },
            {
              kind: 'alt',
              slip: true,
              moves: '3d4e 3h3b+ 4b5c 3b2a',
              notes: {
                0: '△同銀と誘いに乗りました。銀が３筋を離れ、飛車どうしの間に何もなくなりました。',
                1: '▲３二飛成。歩一枚で飛車を取り、龍（成った飛車）になりました。',
                2: '△５三角。龍に当てられていた角が逃げました。',
                3: '▲２一龍で桂も取ります。隣の１一の香にも当たっています。',
              },
              notesEn: {
                0: '△同銀 takes the bait. The silver leaves the third file, and nothing is left between the rooks.',
                1: '▲3二飛成 wins a rook for one pawn and becomes a dragon, a promoted rook.',
                2: '△5三角 moves the bishop away from the dragon.',
                3: '▲2一龍 takes the knight as well and attacks the lance next to it on 1a.',
              },
              asks: {
                1: '銀が誘いに乗りました。開いた筋を使って、一番大きな得をしてください。',
                3: '角が逃げました。龍の周りに、守りのない駒がまだ残っていませんか。',
              },
              asksEn: {
                1: 'The silver took the bait. Use the open file for the biggest gain you can find.',
                3: 'The bishop ran. Is there another unprotected piece near your dragon?',
              },
              comment: '歩一枚が、飛車と桂に変わりました。次は香を取るか、持ち駒の飛車を相手の陣地に打って玉へ近づきます。',
              commentEn: 'One pawn turned into a rook and a knight. Next, take the lance or drop the rook in Gote’s camp to approach the king.',
            },
            {
              kind: 'alt',
              slip: true,
              moves: '4d4e',
              notes: {
                0: '△同歩と取りました。４四の歩が動いたので、先手の角の道が隅まで通りました。',
              },
              notesEn: {
                0: '△同歩 takes the pawn. With 4d empty, Sente’s bishop now sees all the way to the corner.',
              },
              branches: [
                {
                  kind: 'main',
                  slip: [1],
                  moves: '8h1a+ 4e4f 1a2a 4f4g+ 5h4g',
                  notes: {
                    0: '▲１一角成で香を取り、角が馬（成った角）になりました。隅に利いている相手の駒はありません。',
                    1: '△４六歩と成りを急ぎましたが、馬がすぐ隣の桂を取れます。',
                    2: '▲２一馬で桂も取ります。３二の飛車にも当たり、もう一つ得ができそうです。',
                    3: '△４七歩成。と金（成った歩）が５八の金に当たりました。',
                    4: '▲同金。と金を守る駒はないので、取って終わりです。',
                  },
                  notesEn: {
                    0: '▲1一角成 takes the lance and becomes a horse, a promoted bishop. No Gote piece covers the corner.',
                    1: '△4六歩 hurries to promote. This gives the horse time to take the knight next to it.',
                    2: '▲2一馬 takes the knight too, and the horse now attacks the rook on 3b.',
                    3: '△4七歩成 makes a tokin, a promoted pawn, that attacks the gold on 5h.',
                    4: '▲同金 takes the tokin, which had no protection.',
                  },
                  asks: {
                    0: '相手の歩が動いて、長い道が開きました。その道の先に、守りのない駒がいませんか。',
                    2: '相手の歩が迫ってきましたが、まだ間に合います。馬の隣を見てください。',
                    4: '攻めの続きはあとにして、玉の近くに来た駒を片づけてください。',
                  },
                  asksEn: {
                    0: 'Their pawn moved and a long line opened. Is there an unprotected piece at the far end?',
                    2: 'Their pawn is coming, but there is still time. Look right next to your horse.',
                    4: 'Leave the attack for a moment and clean up the piece that came near your king.',
                  },
                  comment: '香と桂を得して、馬もできました。次に飛車が逃げたら、手に入れた香を３筋に打って３四の銀を狙います。',
                  commentEn:
                    'Sente has won a lance and a knight and made a horse. When the rook runs, drop the lance on the third file against the silver on 3d.',
                },
                {
                  kind: 'deviation',
                  moves: '8h3c+ 3b3c',
                  punishNote: '３三には飛車と角と桂が利いています。△同飛で馬をただで取られます。守りのない隅まで進めば、香を取って馬が残りました。',
                  punishNoteEn:
                    'Rook, bishop and knight all cover 3c, so △同飛 takes the horse for nothing. Going on to the unguarded corner wins a lance and keeps the horse.',
                  notes: {
                    0: '▲３三角成は、同じ道の途中で止まる手です。飛車のすぐ前なので、守りが多すぎます。',
                    1: '△同飛。先手は何も取れないまま、大事な角を失いました。',
                  },
                  notesEn: {
                    0: '▲3三角成 stops halfway along the same diagonal, right in front of the rook, where Gote has many defenders.',
                    1: '△同飛. Sente has lost the bishop and taken nothing for it.',
                  },
                  comment: '道が開いたら、途中のマスに何枚の守りがいるかを数えます。守りのない一番奥まで進むのが、安全で得な手でした。',
                  commentEn: 'When a line opens, count the defenders on each square along it. Going all the way to the unguarded end was both safe and better.',
                },
              ],
            },
          ],
        },
        {
          kind: 'alt',
          slip: [4],
          moves: '3b3d 2f3e 3d3b P*3d 4c3d 3e3d',
          notes: {
            0: '△同飛と飛車で取り返しました。大事な飛車が、先手の銀の近くまで出てきました。',
            1: '▲３五銀で飛車に当てます。３八の飛車が銀を守るので、△同飛なら▲同飛で飛車が取れます。',
            2: '△３二飛と逃げました。先手の銀は、手番を失わずに一つ前へ進めました。',
            3: '▲３四歩と打って、飛車の出口にふたをします。後ろの銀がこの歩を守っています。',
            4: '△同銀と歩を取りましたが、ここは先手の銀が利く所です。銀の後ろには飛車もいます。',
            5: '▲同銀で銀を取りました。△同飛と取り返されても、▲同飛で飛車が手に入ります。',
          },
          notesEn: {
            0: '△同飛 recaptures with the rook, bringing a valuable piece close to Sente’s silver.',
            1: '▲3五銀 attacks the rook. Sente’s rook on 3h protects the silver, so △同飛 loses the rook to ▲同飛.',
            2: '△3二飛 runs away. Sente’s silver has gained a step without losing time.',
            3: '▲3四歩 puts a lid on the rook’s way out. The silver behind protects this pawn.',
            4: '△同銀 takes the pawn on a square Sente’s silver controls. The rook backs that silver up.',
            5: '▲同銀 wins the silver. If △同飛 recaptures, ▲同飛 takes the rook.',
          },
          asks: {
            1: '大きな駒が前へ出てきました。自分の飛車に守られながら、その駒に当てられる場所を探してください。',
            3: '相手の飛車が下がりました。また出てくる前に、出口をふさいでください。',
            5: '歩を取った駒を見てください。そのマスには、自分の駒が何枚利いていますか。',
          },
          asksEn: {
            1: 'A big piece has come forward. Find a place where you attack it while your own rook protects you.',
            3: 'Their rook went back. Block its way out before it returns.',
            5: 'Look at the piece that took the pawn. How many of your pieces cover that square?',
          },
          comment: '歩一枚で銀が手に入り、３筋は先手の駒が押さえました。次は▲４五歩で、もう一つの筋からも攻めます。',
          commentEn: 'Sente won a silver for a pawn and controls the third file. Next, ▲4五歩 opens a second front.',
        },
      ],
    },
    {
      kind: 'alt',
      moves: '4f4e 4b5c 3e3d 3b3d 2f3e',
      notes: {
        0: '▲４五歩。４四の歩が取ってくれば、８八の角から１一の香まで道が通ります。',
        1: '△５三角は４四の歩を支え、角道を閉じたままにしました。',
        2: '▲３四歩。後手の角が４四を守ったので、今度は隣の筋で歩を取ります。',
        3: '△同飛。後手は飛車で取り返し、３四まで出てきました。',
        4: '▲３五銀で飛車を狙います。３八の飛車がこの銀を守っています。',
      },
      notesEn: {
        0: '▲4五歩 challenges the pawn on 4d. If it takes, the bishop on 8h can see the lance on 1a.',
        1: '△5三角 adds a guard to the pawn on 4d. The diagonal stays shut.',
        2: '▲3四歩 takes the pawn one file over while Gote’s bishop guards 4d.',
        3: '△同飛 recaptures. Gote’s rook has come all the way to 3d.',
        4: '▲3五銀 attacks the rook. Sente’s own rook on 3h protects the silver.',
      },
      asks: { 4: '相手の飛車が前へ来ました。自分の飛車に守られながら、相手の飛車を追える駒はどれですか？' },
      asksEn: { 4: 'Which piece can chase their rook with protection from your own rook?' },
      comment: '△同飛なら▲同飛と取り返せます。後手の飛車が引けば、先手は銀を一つ前に出せたことになります。',
      commentEn: 'If the rook takes the silver, Sente can take the rook. If it retreats, the silver has gained a step.',
    },
  ],
}
