export default {
  id: 'nakabisha-vs-chousoku--gote',
  title: '後手ゴキゲン中飛車：二枚銀への銀対抗',
  titleEn: 'Gote Gokigen Central Rook: A Silver against Two Attacking Silvers',
  myStrategy: 'nakabisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source: 'ゴキゲン中飛車の銀対抗と超速二枚銀の標準的な配置から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation: '後手は飛車５二・歩５五・銀４四・角３三で構える。先手銀４六と６六の双方が５五に利くため、歩を取られたあとの銀と角の取り返しを数える。',
  goalLabel: '５五を守る銀と角道の変化を読む',
  ideas: [
    {
      ja: '相手の桂が一つ上がったら、次に跳ねてあなたの角を追うつもりです。角がどくと、角の守っていた筋を突かれます。追われる前に、角が今どの升を守っているかを確かめておきます。',
      en: 'When their knight comes up one jump, the next jump will chase your bishop, and the file it was guarding gets hit as soon as it leaves. Know which square your bishop is holding before that happens.',
    },
    {
      ja: '銀を中央の守りに運ぶ途中、自分の飛車の前に立つ間は、かえって歩の守りが減ります。そこで止めずにもう一手進めれば、銀と飛車の両方が歩を支えます。',
      en: 'On its way to defend the center, a silver standing in front of your own rook makes the pawn weaker for a moment. Do not stop there: one more step and both silver and rook support it.',
    },
    {
      ja: '取り合いの途中で飛車を取られるとわかっても、そこで読むのをやめません。最後に取り返す角が、守りのない駒二つに当たるなら、渡した分を取り返す手が続きます。',
      en: 'If a line of captures costs you the rook, keep reading. When your bishop makes the last capture and hits two unguarded pieces from there, you have a way to win the material back.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks1r1g2/pppp1pbpp/5sp2/4p2P1/2PS1SP2/PP1PPP2P/1BK1G2R1/LN1G3NL b - 1',
  rootComment:
    '後手のゴキゲン中飛車で５五に歩を伸ばし、中央に拠点を作ります。先手の超速は右銀を急いで４六へ出し、左銀も加えてこの歩を取りに来る作戦です。５五に利く駒を両方の側で数え、銀や角を動かすたびに利きがどう変わるかを確かめてください。',
  rootCommentEn:
    'Gote plays Gokigen Central Rook and pushes a pawn to 5e as a foothold. Sente’s rapid silver plan hurries the right silver to 4f, then adds the left silver to win that pawn. Count the pieces on both sides that control 5e, and recount whenever a silver or bishop moves.',
  line: {
    moves: '2g2f 3c3d 7g7f 5c5d 2f2e 8b5b 3i4h 5d5e 3g3f 2b3c 4h3g 3a4b 3g4f 4b5c 5i6h 5c4d 6h7h 5a6b 7i6h 6b7b 6h7g 7b8b 7g6f 7a7b 4i5h 4a3b',
    notes: {
      5: '△５二飛。角道を開けたまま５四の歩を後ろから支え、中央から動ける構えにします。',
      6: '▲４八銀。３七から４六へ進み、中央を狙う超速の始まりです。',
      7: '△５五歩。角どうしの斜線を自分の歩で止め、中央の拠点を作ります。その代わり、この歩は先手の標的になります。',
      9: '△３三角。２四に利かせて、飛車先の歩交換を防ぎます。５五の歩も斜めに支えています。',
      11: '△４二銀。５三から４四へ出て、中央の守りに加わるための一歩です。',
      12: '▲４六銀。角８八と合わせて、５五の歩を二枚で狙います。',
      13: '△５三銀。４四を目指します。途中の今は自分の銀が飛車の利きを止め、５五を守るのは角だけです。',
      15: '△４四銀。銀が５五を直接守り、５三が空いたので飛車の縦の利きも戻りました。角３三の斜線は銀で止まりますが、守りは二枚になります。',
      21: '△８二玉。争点の中央と２筋から遠い位置まで玉を運びました。',
      22: '▲６六銀。左右の銀が５五に利きます。この銀は角８八の斜線を止めているので、動いた瞬間に角も攻めに加わります。',
      23: '△７二銀。８二の玉の横を固めます。中央で駒を交換する前に、玉の守りを一枚増やしました。',
      25: '△３二金。３三の角と２三の歩を支え、銀と飛車が離れた２筋と３筋を金で守ります。',
    },
    notesEn: {
      5: '△5二飛 backs the pawn on 5d with the diagonal still open, ready to act in the center.',
      6: '▲4八銀 starts the rapid plan: the silver heads through 3g to 4f to pressure the center.',
      7: '△5五歩 blocks the line between the bishops and gains a central foothold. In return, this pawn becomes Sente’s target.',
      9: '△3三角 covers 2d against the rook-pawn exchange and also supports the pawn on 5e along the diagonal.',
      11: '△4二銀 is the first step toward 5c and 4d, where the silver will defend the center.',
      12: '▲4六銀 joins the bishop on 8h, so two pieces now attack the pawn on 5e.',
      13: '△5三銀 is on its way to 4d. For the moment it blocks the rook, leaving only the bishop to guard 5e.',
      15: '△4四銀 guards 5e directly and reopens the rook’s file by leaving 5c. It blocks the bishop on 3c, but the pawn now has two defenders.',
      21: '△8二玉 takes the king far from the center and second file, where the fighting will happen.',
      22: '▲6六銀 aims both silvers at 5e. It also blocks the bishop on 8h, so the bishop joins the attack the moment this silver moves.',
      23: '△7二銀 closes the side of the king on 8b, adding a defender before pieces are exchanged in the center.',
      25: '△3二金 supports the bishop on 3c and the pawn on 2c, guarding the side that the silver and rook have left.',
    },
    asks: {
      5: '角道を開けたまま中央で戦います。５四の歩を攻めの足場にする手はどれですか？',
      7: '先手の銀はまだ中央に届いていません。今のうちに角どうしの斜線を止め、中央に拠点を作る手はどれですか？',
      9: '先手の２五の歩は、次に２筋の交換を狙っています。中央の歩も支えながら受けるにはどうしますか？',
      15: '５五の歩は銀と角に狙われ、飛車の利きは自分の駒で止まっています。守りの枚数を増やす手はどれですか？',
      23: '中央で駒がぶつかりそうですが、玉の横がまだ空いています。戦いの前に守りを一枚寄せる手はどれですか？',
      25: '先手は桂を跳ねて角を攻める余地があります。２筋の守りも兼ねて、角を支える手はどれですか？',
    },
    asksEn: {
      5: 'You want to fight in the center with your bishop diagonal open. Which move turns the pawn on 5d into a base for that?',
      7: 'Sente’s silver has not reached the center yet. Which move uses that time to block the line between the bishops and claim space?',
      9: 'Sente’s pawn on 2e is ready to force an exchange on the second file. How do you stop it while also supporting your central pawn?',
      15: 'A silver and a bishop attack your pawn on 5e, and your own piece blocks your rook. Which move raises the number of defenders?',
      23: 'Pieces are about to clash in the center, but the space beside your king is still open. Which move adds a defender before the fight?',
      25: 'Sente may bring a knight forward to attack your bishop. Which move supports the bishop and helps the second file as well?',
    },
    comment:
      '後手銀４四は５五を守りますが、先手にも銀二枚と角８八があります。中央で交換すると角道が開くため、銀で取り返せることだけを見て守りが完成したとは考えません。',
    commentEn:
      'Gote’s silver on 4d guards 5e, but Sente has two silvers and the bishop on 8h. Central exchanges can open that bishop’s diagonal. A legal silver recapture alone does not settle the whole defense.',
    branches: [
      {
        kind: 'alt',
        moves: '2i3g 6c6d 3g4e 3c2b',
        notes: {
          0: '▲３七桂。次に４五へ跳ね、３三の角を攻める準備です。',
          1: '△６四歩。玉側を進めた例で、桂の跳躍は止めていません。',
          2: '▲４五桂。角３三に当て、５三にも利きます。４六の銀がこの桂を守っています。',
          3: '△２二角。桂の当たりは避けましたが、２四に利かなくなりました。先手は２筋の歩交換を狙えます。',
        },
        notesEn: {
          0: '▲3七桂 prepares a jump to 4e against the bishop on 3c.',
          1: '△6四歩 develops the king’s side in this example and does nothing to stop the knight.',
          2: '▲4五桂 attacks the bishop on 3c and also covers 5c. The silver on 4f protects the knight.',
          3: '△2二角 avoids the knight but no longer covers 2d, so Sente can aim for the second-file exchange.',
        },
        comment: '後手は角への当たりに対応しましたが、２筋と中央の二つの接触が残っています。次の枝で違う筋の歩交換を比較します。',
        commentEn:
          'Gote has answered the attack on the bishop, while pawn contact remains possible on both the second and central files. Compare the two continuations.',
        branches: [
          {
            kind: 'alt',
            moves: '2e2d 2c2d 2h2d',
            notes: {
              0: '▲２四歩。桂で角を動かし、２四の守りが消えたところを突きます。',
              2: '▲２四同飛。飛車が角２二と歩３四に当たります。角は金３二が守っているので、次は３四の歩への対応が必要です。',
            },
            notesEn: {
              0: '▲2四歩 strikes the square the bishop stopped guarding when the knight drove it back.',
              2: '▲2四同飛 attacks the bishop on 2b and the pawn on 3d. The gold on 3b protects the bishop, so the pawn on 3d is what needs an answer.',
            },
            comment: '桂４五による角への当たりから、角の移動と２筋の歩交換につながりました。後手番なので、ここから飛車への対応を考える局面です。',
            commentEn:
              'The knight attack led to a bishop retreat and a second-file pawn exchange. Gote moves next and must consider how to meet the advanced rook.',
          },
          {
            kind: 'alt',
            moves: '5g5f 5e5f',
            notes: {
              0: '▲５六歩。二枚の銀が利く５五へ、歩も加えて圧力をかけます。',
              1: '△５六同歩。取られる前に歩を取り、飛車５二の縦の利きで支えています。',
            },
            notesEn: {
              0: '▲5六歩 adds a pawn to the pressure that both silvers already put on 5e.',
              1: '△5六同歩 captures before being captured, and the rook on 5b supports the pawn down the file.',
            },
            comment: '後手は歩を一枚持ちました。５六の歩は銀６六と４六の間にあります。２筋を交換した枝とは、中央の歩の位置も持ち駒も異なります。',
            commentEn:
              'Gote gains a pawn in hand. The pawn on 5f stands between Sente’s silvers on 6f and 4f. Both the central pawn location and the hands differ from the second-file exchange.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '6f5e 4d5e 4f5e',
        notes: {
          0: '▲５五銀。歩を取って４四の銀にも当てます。６六が空き、角８八も５五に利くようになりました。',
          1: '△５五同銀。銀を取り返し、４六の銀に当てます。４四が空いたので、角３三の斜線も５五まで通ります。',
          2: '▲５五同銀。もう一枚の銀で取り返しました。この銀は角８八が守っています。',
        },
        notesEn: {
          0: '▲5五銀 takes the pawn and attacks the silver on 4d. Leaving 6f also lets the bishop on 8h control 5e.',
          1: '△5五同銀 recaptures and attacks the silver on 4f. Leaving 4d also lets the bishop on 3c reach 5e.',
          2: '▲5五同銀 recaptures with the other silver, which the bishop on 8h protects.',
        },
        asks: {
          1: '中央の歩を銀で取られました。取り返しながら、先手のもう一枚の銀にも当てるにはどの駒を使いますか？',
        },
        asksEn: {
          1: 'A silver has taken your central pawn. Which recapture also attacks Sente’s other silver?',
        },
        comment:
          '先手銀５五は角８八に守られています。双方は銀を一枚ずつ持ち、先手は歩も一枚持ちます。交換の途中の一手だけで駒得や優劣を決めないことが要点です。',
        commentEn:
          'Sente’s silver on 5e is protected by the bishop on 8h. Both sides hold one silver, and Sente also holds a pawn. Count beyond a single capture before judging material or the position.',
        branches: [
          {
            kind: 'alt',
            moves: '5b5e 8h5e 3c5e',
            notes: {
              0: '△５五同飛。飛車を渡しますが、角３三の取り返しを見込んだ交換です。',
              1: '▲５五同角。飛車を取った角が、後手の角の利きに入りました。',
              2: '△５五同角。角を取り返し、２八の飛車と９九の香を同時に狙います。どちらも守られていないので、先手は一手では両方を守りにくい形です。',
            },
            notesEn: {
              0: '△5五同飛 gives up the rook, counting on the bishop on 3c to recapture.',
              1: '▲5五同角 takes the rook, but the bishop now stands on Gote’s bishop line.',
              2: '△5五同角 regains a bishop and attacks the rook on 2h and the lance on 9i together. Neither is protected.',
            },
            asks: {
              2: '飛車は取られましたが、斜めの道が通っています。取り返した駒が次に何を狙えるかも確かめてください。',
            },
            asksEn: {
              2: 'You lost the rook, but a diagonal is open. Recapture, and check what the capturing piece will attack next.',
            },
            comment:
              '後手の角は５五に残り、飛車２八と香９九の両方に当たっています。先手は飛車・銀・歩、後手は角と銀二枚を持ちます。飛車を取られた局面で止めず、取り返しと次の狙いまで数える交換です。',
            commentEn:
              'Gote’s bishop stays on 5e, attacking both the rook on 2h and the lance on 9i. Sente holds a rook, silver and pawn; Gote holds a bishop and two silvers. Do not stop counting when the rook is taken: include the recapture and what it threatens next.',
          },
        ],
      },
    ],
  },
}
