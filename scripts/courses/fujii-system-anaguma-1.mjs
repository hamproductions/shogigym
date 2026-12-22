export default {
  id: 'fujii-system--anaguma-1',
  title: '藤井システム対穴熊：８筋の浮き飛車を受ける',
  titleEn: 'Fujii System vs Anaguma: Meet the Floating Rook',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha-anaguma',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '藤井システムと居飛車穴熊の基本形から、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。８筋の交換と守りの選択はエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は玉を５九に残し、６八飛・４七銀・５八金を作る。後手は１一玉・１二香・２二銀の穴熊から８筋の歩を交換し、飛車を８四へ浮く。先手は８六歩を銀８七で支え、８筋を受けた後で桂を３七へ使い、角道はまだ開けない。',
  goalLabel: '８六歩を銀８七で支える',
  ideas: [
    {
      ja: '相手が飛車の前の歩を捨て、飛車を途中の段まで上げてきたら、その筋に残った自分の歩を狙っています。守りが一枚だけなら、すぐにもう一枚足します。',
      en: 'When they give up the pawn in front of their rook and lift the rook partway, it is aiming at the pawn you have left on that file. If only one piece guards it, add a second straight away.',
    },
    {
      ja: '金銀に守られた歩は、相手の飛車に当てられそうでも前へ突きません。一つ進むと守りの利きから外れ、当てたつもりの歩がただで取られます。',
      en: 'When a well-guarded pawn could step up and hit their rook, leave it where it is. One step takes it out of your pieces’ reach, and the pawn that made the threat is simply lost.',
    },
    {
      ja: '相手がどこから来るか分からないうちは、銀を二方向へ動ける升で待たせます。攻める筋が決まってから上がれば、一手で受けが間に合います。',
      en: 'While you cannot tell where they will attack, keep a silver on a square from which it can go two ways. Once the file is clear, one move is enough to defend it.',
    },
  ],
  goalSfen: 'lnsg3nk/6gsl/p2pppbpp/1rp3p2/9/1PPPPPPP1/PSB2S2P/3RG4/LN1GK2NL b P 1',
  rootComment:
    '居玉のまま穴熊に対抗する藤井システムで、後手が攻められる前に８筋から動いてきた場合の受け方です。後手の飛車が８四へ浮いて８六の歩を狙うので、銀と角の二枚で守ってから自分の攻めに戻ります。守った歩を不用意に進めないことと、７筋から角の頭を攻められる手に注意してください。',
  rootCommentEn:
    'Here the Fujii System keeps the king at home against an Anaguma, and Gote moves first on the eighth file. The rook floats to 8d and aims at Sente’s pawn on 8f, so protect it with both silver and bishop before resuming Sente’s own attack. Do not push the protected pawn carelessly, and watch for an attack on the bishop’s head along the seventh file.',
  line: {
    moves: '7g7f 3c3d 6g6f 8c8d 7i7h 8d8e 8h7g 2b3c 2h6h 1a1b 3i4h 5a4b 4g4f 4b3b 4h4g 3b2b 4i5h 2b1a 5g5f 3a2b 3g3f 4a3b 2g2f 8e8f 8g8f 8b8d 7h8g 7c7d',
    asks: {
      6: '８筋の歩がここまで伸びてきました。交換を受けて立てるように、利きを足す手はどれですか？',
      14: '玉は囲わずに待ちます。右の銀をさらに前へ出し、中央と右側に厚みを作る手はどれですか？',
      20: '後手玉は隅に入りました。右の桂を攻めに参加させる準備の手はどれですか？',
      24: '歩でも角でも取り返せます。角を持ち場から動かさない取り方はどちらですか？',
      26: '後手の飛車が８六の歩を狙っています。角だけに頼らず、守りをもう一枚足す手はどれですか？',
    },
    asksEn: {
      6: 'The eighth-file pawn has come this far. Which move adds control so that you can meet a trade?',
      14: 'The king stays at home for now. Which move brings the right silver further forward and strengthens the center and right?',
      20: 'Gote’s king is in the corner. Which move prepares your right knight to join the attack?',
      24: 'A pawn or the bishop can recapture. Which one leaves the bishop at its post?',
      26: 'Gote’s rook aims at your pawn on 8f. Which move adds a second defender besides the bishop?',
    },
    notes: {
      2: '▲６六歩で角交換を避け、居玉でも駒組みを進められるようにします。',
      4: '▲７八銀は６七にも８七にも動ける位置で、後手の攻め方を見てから行き先を選べます。',
      6: '▲７七角で８六に利かせます。',
      8: '▲６八飛で四間飛車に構えます。玉は５九のまま、右側の駒を攻めに使います。',
      9: '△１二香で、後手が穴熊を目指すことがはっきりしました。',
      14: '▲４七銀で中央を厚くし、▲５六銀や▲３六銀と出る手も見せます。',
      16: '▲５八金で５七と４七を支えます。玉を動かさない分、金で中央を守ります。',
      17: '△１一玉と隅に入りました。次に銀で入口をふさげば、王手がかかりにくくなります。',
      20: '▲３六歩で３七を空け、桂が跳ねる準備をします。２五まで跳べば３三の角に当たります。',
      22: '▲２六歩で２五に利かせます。桂が２五へ跳ねたとき、この歩が後ろから支えます。',
      23: '△８六歩は、先手の攻めが始まる前に飛車を働かせる反撃です。',
      24: '▲同歩で角は７七に残ります。△同飛なら▲同角と飛車を取れます。',
      25: '△８四飛と浮き、８六の歩を狙い続けます。横にも動ける位置なので、別の筋へ回る手もあります。',
      26: '▲８七銀で８六を銀と角の二枚で守りました。角が動いたり攻められたりしても、８筋は崩れません。',
      27: '△７四歩は、△７五歩から７七の角を攻める準備です。',
    },
    notesEn: {
      2: '▲6六歩 avoids a bishop trade so that Sente can develop with the king at home.',
      4: 'From 7h the silver can go to 6g or 8g, depending on how Gote attacks.',
      6: '▲7七角 covers 8f.',
      8: '▲6八飛 sets up the Fourth File Rook. The king stays on 5i while the right-side pieces go into the attack.',
      9: '△1二香 makes it clear that Gote is heading for an Anaguma.',
      14: '▲4七銀 strengthens the center and may continue to 5f or 3f.',
      16: '▲5八金 supports 5g and 4g, guarding the center for the unmoved king.',
      17: '△1一玉 enters the corner. Once a silver closes the entrance, checks become hard to find.',
      20: '▲3六歩 clears 3g for the knight. From there it can reach 2e and hit the bishop on 3c.',
      22: '▲2六歩 covers 2e, so the pawn can support a knight that jumps there.',
      23: '△8六歩 counterattacks before Sente’s offensive begins.',
      24: '▲同歩 leaves the bishop on 7g. If △同飛, then ▲同角 takes the rook.',
      25: '△8四飛 keeps aiming at 8f and can also slide sideways to another file.',
      26: '▲8七銀 guards 8f with both silver and bishop, so the file holds even if the bishop is attacked or moves.',
      27: '△7四歩 prepares △7五歩 against the bishop on 7g.',
    },
    comment:
      '先手は８六歩を取って持ち歩を得たが、後手飛車８四の縦線には８六の先手歩がある。銀８七で取り返せる形になったので、次は攻めの準備に戻る。角道を開ける手と、桂を使う手を比べる。',
    commentEn:
      'Sente holds a pawn, and Gote’s rook on 8d faces the pawn on 8f. With the silver on 8g ready to recapture, Sente can go back to preparing the attack. Compare opening the bishop diagonal with developing the knight.',
    branches: [
      {
        kind: 'deviation',
        moves: '8f8e 8d8e',
        punishNote: '▲８五歩は飛車に当たりますが、銀と角の守りから離れて△同飛とただで取られます。',
        punishNoteEn: '▲8五歩 attacks the rook but leaves the protection of the silver and bishop, so △同飛 takes the pawn for nothing.',
        notes: {
          0: '▲８五歩は飛車に歩を当てる手ですが、銀と角の守りから離れてしまいます。',
          1: '△同飛でただ取りされ、８七の銀まで飛車の利きが届きました。守られた歩は、守られた場所に置いておくのが大切です。',
        },
        notesEn: {
          0: '▲8五歩 attacks the rook with a pawn but leaves the protection of the silver and bishop.',
          1: '△同飛 takes it for nothing, and the rook now reaches the silver on 8g. A protected pawn is only safe on its protected square.',
        },
        comment: '銀８七は８六を守るが、８五まで歩を進めた後の守りではない。守る升が変われば読み直す。',
        commentEn: 'The silver on 8g protects 8f, not 8e. When a pawn moves, recount which squares are defended.',
      },
      {
        kind: 'main',
        moves: '2i3g 8a7c 6i7h',
        asks: {
          0: '８筋は二枚で守れました。３筋と２筋の歩を突いて用意しておいた、攻めの駒を使い始める手はどれですか？',
          2: '後手も桂を出し、△７五歩から７七の角を攻める準備が進みました。角と銀を同時に支える手はどれですか？',
        },
        asksEn: {
          0: 'Two pieces now hold the eighth file. Which move brings out the attacker you prepared with the pushes on the third and second files?',
          2: 'Gote has developed a knight too, and △7五歩 against your bishop is getting closer. Which move supports the bishop and the silver together?',
        },
        notes: {
          0: '▲３七桂。守りが間に合ったので、攻めの準備に戻ります。桂は２五への跳躍を見せて、３三の角をけん制します。',
          1: '△７三桂。後手も桂を使い、７筋からの攻めに力を足しました。',
          2: '▲７八金。８七の銀と７七の角を一手で支えます。角を交換されても形が崩れにくくなりました。',
        },
        notesEn: {
          0: '▲3七桂. The defense is in time, so Sente returns to the attack. The knight eyes a jump to 2e, which would hit the bishop on 3c.',
          1: '△7三桂 brings Gote’s knight out as well, adding force to an attack on the seventh file.',
          2: '▲7八金 supports the silver on 8g and the bishop on 7g with one move, so a bishop trade does less harm.',
        },
        comment:
          '８筋を守ってから、桂と金を一手ずつ使いました。攻める手と守る手のどちらも、次の戦いに働いています。▲２五桂はいつでも指せそうに見えますが、△２四歩と桂を攻められる形なら急がず、▲１六歩などで端の応援を足してから跳びます。',
        commentEn:
          'After guarding the eighth file, Sente used one move on the knight and one on the gold, and both will work in the coming fight. ▲2五桂 may look playable at any time, but if Gote can attack the knight with △2四歩, do not hurry: add support on the edge first, for example with ▲1六歩.',
      },
      {
        kind: 'deviation',
        moves: '6f6e 3c7g+ 8i7g B*2h',
        punishNote: '▲６五歩は自分から角道を開ける手です。△７七角成▲同桂のあと△２八角と打たれ、１九の香を狙われます。',
        punishNoteEn: '▲6五歩 opens the bishop diagonal from Sente’s side. After △7七角成 ▲同桂, the drop △2八角 goes after the lance on 1i.',
        notes: {
          0: '▲６五歩。攻めに出た手ですが、居玉のまま角交換を許しました。',
          1: '△７七角成。後手玉は隅にいるので、角を持ち合う戦いを歓迎できます。',
          3: '△２八角打。右の銀と金が前へ出たため、２八に利く駒がありません。',
        },
        notesEn: {
          0: '▲6五歩 looks active, but it allows a bishop trade while the king is still at home.',
          1: '△7七角成. With the king in the corner, Gote is happy to fight with bishops in hand.',
          3: '△2八角打. The right silver and gold have gone forward, so nothing covers 2h.',
        },
        comment: '角を持ち合うと、先手だけが自陣の隙を心配することになります。角道を開ける前に、打ち込まれて困る升がないかを確かめます。',
        commentEn:
          'With bishops in hand, it is Sente’s camp that has the holes. Before opening the diagonal, check for squares where a bishop drop would hurt.',
      },
    ],
  },
}
