export default {
  id: 'sankenbisha-vs-45hayashikake--sabaki',
  title: '三間飛車の捌き：４筋への接触に５筋も使う',
  titleEn: 'Third File Rook Activity: Meeting Fourth-File Contact with Fifth-File Play',
  myStrategy: 'sankenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '三間飛車への４五歩早仕掛けで５筋の歩を進め、大駒の交換と再投入を考える標準的な構想から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '後手三間飛車で４五歩を取り、５筋も歩交換して５六歩へ進める。角交換後は手持ちの角を５五へ打ち、相手の飛車と香を同時に狙う。成り捨てや４四への角打ちとの違いも比べる。',
  goalLabel: '中央の歩と角交換後の道を読む',
  ideas: [
    {
      ja: '囲いが終わる前に、角の前の歩へ相手の歩が近づいてきたら、ぶつけて角道を開ける狙いです。角のいる升を取り返せる駒を先にそろえておけば、怖がらずに取って応じられます。',
      en: 'When a pawn creeps toward the pawn in front of your bishop before your castle is done, they want to force the diagonal open. Have enough pieces ready to recapture on the bishop’s square, and you can simply take the pawn.',
    },
    {
      ja: '攻めてきた桂を見たら、跳ねる前にいた升も見ます。そこから飛車へ斜線が開いていれば、狙われた銀を逃がす代わりに、銀を守りながら飛車にも当たる角を打ちます。',
      en: 'When a knight jumps at you, look at the square it came from. If that opened a diagonal to their rook, do not just move the attacked silver: drop a bishop that guards the silver and hits the rook.',
    },
    {
      ja: '同じように見える打ち場所が二つあるなら、相手の飛車に当たるほうを選びます。飛車が安全なままだと、相手は返事をせずに攻めを一手進められます。',
      en: 'When two drops look alike, choose the one that attacks their rook. If the rook is safe, they can ignore you and use the move to continue their own attack.',
    },
    {
      ja: '次に成れる歩があっても、すぐ成って取られるなら残しておきます。急ぐと守りの銀がどいて、飛車の逃げ道まで作ってしまいます。残した歩は、相手の次の手をずっと縛ります。',
      en: 'If a pawn can promote but would simply be captured, leave it there. Hurrying pulls their silver aside and gives the rook an escape. A pawn that waits keeps limiting every move they make.',
    },
  ],
  goalSfen: 'lns2g1nl/1k2gsr2/pppp2bpp/6p2/5p1P1/2P1p1P2/PP1P2N1P/1BK1GS1R1/LNSG4L b 2p 1',
  rootComment:
    '後手の三間飛車に、先手が囲いの完成を待たずに４五歩から攻めてくる早仕掛けです。受けに回り続けず、４筋の歩を取って角道を開き、５筋の歩も進めて大駒と歩を働かせます。後手玉の周りも薄いので、駒を取り合うときは３三の銀や角がまだ狙われていないかを数えてください。',
  rootCommentEn:
    'Sente attacks Gote’s Third File Rook with ▲4五歩 before either castle is finished. Rather than only defending, Gote takes the pawn, opens the bishop and pushes the fifth-file pawn so the major pieces and pawns become active. Gote’s king is thinly guarded too, so during exchanges keep checking whether Gote’s silver or bishop on 3c is still under attack.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b3b 5i6h 3a4b 6h7h 5a6b 5g5f 5c5d 4i5h 6b7b 3g3f 6a5b 4g4f 7b8b 4f4e 4d4e 5f5e 5d5e 2i3g 5e5f',
    notes: {
      3: '△４四歩。角交換を避けて囲う時間を作りますが、この歩が先手の攻めの目標になります。',
      5: '△３三角。２四への歩の突進に備え、４四の歩も支えます。',
      7: '△３二飛。３三の角を後ろから支えます。角交換になれば、飛車が前へ出て取り返すこともできます。',
      9: '△４二銀。３三を守る駒を増やし、角交換に備えます。',
      13: '△５四歩。後で５筋の歩を反撃に使えるようにします。',
      17: '△５二金。中央を守りますが、次に先手が動けば囲いが完成する前の戦いになります。',
      18: '▲４六歩。４五で歩をぶつける準備です。８八の角も４四を見ています。',
      19: '△８二玉。玉は遠くへ移れましたが、７一の銀はまだ囲いに加わっていません。',
      20: '▲４五歩。歩と角で４四を攻めます。後手の囲いが整う前に動く、早仕掛けの狙いです。',
      21: '△４五同歩。歩を得て、角３三の斜線を先手の角まで開きました。角交換になっても３三は三枚で取り返せます。',
      22: '▲５五歩。開いた斜線を閉じ、５四の歩にもぶつけました。',
      23: '△５五同歩。角を前へ出さずに取り、持ち歩を二枚にします。この歩はさらに５六へ進めます。',
      24: '▲３七桂。守りのない４五の歩を取る狙いです。',
      25: '△５六歩。４五の歩を守る代わりに、次の△５七歩成で５八の金と４八の銀に迫ります。角道も再び通りました。',
    },
    notesEn: {
      3: '△4四歩 avoids the bishop exchange and buys castling time, but it becomes the target of Sente’s attack.',
      5: '△3三角 prepares for a pawn push to 2d and supports the pawn on 4d.',
      7: '△3二飛 supports the bishop on 3c. After an exchange, the rook can also recapture and move forward.',
      9: '△4二銀 adds a defender of 3c in case of a bishop exchange.',
      13: '△5四歩 prepares the fifth-file pawn for a later counterattack.',
      17: '△5二金 guards the center, though the fight may begin before the castle is complete.',
      18: '▲4六歩 prepares contact on 4e, with the bishop on 8h also aimed at 4d.',
      19: '△8二玉 moves the king away, but the silver on 7a has not joined the castle.',
      20: '▲4五歩 attacks 4d with the pawn and bishop, aiming to act before Gote’s castle is ready.',
      21: '△4五同歩 gains a pawn and opens the bishop on 3c toward Sente’s bishop. If they are exchanged, three pieces can recapture on 3c.',
      22: '▲5五歩 closes the opened diagonal and attacks the pawn on 5d.',
      23: '△5五同歩 captures without exposing the bishop and gives Gote two pawns in hand. The pawn can advance again to 5f.',
      24: '▲3七桂 aims to capture the unprotected pawn on 4e.',
      25: '△5六歩 lets the pawn on 4e go and threatens to promote on 5g against the gold on 5h and silver on 4h. It also reopens the bishop diagonal.',
    },
    asks: {
      7: '３三の角を支えながら、反撃に使う筋を決めたい場面です。飛車の行き先はどこですか？',
      21: '４四の歩が、歩と角の両方に狙われました。守りを固めるのではなく、自分の角の道を開いて応じるにはどうしますか？',
      23: '５五の歩は、角でも歩でも取れます。角を前に出さず、次の前進も狙える取り方はどちらですか？',
      25: '先手の桂が４五の歩を狙っています。その歩を守るより速く、先手の金と銀に迫る手はどれですか？',
    },
    asksEn: {
      7: 'You want to support the bishop on 3c and choose the file for your counterplay. Where does the rook belong?',
      21: 'A pawn and a bishop both attack your pawn on 4d. Rather than reinforcing it, how do you respond by opening your own bishop?',
      23: 'You can take on 5e with the bishop or the pawn. Which way keeps the bishop back and prepares another advance?',
      25: 'Sente’s knight is after your pawn on 4e. What is faster than defending it and threatens the gold and silver?',
    },
    comment:
      '後手歩は４五と５六に進み、先手桂は３七です。後手玉８二の隣にはまだ銀がいないので、囲いが完成した図としては扱いません。中央の接触と自玉の守りの両方を見ます。',
    commentEn:
      'Gote’s pawns have reached 4e and 5f, with Sente’s knight on 3g. No silver has joined Gote’s king on 8b yet, so this is not a completed castle. Inspect both the central contact and the king’s defenders.',
    branches: [
      {
        kind: 'alt',
        moves: '8h3c+ 4b3c 3g4e',
        notes: {
          0: '▲３三角成。先手は、後手の歩が５七へ成り込む前に角を交換しました。',
          1: '△同銀。角を取り返しました。手に入れた角をどこへ打つかが、これからの主役になります。',
          2: '▲４五桂。銀を狙う攻めですが、桂が跳ねて３七が空き、先手の飛車へ続く斜めの道ができました。相手の駒が動いたら、どいた場所を見ます。',
        },
        notesEn: {
          0: '▲3三角成. Sente trades bishops before Gote’s pawn can promote on 5g.',
          1: '△同銀. Gote recaptures. Where Gote drops the bishop now in hand will decide what follows.',
          2: '▲4五桂. The knight attacks Gote’s silver, but it left 3g and opened a diagonal toward Sente’s own rook. When an enemy piece moves, look at what it left behind.',
        },
        branches: [
          {
            moves: 'B*5e 4e3c+ 2a3c 2h2g 5e9i+',
            notes: {
              0: '△５五角打。銀を逃がすだけでは、攻められる番が続きます。ここなら銀を支えながら、飛車と香を同時に狙えます。相手は一手で一つしか助けられません。',
              1: '▲３三桂成。先手は逃げる前に、取れる駒を取ってきました。',
              2: '△同桂。角の両取りはまだ消えていません。飛車を動かさず、形を崩さずに取り返します。',
              3: '▲２七飛。先手は大事な飛車を助けました。そのため、香を守る手が間に合いません。',
              4: '△９九角成。残ったほうを取り、馬を作ります。両取りは、相手がどちらを助けても得が残る攻めです。',
            },
            notesEn: {
              0: '△5五角打. If Gote only saves the silver, Sente keeps attacking. From here the bishop supports the silver and aims at the rook and the lance together. Sente can save only one per move.',
              1: '▲3三桂成. Before running, Sente takes what can be taken.',
              2: '△同桂. The bishop’s double attack is still on. Gote recaptures without moving the rook or loosening the shape.',
              3: '▲2七飛. Sente saves the rook, the bigger piece, and has no time for the lance.',
              4: '△9九角成. Take the one that was left and make a horse. A double attack pays off whichever piece the opponent saves.',
            },
            asks: {
              0: '先手の桂が銀を狙っていますが、桂が跳ねたことで飛車への斜めの道が開きました。守りながら二つの駒を狙える打ち場所はどこですか？',
              2: '銀を取られましたが、角の両取りは残っています。飛車の位置を変えずに取り返すには、どの駒を使いますか？',
            },
            asksEn: {
              0: 'Sente’s knight attacks your silver, but its jump opened a diagonal toward the rook. Where can you drop the bishop so that it defends and also attacks two pieces?',
              2: 'You lost the silver, but your bishop’s double attack is still on. Which piece recaptures without moving the rook?',
            },
            comment:
              '攻められたとき、守るだけでなく、相手の駒がどいてできた道へ角を打ちました。受けを考えるときは、同時に相手の駒を二つ狙えないかも探してみてください。先手は次に▲２四歩と攻めてくるので、銀がいなくなった２筋の守りも考えておきます。',
            commentEn:
              'When attacked, Gote did not only defend: Gote used the line the enemy knight had opened. When looking for a defense, also look for a move that hits two pieces. Sente’s next idea is ▲2四歩, so think about the second file, where Gote’s silver no longer stands.',
          },
          {
            kind: 'deviation',
            moves: '5f5g+ 4h5g B*5e 4e3c+ 2a3c 2h4h',
            notes: {
              0: '△５七歩成。勢いのある手に見えますが、先手の銀が５七を守っています。',
              1: '▲同銀。と金が消えたうえに、銀がどいた４八が飛車の逃げ場所になりました。',
              2: '△５五角打。同じ両取りでも、相手の形が変わったあとでは効き目が弱くなります。',
              5: '▲４八飛。飛車は逃げただけでなく、開いた４筋で攻めにも使えるようになりました。',
            },
            notesEn: {
              0: '△5七歩成. It looks forceful, but Sente’s silver guards 5g.',
              1: '▲同銀. The tokin is gone, and the silver has left 4h free as an escape square for the rook.',
              2: '△5五角打. The same double attack is weaker once the enemy position has changed.',
              5: '▲4八飛. The rook not only escapes but also becomes active on the open fourth file.',
            },
            punishNote: '△５七歩成は▲同銀で消されます。空いた４八が飛車の逃げ場所になり、次の角打ちの効き目も弱まります。',
            punishNoteEn: '△5七歩成 is simply taken by the silver. That frees 4h for the rook, so Gote’s next bishop drop loses much of its force.',
            comment:
              '成れる歩は、すぐ成るより残すほうが強いことがあります。５六に歩があるだけで、先手は成り込みを心配し続けなければなりません。「いつでもできる」狙いは残しておき、先に別の攻めを指します。',
            commentEn:
              'A pawn that can promote is sometimes stronger if it waits. As long as it stands on 5f, Sente has to keep worrying about it. Keep a threat that can be carried out at any time, and play the other attack first.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '8h3c+ 4b3c 3g4e',
        branches: [
          {
            kind: 'deviation',
            moves: 'B*4d 4e3c+ 2a3c 2e2d 2c2d 2h2d',
            notes: {
              0: '△４四角打。銀を支えて香も狙いますが、先手の飛車には当たっていません。',
              1: '▲３三桂成。先手は飛車を逃がさなくてよいので、落ち着いて銀を取れます。',
              2: '△同桂。駒は取り返しましたが、２四を守っていた銀がいなくなりました。',
              3: '▲２四歩。飛車が狙われていない分、先手は守りの消えた筋をすぐに攻められます。',
              5: '▲同飛。香を取りにいく前に、飛車に攻め込まれそうです。',
            },
            notesEn: {
              0: '△4四角打. It supports the silver and aims at the lance, but it does not attack Sente’s rook.',
              1: '▲3三桂成. Sente does not need to move the rook, so taking the silver is easy.',
              2: '△同桂. Gote recaptures, but the silver that guarded 2d is gone.',
              3: '▲2四歩. Since the rook is not under attack, Sente has time to strike the file that lost its guard.',
              5: '▲同飛. Before Gote can collect the lance, the rook is about to break in.',
            },
            punishNote: '△４四角は飛車に当たらないので、先手に攻める時間ができます。▲３三桂成から▲２四歩と攻められます。',
            punishNoteEn: '△4四角 does not attack the rook, which gives Sente time: ▲3三桂成 and then ▲2四歩.',
            comment:
              '４四と５五は斜めに一ますの違いですが、相手が返事をしなければならないかどうかが違います。打つ場所に迷ったら、相手が放っておけないほうを選びます。',
            commentEn:
              '4d and 5e are one diagonal step apart, but only one of them forces an answer. When choosing between drops, pick the one the opponent cannot ignore.',
          },
        ],
      },
    ],
  },
}
