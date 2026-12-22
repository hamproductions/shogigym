export default {
  id: 'ibisha-vs-nakabisha--gote',
  title: '後手居飛車穴熊：１一玉と中央の銀',
  titleEn: 'Gote Static Rook Anaguma: The King on 1a and a Central Silver',
  myStrategy: 'ibisha',
  opponentStrategy: 'nakabisha',
  mySide: 'gote',
  userSide: 'gote',
  source: '先手中飛車に対する後手居飛車穴熊の標準的な配置から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '後手玉１一、香１二、銀２二、金３一・３二の穴熊。飛車は８二に残し、もう一枚の銀を４四へ出す。５五で先手歩を取り、５四の歩で銀を支える。先手は飛車５八・銀６六で中央に構える。',
  goalLabel: '穴熊の守備駒と中央の交換を確認する',
  ideas: [
    {
      ja: '玉を隅へ入れた直後は、逃げ場がなく、守りもまだ薄い時です。攻めの駒を動かす前に、銀で玉の斜め前をふさぎ、金を寄せて、取られても取り返せる形にします。',
      en: 'Right after the king enters the corner it has no escape and little cover. Before touching your attackers, close the diagonal with a silver and bring golds next to it, so every capture can be answered.',
    },
    {
      ja: '中央で駒がぶつかっているのに相手が端の歩を突いたら、付き合わずに中央で先に取ります。端の攻めが届くまでにはまだ手がかかるので、その間の駒得が残ります。',
      en: 'When pieces are in contact in the center and they push an edge pawn, do not answer it. Capture in the center first: the edge attack still needs time, and what you win stays won.',
    },
    {
      ja: '大駒どうしが向かい合ったら、相手も次の手で取るつもりです。自分の飛車に守りがなければ、静かな手を指さず、先に取り合いを始めます。一手遅れると、交換のはずが駒損になります。',
      en: 'When big pieces stare at each other, they plan to take next move. If your rook is unguarded, do not play a quiet move; start the exchange yourself. One move late, an even trade becomes a loss.',
    },
  ],
  goalSfen: 'ln4gnk/1r4gsl/p1pp1pbpp/4p1p2/1p1Ps4/P1PS1PP1P/1PB4P1/2G1R1SK1/LN3G1NL b p 1',
  rootComment:
    '先手の中飛車に、後手が居飛車のまま穴熊に組む作戦です。玉を１一まで運び、銀と二枚の金で固めてから、もう一枚の銀で中央の５五を争います。玉が遠いので交換に強くなりますが、駒を取ったあとに角や飛車で取り返される順は必ず数えてください。',
  rootCommentEn:
    'As Gote with Static Rook, build an Anaguma against Sente’s Central Rook. Take the king to 1a, wall it in with a silver and two golds, then contest 5e with the other silver. A distant king makes exchanges easier to face, but always count the bishop and rook recaptures that follow.',
  line: {
    moves:
      '5g5f 8c8d 7g7f 8d8e 8h7g 3c3d 6g6f 7a6b 2h5h 5c5d 7i6h 5a4b 5i4h 4b3b 4h3h 2b3c 3h2h 1a1b 3i3h 3b2b 6h6g 2b1a 6i7h 3a2b 1g1f 4a3a 9g9f 6a5b 4g4f 5b4b 3g3f 4b3b 6f6e 6b5c 6g6f 5c4d 5f5e 4d5e',
    notes: {
      3: '△８五歩と伸ばし、先手の角を８六の守りに使わせます。',
      5: '△３四歩で角道を開き、７七の角と向かい合います。先手に角道を止めるかどうかを迫る手です。',
      8: '▲５八飛で中飛車になりました。戦いは５筋で起こるので、玉は遠い１一を目指します。',
      9: '△５四歩で中央の５五を争う準備をします。',
      11: '△４二玉から右の隅へ向かいます。',
      15: '△３三角で２二を空けます。６六の歩への利きも残り、２四も守っています。',
      17: '△１二香で１一を空けます。香は玉の前の壁として残ります。',
      19: '△２二玉と進み、隅まであと一歩です。',
      21: '△１一玉で隅に入りました。まだふたがないので、銀を急いで寄せます。',
      23: '△２二銀で穴熊のふたができました。玉に直接届く道がほとんどなくなります。',
      25: '△３一金で２二の銀を支え、横からの攻めにも備えます。',
      29: '△４二金と、もう一枚の金も囲いへ近づけます。',
      31: '△３二金で金が二枚並びました。取られても取り返せる駒が重なり、囲いが長持ちします。',
      32: '▲６五歩で角道が開き、角どうしが向かい合いました。',
      33: '△５三銀で残っていた銀を中央へ使います。囲いに使わなかった銀が攻めの駒です。',
      35: '△４四銀で５五に利かせます。角道は止まりますが、５四の歩と合わせて二枚で中央を押さえました。',
      36: '▲５五歩と仕掛けてきました。後手は歩でも銀でも取れます。',
      37: '△同銀と銀で取ります。５四の歩が後ろで支えるので、銀を取られても歩で取り返せます。',
    },
    notesEn: {
      3: '△8五歩 makes Sente use the bishop to cover 8f.',
      5: '△3四歩 opens the diagonal to face the bishop on 7g, asking Sente whether to close it.',
      8: '▲5八飛 is Central Rook. The fight will come on the fifth file, so Gote’s king heads for distant 1a.',
      9: '△5四歩 prepares to contest 5e.',
      11: '△4二玉 sets off toward the right corner.',
      15: '△3三角 frees 2b, still eyes the pawn on 6f and also covers 2d.',
      17: '△1二香 vacates 1a and leaves the lance as a wall in front of the king.',
      19: '△2二玉 is one step from the corner.',
      21: '△1一玉 reaches the corner. The lid is still missing, so the silver hurries over.',
      23: '△2二銀 closes the lid, leaving few direct lines to the king.',
      25: '△3一金 supports the silver on 2b and guards against attacks along the back rank.',
      29: '△4二金 brings the second gold closer.',
      31: '△3二金 puts two golds together. With recaptures stacked up, the castle can hold out longer.',
      32: '▲6五歩 opens the diagonal, and the bishops face each other.',
      33: '△5三銀 brings the remaining silver toward the center as Gote’s attacking piece.',
      35: '△4四銀 covers 5e. It blocks Gote’s bishop, but silver and pawn now control the center together.',
      36: '▲5五歩 makes contact. Both Gote’s pawn and silver can capture.',
      37: '△同銀 captures with the silver. The pawn on 5d supports it and can recapture.',
    },
    asks: {
      15: '玉は隅へ向かっています。通り道にいる大駒を、先手の歩をにらむ斜線に残したまま動かしてください。',
      17: '玉を一番奥まで入れるつもりです。その場所にいる駒を一段だけ進めてください。',
      23: '玉の斜め前が開いたままです。王手の道を減らすため、一番近い銀でふさいでください。',
      25: 'ふたの銀だけでは、取られたときに玉が裸になります。銀を支える金を寄せてください。',
      35: '囲いは完成しました。残した銀を、５五の争いに力を加えられる場所へ出してください。',
      37: 'ぶつけられた歩は二枚の駒で取れます。取ったあとも後ろから支えが残る取り方を選んでください。',
    },
    asksEn: {
      15: 'Your king is heading for the corner. Move the major piece out of its way while keeping it on the diagonal that eyes Sente’s pawn.',
      17: 'You want the king in the deepest square. Advance the piece that occupies it by one rank.',
      23: 'The square diagonally in front of your king is still open. Close it with the nearest silver to cut down the checking lines.',
      25: 'If that silver is captured, nothing remains behind it. Bring a gold closer to support it.',
      35: 'The castle is done. Bring your free silver to where it adds strength to the fight over 5e.',
      37: 'Two pieces can capture the pawn. Choose the capture that leaves support behind it.',
    },
    comment:
      '後手の穴熊は１一玉・１二香・２二銀・３一金・３二金です。中央では後手銀が５五の先手歩を取り、５四歩が銀を支えています。先手銀６六による取り返しを比べます。玉の位置を整えたあとも、中央の交換が角道や持ち駒をどう変えるかを確認します。',
    commentEn:
      'Gote’s shelter consists of king 1a, lance 1b, silver 2b and golds 3a and 3b. Centrally, Gote’s silver has captured Sente’s pawn on 5e, supported by the pawn on 5d. Compare Sente’s recapture with the silver on 6f. After arranging the king, continue examining how exchanges change bishop lines and hands.',
    branches: [
      {
        kind: 'alt',
        moves: '6f5e 5d5e 7g5e',
        notes: {
          0: '▲同銀と交換に応じ、７七の角の道も通りました。',
          1: '△同歩で銀を取り返します。この歩には飛車と角の両方が当たっています。',
          2: '▲同角で中央の歩を取り、角が３三の角に当たりました。次は角の交換も考える局面です。',
        },
        notesEn: {
          0: '▲同銀 accepts the trade and opens the bishop’s line from 7g.',
          1: '△同歩 regains the silver, but rook and bishop both attack this pawn.',
          2: '▲同角 takes the pawn and faces Gote’s bishop on 3c, so a bishop trade is now possible.',
        },
        comment:
          '双方が銀と歩を一枚ずつ持ち、先手の角が５五にいます。後手玉１一の周りの金銀は動いていません。中央の駒を交換しても、玉側の駒と持ち駒を含めて盤面を見直すことが大切です。',
        commentEn:
          'Both sides hold one silver and one pawn, and Sente’s bishop stands on 5e. The guards around Gote’s king on 1a have stayed in place. Reassess the whole board and both hands after central exchanges.',
      },
      {
        kind: 'alt',
        moves: '1f1e',
        notes: {
          0: '▲１五歩は中央を放置して端を攻める手です。５五の銀は６六の銀に当たっています。',
        },
        notesEn: {
          0: '▲1五歩 leaves the center alone. Gote’s silver on 5e is attacking the one on 6f.',
        },
        comment: '先手が▲１五歩と中央以外を進める比較です。銀５五が銀６六を取れるか、その後の角の取り返しまで確認してから端歩への応手を選びます。',
        commentEn:
          'Compare Sente advancing on the edge with ▲1五歩. Before answering there, check whether silver 5e can capture silver 6f and count the bishop recaptures.',
        branches: [
          {
            kind: 'alt',
            moves: '5e6f 7g6f 3c6f',
            notes: {
              0: '△６六銀で銀を先に取ります。相手が手を抜いた場所で得をするのが基本です。',
              1: '▲同角と取り返しましたが、角が３三の角の利きに入りました。',
              2: '△同角で角も取ります。４四と５五が空いているので、３三から６六まで届きました。',
            },
            notesEn: {
              0: '△6六銀 takes the silver first. Gain where the opponent has left something undefended.',
              1: '▲同角 recaptures but places the bishop on the diagonal of Gote’s bishop.',
              2: '△同角 takes the bishop as well. With 4d and 5e empty, Gote’s bishop reaches 6f from 3c.',
            },
            asks: {
              2: '先手の角が前へ出てきました。中央の駒がなくなって、どの斜線が通っているかを確かめてください。',
            },
            asksEn: {
              2: 'Sente’s bishop has come forward. The center has cleared; check which diagonal is now open.',
            },
            comment:
              '△６六銀で先手銀を取ります。この例で▲同角と取り返すと、△同角で角も取れます。後手角３三から４四・５五が空いたことを確認します。▲同角は強制ではなく、先手が角を逃がす別案もあります。銀の捕獲で計算を止めない比較です。',
            commentEn:
              '△6六銀 captures Sente’s silver. If Sente selects ▲同角, △同角 also captures the bishop. Verify that 4d and 5e are clear on Gote’s diagonal from 3c. The bishop recapture is not forced; Sente can instead move the bishop away. Count beyond the silver capture.',
          },
          {
            kind: 'deviation',
            moves: '1c1d 6f5e 5d5e 7g5e',
            notes: {
              0: '△１四歩は端に応じる手ですが、中央で銀を取る機会を逃しています。',
            },
            notesEn: {
              0: '△1四歩 answers on the edge but misses the chance to take the silver in the center.',
            },
            comment:
              '△１四歩は端を接触させますが、先に△６六銀で銀を取る機会を見送る弱い選択です。▲５五銀△同歩▲同角まで進むと、中央の銀が交換されて先手角５五が残ります。',
            commentEn:
              '△1四歩 creates edge contact but is weaker because it misses first capturing the silver with △6六銀. After ▲5五銀 △同歩 ▲同角, the central silvers have been exchanged and Sente’s bishop remains on 5e.',
            branches: [
              {
                kind: 'alt',
                moves: '8b5b 5e6f',
                notes: {
                  1: '▲６六角と逃げたことで、５筋で飛車どうしが向かい合いました。',
                },
                notesEn: {
                  1: '▲6六角 escapes, but now the rooks face each other on the fifth file.',
                },
                comment:
                  '△５二飛で角５五へ当て、先手が▲６六角と逃げる応手を選びます。５筋から角が動いたため、双方の飛車が直接向き合います。次に後手は飛車を取る手と、別の歩を動かす手を区別します。',
                commentEn:
                  '△5二飛 attacks bishop 5e, and this selects the retreat ▲6六角. Once the bishop leaves the fifth file, the rooks face one another directly. Distinguish capturing the rook from advancing another pawn.',
                branches: [
                  {
                    kind: 'alt',
                    moves: '5b5h+ 4i5h 3c6f',
                    notes: {
                      0: '△５八飛成で飛車を先に取ります。放置すると、先手から同じように取られます。',
                      1: '▲同金で龍を取られましたが、飛車どうしの交換です。金は５八へ動きました。',
                      2: '△６六角で角を取ります。先手はすぐに取り返せないので、角を一枚得しました。',
                    },
                    notesEn: {
                      0: '△5八飛成 takes the rook first. If Gote waits, Sente will take Gote’s.',
                      1: '▲同金 removes the dragon, making it an even rook trade.',
                      2: '△6六角 takes the bishop. Sente cannot recapture at once, so Gote is a bishop ahead.',
                    },
                    asks: {
                      2: '飛車交換の間も、角どうしは向かい合ったままでした。守られていない方を見つけてください。',
                    },
                    asksEn: {
                      2: 'The bishops stayed face to face throughout the rook trade. Check whether Sente’s is protected.',
                    },
                    comment:
                      '△５八飛成で先手飛車を取り、▲同金の応手に△６六角で角を取る比較です。金４九は５八を守りますが、角６六には取り返せません。飛車を交換する順と、角を取る順を続けて数えます。▲同金は選んだ応手で、すべての代案を排除した強制手順とはしません。',
                    commentEn:
                      'Compare △5八飛成, taking Sente’s rook, followed by the selected ▲同金 and △6六角, capturing the bishop. Gold 4i guards 5h but cannot recapture on 6f. Count the rook exchange and subsequent bishop capture together without claiming every alternative reply has been excluded.',
                  },
                  {
                    kind: 'deviation',
                    moves: '6c6d 5h5b+ 3c6f',
                    comment:
                      '△６四歩は飛車５二を取られる弱い選択です。▲５二飛成の後に△６六角で先手角を取れても、後手は飛車と角を交換しています。後手飛車の進出が安全だったと誤解せず、先に△５八飛成で取り合う順と収支を比べます。',
                    commentEn:
                      '△6四歩 is weaker because it allows ▲5二飛成 to capture the rook. Even if △6六角 then takes Sente’s bishop, Gote has exchanged a rook for a bishop. Compare that material result with first initiating the rook exchange on 5h.',
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
}
