export default {
  id: 'sankenbisha-vs-ibisha--basic',
  title: '後手三間飛車：３二の飛車と美濃の配置',
  titleEn: 'Gote Third File Rook: Rook 3b and the Mino Arrangement',
  myStrategy: 'sankenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source: '角道を止める後手三間飛車と美濃囲いの標準的な駒組みを、新ペタショック定跡（MIT）の候補手から独立して選択。比較枝と説明はこのアプリ用に新しく構成。',
  goalFormation:
    '後手飛車３二・角３三、玉８二・銀７二・金５二の美濃。中央の歩５四・６四を確認し、角道が開いて角交換になった場合の、銀と飛車の取り返し方を比べる。',
  goalLabel: '玉側と飛車側の配置を分けて見る',
  ideas: [
    {
      ja: '角交換で取り返す前に、消えた角がどの升を守っていたかを思い出します。同じ升に利く銀で取れば守りが続きます。飛車で取ると強そうでも、相手の飛車の前が空いてしまいます。',
      en: 'Before you recapture after a bishop trade, remember which square your bishop was guarding. A silver that covers the same square keeps the defense going. The rook may look stronger there, but it leaves the file open to their rook.',
    },
    {
      ja: '角交換の直後に相手の桂が上がったら、次は、取り返したばかりのあなたの駒へ跳ねて当ててきます。当てられてから逃げるのではなく、その一手前に自分の飛車の筋で歩を突き始めます。',
      en: 'When their knight comes up right after the trade, the next jump hits the piece you just recaptured with. Do not wait and run: start pushing the pawn on your rook’s file one move earlier.',
    },
    {
      ja: '自分の駒が狙われたら、逃げる手と、相手陣の一歩手前まで歩を進める手を比べます。その歩が成って飛車と銀に当たるなら、銀を渡しても次の狙いが残ります。',
      en: 'When one of your pieces is attacked, compare saving it with pushing a pawn to the edge of their camp. If that pawn will promote and hit a rook and a silver, you can let your silver go and still have the next threat.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks1gsr2/1pp3bpp/p2pppp2/7P1/P1P1PPP2/1P1PS3P/1BK1GS1R1/LN1G3NL b - 1',
  rootComment:
    '後手で角道を止めて飛車を３二に振り、美濃囲いに玉を収めてから戦う作戦です。居飛車の先手は２筋と４筋から動いてくるので、３三の角と３二の飛車を協力させて受けます。４四の歩が動くと角どうしが直接向き合うため、交換になったときにどの駒で取り返すかを常に決めておいてください。',
  rootCommentEn:
    'As Gote, close the bishop diagonal, swing the rook to 3b and settle the king in a Mino before fighting. Sente will press on the second and fourth files, so let the bishop on 3c and the rook on 3b work together in defense. When the pawn leaves 4d the bishops face each other directly, so always know which piece will recapture.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b3b 5g5f 3a4b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 3g3f 5c5d 4g4f 6c6d 9g9f 9c9d',
    notes: {
      1: '△３四歩。角を使えるようにします。この歩は、後で飛車が攻める筋の先頭にもなります。',
      3: '△４四歩。角交換を避け、ゆっくり囲う形にします。その代わり、この歩が争点になりやすくなります。',
      4: '▲２五歩。次に▲２四歩と突いて、飛車先の歩を交換する狙いです。',
      5: '△３三角。２四に利かせて歩交換を防ぎ、４四の歩も支えます。飛車を守りに使わずに済みます。',
      7: '△３二飛。３三の角を後ろから支え、３筋から攻める準備をします。飛車が離れた８筋の側は玉の囲いに使えます。',
      9: '△４二銀。３三の角を支える駒を増やし、後で４三や５三へ進めるようにします。',
      11: '△６二玉。戦いが起きる２筋と３筋から、玉を反対側へ運び始めます。',
      15: '△８二玉。先手の飛車がいる２筋から十分に離れました。',
      17: '△７二銀。玉の横をふさぎ、６一の金とつながります。美濃囲いの骨組みです。',
      18: '▲５七銀。４六や６六へ出て、中央の歩を攻める準備です。',
      19: '△５二金。もう一枚の金もつなげて、美濃囲いを仕上げます。４三と６三にも利きます。',
      21: '△５四歩。先手の５筋の歩を止め、４二の銀が５三へ出る場所を作ります。',
      22: '▲４六歩。次に▲４五歩とぶつけ、角の利きと合わせて４四を攻める狙いです。',
      23: '△６四歩。中央から玉側の広さを取り、後で囲いを広げる余地を作ります。',
      25: '△９四歩。玉の逃げ場所を９三に作りました。',
    },
    notesEn: {
      1: '△3四歩 opens the bishop and will also be the front pawn of the file the rook attacks later.',
      3: '△4四歩 avoids a bishop exchange and allows slow castling. In return, this pawn is a likely point of contact.',
      4: '▲2五歩 threatens to push again and exchange the rook pawn.',
      5: '△3三角 covers 2d to stop the pawn exchange and supports the pawn on 4d, so the rook need not defend.',
      7: '△3二飛 supports the bishop on 3c from behind and prepares play on the third file. It also leaves the eighth-file side free for the king.',
      9: '△4二銀 adds support to the bishop on 3c and can later step to 4c or 5c.',
      11: '△6二玉 starts taking the king away from the second and third files, where the fighting will be.',
      15: '△8二玉 puts the king well away from Sente’s rook on the second file.',
      17: '△7二銀 closes the king’s side and links with the gold on 6a, forming the frame of a Mino.',
      18: '▲5七銀 can go to 4f or 6f to attack the central pawns.',
      19: '△5二金 connects the other gold and completes the Mino, also covering 4c and 6c.',
      21: '△5四歩 holds back Sente’s fifth-file pawn and clears 5c for the silver on 4b.',
      22: '▲4六歩 prepares ▲4五歩, combining the pawn with the bishop against 4d.',
      23: '△6四歩 gains space between the center and the king, leaving room to expand the castle later.',
      25: '△9四歩 gives the king an escape square on 9c.',
    },
    asks: {
      3: '角どうしが向かい合っています。戦いの前に囲う時間がほしいとき、どう指しますか？',
      5: '先手は飛車先の歩をぶつける準備ができました。飛車を振る予定を変えずに受ける手はどれですか？',
      7: '玉を８筋の側に囲い、角の後ろから攻めの力を加える作戦です。その方針を決める手はどれですか？',
      11: '飛車は戦いの起きる側へ移りました。同じ側にいると危ない駒を、先に遠ざけるにはどうしますか？',
      17: '玉は端に近い升に着きましたが、横からの攻めに弱い状態です。金とつながる守りを作る手はどれですか？',
      19: 'まだ囲いに参加していない金があります。中央も守りながら、囲いを完成させるにはどう使いますか？',
    },
    asksEn: {
      3: 'The bishops face each other. If you want time to castle before any fighting, what do you play?',
      5: 'Sente is ready to force an exchange with the rook pawn. Which move stops it without changing your plan to swing the rook?',
      7: 'The plan is to castle on the eighth-file side and put attacking power behind your bishop. Which move commits to it?',
      11: 'Your rook has moved to the side where the fight will start. Which piece should not stay near it, and how does it begin to leave?',
      17: 'The king has reached its corner area but is weak from the side. Which move builds a defense that connects with a gold?',
      19: 'One gold has not joined the castle yet. How can it complete the castle while also guarding the center?',
    },
    comment:
      '飛車３二・角３三、玉８二・銀７二・金５二を確認します。中央の歩は４四・５四・６四です。４四歩を動かすと角８八との道が開くため、次の比較では角交換まで進め、銀で取り返す場合と飛車で取り返す場合の違いを見ます。',
    commentEn:
      'Locate rook 3b, bishop 3c, king 8b, silver 7b and gold 5b. The central pawns stand on 4d, 5d and 6d. Moving the pawn on 4d opens the diagonal toward bishop 8h; the comparison follows the exchange and contrasts recapturing with the silver and with the rook.',
    branches: [
      {
        kind: 'alt',
        moves: '4f4e 4d4e 8h3c+',
        notes: {
          0: '▲４五歩。先手の狙いは角交換です。４四の歩をどかして、自分の角の道を通そうとしています。',
          1: '△同歩。取れば角どうしがぶつかりますが、３三を取り返せる駒が三枚あるので受けて立てます。道が開く前に、取り返す駒があるかを数えます。',
          2: '▲３三角成。先手は角を交換しました。どの駒で取り返すかで、このあとの守りの形が決まります。',
        },
        notesEn: {
          0: '▲4五歩. Sente wants a bishop trade: move the pawn off 4d and the diagonal opens.',
          1: '△同歩. Capturing lets the bishops meet, but three pieces can recapture on 3c, so Gote can accept. Count the recaptures before a line opens.',
          2: '▲3三角成. Sente trades. Which piece recaptures decides the shape of Gote’s defense.',
        },
        branches: [
          {
            moves: '4b3c 2i3g 3d3e 3g4e 3e3f 4e3c+ 2a3c',
            notes: {
              0: '△同銀。３三の角には、２四を守る仕事がありました。銀で取れば、その仕事をそのまま引き継げます。',
              1: '▲３七桂。先手の次の狙いは▲４五桂です。歩を取りながら、３三の銀にも当ててきます。',
              2: '△３五歩。守りに回ると、桂の攻めが続いてしまいます。飛車のいる筋で先に攻め返し、相手にも受けの手を考えさせます。',
              3: '▲４五桂。狙いどおり、歩を取って銀に当ててきました。',
              4: '△３六歩。この歩が３七で成れば、飛車と銀に同時に当たります。銀を逃がすより大きな狙いがあるので、攻め合いを選びます。',
              5: '▲３三桂成。先手は銀を取り、飛車にも当てました。ここは取り返してから次を考えます。',
              6: '△同桂。飛車を動かさずに取り返しました。３六の歩が残り、次の△３七歩成が大きな狙いです。',
            },
            notesEn: {
              0: '△同銀. The bishop on 3c had a job: guarding 2d. Recapturing with the silver takes over that job.',
              1: '▲3七桂. Sente’s next idea is ▲4五桂, winning the pawn and hitting the silver on 3c.',
              2: '△3五歩. If Gote only defends, the knight’s attack keeps coming. Gote strikes back on the rook’s file so that Sente has something to worry about too.',
              3: '▲4五桂. As expected, the knight takes the pawn and attacks the silver.',
              4: '△3六歩. If this pawn promotes on 3g, it hits the rook and a silver together. That is a bigger threat than saving the silver, so Gote races.',
              5: '▲3三桂成. Sente takes the silver and attacks the rook. Recapture first, then look ahead.',
              6: '△同桂. Gote recaptures without moving the rook. The pawn on 3f is still there, and △3七歩成 is a big threat.',
            },
            asks: {
              0: '先手は飛車先の２筋をずっと狙っています。角がしていた守りの仕事を引き継ぐには、どの駒で取り返しますか？',
              2: '先手は次に桂で４五の歩を取り、銀に当てるつもりです。守り続けるのではなく、飛車を生かして攻め返すにはどうしますか？',
            },
            asksEn: {
              0: 'Sente keeps eyeing the second file. Which recapture takes over the guarding job your bishop was doing?',
              2: 'Sente is about to take on 4e with the knight and hit your silver. Rather than only defending, how do you strike back with the help of your rook?',
            },
            comment:
              '銀と桂の交換なので、駒の値段だけなら後手が少し損です。その代わり、３六の歩が敵陣のすぐ前まで進みました。攻め合いでは、駒の損得と「次に何が起こるか」の両方を比べます。守りの銀がいなくなったので、角や銀を打ち込まれる場所にも注意してください。',
            commentEn:
              'Gote gave a silver for a knight, a small loss in piece value. In return, the pawn on 3f stands right in front of Sente’s camp. In a race, weigh both the material and what will happen next. Gote’s defensive silver is gone, so also look for squares where Sente could drop a bishop or silver.',
          },
          {
            kind: 'deviation',
            moves: '3b3c 2e2d 2c2d 2h2d P*2c 2d2h',
            notes: {
              0: '△同飛。飛車は前に出ましたが、２四を守る駒がいなくなりました。',
              1: '▲２四歩。先手はこの瞬間を待っていました。守りが消えた筋は、すぐに攻められます。',
              3: '▲同飛。飛車が前に出て、次は２筋から成り込む狙いです。',
              4: '△２三歩打。手に入れた歩を、受けに使うしかありません。',
              5: '▲２八飛。先手は歩を手に持って戻り、好きなときに攻めを再開できます。',
            },
            notesEn: {
              0: '△同飛. The rook steps forward, but nothing guards 2d any more.',
              1: '▲2四歩. Sente was waiting for this. A file that loses its guard gets attacked at once.',
              3: '▲同飛. The rook comes forward and wants to promote on the second file.',
              4: '△2三歩打. Gote has to spend the pawn it won on defense.',
              5: '▲2八飛. Sente goes home with a pawn in hand and can restart the attack whenever it suits.',
            },
            punishNote: '飛車で取り返すと２四を守る駒がいなくなり、▲２四歩とすぐに攻められます。',
            punishNoteEn: 'If the rook recaptures, nothing guards 2d, and ▲2四歩 comes at once.',
            comment:
              '飛車が前に出て強そうに見えますが、角がしていた守りの仕事を誰も引き継いでいません。３三の飛車は、銀と桂の通り道もふさいでいます。取り返す駒は、強さではなく、いなくなった駒の仕事を代われるかで選びます。',
            commentEn:
              'The rook looks strong up front, but nobody took over the bishop’s guarding job. On 3c it also blocks Gote’s silver and knight. Choose the recapture by asking who can do the missing piece’s job, not by which piece is strongest.',
          },
        ],
      },
    ],
  },
}
