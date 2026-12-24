export default {
  id: 'fujii-system--anaguma-1',
  title: '藤井システム対穴熊：浮いた飛車から８筋を守る',
  titleEn: 'Fujii System vs Anaguma: Hold the Eighth File against a Floating Rook',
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
      ja: '相手がどこから来るか分からないうちは、銀を二方向へ動けるマスで待たせます。攻める筋が決まってから上がれば、一手で受けが間に合います。',
      en: 'While you cannot tell where they will attack, keep a silver on a square from which it can go two ways. Once the file is clear, one move is enough to defend it.',
    },
  ],
  goalSfen: 'lnsg3nk/6gsl/p2pppbpp/1rp3p2/9/1PPPPPPP1/PSB2S2P/3RG4/LN1GK2NL b P 1',
  rootComment:
    '玉を囲わない「居玉」のまま、玉を隅に囲う「穴熊」に対抗する藤井システムで、後手が攻められる前に８筋から動いてきた場合の受け方です。後手の飛車が８四へ浮いて８六の歩を狙うので、銀と角の二枚で守ってから自分の攻めに戻ります。守った歩を不用意に進めないことと、７筋から角の頭を攻められる手に注意してください。',
  rootCommentEn:
    'Here the Fujii System keeps the king at home against an Anaguma, and Gote moves first on the eighth file. The rook floats to 8d and aims at Sente’s pawn on 8f, so protect it with both silver and bishop before resuming Sente’s own attack. Do not push the protected pawn carelessly, and watch for an attack on the bishop’s head along the seventh file.',
  line: {
    moves: '7g7f 3c3d 6g6f 8c8d 7i7h 8d8e 8h7g 2b3c 2h6h 1a1b 3i4h 5a4b 4g4f 4b3b 4h4g 3b2b 4i5h 2b1a 5g5f 3a2b 3g3f 4a3b 2g2f 8e8f 8g8f',
    asks: {
      6: '８筋の歩がここまで伸びてきました。交換を受けて立てるように、利きを足す手はどれですか？',
      14: '玉は囲わずに待ちます。右の銀をさらに前へ出し、中央と右側に厚みを作る手はどれですか？',
      20: '後手玉は隅に入りました。右の桂を攻めに参加させる準備の手はどれですか？',
      24: '歩でも角でも取り返せます。角を持ち場から動かさない取り方はどちらですか？',
    },
    asksEn: {
      6: 'The eighth-file pawn has come this far. Which move adds control so that you can meet a trade?',
      14: 'The king stays at home for now. Which move brings the right silver further forward and strengthens the center and right?',
      20: 'Gote’s king is in the corner. Which move prepares your right knight to join the attack?',
      24: 'A pawn or the bishop can recapture. Which one leaves the bishop at its post?',
    },
    notes: {
      0: '▲７六歩で角道を開け、角が上がる７七も空けます。',
      2: '▲６六歩で角交換を避け、居玉でも駒組みを進められるようにします。',
      4: '▲７八銀は６七にも８七にも動ける位置で、後手の攻め方を見てから行き先を選べます。',
      6: '▲７七角で８六に利かせます。',
      8: '▲６八飛で四間飛車に構えます。玉は５九のまま、右側の駒を攻めに使います。',
      9: '△１二香で、後手が穴熊を目指すことがはっきりしました。',
      10: '▲４八銀と右の銀を動かします。玉を囲う前に、攻めの駒から使う作戦です。',
      12: '▲４六歩で４七を空けます。次に銀が上がり、中央と右側の土台になります。',
      14: '▲４七銀で中央を厚くし、▲５六銀や▲３六銀と出る手も見せます。',
      16: '▲５八金で５七と４七を支えます。玉を動かさない分、金で中央を守ります。',
      17: '△１一玉と隅に入りました。次に銀で入口をふさげば、王手がかかりにくくなります。',
      18: '▲５六歩で５五に利かせ、中央から後手に攻められにくくします。',
      20: '▲３六歩で３七を空け、桂が跳ねる準備をします。２五まで跳べば３三の角に当たります。',
      22: '▲２六歩で２五に利かせます。桂が２五へ跳ねたとき、この歩が後ろから支えます。',
      23: '△８六歩は、先手の攻めが始まる前に飛車を働かせる反撃です。',
      24: '▲同歩で角は７七に残ります。△同飛なら▲同角と飛車を取れます。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s diagonal and empties 7g, where the bishop will stand.',
      2: '▲6六歩 avoids a bishop trade so that Sente can develop with the king at home.',
      4: 'From 7h the silver can go to 6g or 8g, depending on how Gote attacks.',
      6: '▲7七角 covers 8f.',
      8: '▲6八飛 sets up the Fourth File Rook. The king stays on 5i while the right-side pieces go into the attack.',
      9: '△1二香 makes it clear that Gote is heading for an Anaguma.',
      10: '▲4八銀 develops the right silver. This plan brings out the attackers before castling the king.',
      12: '▲4六歩 empties 4g. The silver goes there next and becomes the base for the center and right side.',
      14: '▲4七銀 strengthens the center and may continue to 5f or 3f.',
      16: '▲5八金 supports 5g and 4g, guarding the center for the unmoved king.',
      17: '△1一玉 enters the corner. Once a silver closes the entrance, checks become hard to find.',
      18: '▲5六歩 covers 5e and makes it harder for Gote to attack through the center.',
      20: '▲3六歩 clears 3g for the knight. From there it can reach 2e and hit the bishop on 3c.',
      22: '▲2六歩 covers 2e, so the pawn can support a knight that jumps there.',
      23: '△8六歩 counterattacks before Sente’s offensive begins.',
      24: '▲同歩 leaves the bishop on 7g. If △同飛, then ▲同角 takes the rook.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8b8d 7h8g 7c7d',
        notes: {
          0: '△８四飛と浮き、８六の歩を狙い続けます。横にも動ける位置なので、別の筋へ回る手もあります。',
          1: '▲８七銀で８六を銀と角の二枚で守りました。角が動いたり攻められたりしても、８筋は崩れません。',
          2: '△７四歩は、△７五歩から７七の角を攻める準備です。',
        },
        notesEn: {
          0: '△8四飛 keeps aiming at 8f and can also slide sideways to another file.',
          1: '▲8七銀 guards 8f with both silver and bishop, so the file holds even if the bishop is attacked or moves.',
          2: '△7四歩 prepares △7五歩 against the bishop on 7g.',
        },
        asks: {
          1: '後手の飛車が８六の歩を狙っています。角だけに頼らず、守りをもう一枚足す手はどれですか？',
        },
        asksEn: {
          1: 'Gote’s rook aims at your pawn on 8f. Which move adds a second defender besides the bishop?',
        },
        comment: '８六の歩を、銀と角の二枚で守れました。８筋はしばらく破られません。次は桂と金を使い、自分の攻めの準備に戻ります。',
        commentEn:
          'A silver and a bishop now guard the pawn on 8f, so the eighth file will hold for a while. Next, go back to preparing your own attack with the knight and gold.',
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
            comment: '銀は８六を守れますが、その前の８五までは守れません。歩が進むと守る駒も変わるので、突く前に数え直します。',
            commentEn: 'The silver guards 8f but not 8e, one square further. When a pawn moves, its guards change, so count again before you push.',
          },
          {
            kind: 'main',
            moves: '2i3g',
            asks: {
              0: '８筋は二枚で守れました。３筋と２筋の歩を突いて用意しておいた、攻めの駒を使い始める手はどれですか？',
            },
            asksEn: {
              0: 'Two pieces now hold the eighth file. Which move brings out the attacker you prepared with the pushes on the third and second files?',
            },
            notes: {
              0: '▲３七桂。守りが間に合ったので、攻めの準備に戻ります。桂は２五への跳躍を見せて、３三の角をけん制します。',
            },
            notesEn: {
              0: '▲3七桂. The defense is in time, so Sente returns to the attack. The knight eyes a jump to 2e, which would hit the bishop on 3c.',
            },
            branches: [
              {
                kind: 'main',
                moves: '8a7c 6i7h',
                notes: {
                  0: '△７三桂。後手も桂を使い、７筋からの攻めに力を足しました。',
                  1: '▲７八金。８七の銀と７七の角を一手で支えます。角を交換されても形が崩れにくくなりました。',
                },
                notesEn: {
                  0: '△7三桂 brings Gote’s knight out as well, adding force to an attack on the seventh file.',
                  1: '▲7八金 supports the silver on 8g and the bishop on 7g with one move, so a bishop trade does less harm.',
                },
                asks: {
                  1: '後手も桂を出し、△７五歩から７七の角を攻める準備が進みました。角と銀を同時に支える手はどれですか？',
                },
                asksEn: {
                  1: 'Gote has developed a knight too, and △7五歩 against your bishop is getting closer. Which move supports the bishop and the silver together?',
                },
                comment:
                  '８筋を守ってから、桂と金を一手ずつ使いました。攻める手と守る手のどちらも、次の戦いに働いています。▲２五桂はいつでも指せそうに見えますが、△２四歩と桂を攻められる形なら急がず、▲１六歩などで端の応援を足してから跳びます。',
                commentEn:
                  'After guarding the eighth file, Sente used one move on the knight and one on the gold, and both will work in the coming fight. ▲2五桂 may look playable at any time, but if Gote can attack the knight with △2四歩, do not hurry: add support on the edge first, for example with ▲1六歩.',
              },
              {
                kind: 'alt',
                moves: '2c2d 5h6g 8a7c 6h2h',
                notes: {
                  0: '△２四歩で、桂が２五へ跳ぶ手を止めました。その代わり、玉の前の２三が空きました。',
                  1: '▲６七金と６筋を支えます。飛車が６筋を離れても、６六の歩は守られます。',
                  2: '△７三桂と、後手は反撃の準備をします。',
                  3: '▲２八飛と右へ回ります。２四まで進んだ歩に▲２五歩とぶつければ、玉の頭が開きます。',
                },
                notesEn: {
                  0: '△2四歩 stops the knight from jumping to 2e, but it empties 2c in front of Gote’s king.',
                  1: '▲6七金 supports the sixth file, so the pawn on 6f stays guarded when the rook leaves.',
                  2: '△7三桂 prepares counterplay.',
                  3: '▲2八飛 swings to the right. The push ▲2五歩 will meet the pawn on 2d and open the file toward the king.',
                },
                asks: {
                  1: '飛車を別の筋で使いたい場面です。飛車がいなくなっても６筋が崩れないようにしてください。',
                  3: '後手は玉の前の歩を動かしました。その筋を攻められる場所へ、大きな駒を回してください。',
                },
                asksEn: {
                  1: 'You would like to use the rook on another file. First make sure the sixth file holds without it.',
                  3: 'Gote has moved a pawn in front of the king. Bring your big piece to the file where that matters.',
                },
                comment: '桂は止められましたが、止めた歩が新しい目標になりました。相手が玉の前の歩を突いたら、飛車をその筋へ回せないかを考えます。',
                commentEn:
                  'The knight was stopped, but the pawn that stopped it is now the target. When a pawn in front of the king moves, see whether your rook can reach that file.',
              },
            ],
          },
          {
            kind: 'deviation',
            moves: '6f6e 3c7g+ 8i7g B*2h',
            punishNote: '▲６五歩は自分から角道を開ける手です。△７七角成▲同桂のあと△２八角と打たれ、１九の香を狙われます。',
            punishNoteEn: '▲6五歩 opens the bishop diagonal from Sente’s side. After △7七角成 ▲同桂, the drop △2八角 goes after the lance on 1i.',
            notes: {
              0: '▲６五歩。攻めに出た手ですが、居玉のまま角交換を許しました。',
              1: '△７七角成。後手玉は隅にいるので、角を持ち合う戦いを歓迎できます。',
              2: '▲同桂と取り返します。これで双方が角を持ち、打ち込む隙が多いほうが困ります。',
              3: '△２八角打。右の銀と金が前へ出たため、２八に利く駒がありません。',
            },
            notesEn: {
              0: '▲6五歩 looks active, but it allows a bishop trade while the king is still at home.',
              1: '△7七角成. With the king in the corner, Gote is happy to fight with bishops in hand.',
              2: '▲同桂 recaptures. Both sides now hold a bishop, which hurts whoever has more gaps to drop into.',
              3: '△2八角打. The right silver and gold have gone forward, so nothing covers 2h.',
            },
            comment: '角を持ち合うと、先手だけが自陣の隙を心配することになります。角道を開ける前に、打ち込まれて困るマスがないかを確かめます。',
            commentEn:
              'With bishops in hand, it is Sente’s camp that has the holes. Before opening the diagonal, check for squares where a bishop drop would hurt.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '8b8f 7g8f P*8h 8i7g',
        notes: {
          0: '△同飛と、飛車で歩を取り返してきました。８六には角が利いています。',
          1: '▲同角で飛車を取ります。７七から８六は、角の利きのすぐ隣です。',
          2: '△８八歩打で、８九の桂を取りながら成り、「と金」を作ろうとしています。',
          3: '▲７七桂と、狙われた桂を逃がします。角がいたマスへ跳べました。',
        },
        notesEn: {
          0: '△同飛 takes the pawn back with the rook, but the bishop covers 8f.',
          1: '▲同角 captures the rook. The bishop on 7g stands right next to 8f.',
          2: '△8八歩打 threatens to take the knight on 8i and promote.',
          3: '▲7七桂 moves the threatened knight to the square the bishop left.',
        },
        asks: {
          1: '後手の飛車が一気に出てきました。そのマスに利いている自分の駒を探してください。',
          3: '飛車は取れましたが、後手の歩が次に駒を取って成ろうとしています。狙われた駒を動かしてください。',
        },
        asksEn: {
          1: 'Gote’s rook has come all the way forward. Look for a piece of yours that covers its square.',
          3: 'You have the rook, but Gote’s pawn is about to capture and promote. Move the piece it is after.',
        },
        comment: '飛車を取り、桂も逃がしました。得をした直後は、相手の次の狙いを一度受けると、そのまま優勢を保てます。次は持った飛車を打つ場所を探します。',
        commentEn:
          'Sente has won a rook and saved the knight. Right after a gain, meeting the next threat keeps the lead. Then look for a place to drop the rook.',
      },
    ],
  },
}
