(() => {
  const raw = `H|Hydrogen|Hiđro
He|Helium|Heli
Li|Lithium|Liti
Be|Beryllium|Berili
B|Boron|Bo
C|Carbon|Cacbon
N|Nitrogen|Nitơ
O|Oxygen|Oxi
F|Fluorine|Flo
Ne|Neon|Neon
Na|Sodium|Natri
Mg|Magnesium|Magie
Al|Aluminium|Nhôm
Si|Silicon|Silic
P|Phosphorus|Photpho
S|Sulfur|Lưu huỳnh
Cl|Chlorine|Clo
Ar|Argon|Argon
K|Potassium|Kali
Ca|Calcium|Canxi
Sc|Scandium|Scandi
Ti|Titanium|Titan
V|Vanadium|Vanadi
Cr|Chromium|Crom
Mn|Manganese|Mangan
Fe|Iron|Sắt
Co|Cobalt|Coban
Ni|Nickel|Niken
Cu|Copper|Đồng
Zn|Zinc|Kẽm
Ga|Gallium|Gali
Ge|Germanium|Gecmani
As|Arsenic|Asen
Se|Selenium|Selen
Br|Bromine|Brom
Kr|Krypton|Krypton
Rb|Rubidium|
Sr|Strontium|
Y|Yttrium|
Zr|Zirconium|
Nb|Niobium|
Mo|Molybdenum|
Tc|Technetium|
Ru|Ruthenium|
Rh|Rhodium|
Pd|Palladium|
Ag|Silver|Bạc
Cd|Cadmium|
In|Indium|
Sn|Tin|Thiếc
Sb|Antimony|
Te|Tellurium|
I|Iodine|Iốt
Xe|Xenon|Xenon
Cs|Caesium|Xesi
Ba|Barium|Bari
La|Lanthanum|Lantan
Ce|Cerium|
Pr|Praseodymium|
Nd|Neodymium|
Pm|Promethium|
Sm|Samarium|
Eu|Europium|
Gd|Gadolinium|
Tb|Terbium|
Dy|Dysprosium|
Ho|Holmium|
Er|Erbium|
Tm|Thulium|
Yb|Ytterbium|
Lu|Lutetium|
Hf|Hafnium|
Ta|Tantalum|
W|Tungsten|Vonfram
Re|Rhenium|
Os|Osmium|
Ir|Iridium|
Pt|Platinum|Platin
Au|Gold|Vàng
Hg|Mercury|Thủy ngân
Tl|Thallium|
Pb|Lead|Chì
Bi|Bismuth|
Po|Polonium|
At|Astatine|
Rn|Radon|Radon
Fr|Francium|
Ra|Radium|Radi
Ac|Actinium|Actini
Th|Thorium|Thori
Pa|Protactinium|
U|Uranium|Urani
Np|Neptunium|
Pu|Plutonium|Plutoni
Am|Americium|
Cm|Curium|
Bk|Berkelium|
Cf|Californium|
Es|Einsteinium|
Fm|Fermium|
Md|Mendelevium|
No|Nobelium|
Lr|Lawrencium|
Rf|Rutherfordium|
Db|Dubnium|
Sg|Seaborgium|
Bh|Bohrium|
Hs|Hassium|
Mt|Meitnerium|
Ds|Darmstadtium|
Rg|Roentgenium|
Cn|Copernicium|
Nh|Nihonium|
Fl|Flerovium|
Mc|Moscovium|
Lv|Livermorium|
Ts|Tennessine|
Og|Oganesson|`;
  const shortGroups = [1, 2, 13, 14, 15, 16, 17, 18];
  const positions = new Map();
  positions.set(1, { period: 1, row: 1, group: 1, col: 1 });
  positions.set(2, { period: 1, row: 1, group: 18, col: 18 });
  [[2, [3, 10]], [3, [11, 18]]].forEach(([period, [from, to]]) => {
    for (let z = from; z <= to; z++) positions.set(z, { period, row: period, group: shortGroups[z - from], col: shortGroups[z - from] });
  });
  for (let z = 19; z <= 36; z++) positions.set(z, { period: 4, row: 4, group: z - 18, col: z - 18 });
  for (let z = 37; z <= 54; z++) positions.set(z, { period: 5, row: 5, group: z - 36, col: z - 36 });
  for (let z = 55; z <= 57; z++) positions.set(z, { period: 6, row: 6, group: z - 54, col: z - 54 });
  for (let z = 72; z <= 86; z++) positions.set(z, { period: 6, row: 6, group: z - 68, col: z - 68 });
  for (let z = 87; z <= 89; z++) positions.set(z, { period: 7, row: 7, group: z - 86, col: z - 86 });
  for (let z = 104; z <= 118; z++) positions.set(z, { period: 7, row: 7, group: z - 100, col: z - 100 });
  for (let z = 58; z <= 71; z++) positions.set(z, { period: 6, row: 8, group: null, col: z - 54 });
  for (let z = 90; z <= 103; z++) positions.set(z, { period: 7, row: 9, group: null, col: z - 86 });

  const elements = raw.trim().split("\n").map((line, index) => {
    const [symbol, name, viName] = line.trim().split("|");
    const atomicNumber = index + 1;
    const pos = positions.get(atomicNumber);
    let family = "metal";
    if (atomicNumber === 1 || [6, 7, 8, 15, 16, 34].includes(atomicNumber)) family = "nonmetal";
    if ([5, 14, 32, 33, 51, 52].includes(atomicNumber)) family = "metalloid";
    if (atomicNumber > 1 && pos.group === 1) family = "alkali";
    if (pos.group === 2) family = "alkaline";
    if (pos.group >= 3 && pos.group <= 12) family = "transition";
    if (pos.group === 17) family = "halogen";
    if (pos.group === 18) family = "noble";
    if (atomicNumber >= 57 && atomicNumber <= 71) family = "lanthanoid";
    if (atomicNumber >= 89 && atomicNumber <= 103) family = "actinoid";
    return { atomicNumber, symbol, name, viName: viName || "", family, ...pos };
  });
  window.GRADE7.elements = elements;
})();
