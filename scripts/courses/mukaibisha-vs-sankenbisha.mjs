export default {
  id: 'mukaibisha-vs-sankenbisha',
  title: '向かい飛車対三間飛車：８筋の飛車の向き合い方',
  titleEn: 'Opposing Rook vs Third-File Rook: Facing the Eighth-File Rook',
  myStrategy: 'mukaibisha',
  opponentStrategy: 'sankenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source: '基本形をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '先手飛車８八と後手飛車８二が同じ筋で向き合う。先手は８六歩を残して桂７七・角６六を配置し、後手は８四歩と銀６四で受ける。８筋の歩交換を始める前に、交換後にどちらの飛車が８五へ出るかを数える。',
  goalLabel: '飛車を向かい合わせてから歩交換を判断する',
  ideas: [
    {
      ja: '飛車どうしが同じ筋で向き合ったら、歩をぶつける前に、最後に取り返すのがどちらかを数えます。桂など二枚目の支えがないと、先に出た飛車がただで取られます。',
      en: 'When the rooks face each other on one file, count who recaptures last before you push. Without a second supporter such as a knight, the rook that comes out first is lost for nothing.',
    },
    {
      ja: '相手の飛車があなたの飛車の正面へ戻ってきたら、急いで歩をぶつけてくるのを待っています。玉の逃げ道を作り、角と桂を攻めに加えながら、こちらも待ちます。',
      en: 'When their rook comes back to face yours, they are hoping you rush the pawn push. Wait too, with useful moves: an escape square for the king, then the bishop and knight into the attack.',
    },
    {
      ja: '歩を一枚損したと気づいたら、取り返す升に相手の大駒が利いていないかを先に見ます。小さな損を消そうとして飛車を失うより、一歩損のまま駒を立て直すほうが戦えます。',
      en: 'When you notice you have lost a pawn, check whether a big piece covers the square before you take back. A pawn down with your pieces in order is still a game; a rook down is not.',
    },
  ],
  goalSfen: 'ln1g1g1nl/1r3skb1/p2pp2p1/1pps1pp1p/9/1PPBP3P/P1NP1PPP1/1R1S2SK1/L2G1G1NL b - 1',
  rootComment:
    '先手は飛車を８八に置く向かい飛車で、８筋から攻める準備をします。後手は三間飛車に振ったあと、飛車を８二へ寄せて同じ筋で受けてきます。飛車どうしが向かい合うと、歩を交換した瞬間に守りのない飛車が取られるので、仕掛ける前に桂などで８五を支えることを考えてください。',
  rootCommentEn:
    'Sente places the rook on 8h as an Opposing Rook and prepares to attack on the eighth file. Gote first ranges the rook to the third-file position, then shifts it to 8b to meet Sente’s. With the rooks facing each other, an unprotected rook can be lost as soon as pawns are exchanged, so Sente should support 8e with a knight or another piece before striking.',
  line: {
    moves: '7g7f 3c3d 8h7g 4c4d 2h8h 8b7b 5i4h 7a6b 4h3h 5a4b 3h2h 4b3b 3i3h 3a4b 8g8f 8c8d 7i6h 7b8b',
    notes: {
      2: '▲７七角。飛車が入る８八を空けます。角交換になれば、８九の桂で取り返せます。',
      3: '△４四歩。角どうしの道を閉じ、交換を避けました。',
      4: '▲８八飛。８筋の歩を後ろから押す準備です。７七の角と合わせて８六を守り、攻めの足場にします。',
      5: '△７二飛。後手から見て三筋目に振り、７筋の歩を攻めに使う構えです。',
      10: '▲２八玉。戦いになる７筋と８筋から玉を遠ざけました。',
      12: '▲３八銀。玉の横を固め、８筋で大駒を交換しても囲いが残るようにします。',
      14: '▲８六歩。次に▲８五歩と伸ばし、攻める場所を広げる準備です。角と飛車が後ろから支えています。',
      15: '△８四歩。８五への歩の前進に、歩で対抗できるようにしました。この歩を支える飛車は、まだ８筋にいません。',
      16: '▲６八銀。角を支え、次に中央や７筋へ使える位置へ進めました。',
      17: '△８二飛。飛車を８筋へ戻し、８四の歩を支えます。８筋の歩が消えると、飛車どうしが直接当たる形になりました。',
    },
    notesEn: {
      2: '▲7七角 vacates 8h for the rook. If bishops are exchanged, the knight on 8i can recapture.',
      3: '△4四歩 closes the line between the bishops and avoids an exchange.',
      4: '▲8八飛 prepares to push the eighth-file pawn. Together with the bishop on 7g it controls 8f, the base for the attack.',
      5: '△7二飛 is Gote’s Third File Rook, planning to use the seventh-file pawn.',
      10: '▲2八玉 keeps the king far from the seventh and eighth files, where the fight will be.',
      12: '▲3八銀 closes the king’s side so the castle holds if major pieces are exchanged on the eighth file.',
      14: '▲8六歩 prepares ▲8五歩 and more space for the attack, supported by the bishop and rook.',
      15: '△8四歩 prepares to meet an advance to 8e with a pawn. Gote’s rook is not yet on the file to support it.',
      16: '▲6八銀 supports the bishop and can go toward the center or the seventh file next.',
      17: '△8二飛 returns to the eighth file and supports the pawn on 8d. If the pawns disappear, the rooks will attack each other directly.',
    },
    asks: {
      4: '角が一つ前に出て、その後ろが空きました。８筋の歩を攻めに使うには、どの駒を後ろに置きますか？',
      12: '後で大駒の交換が起きるかもしれません。その前に玉の横を固める手はどれですか？',
      14: '８筋の攻めを形にしていきます。角と飛車の両方が支える升を使って、準備を始める手はどれですか？',
    },
    asksEn: {
      4: 'The bishop has moved up and left a space behind it. Which piece do you place there to attack with the eighth-file pawn?',
      12: 'Major pieces may be exchanged later. Which move strengthens the side of your king first?',
      14: 'Start shaping the eighth-file attack. Which move uses a square that both your bishop and rook support?',
    },
    branches: [
      {
        kind: 'main',
        moves: '1g1f 1c1d 5g5f 7c7d 7g6f 6b7c 8i7g 7c6d',
        notes: {
          0: '▲１六歩。８五での交換は飛車を取られるので、今は仕掛けません。玉の逃げ場所を作りながら待ちます。',
          2: '▲５六歩。中央の歩を進め、８筋の準備が整うまで駒の使える範囲を広げます。',
          3: '△７四歩。銀が７三へ上がる場所を作りました。',
          4: '▲６六角。８四と４四の歩を両方の斜線でにらみます。７七も空き、桂を攻めに加えられるようになりました。',
          5: '△７三銀。角に狙われた８四の歩を、銀でも守りました。',
          6: '▲７七桂。８五に利かせます。８五で駒を取り合ったとき、飛車だけでなく桂でも取り返せるようになりました。',
          7: '△６四銀。５五や７五へ出る準備です。８四の守りからは離れたので、角の当たりを受けるのは飛車だけになりました。',
        },
        notesEn: {
          0: '▲1六歩 waits, because an exchange on 8e would lose the rook now. It gives the king an escape square in the meantime.',
          2: '▲5六歩 gains space in the center while the eighth-file attack is being prepared.',
          3: '△7四歩 makes room for a silver on 7c.',
          4: '▲6六角 looks at the pawns on 8d and 4d along two diagonals. It also vacates 7g so the knight can join the attack.',
          5: '△7三銀 adds a defender to the pawn on 8d, which the bishop attacks.',
          6: '▲7七桂 covers 8e, so a knight as well as the rook can recapture there.',
          7: '△6四銀 prepares to go to 5e or 7e. It no longer guards 8d, so only the rook protects that pawn from the bishop.',
        },
        asks: {
          0: '今８筋の歩をぶつけると、守りのない飛車が取られます。仕掛けを待ち、玉を安全にする手はどれですか？',
          4: '８筋の攻めに桂も加えたいのに、角がその行き先にいます。８四の歩をにらめる場所へ動かすにはどうしますか？',
          6: '８五で歩を交換したときに、飛車だけに頼らず取り返せる形にします。どの駒を使いますか？',
        },
        asksEn: {
          0: 'Contact on the eighth file now would lose your unprotected rook. Which move waits and makes your king safer?',
          4: 'You want the knight in the eighth-file attack, but the bishop stands on its square. Where can the bishop go to look at the pawn on 8d?',
          6: 'Prepare a second way to recapture when pawns are exchanged on 8e, so the rook is not alone. Which piece do you use?',
        },
        comment:
          '先手は角で８四をにらみ、桂で８五を支えました。前より仕掛けの準備は進みましたが、後手の銀も角の近くに来ています。８五で取り合ったあとに飛車が守られているかを、もう一度最後まで数えてください。',
        commentEn:
          'Sente’s bishop eyes 8d and the knight supports 8e. The break is better prepared than before, but Gote’s silver has come close to the bishop. Count the exchange on 8e to the end again, checking that Sente’s rook is protected.',
      },
      {
        kind: 'deviation',
        moves: '8f8e 8d8e',
        notes: {
          0: '▲８五歩。支えは後ろの飛車だけです。後手の飛車も同じ筋で待っているので、取り合いを最後まで数えると損をします。',
          1: '△同歩。後手は飛車が後ろで支えているので、安心して取れます。',
        },
        notesEn: {
          0: '▲8五歩. Only the rook stands behind this push. Gote’s rook waits on the same file, so when the captures are counted to the end, Sente loses out.',
          1: '△同歩. Gote captures without worry because the rook supports the pawn.',
        },
        punishNote: '飛車しか支えのない歩をぶつけると、△同歩のあと安全に取り返せず、歩を損します。',
        punishNoteEn: 'With only the rook behind it, the push loses a pawn: after △同歩 there is no safe recapture.',
        comment: '歩を一枚損しました。ここで意地になって飛車で取り返すと、もっと大きな損になります。小さな損で止めるのも大切な判断です。',
        commentEn: 'Sente is down a pawn. Insisting on taking it back with the rook makes the loss much bigger. Stopping at a small loss is a skill too.',
        branches: [
          {
            kind: 'deviation',
            moves: '8h8e 8b8e',
            notes: {
              0: '▲同飛。歩は取り返せますが、この飛車を守る駒がありません。目の前には後手の飛車がいます。',
              1: '△同飛。守りのない飛車が取られました。後手の飛車は、次に８九の桂も狙っています。',
            },
            notesEn: {
              0: '▲同飛. Sente regains the pawn, but nothing protects this rook, and Gote’s rook is straight ahead.',
              1: '△同飛. The unprotected rook is taken, and Gote’s rook now eyes the knight on 8i as well.',
            },
            comment:
              '歩を取り返すために、飛車を失いました。本線のように７七へ桂を跳ねておけば、８五で飛車を取られても桂で取り返せます。仕掛ける前に「最後に取り返すのは誰か」を数える習慣をつけてください。',
            commentEn:
              'Sente lost a rook to win back a pawn. In the main line the knight jumps to 7g first, so a rook taken on 8e can be recaptured. Before starting a fight, make a habit of asking who captures last.',
            punishNote: '▲８五同飛まで進むと、守りのない飛車を後手の飛車に取られます。',
            punishNoteEn: 'Once the rook recaptures on 8e, Gote’s rook takes it, because nothing protects it.',
          },
        ],
      },
    ],
  },
}
