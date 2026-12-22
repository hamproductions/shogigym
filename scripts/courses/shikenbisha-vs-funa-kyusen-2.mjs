export default {
  id: 'shikenbisha-vs-funa-kyusen--2',
  title: '四間飛車対舟囲い急戦：銀の進出で開く角道',
  titleEn: 'Fourth-File Rook vs Boat Quick Attack: The Open Bishop Diagonal',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'funa-kyusen',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '四間飛車と舟囲い急戦の基本形をもとに、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。７筋と６筋の接点はエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '後手は３二玉・３一銀・４一金・５二金の舟囲いから左銀を６五へ進める。先手は６八飛を残し、６五歩で自分の角道を開いて角を交換する。次に７五の歩を取って、後手銀が６五にいる間の応手を比べる。',
  goalLabel: '角道を開き、７五の歩を取る',
  ideas: [
    {
      ja: '相手の銀と歩が、どちらも自分の角の頭の前へ利いてきたら、次の仕掛けはそこです。ぶつかる前に、角の後ろへ金を一枚寄せて、取り返す駒を増やします。',
      en: 'When their silver and pawn both point at the square in front of your bishop, the break will come there. Before contact, bring a gold behind the bishop so that you have one more recapture.',
    },
    {
      ja: '角の交換と歩の取り返しの両方ができるときは、王手になる交換を先にします。玉が囲いから出てきたうえに、歩はその後でも取れます。',
      en: 'When you can either trade bishops or retake a pawn, choose the one that gives check first. The king is pulled out of its castle, and the pawn can still be taken afterwards.',
    },
    {
      ja: '攻めの銀が一枚だけ前に出てきたら、追いかけるより、支えになっている歩を取ります。進む先に自分の歩や銀が利いていれば、銀は前へ行けなくなります。',
      en: 'When one attacking silver has come far forward, do not chase it; remove the pawn it relies on. If your pawns and silvers cover the squares ahead, the silver has nowhere to go.',
    },
  ],
  goalSfen: 'ln3gsnl/1r2g2k1/p2p1p1pp/4p1p2/1pPs5/9/PP1SPPPPP/2GRG1SK1/LN5NL w BPbp 1',
  rootComment:
    '後手が舟囲いから銀を６四へ進め、７筋の歩をぶつけてくる急戦に対する指し方です。先手は７筋で受け続けず、６五の歩で角道を開いて角を交換し、その後で攻めの拠点になった歩を払います。前に出た後手の銀が、どの歩や銀の利きに入っているかを確かめてください。',
  rootCommentEn:
    'Gote plays from a Boat Castle, advancing a silver to 6d and striking on the seventh file. Rather than only defending there, Sente opens the bishop line with a pawn push to 6e, trades bishops and then removes the pawn that supports the attack. Check which of Sente’s pawns and silvers cover the squares in front of Gote’s advanced silver.',
  line: {
    moves: '7g7f 3c3d 6g6f 8c8d 7i7h 8d8e 8h7g 7a6b 2h6h 5a4b 5i4h 4b3b 4h3h 5c5d 3h2h 6a5b 3i3h 6b5c 7h6g 5c6d 6i7h 7c7d 4i5h 7d7e 6f6e 6d6e 7g2b+ 3b2b 7f7e',
    asks: {
      6: '８筋の歩が伸びてきました。角を使って歩の交換を受ける手はどれですか？',
      18: '後手の銀が前へ出てきました。６筋と７筋の歩をまとめて守る銀の使い方はどれですか？',
      20: '攻めは７筋に来そうです。角と銀を後ろから支えられるように、金を寄せる手はどれですか？',
      24: '７筋の歩を取ると、後手の銀が前へ出てきます。角道を開きながら、その銀に当てる手はどれですか？',
      26: '後手の銀が歩を取りに動きました。角の斜線が通っている今、王手で先に交換してください。',
      28: '角交換が済みました。後手の攻めの拠点になっている歩を取り除く手はどれですか？',
    },
    asksEn: {
      6: 'The eighth-file pawn has advanced. Which bishop move prepares for a trade there?',
      18: 'Gote’s silver is on its way. How can your silver protect the sixth- and seventh-file pawns together?',
      20: 'The attack is likely to come on the seventh file. Which gold move supports the bishop and silver from behind?',
      24: 'Taking on the seventh file lets Gote’s silver advance. Which move opens your bishop and attacks that silver?',
      26: 'Gote’s silver went for the pawn. The diagonal is open, so make the bishop trade first, with check.',
      28: 'The bishops are off. Which move removes the pawn that anchors Gote’s attack?',
    },
    notes: {
      2: '▲６六歩で角道を閉じます。この歩は、後で角道を開くための手段にもなります。',
      4: '▲７八銀は、角が７七へ上がったときの支えになります。',
      6: '▲７七角で８六を守ります。後手の飛車が歩を取りに来れば、角で取り返せます。',
      8: '▲６八飛で６六の歩を支えます。歩が進めば、飛車もその後ろから働きます。',
      11: '△３二玉。後手は囲いを簡単に済ませ、銀を攻めに使います。',
      14: '▲２八玉で、７筋の攻めから遠い位置に玉を置きます。',
      16: '▲３八銀で美濃の形を作り、左側で駒を交換しても玉が耐えられるようにします。',
      18: '▲６七銀で６六と７六に利かせました。後手の銀が出てくる前に、狙われる歩を守ります。',
      19: '△６四銀は７五と６五に利き、△７五歩の仕掛けを支える位置です。',
      20: '▲７八金で７七と６七を後ろから守ります。角を交換されても、取り返す駒が増えました。',
      22: '▲５八金でもう一枚の金を玉へ寄せ、横の守りを補います。',
      23: '△７五歩が急戦の仕掛けです。▲同歩なら△同銀と、銀が調子よく出てきます。',
      24: '▲６五歩は６四の銀に当たり、同時に７七の角から２二まで斜線を通します。後手は両方には応じにくくなりました。',
      25: '△同銀と歩を取りましたが、銀の後ろに歩の支えはありません。',
      26: '▲２二角成は王手です。先に交換したので、後手の玉は囲いから引き出されます。',
      27: '△同玉で取り返し、双方が角を持ちました。玉は２二へ動いています。',
      28: '▲７五歩で拠点の歩を取りました。６五の銀は７六へも５六へも進みにくく、先手は落ち着いて次の手を選べます。',
    },
    notesEn: {
      2: '▲6六歩 closes the diagonal. Later this same pawn can reopen it.',
      4: '▲7八銀 will support the bishop once it goes to 7g.',
      6: '▲7七角 guards 8f, so the bishop can recapture if the rook takes a pawn there.',
      8: '▲6八飛 supports the pawn on 6f and will back it when it advances.',
      11: '△3二玉 keeps the castle simple so that the silver can join the attack.',
      14: '▲2八玉 places the king far from the seventh-file attack.',
      16: '▲3八銀 forms the Mino, preparing the king for exchanges on the left.',
      18: '▲6七銀 covers 6f and 7f, protecting the targets before Gote’s silver arrives.',
      19: '△6四銀 covers 7e and 6e and supports a break with △7五歩.',
      20: '▲7八金 guards 7g and 6g from behind and adds another recapture if the bishops are traded.',
      22: '▲5八金 moves the other gold toward the king to strengthen its side.',
      23: '△7五歩 starts the attack. After ▲同歩 △同銀 the silver would advance with tempo.',
      24: '▲6五歩 attacks the silver on 6d and opens the line from 7g to 2b. Gote now has two problems at once.',
      25: '△同銀 takes the pawn, but the silver now has no pawn supporting it.',
      26: '▲2二角成 is check. Trading first draws Gote’s king out of its castle.',
      27: '△同玉 recaptures. Each side holds a bishop, and the king has moved to 2b.',
      28: '▲7五歩 removes the key pawn. The silver on 6e cannot safely step to 7f or 5f, so Sente can choose the next plan calmly.',
    },
    comment:
      '６五歩で角道を開いて角を交換し、７五の歩を取りました。後手の舟囲いと６五銀は残っています。先手は持ち角をどう使うか、後手銀が進む先を歩や銀が守っているかを確認します。',
    commentEn:
      'Sente opened the diagonal with ▲6五歩, traded bishops and captured the pawn on 7e. Gote’s castle and the silver on 6e remain. Decide how to use the bishop in hand, and check which pawns and silvers guard the squares ahead of Gote’s silver.',
    branches: [
      {
        kind: 'deviation',
        moves: '6e7f 6g7f',
        asks: {
          1: '後手の銀が目の前に飛び込んできました。どの手で取りますか？',
        },
        asksEn: {
          1: 'Gote’s silver has jumped right in front of you. How do you capture it?',
        },
        notes: {
          0: '△７六銀は６七の銀に当てる手ですが、逆にその銀から取られる位置です。',
          1: '▲同銀で銀を得しました。６七が空いたので、飛車の縦の利きも６三まで通ります。',
        },
        notesEn: {
          0: '△7六銀 attacks the silver on 6g but can be taken by that same silver.',
          1: '▲同銀 wins a silver. It also clears 6g, so the rook now bears down the file to 6c.',
        },
        comment: '後手銀には退路もあります。この変化は７六へ進んだ場合だけの具体的な取り返しを示します。',
        commentEn: 'Gote’s silver also has retreat squares. This branch shows only what happens when it steps to 7f.',
      },
      {
        kind: 'deviation',
        moves: '6e5f 5g5f',
        asks: {
          1: '銀でも歩でも取れる場所です。守りの銀を動かさずに取るにはどうしますか？',
        },
        asksEn: {
          1: 'Either the silver or a pawn can capture here. How do you take without moving the defending silver?',
        },
        notes: {
          0: '△５六銀は中央へ潜り込もうとする手ですが、歩の目の前です。',
          1: '▲同歩で銀を取りました。一番安い駒で取り、６七の銀は守りに残っています。',
        },
        notesEn: {
          0: '△5六銀 tries to slip into the center, right in front of a pawn.',
          1: '▲同歩 captures with the cheapest piece and leaves the silver on 6g to defend.',
        },
        comment: '６五銀が前へ出られる升は限られています。７六には先手の銀、５六には先手の歩が利いているからです。',
        commentEn: 'The silver on 6e cannot go wherever it likes. A silver covers 7f, and a pawn also covers 5f.',
      },
    ],
  },
}
