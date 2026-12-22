export default {
  id: 'kuzushi--mino-36kei',
  title: '美濃囲い：桂で金と角を同時に狙う',
  titleEn: 'Mino Castle: A Knight Fork of Gold and Bishop',
  myStrategy: 'ibisha',
  opponentStrategy: 'shikenbisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '美濃囲いの玉２八・銀３八・金４九と補助の金５八を用い、アプリ用の練習局面・手順・解説を独自に作成。合法手と評価はやねうら王（https://github.com/yaneurao/YaneuraOu）で確認した。',
  startSfen: 'ln1gkgsnl/1r5b1/pp1pp2pp/2p2pp2/2sP5/9/PPP1PPPPP/2BRG1SK1/L1S2G1NL w n 1',
  goalFormation:
    '後手の桂６六打は金５八と角７八を同時に狙う。先手が角で３四の歩を取る例では、桂が金５八を取る。残る金４九は桂を取り返して５八へ移るが、後手は金を持ち、先手は桂と歩を持っている。囲いが崩れ切ったとは言えず、手番ごとに次の脅威を数える。',
  goalLabel: '桂で金を取り、残る金を４九から動かす',
  ideas: [
    {
      ja: '相手の飛車の利きの上でも、銀が支えている升なら桂を打てます。飛車で取れば桂と飛車の交換になるので、相手は取りにくくなります。',
      en: 'You can drop a knight in the path of their rook if a silver backs the square. Taking it would cost them a rook for a knight, so the rook usually cannot.',
    },
    {
      ja: '狙った金が守られていても、桂で取れるなら取ります。守りの枚数より、渡す駒ともらう駒の値段の差を見ると、取り返されても得だと分かります。',
      en: 'When the gold you target is protected, take it with the knight anyway. Compare the price of what you give and what you get, not the number of guards: you gain even after the recapture.',
    },
    {
      ja: '両取りをかける前に、相手の大駒が何かを取りながら逃げる手を探します。強い相手はただ逃げずに働く場所へ出てくるので、そこまで読んで得かどうかを決めます。',
      en: 'Before you fork, look for a way their major piece can escape while capturing something. Good opponents do not just run, so judge your profit after the most active escape.',
    },
    {
      ja: '美濃囲いの上の金を取ると、下の金が取り返しに上がります。形は戻って見えても一番下の段から金が消えているので、次の攻めはそこを見ます。',
      en: 'When you take the upper gold of a Mino, the lower gold comes up to recapture. The shape looks repaired, but the bottom rank has lost its gold, so look there next.',
    },
  ],
  goalSfen: 'ln1gkgsnl/1r5b1/pp1pp2pp/2p2pB2/2sP5/9/PPP1PPPPP/3RG1SK1/L1S4NL w NPg 1',
  rootComment:
    '美濃囲いの５八の金は、離れた場所から打つ桂で狙われやすい駒です。この練習用の局面では、金と角を同時に狙う桂を打ち、相手がどちらを助けるかに応じて残った方を取ります。打った桂を飛車に取られないように支えている銀と、取った後に取り返されるところまで数えてください。',
  rootCommentEn:
    'The gold on 5h in a Mino castle is a frequent target of knight drops from a distance. In this practice position, drop a knight that attacks the gold and bishop together, then take whichever one Sente leaves behind. Check the silver that protects Gote’s knight from the rook, and count each exchange through the recapture.',
  line: {
    moves: 'N*6f',
    asks: {
      0: '先手の金と角を同時に狙う桂の打ち場所があります。銀に支えてもらえるのはどこですか？',
    },
    asksEn: {
      0: 'One knight drop attacks Sente’s gold and bishop together. Which square does your silver support?',
    },
    notes: {
      0: '△６六桂で５八の金と７八の角を両取りにします。６八の飛車の正面ですが、７五の銀が守っているので、取られても取り返せます。',
    },
    notesEn: {
      0: '△6六桂 forks the gold on 5h and the bishop on 7h. It stands in front of the rook on 6h, but the silver on 7e protects it.',
    },
    comment: '両取りでも、先手は角を逃がしながら攻める余地があります。桂で何を取れるかだけでなく、先手の取り返しと角の行き先を確かめます。',
    commentEn:
      'Even in a fork, Sente can move the bishop with a gain. Check not only what the knight can take but also the recapture and where the bishop goes.',
    branches: [
      {
        kind: 'main',
        moves: '7h3d 6f5h+ 4i5h',
        asks: {
          1: '角は歩を取りながら逃げました。残った標的を取り、美濃囲いの守りを削ってください。',
        },
        asksEn: {
          1: 'The bishop escaped while taking a pawn. Capture the remaining target and strip a defender from the Mino.',
        },
        notes: {
          0: '▲３四角は歩を取りながら逃げる、先手の最も働いた逃げ方の一つです。角は２三にも利いています。',
          1: '△５八桂成で金を取ります。▲同金と取り返されても、桂と金の交換です。',
          2: '▲同金で形は戻ったように見えますが、４九から金が動き、美濃の守りは一枚少なくなりました。',
        },
        notesEn: {
          0: '▲3四角 escapes with a gain by taking a pawn, and the bishop also covers 2c.',
          1: '△5八桂成 takes the gold. Even after ▲同金 it is a knight for a gold.',
          2: '▲同金 seems to restore the shape, but the gold came from 4i, so the Mino has one defender fewer.',
        },
        comment:
          '後手は桂を渡して金を得ました。先手も歩と桂を持ち、角を３四へ進めています。金を取っただけで詰みや必至とは判定せず、次の手番の受けと反撃を読みます。',
        commentEn:
          'Gote gave a knight for a gold. Sente also holds a pawn and a knight and has an active bishop on 3d. Winning the gold is not yet a mate, so read the defense and counterplay of the next few moves.',
      },
      {
        kind: 'deviation',
        moves: '7h6g 6f5h+ 4i5h',
        asks: {
          1: '角が一つ前へ逃げ、金を守る利きも増えました。それでも得になる取り方はどれですか？',
        },
        asksEn: {
          1: 'The bishop stepped forward and now also protects the gold. Which capture still gains material?',
        },
        notes: {
          0: '▲６七角は角を逃がしながら金を守る手ですが、金と桂の価値の差は埋まりません。',
          1: '△５八桂成と取ります。何枚で守られていても、桂で金を取れば駒の交換としては得です。',
          2: '▲同金で取り返し、金と桂の交換が終わりました。',
        },
        notesEn: {
          0: '▲6七角 saves the bishop and adds protection to the gold, but it does not change the difference in value between a gold and a knight.',
          1: '△5八桂成 captures. However many pieces protect the gold, taking it with a knight is a profitable exchange.',
          2: '▲同金 recaptures and completes the exchange of a gold for a knight.',
        },
        punishNote: '角だけを逃がすと、５八の金を桂に取られます。もう一枚の金で取り返しても、金と桂の交換で損です。',
        punishNoteEn: 'Saving only the bishop lets the knight take the gold on 5h. The other gold recaptures, but a gold has gone for a knight.',
        comment: 'この変化は先手角を７八から６七へ移す選択です。主順の３四角による歩得は起きず、同じ金桂の交換でも盤上の攻め駒が異なります。',
        commentEn:
          'Here Sente chose to move the bishop to 6g. It does not win a pawn as on 3d, so the same exchange of gold for knight leaves a different attacking force on the board.',
      },
      {
        kind: 'deviation',
        moves: '5h4h 6f7h+ 6h7h',
        asks: {
          1: '金が玉の近くへ逃げ、もう一方が残りました。大駒を取ってください。',
        },
        asksEn: {
          1: 'The gold moved closer to the king and left the other target. Capture the major piece.',
        },
        notes: {
          0: '▲４八金は囲いを固める手ですが、角が桂に当たったままです。',
          1: '△７八桂成で角を取り、桂と角の交換にします。成桂は６八の飛車にも当たっています。',
          2: '▲同飛で取り返しましたが、後手の持ち駒には角が入りました。飛車も６筋から離れています。',
        },
        notesEn: {
          0: '▲4八金 firms up the castle but leaves the bishop under attack.',
          1: '△7八桂成 takes the bishop for a knight. The promoted knight also attacks the rook on 6h.',
          2: '▲同飛 recaptures, but Gote now holds a bishop, and the rook has left the sixth file.',
        },
        punishNote: '金だけを逃がすと、７八の角を桂に取られます。飛車で取り返せますが、角と桂の交換で損です。',
        punishNoteEn: 'Saving only the gold lets the knight take the bishop on 7h. The rook recaptures, but a bishop has gone for a knight.',
        comment: '先手は飛車で桂を取り返せるため、後手の角得も無償ではありません。金４八と飛車７八への配置変化まで確認します。',
        commentEn: 'Sente recaptures with the rook, so the bishop is not completely free. Check the new positions of the gold on 4h and rook on 7h as well.',
      },
    ],
  },
}
