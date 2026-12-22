export default {
  id: 'kuzushi--kimura-mino',
  title: '木村美濃：金と飛車を狙う桂打ち',
  titleEn: 'Kimura Mino: A Knight Fork Against Gold and Rook',
  myStrategy: 'ibisha',
  opponentStrategy: 'shikenbisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '木村美濃の玉２八・金３八・銀４七という基本配置を用い、アプリ用の練習局面・手順・解説を独自に作成。合法手と評価はやねうら王（https://github.com/yaneurao/YaneuraOu）で確認した。',
  startSfen: 'lnsgkgsnl/1r7/pppppp1pp/6p2/4bP3/9/PPPPPSPPP/1B2R1GK1/L1SG3NL w n 1',
  goalFormation:
    '後手の桂４六打は金３八と飛車５八の両方に当たり、角５五が桂を支える。この図の先手は銀４七で桂を取ることができるが、角が銀を取り返す。後手は銀を持ち、先手は桂を持つ。金３八と玉２八は残り、ここから寄せが決まったわけではない。',
  goalLabel: '桂と銀を交換し、守りの銀を盤上から外す',
  ideas: [
    {
      ja: '価値の高い二枚が、同じ段で一筋空けて並んでいたら、その間の筋の二段手前を見ます。そこに桂を打てれば、一手で両方に当たります。',
      en: 'When two valuable pieces stand on the same rank with one file between them, look at that middle file, two ranks in front. A knight dropped there attacks both at once.',
    },
    {
      ja: '打ちたい升に相手の駒が利いていても、自分の角などが支えていれば打てます。取られても取り返せるので、桂一枚で守りの銀を囲いから引き出せます。',
      en: 'When an enemy piece covers the square you want, you can still drop there if your bishop supports it. After the recapture you have pulled a silver out of the castle for a knight.',
    },
    {
      ja: '両取りをかけたら、相手は取る、片方を逃がす、もう片方を逃がすのどれかで来ます。打つ前に三つとも続きを決めておけば、残った駒を迷わず取れます。',
      en: 'After a fork they will capture, save one piece, or save the other. Decide your reply to all three before you drop, and you will take what is left without hesitation.',
    },
  ],
  goalSfen: 'lnsgkgsnl/1r7/pppppp1pp/6p2/5P3/5b3/PPPPP1PPP/1B2R1GK1/L1SG3NL b Ns 1',
  rootComment:
    '木村美濃は金が３八、銀が４七にいる囲いで、桂で二つの駒を同時に狙われやすい弱点があります。この練習用の局面では、持ち桂で両取りをかけ、相手がどちらを逃がしても得をする流れを学びます。桂を銀で取られたときに取り返せるように、中央の角の利きも確かめてください。',
  rootCommentEn:
    'Kimura Mino places the gold on 3h and silver on 4g, which leaves it open to knight forks. In this practice position, drop Gote’s knight to attack two pieces at once and learn how Gote gains material whichever one Sente saves. Check the diagonal of Gote’s central bishop too, because it allows a recapture if the silver takes the knight.',
  line: {
    moves: 'N*4f',
    asks: {
      0: '金と飛車を一度に狙える桂の打ち場所があります。角の支えも受けられるのはどこですか？',
    },
    asksEn: {
      0: 'One knight drop attacks both the gold and the rook. Which square also has your bishop’s support?',
    },
    notes: {
      0: '△４六桂で３八の金と５八の飛車を両取りにします。４七の銀には取られますが、５五の角が支えているので取り返せます。',
    },
    notesEn: {
      0: '△4六桂 forks the gold on 3h and the rook on 5h. The silver on 4g can take it, but the bishop on 5e supports the knight and can recapture.',
    },
    comment: '銀４七が桂を取れるため、両取りだけで飛車か金を得たとは言えません。取られた後に角で取り返すところまで読みます。',
    commentEn: 'The silver on 4g can capture the knight, so the fork has not won a rook or gold yet. Read the bishop’s recapture next.',
    branches: [
      {
        kind: 'main',
        moves: '4g4f 5e4f',
        asks: {
          1: '銀が桂を取って、囲いから離れました。支えにしていた駒で取り返してください。',
        },
        asksEn: {
          1: 'The silver took the knight and left the castle. Recapture with the piece that was supporting it.',
        },
        notes: {
          0: '▲同銀は両取りを消す受けですが、囲いの銀が前へ引き出されました。',
          1: '△同角で銀を取り、桂と銀の交換です。囲いの銀が消え、角は３七と５七の歩をにらむ位置に出ました。',
        },
        notesEn: {
          0: '▲同銀 removes the fork but draws the silver out of the castle.',
          1: '△同角 takes the silver, trading a knight for it. The castle has lost its silver, and the bishop now aims at the pawns on 3g and 5g.',
        },
        comment: 'この図では桂と銀の交換です。金３八は残り、後手はまだ寄せの手順を示していません。先手の次の着手と角４六の退路を改めて読みます。',
        commentEn:
          'Here the exchange is a knight for a silver. The gold on 3h remains, and no mating sequence has been shown. Reread Sente’s next move and the retreat of the bishop on 4f.',
      },
      {
        kind: 'deviation',
        moves: '5h6h 4f3h+ 4g3h',
        asks: {
          1: '飛車だけが逃げました。残ったもう一つの標的を、王手で取ってください。',
        },
        asksEn: {
          1: 'Only the rook has escaped. Take the remaining target with check.',
        },
        notes: {
          0: '▲６八飛で飛車は助かりますが、金への当たりが残っています。',
          1: '△３八桂成で金を取り、玉にも王手です。先手は成桂を取り返せますが、桂と金の交換で後手の得になります。',
          2: '▲同銀で囲いの形は残りましたが、金が一枚減りました。',
        },
        notesEn: {
          0: '▲6八飛 saves the rook but leaves the gold under attack.',
          1: '△3八桂成 takes the gold with check. Sente can recapture, but Gote has gained a gold for a knight.',
          2: '▲同銀 keeps some shape around the king, but the castle is a gold short.',
        },
        punishNote: '飛車だけを逃がすと、３八の金を桂に王手で取られます。銀で取り返しても、金と桂の交換で損です。',
        punishNoteEn: 'Saving only the rook lets the knight take the gold on 3h with check. The silver recaptures, but a gold has gone for a knight.',
        comment: '飛車６八は合法な選択ですが、この図では桂で金を取る具体的な継続があります。後手の桂打ちは飛車を必ず取る手ではありません。',
        commentEn: 'Moving the rook to 6h is legal, but the knight then has a concrete capture. The knight drop does not always win the rook.',
      },
      {
        kind: 'deviation',
        moves: '3h3i 4f5h+',
        asks: {
          1: '今度は金が逃げました。もう一つの、より大きな標的を取ってください。',
        },
        asksEn: {
          1: 'This time the gold escaped. Take the other, larger target.',
        },
        notes: {
          0: '▲３九金で金は守れましたが、飛車が取り残されました。',
          1: '△５八桂成で飛車を取りました。成桂は６九の金などに取り返されますが、桂一枚で飛車を得た大きな戦果です。',
        },
        notesEn: {
          0: '▲3九金 saves the gold but abandons the rook.',
          1: '△5八桂成 captures the rook. Sente can recapture, for example with the gold on 6i, but a rook for a knight is a large gain.',
        },
        punishNote: '金だけを引くと、５八の飛車を桂に取られます。両取りでは、残ったほうがどうなるかを先に確認しましょう。',
        punishNoteEn: 'Moving only the gold lets the knight take the rook on 5h. In a fork, first check what happens to the piece left behind.',
        comment: '後手が飛車を得るのは、この金３九という選択を先手がした場合に限ります。',
        commentEn: 'Gote wins the rook only if Sente chooses to move the gold to 3i.',
      },
    ],
  },
}
