// A portrait as rows of tones, from 0 for black to z for white. A dot is the empty background.
const ROWS = [
  '..................................................',
  '..................................................',
  '..................37a9532.........................',
  '...............36fzzzzzspkc5......................',
  '............4drzzzytsrtvyyzyg5....................',
  '..........2gzzzxutvwwxwvvuuuzyf3..................',
  '.........3vzutxyyxyyyyyyyyyyutyh..................',
  '........2tzszzyyyyyyyyyxxxxxxxuz9.................',
  '........izszyyyyyyxyxwxwwzzzzxtzh.................',
  '.......6zuxyyyyyxyxvtsuspopprzyzl.................',
  '.......hztzyxwwttrpmkkifdcbbbemzn.................',
  '......4zxwyvtspnnljhfedb8887668hy2................',
  '......bzszwurnmlkjjhecbb98765557p8................',
  '.....3szwxwvrnllkjjifcbba9875554cg................',
  '.....8ztywwwtollkiiigeccba9865657i................',
  '.....9zuwvwwupllljjigfdcbba975555g3...............',
  '.....9ztvuuttrmlkjjigedbaba976565c6...............',
  '.....6ztussssrnllkjigeda99987666698...............',
  '.....3zussrrrsollkjhgffda9aa9875577...............',
  '......oyrsrqqomlljhhgfhgecccdcdefc7...............',
  '......gzqrqonmllklppppqpmhffiqyztrd...............',
  '......azoqpnmmllovututurrnhioqpmhed1..............',
  '......5zoqpnmllnqnmmmoppomiinprmjfa1..............',
  '......2upppmllklkmpqruurpkcdrqpyrod2..............',
  '......1otopmlkklntspusrqok88nollgd93..............',
  '......fnrqpmlkjlpqpmmnnmlkb4dkmle654..............',
  '.....5vkmpqmlkjjkllmlkhhggc357885333..............',
  '.....7uklnpmlkjhhgfedcbdffc424332234..............',
  '.....5qkqnnmmkjhfdb9999cgec722643224..............',
  '.....1jnrlmmmljhgeb9889fgefd97ab63351.............',
  '......cplkmlllkigfcaaacijpuiipegb6452.............',
  '......8nhnmllkjihgeddefhnonlhd9gga662.............',
  '......3lglmllkjiihgfeghgjkkkf88did882.............',
  '.......9pomllkjjiihggijjjjhge88djfa93.............',
  '........759pkkkjjjiiiklkllmllljmjea93.............',
  '..........3nkkkjkkjiiknrsqoleacgjc9870............',
  '...........hmkkkjjjkiiklkkigea79gca9500...........',
  '...........9ojkkjjjkjjjiihikleabccb9100...........',
  '...........2lklkkjjjjkkjjiggfcabaab60010..........',
  '............bolllkkkkkkkjgec9779aaa20100..........',
  '............4nkllllkllkkjggggdaa9c5011000.........',
  '.............gnlmmmmmllkkkjkljfbe80010000000......',
  '.............9qlnnnnnnmmmmllkjika0010000000000....',
  '.............3omnoonnnnnnnnnntn90020000000000000..',
  '.............asmooooooonnoorxi70121000000000100002',
  '............5wqnopppppppqqtxb5b1211000000000010003',
  '...........1irrpopppqqrstszc5fh2211001000000000002',
  '...........9jnrrqppqqqrsqyj59lb2320011100000000002',
  '..........3dglpurqqqqppqrua6di53310011110000000002',
  '..........6ccjnusrrqqpqpwn68h846111111100000000102',
  '..........4gaclyxrrrqqqswc7be543111111100000011102',
  '.........04dkcfipywqrpttb79bd831111111100000111003',
  '........0458gnd87anxqwra799ee422111111110001111003',
  '.......03468bjpea79lxk869acc5222111111210000111103',
  '......0345789chooicad77889a52222211111110000110103',
  '.....244567889admmib557777422222111121110000110104',
  '...025545677777789a7433555333222222234321000111114',
  '..125554567777666663343444322222223344344001111213',
  '31245555566666666663223343333232222444336201212314',
  '42455545666666665672213443233323223344226600222324',
  '43455445666665556761112433333323222235214750123437',
  '53554445666665556741112333333323211224313594025447',
  '64544455666655566631112333333223222234211259426546',
  '74544566666556665531112333333333223345322236847857',
  '63334555554445444520001122222211111124211122667757',
  '966777777777777777543444555555444444465333335bba8a',
]

export const PORTRAIT_COLUMNS = 50
export const PORTRAIT_ROWS = ROWS.length
export const PORTRAIT_CELLS = PORTRAIT_COLUMNS * PORTRAIT_ROWS

const cells = ROWS.join('')

// Null outside the person.
export const getPortraitTone = (cell: number) => {
  const tone = cells[cell]

  return tone === undefined || tone === '.' ? null : parseInt(tone, 36) / 35
}
