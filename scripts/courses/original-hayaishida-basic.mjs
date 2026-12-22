export default {
  id: 'hayaishida--basic',
  title: '早石田：７四歩で道を開け、角を持ち駒へ',
  titleEn: 'Haya-Ishida: Open the Seventh File and Reuse the Bishop',
  myStrategy: 'sankenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source: '早石田の標準的な７筋の歩交換と角打ちを独立した教材として構成。新ペタショック定跡（MIT）の候補手を参照し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '７四歩の交換後、先手が角を交換して５五へ打ち、飛車を７四へ進める。後手銀７三の遮断と、後手が８筋を急いだ場合の９五角による王手飛車を区別する。',
  goalLabel: '角の二つの斜めを読み、飛車の進路を選ぶ',
  ideas: [
    {
      ja: '相手の玉が最初の位置にいて、斜めの道を歩一枚がふさいでいたら、その歩に自分の歩をぶつけます。取らせれば道が開き、角の王手で、離れた飛車も同時に狙えます。',
      en: 'When their king is still on its starting square and one pawn closes the diagonal to it, push a pawn at that pawn. If it captures, the line opens, and a bishop drop can give check and hit a loose rook together.',
    },
    {
      ja: 'いつでも取り返せる歩は後に回し、先に角を交換します。取り返した相手の銀が守りのない升へ動くので、角を打つときの狙いが一つ増えます。',
      en: 'A pawn you can regain at any time can wait; trade the bishops first. Their silver is pulled to an unguarded square by the recapture, which gives your bishop drop one more target.',
    },
    {
      ja: '仕掛ける前に、相手の銀が一つ上がっているかを見ます。上がっていれば、次はその銀が角の斜線をふさぎに来ます。ふさいだ銀は、動くと後ろの飛車を取られるので、今度はその銀を攻めます。',
      en: 'Before you start, see whether their silver has already stepped up. If it has, it will block your bishop’s diagonal next. But a blocker with a rook behind it cannot move freely, so make it your new target.',
    },
  ],
  goalSfen: 'ln1gkg1nl/1r5s1/p1sppp1pp/2R3p2/1p2B4/9/PP1PPPPPP/5K3/LNSG1GSNL w Pbp 1',
  rootComment:
    '角道を開けたまま７五歩と７八飛を急ぎ、囲いが整う前に７筋から攻める早石田です。７四歩で後手の歩を動かし、角を交換して持ち駒にすると、空いた斜線への打ち込みが狙えます。狙いが成り立つかは、後手の銀が７三を受けられるか、後手の飛車や玉がどこにいるかで変わるので、その違いを見比べてください。',
  rootCommentEn:
    'Haya-Ishida keeps the bishop diagonal open, rushes the pawn to 7e and the rook to 7h, and attacks before the castles are ready. ▲7四歩 displaces Gote’s pawn, and exchanging bishops gives Sente a drop along the opened diagonals. Whether it works depends on whether a silver can cover 7c and on where Gote’s rook and king stand, so compare those details.',
  line: {
    moves: '7g7f 3c3d 7f7e 8c8d 2h7h',
    notes: {
      0: '▲７六歩。角道を開けます。早石田は、この斜線を開けたまま戦います。',
      2: '▲７五歩。飛車が来る前に歩を伸ばし、７四での接触を早めます。７六は飛車が浮く場所にもなります。',
      3: '△８四歩。後手は居飛車で、８筋から攻める方針です。',
      4: '▲７八飛。歩の後ろに飛車を置き、いつでも▲７四歩と仕掛けられるようにします。角道は開けたままなので、角交換を攻めに使えます。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop diagonal, which Haya-Ishida keeps open for the fight.',
      2: '▲7五歩 advances before the rook arrives, speeding up contact on 7d. It also leaves 7f as a square for a floating rook.',
      3: '△8四歩 shows a Static Rook plan on the eighth file.',
      4: '▲7八飛 stands behind the pawn, ready for ▲7四歩 at any time. The diagonal stays open so a bishop exchange can be part of the attack.',
    },
    asks: {
      4: '伸ばした歩だけでは攻めになりません。早い仕掛けに向けて、大きな力を後ろに加える手はどれですか？',
    },
    asksEn: {
      4: 'The advanced pawn cannot attack alone. Which move puts real power behind it for an early strike?',
    },
    branches: [
      {
        kind: 'main',
        moves: '7a6b 5i4h 8d8e 7e7d 7c7d 8h2b+ 3a2b',
        notes: {
          0: '△６二銀。７三へ出られる駒を用意しました。この銀があるかどうかで、先手の角打ちの効果が変わります。',
          1: '▲４八玉。仕掛ける前に玉を中央から外します。角を持ち合う戦いでは、玉の位置が打ち込みの標的になります。',
          2: '△８五歩。８筋の歩交換を狙いますが、７筋を受ける手ではありません。',
          3: '▲７四歩。後手の７三の歩を前へ動かし、７三を通る斜線を開ける仕掛けです。',
          4: '△７四同歩。７三が空き、８二の飛車へ斜めの道ができました。',
          5: '▲２二角成。歩を取り返すのを急がず、角を持ち駒にします。銀が２二へ取り返すと、その銀も守りのない目標になります。',
          6: '△２二同銀。角交換が完了しました。８二の飛車にも２二の銀にも、守りがありません。',
        },
        notesEn: {
          0: '△6二銀 readies a piece that can reach 7c. Its presence changes how well Sente’s bishop drops work.',
          1: '▲4八玉 takes the king off the center before the fight. Once bishops are in hand, its position decides which drops give check.',
          2: '△8五歩 aims for an eighth-file exchange and does nothing for the seventh.',
          3: '▲7四歩 draws the pawn off 7c, opening the diagonal that runs through that square.',
          4: '△7四同歩 empties 7c and leaves a diagonal path to the rook on 8b.',
          5: '▲2二角成 puts a bishop in hand before regaining the pawn. When a silver recaptures on 2b, it becomes an unprotected target too.',
          6: '△2二同銀 completes the exchange. Neither the rook on 8b nor the silver on 2b is protected.',
        },
        asks: {
          3: '後手は８筋に手を使いました。飛車の前から仕掛けて、７三の歩を動かすにはどうしますか？',
          5: '７筋の歩はすぐ取り返せますが、先に打ち込みに使う駒を手に入れたい場面です。どう指しますか？',
        },
        asksEn: {
          3: 'Gote spent a move on the eighth file. How do you start the attack in front of your rook and displace the pawn on 7c?',
          5: 'You could regain the pawn at once, but first you want a piece in hand to drop. What do you play?',
        },
        branches: [
          {
            kind: 'main',
            moves: 'B*5e 6b7c 7h7d',
            notes: {
              0: '▲５五角打。二つの斜線で、８二の飛車と２二の銀を同時に狙います。',
              1: '△７三銀。飛車への斜線を止め、８二の飛車が横に利いて２二の銀も守りました。両方の狙いを一手で受けています。',
              2: '▲７四飛。歩を取り返し、受けの銀を飛車と角の二枚で攻めます。銀が飛車を取れば、角の斜線が開いて８二の飛車を取れます。',
            },
            notesEn: {
              0: '▲5五角打 attacks the rook on 8b and the silver on 2b along two diagonals.',
              1: '△7三銀 blocks the diagonal to the rook, and the rook now guards the silver on 2b along the rank. One move meets both threats.',
              2: '▲7四飛 regains the pawn and attacks the blocking silver with both rook and bishop. If the silver takes the rook, the diagonal opens and the bishop can take the rook on 8b.',
            },
            asks: {
              0: '８二の飛車と２二の銀には、どちらも守りがありません。両方を斜めに狙える升を探してください。',
              2: '後手は銀で斜線を止めました。歩を取り返しながら、その受けの駒に攻めを重ねる手はどれですか？',
            },
            asksEn: {
              0: 'The rook on 8b and the silver on 2b are both unprotected. Find the square that attacks both diagonally.',
              2: 'A silver has blocked your diagonal. Which move regains the pawn and adds pressure on that blocking piece?',
            },
            comment:
              '後手の銀７三には桂８一が付いているので、銀を取れば桂で取り返されます。一方、この銀が動くと角５五の斜線が８二の飛車まで通るため、後手も銀を簡単には動かせません。取り合いの順番を最後まで数えてから攻めてください。',
            commentEn:
              'The knight on 8a protects the silver on 7c, so capturing it allows a recapture. The silver is not free to move either, because that opens the bishop’s line from 5e to the rook on 8b. Count the whole order of captures before attacking.',
          },
          {
            kind: 'deviation',
            moves: '7h7d',
            punishNote:
              '▲７四飛と先に歩を取ると、△３三銀と守りのなかった銀が逃げます。角を打つ前に狙いの一つが消え、飛車だけが前に出て目標になります。歩はいつでも取り返せるので、先に▲５五角と打ちます。',
            punishNoteEn:
              'After ▲7四飛 first, △3三銀 moves the unprotected silver to safety. One target is gone before the bishop drops, and the rook stands out in front as a target itself. The pawn can wait; drop ▲5五角 first.',
            notes: {
              0: '▲７四飛。角を打つ前に歩を取り返しました。飛車が前へ出て、後手には２二の銀を片付ける一手ができます。',
            },
            notesEn: {
              0: '▲7四飛 regains the pawn before dropping the bishop. The rook steps forward, and Gote gets a free move to tidy up the silver on 2b.',
            },
            branches: [
              {
                kind: 'main',
                moves: '2b3c',
                notes: {
                  0: '△３三銀。角を打たれる前に、２二の銀が守りのない升を離れました。',
                },
                notesEn: {
                  0: '△3三銀 takes the silver off its unprotected square before a bishop can attack it.',
                },
                comment: '取り返しを急いだ分だけ、角打ちの狙いが一つ減りました。本線では、同じ飛車の手を▲５五角と△７三銀の交換を入れてから指しています。',
                commentEn:
                  'By hurrying to regain the pawn, Sente gave up one target for the bishop drop. The main line plays the same rook move only after ▲5五角 and △7三銀.',
              },
              {
                kind: 'deviation',
                moves: '6b7c 7d7c+ 8a7c P*7d 4c4d',
                notes: {
                  0: '△７三銀。飛車に当てましたが、２二の銀は残ったままです。銀は桂８一が守っています。',
                  1: '▲７三飛成。飛車を渡して銀を取り、８二の飛車に当てます。後手は桂で取るので、次はその桂が目標になります。',
                  2: '△７三同桂。飛車を得ましたが、銀と桂が動いたので、８二の飛車を守る駒がなくなっています。',
                  3: '▲７四歩打。桂は真正面の歩を取れません。次に▲７三歩成と桂を取り、飛車にも当てる狙いです。',
                  4: '△４四歩。桂を助けない応手の例です。先手は狙いどおり桂を取れます。',
                },
                notesEn: {
                  0: '△7三銀 attacks the rook but leaves the silver on 2b where it was. The knight on 8a protects the silver on 7c.',
                  1: '▲7三飛成 gives the rook for a silver and attacks the rook on 8b. Gote recaptures with the knight, which becomes the next target.',
                  2: '△7三同桂 wins the rook, but with the silver gone and the knight moved, nothing protects the rook on 8b.',
                  3: '▲7四歩打 exploits the knight’s inability to capture straight ahead. The threat is ▲7三歩成, taking the knight and attacking the rook.',
                  4: '△4四歩 leaves the knight to its fate, so Sente can carry out the threat.',
                },
                comment:
                  '後手が△４四歩を選び、桂７三が歩７四の前に残っています。先手には角を打つ前に▲７三歩成で桂を取り、飛車８二へ当てる手があります。角打ちの狙いだけでなく、この捕獲と成りを先に確認します。',
                commentEn:
                  'After the selected △4四歩, knight 7c remains directly ahead of pawn 7d. Before dropping the bishop, Sente can capture that knight with ▲7三歩成 and attack rook 8b. Check this capture and promotion rather than looking only at bishop-drop targets.',
                branches: [
                  {
                    kind: 'alt',
                    moves: '7d7c+ 8b3b',
                    comment:
                      '▲７三歩成は歩で桂を取る手で、王手ではありません。と金７三が飛車８二を狙います。この例では△３二飛と、金４一に守られる升へ飛車を逃がします。先手は銀と桂を持ち、と金７三を残します。',
                    commentEn:
                      '▲7三歩成 captures the knight with a pawn; it is not check. The tokin on 7c attacks rook 8b. This selects △3二飛, escaping to a square guarded by gold 4a. Sente holds a silver and knight and retains the tokin.',
                  },
                  {
                    kind: 'deviation',
                    moves: 'B*7f B*6e 7f6e 7c6e',
                    comment:
                      '▲７六角打は桂２一と歩８五へ利きますが、先に▲７三歩成で桂を取って飛車へ当てる機会を逃す弱い選択です。△６五角打▲同角△同桂と角を交換すると、桂が歩７四の前から６五へ逃げます。角を守って交換できることと、優先すべき駒取りを選べることは別です。',
                    commentEn:
                      '▲7六角打 targets knight 2a and pawn 8e, but is weaker because it misses first capturing knight 7c with promotion and an attack on the rook. After △6五角打 ▲同角 △同桂, the knight escapes the pawn on 7d by reaching 6e. An available bishop exchange does not replace checking the more urgent capture.',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: 'deviation',
        moves: '8d8e 5i4h 8e8f 8g8f 8b8f 7e7d 7c7d 8h2b+ 3a2b B*9e',
        notes: {
          0: '△８五歩。銀を上げずに飛車先を急ぎました。６二は空いたままです。',
          1: '▲４八玉。先に玉を動かし、７筋の仕掛けに備えます。',
          2: '△８六歩。８筋の歩交換を急ぎ、飛車が前に出ることになります。',
          4: '△８六同飛。歩は取り返しましたが、飛車は守りのない升に出ています。',
          5: '▲７四歩。後手玉へ続く斜線には、７三の歩だけが残っています。それを動かすための歩です。',
          6: '△７四同歩。この例では歩を取り、玉への斜線を自分で開けてしまいました。',
          7: '▲２二角成。飛車に狙われていた角を交換し、打ち込みに使う持ち駒に変えました。',
          9: '▲９五角打。５一の玉への王手と、８六の飛車への当たりを兼ねます。後手は王手を先に受けるので、飛車を助ける余裕がありません。',
        },
        notesEn: {
          0: '△8五歩 rushes the rook pawn without developing a silver, leaving 6b empty.',
          1: '▲4八玉 moves the king first and prepares the seventh-file strike.',
          2: '△8六歩 forces the exchange that will bring the rook forward.',
          4: '△8六同飛 regains the pawn, but the rook now stands on an unprotected square.',
          5: '▲7四歩 aims to displace the pawn on 7c, the only piece left on the diagonal to Gote’s king.',
          6: '△7四同歩 takes the pawn in this example and opens the diagonal to Gote’s own king.',
          7: '▲2二角成 trades the bishop that the rook was attacking and turns it into a piece to drop.',
          9: '▲9五角打 checks the king on 5a and attacks the rook on 8f. Gote must answer the check first, so the rook is hard to save.',
        },
        asks: {
          5: '７三の歩がいなくなると、５一の玉まで斜めの道が通ります。その歩を動かす手はどれですか？',
          9: '玉への斜線が開き、飛車は守りのない升にいます。持ち駒の角で両方をとがめる手を探してください。',
        },
        asksEn: {
          5: 'If the pawn on 7c disappears, a diagonal opens to the king on 5a. Which move displaces it?',
          9: 'The diagonal to the king is open and the rook is unprotected. Find the bishop drop that punishes both.',
        },
        comment:
          '９五の角が王手と飛車取りを兼ねました。６二に後手銀がいないこと、７三の歩が動いたこと、後手飛車が８六へ出たことを、本線と比べてください。相手の選んだ誤りを利用する枝であり、どの受けにも同じ攻めが決まるわけではありません。',
        commentEn:
          'The bishop on 9e gives check while attacking the rook. Compare three details with the main line: no silver on 6b, the pawn moved off 7c, and the rook advanced to 8f. This branch exploits Gote’s chosen errors; it is not a forced attack against every defense.',
      },
    ],
  },
}
