export default {
  id: 'nakabisha-vs-ibisha--gokigen24',
  title: 'ゴキゲン中飛車：早い２四歩と角３三の両狙い',
  titleEn: 'Gokigen Central Rook: Early ▲2四歩 and the Bishop Drop on 3c',
  myStrategy: 'nakabisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    'ゴキゲン中飛車への早い２四歩に対する角交換・３三角打・２六歩打の標準的な構想から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '後手は５二飛・５四歩の中飛車。早い２四歩で歩を交換されたあと角を交換し、３三角を打って飛車２四と銀８八へ利かせる。飛車の後退には２六歩打という接触を比較する。',
  goalLabel: '角の二つの斜めと打ち歩を読む',
  ideas: [
    {
      ja: '玉を囲う前に飛車の前の歩をぶつけてきたら、相手はあなたの守りが間に合わないうちに飛車を出すつもりです。受けだけを考えず、急いだ相手の陣で守りのない駒を探します。',
      en: 'When they push the rook’s pawn before moving their king, they want the rook out before you can guard the file. Do not only defend: look for the unguarded pieces their hurry has left behind.',
    },
    {
      ja: '出てきた飛車に守りがなければ、角を交換して相手の銀を角のいた升へ呼びます。そのあと、飛車と銀に同時に当たる升へ角を打てば、飛車が逃げるだけでは銀を助けられません。',
      en: 'If the rook that came out is unguarded, trade bishops and pull their silver onto the bishop’s old square. A bishop drop that hits rook and silver together cannot be answered just by running with the rook.',
    },
    {
      ja: '飛車が横の利きで味方を守っていたら、その飛車のすぐ前へ歩を打ちます。飛車が歩を取れば段を離れ、横に駒を上げて受ければ利きが切れます。二つの仕事を持つ駒には、もう一つ仕事を与えます。',
      en: 'When a rook protects a piece sideways, drop a pawn right in front of it. Taking the pawn leaves the rank, and a defender placed beside the rook cuts the line. Give a busy piece one more job and something falls.',
    },
  ],
  goalSfen: 'lnsgkgsnl/4r4/pppp1pb1p/4p1p2/9/2P4p1/PP1PPPP1P/1S5R1/LN1GKGSNL b BP 1',
  rootComment:
    '角道を開けたまま中飛車に構える後手の作戦で、先手が囲う前に▲２四歩と動いてきた場合を学びます。飛車を５筋へ回したので２筋は手薄に見えますが、角交換から角を打ち込む反撃があります。先手の飛車が出てきた升と、角交換後の８八の銀を守る駒に注目してください。',
  rootCommentEn:
    'Gote plays Central Rook with the bishop diagonal open, and Sente strikes early with ▲2四歩 before castling. The second file looks thin once Gote’s rook goes to the center, but a bishop exchange followed by a drop gives Gote a counterattack. Watch where Sente’s rook lands and what protects the silver on 8h after the exchange.',
  line: {
    moves: '2g2f 3c3d 7g7f 5c5d 2f2e 8b5b 2e2d 2c2d 2h2d 2b8h+ 7i8h B*3c 2d2h P*2f',
    notes: {
      1: '△３四歩。角道を開けます。この作戦では、この斜線を閉じずに反撃の手段として残します。',
      3: '△５四歩。飛車を５筋に回したときに使う歩を、先に進めます。',
      5: '△５二飛。角道を止めずに中央へ飛車を置きます。２筋を直接は守りませんが、▲２四歩には角を使って反撃します。',
      6: '▲２四歩。角で２四を守られる前に、飛車先の歩を交換しに来ました。',
      8: '▲２四同飛。角２二と歩３四の両方に当たります。ただし先手の玉はまだ５九で、飛車も２四で守られていません。',
      9: '△８八角成。２二の角を当たりから外し、先手の銀を８八に呼びます。２四の飛車と８八の銀に守りがない形を作る準備です。',
      11: '△３三角打。２四の飛車と８八の銀を同時に狙います。飛車が逃げるだけなら銀を取れます。',
      12: '▲２八飛。逃げながら、八段目の横の利きで８八の銀を守りました。両取りを一度に受ける手です。',
      13: '△２六歩打。次に△２七歩成と飛車に迫ります。飛車でこの歩を取ると八段目を離れ、８八の銀の守りがなくなります。',
    },
    notesEn: {
      1: '△3四歩 opens the bishop diagonal. This strategy keeps it open as a source of counterplay.',
      3: '△5四歩 advances the pawn that the rook will stand behind on the fifth file.',
      5: '△5二飛 centralizes the rook without closing the diagonal. It does not guard the second file directly; the bishop supplies the answer to ▲2四歩.',
      6: '▲2四歩 forces the rook-pawn exchange before Gote’s bishop can guard 2d.',
      8: '▲2四同飛 attacks both the bishop on 2b and the pawn on 3d. However, Sente’s king is still on 5i and the rook on 2d is unprotected.',
      9: '△8八角成 takes the bishop out of the rook’s attack and draws Sente’s silver to 8h. It prepares a position where the rook on 2d and that silver are both unprotected.',
      11: '△3三角打 hits the rook on 2d and the silver on 8h together. If the rook merely runs, the silver falls.',
      12: '▲2八飛 escapes and also protects the silver on 8h along the eighth rank, meeting both threats at once.',
      13: '△2六歩打 threatens to promote on 2g against the rook. If the rook takes the pawn, it leaves the eighth rank and stops protecting the silver on 8h.',
    },
    asks: {
      5: '先手は飛車先を伸ばしてきました。角道を開けたまま、突いてある歩を生かして中央から戦う構えはどれですか？',
      9: '飛車が角と３四の歩の両方を狙っています。受け身にならず、反撃の打ち込みを用意する手はどれですか？',
      11: '先手の飛車と８八の銀には、どちらも守りがありません。持ち駒の角で両方を狙える升を探してください。',
      13: '飛車が横に利いて、８八の銀を守っています。その飛車に、守りか前の駒かを選ばせる手はどれですか？',
    },
    asksEn: {
      5: 'Sente has pushed the rook pawn. Which move prepares to fight in the center behind your advanced pawn while your bishop diagonal stays open?',
      9: 'Sente’s rook attacks your bishop and the pawn on 3d. Instead of defending passively, which move sets up a counterattacking drop?',
      11: 'Sente’s rook and the silver on 8h are both unprotected. Find the square where your bishop in hand attacks them together.',
      13: 'The rook now guards the silver on 8h along the rank. Which move makes that rook choose between its guard duty and a new problem in front of it?',
    },
    comment:
      '後手角３三は銀８八を狙い、２六歩は飛車２八の前にいます。先手は角と歩を持ち、後手の手持ちはありません。歩を飛車で取れるかは、その一手のあと銀がどうなるかまで読んで判断します。',
    commentEn:
      'Gote’s bishop on 3c attacks the silver on 8h, while the pawn on 2f stands in front of the rook on 2h. Sente holds a bishop and pawn; Gote holds nothing. Assess a rook capture of the pawn together with what happens to the silver afterward.',
    branches: [
      {
        kind: 'deviation',
        moves: '3i3h 3c8h+ 2h1h 5b2b 4i4h 2f2g+ 3h4i',
        notes: {
          0: '▲３八銀。２七を守るつもりですが、飛車と８八の銀の間をさえぎり、銀の守りを外してしまう誤りです。',
          1: '△８八角成。守りのない銀をただで取り、馬もできました。馬は次に桂８九や香９九も狙います。',
          2: '▲１八飛。２七での歩の成りから飛車を避けた手です。３八の銀が、まだ飛車の横の利きを止めています。',
          3: '△２二飛。２六の歩の後ろに飛車を置き、２七で成ったと金を取り返しで守れるようにします。',
          4: '▲４八金で金を前へ出す応手を選びます。銀３八が後で動いても、この金が飛車の横の道を止めます。',
          5: '△２七歩成。飛車１八と銀３八の両方に当たります。銀でと金を取れば、飛車で取り返せます。',
          6: '▲４九銀。銀は金４八の守る升へ逃げましたが、飛車への当たりは残りました。',
        },
        notesEn: {
          0: '▲3八銀 means to guard 2g, but it is a mistake: it blocks the rook’s protection of the silver on 8h.',
          1: '△8八角成 takes the unprotected silver for free and makes a horse, which now also eyes the knight on 8i and lance on 9i.',
          2: '▲1八飛 steps away from a pawn promotion on 2g. The silver on 3h still blocks the rook along the rank.',
          3: '△2二飛 puts the rook behind the pawn on 2f, so a promotion on 2g will have support.',
          4: 'Sente selects ▲4八金. This gold will continue to block the rook rank after silver 3h moves away.',
          5: '△2七歩成 attacks both the rook on 1h and the silver on 3h. If the silver takes the tokin, the rook recaptures.',
          6: '▲4九銀 saves the silver on a square guarded by the gold, but the rook is still attacked.',
        },
        asks: {
          1: '上がった銀が、先手の飛車の横の利きをさえぎりました。守りを失った駒はどれか見つけてください。',
          3: '２六の歩を成りたいのですが、支えがなければ銀に取られます。中央で休んでいる駒を働かせてください。',
          5: '支えが整いました。先手の飛車と銀に同時に迫る手はどれですか？',
        },
        asksEn: {
          1: 'The silver that just moved up blocks Sente’s own rook along the rank. Find the piece that lost its protection.',
          3: 'You want to promote the pawn on 2f, but without support the silver just takes it. Bring in a piece that is idle in the center.',
          5: 'The support is in place. Which move attacks Sente’s rook and silver at the same time?',
        },
        comment:
          'と金２七は飛車１八を取れます。▲同香の取り返しは歩を得るだけなので、後手は飛車を得ます。次の枝では、この捕獲と３七歩を取る弱い比較を分けます。',
        commentEn:
          'Tokin 2g can capture rook 1h. Sente’s lance recapture gains only a pawn, leaving Gote with the rook. Compare that capture with the weaker pawn capture on 3g.',
        branches: [
          {
            kind: 'alt',
            moves: '2g1h 1i1h',
            comment: '△１八とで飛車を取り、▲同香でと金を取り返す例です。後手は飛車を得て、先手に戻るのは歩です。',
            commentEn: '△1八と captures the rook; ▲同香 recaptures the tokin. Gote gains a rook, while Sente gains a pawn.',
          },
          {
            kind: 'deviation',
            moves: '2g3g 5i6h 2b2i+ B*6e S*6d',
            notes: {
              0: '△３七と。歩は取れますが、１八の飛車を取る機会を逃す弱い手です。と金は金４八と桂２九の両方に取られる升へ進みました。',
              1: '▲６八玉。と金にも桂にも触れず、玉を先に動かした例です。',
              2: '△２九飛成。守りのない桂を取り、竜が飛車１八と銀４九に当たります。３七のと金を狙っていた桂も消えました。',
              3: '▲６五角打。８三と５四の歩を狙い、４七の歩も斜めに支えます。',
              4: '△６四銀打。歩６三に支えられた銀で角を追い、次の攻めを始める前に動かせます。',
            },
            notesEn: {
              0: '△3七と wins a pawn but is weak because it passes up the rook on 1h. The tokin has also stepped where the gold on 4h and knight on 2i can both take it.',
              1: '▲6八玉 moves the king first in this example, leaving the tokin and knight alone.',
              2: '△2九飛成 takes the unprotected knight and hits the rook on 1h and silver on 4i. It also removes the knight that was attacking the tokin on 3g.',
              3: '▲6五角打 eyes the pawns on 8c and 5d while supporting the pawn on 4g along the diagonal.',
              4: '△6四銀打 drives the bishop away with a silver backed by the pawn on 6c, before that bishop can start capturing.',
            },
            asks: {
              2: 'と金が横へ動き、２筋は先手陣まで通っています。駒を取りながら大駒を成る手はどれですか？',
            },
            asksEn: {
              2: 'The tokin has moved aside, and the second file is open all the way into Sente’s camp. Which move captures a piece and promotes a major piece?',
            },
            comment:
              '△３七とは飛車１八を取る機会を見送る弱い比較です。この先では竜の利きと銀打ちを観察します。飛車の捕獲を最善でない歩取りに置き換えた手順です。',
            commentEn:
              '△3七と is a weaker comparison that passes up the rook on 1h. Continue to observe the dragon’s lines and a silver drop, while keeping that missed rook capture explicit.',
            branches: [
              {
                kind: 'alt',
                moves: '6e5f 2i2g 1g1f 5a6b 4h3g 2g3g',
                notes: {
                  0: '▲５六角で銀６四の当たりから逃げます。金４八はと金３七へ利いています。',
                  1: '△２七竜は竜を交換せず、と金３七を横から守る手として選びます。',
                  2: '▲１六歩。飛車１八の前を広げましたが、３七のと金と２七の竜はそのまま残しています。',
                  3: '△６二玉で、金６一の隣へ玉を移す静かな整備も比較します。王手ではない局面では守りを整える手も候補です。',
                  4: '▲３七金でと金を取る手を選びます。３七は竜２七が守っています。',
                  5: '△同竜で金を取ります。竜の横の利きが、守っていた駒を取られたあとの取り返しにつながりました。',
                },
                notesEn: {
                  0: '▲5六角 escapes the silver on 6d. Gold 4h controls the tokin on 3g.',
                  1: 'This example preserves the dragon with △2七竜, defending tokin 3g along the rank.',
                  2: '▲1六歩 gives the rook on 1h more room but leaves the tokin on 3g and the dragon on 2g in place.',
                  3: '△6二玉 quietly moves the king beside gold 6a. With no check to answer, compare consolidation as well as captures.',
                  4: 'Sente selects ▲3七金, capturing the tokin on a square defended by the dragon.',
                  5: '△同竜 captures the gold. The dragon’s defensive line supplies the recapture after its protected piece is taken.',
                },
                comment:
                  '竜は３七に残り、後手玉は６二です。竜を攻めだけで使うのではなく、と金を守る横の道と、玉を整える手を合わせた比較でした。先手には角５六と飛車１八が残り、ここで終局や強制勝ちを主張しません。',
                commentEn:
                  'The dragon remains on 3g and Gote’s king stands on 6b. This comparison combines a defensive rook line with king consolidation. Sente retains bishop 5f and rook 1h; the endpoint is not a terminal or forced-win claim.',
              },
            ],
          },
        ],
      },
      {
        kind: 'deviation',
        moves: '2h2f 3c8h+',
        notes: {
          0: '▲２六飛。目の前の歩は取れますが、飛車が八段目を離れたので、８八の銀を守る駒がなくなりました。',
          1: '△８八角成。歩一枚の代わりに銀を取り、馬も作りました。２六歩打は、この守りを外すための歩でした。',
        },
        notesEn: {
          0: '▲2六飛 takes the pawn in front of it, but the rook leaves the eighth rank and nothing protects the silver on 8h any more.',
          1: '△8八角成 wins a silver for the pawn and makes a horse. Drawing the rook off the rank was the purpose of the drop on 2f.',
        },
        asks: {
          1: '飛車が歩を取って前に出ました。どの駒の守りから離れたかを見て、とがめる手を指してください。',
        },
        asksEn: {
          1: 'The rook stepped forward to take the pawn. See which piece it stopped protecting, and punish it.',
        },
        comment:
          '先手飛車は２六に残り、後手馬は８八です。先手は角と歩二枚、後手は銀を持っています。歩一枚を取る手と銀を守る手を混同しないための比較です。この先も先手の角打ちなどを読む必要があります。',
        commentEn:
          'Sente’s rook remains on 2f and Gote’s horse stands on 8h. Sente holds a bishop and two pawns; Gote holds a silver. Capturing one pawn did not protect the silver. Sente’s bishop drops and other replies still require calculation.',
      },
    ],
  },
}
