// Kerala PSC Tradesman CHM (Cat. No. 884/2025)
// Statement-Pattern Model Exam Paper - 1 (Workshop Instructor / Demonstrator 028/2024 Pattern)
// Covers all 10 Syllabus Modules proportionally (100 Marks: M1=12, M2=8, M3-M10=10 each)
// Grounded in Google Sheet Module Questions with English & Malayalam Explanations

const PSC_STATEMENT_MODEL_INFO = {
  code: "MODEL-01",
  post: "Statement-Pattern Model Exam (028/2024 Pattern)",
  totalQuestions: 100,
  maxMarks: 100
};

const PSC_STATEMENT_MODEL_QUESTIONS = [
  // =========================================================================
  // MODULE 1: BASIC ELECTRONICS (12 Marks -> Q1 to Q12)
  // =========================================================================
  {
    id: "STMT_M1_001",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "1. Which of the following statement(s) is/are correct regarding Kirchhoff's Laws?\n(i) Kirchhoff's Current Law (KCL) states that the algebraic sum of currents entering and leaving a node is zero\n(ii) KCL is based on the Law of Conservation of Charge\n(iii) Kirchhoff's Voltage Law (KVL) is based on the Law of Conservation of Energy\n(iv) KVL states that the sum of voltages around an open loop is always infinity",
    option_a: "Only (i) and (ii)",
    option_b: "Only (i), (ii) and (iii)",
    option_c: "Only (ii), (iii) and (iv)",
    option_d: "All of the above",
    correct_answer: "B",
    explanation: "KCL (Conservation of Charge) states algebraic sum of currents at a node is zero. KVL (Conservation of Energy) applies to a closed loop, where algebraic sum of voltages is zero.\n\n[മലയാളം]: KCL ചാർജ് സംരക്ഷണ നിയമത്തെയും KVL ഊർജ്ജ സംരക്ഷണ നിയമത്തെയും അടിസ്ഥാനമാക്കിയുള്ളതാണ്. KVL ഒരു ക്ലോസ്ഡ് ലൂപ്പിലാണ് ബാധകമാകുന്നത്.",
    subtopic: "Module 1: Kirchhoff's Laws"
  },
  {
    id: "STMT_M1_002",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "2. A carbon film resistor has color bands: Yellow, Violet, Orange, and Gold. What is its resistance value and tolerance?",
    option_a: "4.7 kΩ ± 5%",
    option_b: "47 kΩ ± 5%",
    option_c: "470 kΩ ± 10%",
    option_d: "47 kΩ ± 10%",
    correct_answer: "B",
    explanation: "Yellow = 4, Violet = 7, Orange multiplier = 10^3 (1,000), Gold = ±5%. Thus 47 × 1,000 Ω = 47 kΩ ± 5%.\n\n[മലയാളം]: Yellow (4), Violet (7), Orange (10³), Gold (±5%) = 47 kΩ ± 5%.",
    subtopic: "Module 1: Resistors & Color Coding"
  },
  {
    id: "STMT_M1_003",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "3. Consider the following statements about series and parallel combinations:\nStatement I: Two 10 µF capacitors connected in parallel yield a total capacitance of 20 µF.\nStatement II: Two resistors of 6 Ω and 3 Ω connected in parallel yield an equivalent resistance of 2 Ω.\nWhich of the above statements is/are correct?",
    option_a: "Only Statement I",
    option_b: "Only Statement II",
    option_c: "Both Statement I and Statement II",
    option_d: "Neither Statement I nor Statement II",
    correct_answer: "C",
    explanation: "Capacitors in parallel add directly (10 + 10 = 20 µF). Resistors in parallel: (6 × 3) / (6 + 3) = 18 / 9 = 2 Ω.\n\n[മലയാളം]: കപ്പാസിറ്ററുകൾ പാരലൽ ആയാൽ തുക (10+10 = 20 µF) കിട്ടും. 6 Ω, 3 Ω റെസിസ്റ്ററുകൾ പാരലൽ ആയാൽ (6×3)/(6+3) = 2 Ω ലഭിക്കും.",
    subtopic: "Module 1: Series & Parallel Circuits"
  },
  {
    id: "STMT_M1_004",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "4. A step-down transformer has 1000 turns on its primary winding and 100 turns on its secondary winding. If 230 V AC is applied to the primary, what is the secondary output voltage?",
    option_a: "2300 V",
    option_b: "23 V",
    option_c: "2.3 V",
    option_d: "115 V",
    correct_answer: "B",
    explanation: "Vs / Vp = Ns / Np => Vs = 230 × (100 / 1000) = 23 V.\n\n[മലയാളം]: Vs = Vp × (Ns / Np) = 230 × (100 / 1000) = 23 V.",
    subtopic: "Module 1: Inductors & Transformers"
  },
  {
    id: "STMT_M1_005",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "5. Which of the following statement is WRONG regarding semiconductors and PN junction diodes?",
    option_a: "Pentavalent impurities like Phosphorus or Arsenic produce N-type semiconductors",
    option_b: "Trivalent impurities like Boron or Indium produce P-type semiconductors",
    option_c: "The typical barrier potential of a Silicon (Si) PN junction diode is approximately 0.7 V",
    option_d: "A Zener diode is always connected in forward bias when used as a voltage regulator",
    correct_answer: "D",
    explanation: "A Zener diode is always connected in Reverse Bias when operating in the breakdown region as a voltage regulator.\n\n[മലയാളം]: വോൾട്ടേജ് റെഗുലേറ്ററായി ഉപയോഗിക്കുമ്പോൾ സെനർ ഡയോഡ് എപ്പോഴും റിവേഴ്സ് ബയസിലാണ് (Reverse Bias) ഘടിപ്പിക്കുന്നത്.",
    subtopic: "Module 1: Semiconductors & Diodes"
  },
  {
    id: "STMT_M1_006",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "6. Match the following power semiconductor devices with their characteristics:\n(a) SCR — (i) Bidirectional switch without a gate terminal\n(b) DIAC — (ii) Unidirectional 4-layer, 3-junction, 3-terminal device\n(c) TRIAC — (iii) Bidirectional 3-terminal switch with a gate\n(d) MOSFET — (iv) Very high input impedance due to insulated SiO2 gate",
    option_a: "(a)-(ii), (b)-(i), (c)-(iii), (d)-(iv)",
    option_b: "(a)-(i), (b)-(ii), (c)-(iii), (d)-(iv)",
    option_c: "(a)-(ii), (b)-(iii), (c)-(i), (d)-(iv)",
    option_d: "(a)-(iii), (b)-(i), (c)-(ii), (d)-(iv)",
    correct_answer: "A",
    explanation: "SCR is a 4-layer, 3-junction unidirectional device (ii); DIAC has no gate (i); TRIAC is a bidirectional gated switch (iii); MOSFET has an insulated SiO2 gate giving very high input impedance (iv).\n\n[മലയാളം]: SCR -> (ii), DIAC -> (i), TRIAC -> (iii), MOSFET -> (iv).",
    subtopic: "Module 1: Power Semiconductor Devices"
  },
  {
    id: "STMT_M1_007",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "7. Which of the following statements is/are correct regarding an SCR (Silicon Controlled Rectifier)?\n(i) Latching current is the minimum anode current required to turn ON the SCR after gate signal removal\n(ii) Holding current is the minimum anode current required to keep the SCR in the conducting state\n(iii) Latching current is always less than Holding current\n(iv) SCR has three terminals: Anode, Cathode, and Gate",
    option_a: "Only (i) and (iv)",
    option_b: "Only (i), (ii) and (iv)",
    option_c: "Only (ii) and (iii)",
    option_d: "All (i), (ii), (iii) and (iv)",
    correct_answer: "B",
    explanation: "Latching current is always greater than Holding current (typically 2–3 times higher), so statement (iii) is wrong. Statements (i), (ii), and (iv) are correct.\n\n[മലയാളം]: SCR-ൽ Latching current എപ്പോഴും Holding current-നേക്കാൾ കൂടുതലായിരിക്കും. അതിനാൽ (i), (ii), (iv) എന്നിവയാണ് ശരി.",
    subtopic: "Module 1: SCR Latching & Holding Current"
  },
  {
    id: "STMT_M1_008",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "8. When a Bipolar Junction Transistor (BJT) is used as an electronic ON/OFF switch, between which two regions does it operate?",
    option_a: "Active and Breakdown regions",
    option_b: "Cut-off and Saturation regions",
    option_c: "Active and Saturation regions",
    option_d: "Cut-off and Active regions",
    correct_answer: "B",
    explanation: "As a digital switch, a BJT operates in Cut-off (OFF) and Saturation (ON) regions.\n\n[മലയാളം]: ഒരു സ്വിച്ചായി പ്രവർത്തിക്കുമ്പോൾ BJT കട്ട്-ഓഫ് (OFF), സാച്ചുറേഷൻ (ON) മേഖലകളിലാണ് പ്രവർത്തിക്കുന്നത്.",
    subtopic: "Module 1: Transistors & BJT"
  },
  {
    id: "STMT_M1_009",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "9. Consider the following statements about 3-pin IC Voltage Regulators:\n(i) 7805 provides a fixed +5 V regulated DC output\n(ii) 7912 provides a fixed -12 V regulated DC output\n(iii) LM317 provides an adjustable positive DC output\n(iv) 78XX series regulators are used for negative output voltages\nWhich of the above statements are correct?",
    option_a: "Only (i) and (ii)",
    option_b: "Only (i), (ii) and (iii)",
    option_c: "Only (ii) and (iv)",
    option_d: "All of the above",
    correct_answer: "B",
    explanation: "78XX series provide fixed positive voltages (+5V for 7805), 79XX series provide fixed negative voltages (-12V for 7912), and LM317 is an adjustable positive regulator.\n\n[മലയാളം]: 78XX പോസിറ്റീവ് വോൾട്ടേജും 79XX നെഗറ്റീവ് വോൾട്ടേജും നൽകുന്നു. LM317 അഡ്ജസ്റ്റബിൾ പോസിറ്റീവ് റെഗുലേറ്ററാണ്.",
    subtopic: "Module 1: 3-Pin IC Voltage Regulators"
  },
  {
    id: "STMT_M1_010",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "10. Which pair of logic gates are known as 'Universal Logic Gates' because any Boolean function can be implemented using them alone?",
    option_a: "AND and OR",
    option_b: "XOR and XNOR",
    option_c: "NAND and NOR",
    option_d: "NOT and AND",
    correct_answer: "C",
    explanation: "NAND and NOR gates are Universal Logic Gates.\n\n[മലയാളം]: NAND, NOR ഗേറ്റുകളാണ് യൂണിവേഴ്സൽ ലോജിക് ഗേറ്റുകൾ എന്നറിയപ്പെടുന്നത്.",
    subtopic: "Module 1: Digital Electronics & Logic Gates"
  },
  {
    id: "STMT_M1_011",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "11. Two capacitors of 4 µF each are connected in series. What is the total equivalent capacitance?",
    option_a: "8 µF",
    option_b: "4 µF",
    option_c: "2 µF",
    option_d: "1 µF",
    correct_answer: "C",
    explanation: "For equal capacitors in series: C_total = C / n = 4 / 2 = 2 µF.\n\n[മലയാളം]: 4 µF-ന്റെ രണ്ട് കപ്പാസിറ്ററുകൾ സീരീസിൽ ഘടിപ്പിച്ചാൽ ആകെ കപ്പാസിറ്റൻസ് = 4 / 2 = 2 µF.",
    subtopic: "Module 1: Capacitors Series & Parallel"
  },
  {
    id: "STMT_M1_012",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "12. Which of the following statement is correct regarding an XOR (Exclusive-OR) gate?",
    option_a: "It produces HIGH (1) output only when both inputs are HIGH (1)",
    option_b: "It produces HIGH (1) output only when its two inputs are different (one HIGH, one LOW)",
    option_c: "It produces HIGH (1) output when both inputs are identical",
    option_d: "It is an inverted AND gate",
    correct_answer: "B",
    explanation: "An XOR gate outputs HIGH (1) when its inputs differ (0,1 or 1,0) and LOW (0) when inputs are identical.\n\n[മലയാളം]: രണ്ട് ഇൻപുട്ടുകളും വ്യത്യസ്തമായിരിക്കുമ്പോൾ മാത്രം HIGH (1) ഔട്ട്പുട്ട് നൽകുന്ന ഗേറ്റാണ് XOR ഗേറ്റ്.",
    subtopic: "Module 1: Digital Electronics"
  },

  // =========================================================================
  // MODULE 2: COMPUTER FUNDAMENTALS (8 Marks -> Q13 to Q20)
  // =========================================================================
  {
    id: "STMT_M2_013",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "13. Match the computer generations with their core switching/computing components:\n(a) First Generation — (i) Transistors\n(b) Second Generation — (ii) Vacuum Tubes\n(c) Third Generation — (iii) Microprocessors (VLSI)\n(d) Fourth Generation — (iv) Integrated Circuits (ICs)",
    option_a: "(a)-(ii), (b)-(i), (c)-(iv), (d)-(iii)",
    option_b: "(a)-(i), (b)-(ii), (c)-(iv), (d)-(iii)",
    option_c: "(a)-(ii), (b)-(iv), (c)-(i), (d)-(iii)",
    option_d: "(a)-(iv), (b)-(i), (c)-(ii), (d)-(iii)",
    correct_answer: "A",
    explanation: "1st Gen: Vacuum Tubes, 2nd Gen: Transistors, 3rd Gen: ICs, 4th Gen: Microprocessors (VLSI).\n\n[മലയാളം]: ഒന്നാം തലമുറ: വാക്വം ട്യൂബ്, രണ്ടാം തലമുറ: ട്രാൻസിസ്റ്റർ, മൂന്നാം തലമുറ: IC, നാലാം തലമുറ: മൈക്രോപ്രോസസർ.",
    subtopic: "Module 2: Generations of Computers"
  },
  {
    id: "STMT_M2_014",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "14. What is the correct sequential order of operations performed during a standard CPU Instruction Cycle?",
    option_a: "Decode -> Fetch -> Execute -> Store",
    option_b: "Fetch -> Decode -> Execute -> Store",
    option_c: "Fetch -> Execute -> Decode -> Store",
    option_d: "Execute -> Fetch -> Decode -> Store",
    correct_answer: "B",
    explanation: "The CPU fetches the instruction from memory, decodes it in the Control Unit, executes it in the ALU, and stores the result.\n\n[മലയാളം]: CPU ഇൻസ്ട്രക്ഷൻ സൈക്കിളിന്റെ ശരിയായ ക്രമം: Fetch -> Decode -> Execute -> Store.",
    subtopic: "Module 2: Instruction Cycle"
  },
  {
    id: "STMT_M2_015",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "15. Which of the following statement(s) is/are correct about Motherboard Architecture?\n(i) Standard ATX motherboard dimensions are 12 × 9.6 inches (305 × 244 mm) with a 24-pin main power connector\n(ii) PCIe x16 provides the highest expansion slot bandwidth for graphics cards\n(iii) In classical chipset architecture, the Southbridge managed high-speed CPU-to-RAM and AGP/PCIe graphics communication\n(iv) PCIe is a high-speed serial point-to-point bus architecture",
    option_a: "Only (i) and (ii)",
    option_b: "Only (i), (ii) and (iv)",
    option_c: "Only (ii), (iii) and (iv)",
    option_d: "All of the above",
    correct_answer: "B",
    explanation: "The Northbridge (not Southbridge) handled high-speed CPU, RAM, and graphics communication; the Southbridge handled slower I/O (USB, SATA, BIOS). Thus (i), (ii), and (iv) are correct.\n\n[മലയാളം]: നോർത്ത്ബ്രിഡ്ജാണ് CPU, RAM, ഗ്രാഫിക്സ് എന്നിവ നിയന്ത്രിച്ചിരുന്നത്; സൗത്ത്ബ്രിഡ്ജല്ല. അതിനാൽ (i), (ii), (iv) ശരിയാണ്.",
    subtopic: "Module 2: Motherboard & Chipsets"
  },
  {
    id: "STMT_M2_016",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "16. Consider Statement I and Statement II regarding CPU Sockets:\nStatement I: In LGA (Land Grid Array), the pins are located on the motherboard socket and flat gold pads are on the bottom of the CPU.\nStatement II: In PGA (Pin Grid Array), the pins are located on the bottom of the CPU itself.\nWhich of the above is correct?",
    option_a: "Only Statement I",
    option_b: "Only Statement II",
    option_c: "Both Statement I and Statement II",
    option_d: "Neither Statement I nor Statement II",
    correct_answer: "C",
    explanation: "LGA places fragile pins in the motherboard socket (e.g., Intel, AMD AM5), while PGA places pins on the CPU underside (e.g., AMD AM4).\n\n[മലയാളം]: LGA-യിൽ പിന്നുകൾ മദർബോർഡ് സോക്കറ്റിലും, PGA-യിൽ പിന്നുകൾ പ്രോസസറിന്റെ അടിയിലുമാണ് ഉണ്ടാകുക.",
    subtopic: "Module 2: Processor Sockets"
  },
  {
    id: "STMT_M2_017",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "17. Arrange the following data storage units in strictly ascending order (smallest to largest):",
    option_a: "Bit < Nibble < Byte < Kilobyte < Megabyte",
    option_b: "Bit < Byte < Nibble < Kilobyte < Megabyte",
    option_c: "Nibble < Bit < Byte < Kilobyte < Megabyte",
    option_d: "Bit < Nibble < Kilobyte < Byte < Megabyte",
    correct_answer: "A",
    explanation: "1 Bit < 1 Nibble (4 bits) < 1 Byte (8 bits) < 1 KB < 1 MB.\n\n[മലയാളം]: 1 Bit < 1 Nibble (4 ബിറ്റ്) < 1 Byte (8 ബിറ്റ്) < KB < MB.",
    subtopic: "Module 2: Memory Units & Hierarchy"
  },
  {
    id: "STMT_M2_018",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "18. Why does Dynamic RAM (DRAM) require periodic electrical refreshing circuits?",
    option_a: "Because it stores data in magnetic platters that demagnetize",
    option_b: "Because it stores each bit in tiny capacitors that leak electrical charge over milliseconds",
    option_c: "Because it uses 6-transistor flip-flops that overheat",
    option_d: "Because it is a non-volatile ROM chip",
    correct_answer: "B",
    explanation: "DRAM uses 1 transistor + 1 capacitor per bit; capacitors discharge quickly and must be refreshed thousands of times per second.\n\n[മലയാളം]: DRAM കപ്പാസിറ്ററുകളിലാണ് ചാർജ് സൂക്ഷിക്കുന്നത്; ചാർജ് ചോർന്നുപോകാതിരിക്കാൻ ഇടയ്ക്കിടെ റീഫ്രഷ് ആവശ്യമാണ്.",
    subtopic: "Module 2: Primary Memory & Cache"
  },
  {
    id: "STMT_M2_019",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "19. Which of the following statement is WRONG regarding Computer Memory Hierarchy?",
    option_a: "CPU Registers are faster than L1 Cache memory",
    option_b: "SRAM is faster and more expensive than DRAM, and is used for CPU Cache",
    option_c: "L1 Cache is larger in capacity than L3 Cache",
    option_d: "Secondary storage like HDD/SSD is non-volatile and slower than RAM",
    correct_answer: "C",
    explanation: "L1 Cache is the smallest and fastest cache level; L3 Cache is the largest (and shared among cores).\n\n[മലയാളം]: L1 കാഷ് ആണ് ഏറ്റവും ചെറുതും വേഗതയേറിയതും; L3 കാഷിനാണ് ഏറ്റവും കൂടുതൽ കപ്പാസിറ്റി ഉള്ളത്.",
    subtopic: "Module 2: Memory Hierarchy"
  },
  {
    id: "STMT_M2_020",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "20. Which motherboard expansion bus replaced legacy parallel PCI and AGP slots with high-speed serial point-to-point lanes?",
    option_a: "ISA",
    option_b: "PCI Express (PCIe)",
    option_c: "EISA",
    option_d: "PS/2",
    correct_answer: "B",
    explanation: "PCI Express (PCIe) uses serial point-to-point lanes (x1, x4, x8, x16) replacing parallel PCI and AGP.\n\n[മലയാളം]: സീരിയൽ പോയിന്റ്-ടു-പോയിന്റ് ലെയിനുകൾ ഉപയോഗിക്കുന്ന PCI Express (PCIe) ആണ് പഴയ PCI/AGP സ്ലോട്ടുകൾക്ക് പകരമായി വന്നത്.",
    subtopic: "Module 2: Expansion Slots"
  },

  // =========================================================================
  // MODULE 3: ADVANCED HARDWARE & STORAGE (10 Marks -> Q21 to Q30)
  // =========================================================================
  {
    id: "STMT_M3_021",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "21. Which of the following statement(s) is/are correct about CPU Technologies?\n(i) Pipelining allows overlapping of Fetch, Decode, and Execute stages for multiple instructions\n(ii) Hyper-Threading (SMT) allows a single physical core to appear as two logical processors to the OS\n(iii) Thermal paste increases air gaps between the CPU IHS and heatsink\n(iv) Overclocking is achieved by safely increasing the CPU multiplier or base clock in BIOS/UEFI",
    option_a: "Only (i) and (ii)",
    option_b: "Only (i), (ii) and (iv)",
    option_c: "Only (ii) and (iii)",
    option_d: "All of the above",
    correct_answer: "B",
    explanation: "Thermal paste fills microscopic air gaps (eliminating them, not increasing them) to improve heat transfer. Statements (i), (ii), and (iv) are correct.\n\n[മലയാളം]: തെർമൽ പേസ്റ്റ് CPU-വും ഹീറ്റ്സിങ്കും തമ്മിലുള്ള ചെറിയ വായു വിടവുകൾ നികത്തി താപം വേഗത്തിൽ പുറന്തള്ളാൻ സഹായിക്കുന്നു. അതിനാൽ (i), (ii), (iv) ശരിയാണ്.",
    subtopic: "Module 3: CPU Architecture & Cooling"
  },
  {
    id: "STMT_M3_022",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "22. In Hard Disk Drive (HDD) geometry, what is the term for the collection of identical track numbers aligned vertically across all platters?",
    option_a: "Sector",
    option_b: "Cluster",
    option_c: "Cylinder",
    option_d: "Partition",
    correct_answer: "C",
    explanation: "A Cylinder is the set of all tracks with the same radius stacked vertically across multiple platters.\n\n[മലയാളം]: എല്ലാ പ്ലാറ്ററുകളിലും ഒരേ സ്ഥാനത്തുള്ള ട്രാക്കുകളുടെ കൂട്ടത്തെയാണ് സിലിണ്ടർ (Cylinder) എന്ന് പറയുന്നത്.",
    subtopic: "Module 3: Magnetic Storage & HDD"
  },
  {
    id: "STMT_M3_023",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "23. Consider Statement I and Statement II regarding SSDs and Storage Interfaces:\nStatement I: The TRIM command informs an SSD controller which data blocks are no longer in use so they can be wiped internally.\nStatement II: SATA Revision 3.0 has a maximum theoretical throughput of 6 Gbps.\nWhich of the above is correct?",
    option_a: "Only Statement I",
    option_b: "Only Statement II",
    option_c: "Both Statement I and Statement II",
    option_d: "Neither Statement I nor Statement II",
    correct_answer: "C",
    explanation: "Both statements are true: TRIM maintains SSD write performance, and SATA 3.0 operates at 6 Gbps (~600 MB/s).\n\n[മലയാളം]: SSD-കളിൽ ഉപയോഗശൂന്യമായ ബ്ലോക്കുകൾ ഒഴിവാക്കാൻ TRIM കമാൻഡ് ഉപയോഗിക്കുന്നു; SATA 3.0-യുടെ പരമാവധി വേഗത 6 Gbps ആണ്.",
    subtopic: "Module 3: SSD & SATA 3.0"
  },
  {
    id: "STMT_M3_024",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "24. Which S.M.A.R.T. diagnostic attribute in a hard drive monitors damaged sectors that have been remapped to spare sectors?",
    option_a: "Power-On Hours",
    option_b: "Reallocated Sectors Count",
    option_c: "Spin Retry Count",
    option_d: "Temperature",
    correct_answer: "B",
    explanation: "Reallocated Sectors Count tracks bad sectors moved to the spare area; a rising value warns of imminent drive failure.\n\n[മലയാളം]: കേടായ സെക്ടറുകൾക്ക് പകരം സ്പെയർ സെക്ടറുകൾ ഉപയോഗിക്കുന്നത് കാണിക്കുന്ന S.M.A.R.T. വിവരമാണ് Reallocated Sectors Count.",
    subtopic: "Module 3: HDD Diagnostics (S.M.A.R.T.)"
  },
  {
    id: "STMT_M3_025",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "25. Match the following RAID levels with their exact characteristics:\n(a) RAID 0 — (i) Striping with single distributed parity (min 3 disks)\n(b) RAID 1 — (ii) Striping only, no fault tolerance (min 2 disks)\n(c) RAID 5 — (iii) Mirroring + Striping, nested RAID (min 4 disks)\n(d) RAID 10 — (iv) Disk Mirroring, 100% redundancy (min 2 disks)",
    option_a: "(a)-(ii), (b)-(iv), (c)-(i), (d)-(iii)",
    option_b: "(a)-(iv), (b)-(ii), (c)-(i), (d)-(iii)",
    option_c: "(a)-(ii), (b)-(i), (c)-(iv), (d)-(iii)",
    option_d: "(a)-(i), (b)-(iv), (c)-(ii), (d)-(iii)",
    correct_answer: "A",
    explanation: "RAID 0 = Striping (ii); RAID 1 = Mirroring (iv); RAID 5 = Striping with distributed parity, min 3 disks (i); RAID 10 = Mirror + Stripe, min 4 disks (iii).\n\n[മലയാളം]: RAID 0 -> Striping, RAID 1 -> Mirroring, RAID 5 -> Distributed Parity (3 ഡിസ്ക്), RAID 10 -> Mirror+Stripe (4 ഡിസ്ക്).",
    subtopic: "Module 3: RAID Concepts & Levels"
  },
  {
    id: "STMT_M3_026",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "26. Which storage protocol is specifically designed for high-speed SSDs connected directly via the PCIe bus rather than legacy SATA AHCI?",
    option_a: "IDE / PATA",
    option_b: "NVMe (Non-Volatile Memory Express)",
    option_c: "SCSI",
    option_d: "eSATA",
    correct_answer: "B",
    explanation: "NVMe connects directly over PCIe lanes, providing dramatically lower latency and higher IOPS than SATA/AHCI.\n\n[മലയാളം]: PCIe ബസ് വഴി നേരിട്ട് പ്രവർത്തിക്കുന്ന അതിവേഗ SSD പ്രോട്ടോക്കോളാണ് NVMe.",
    subtopic: "Module 3: NVMe Storage"
  },
  {
    id: "STMT_M3_027",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "27. Which of the following statement is WRONG regarding Network Attached Storage (NAS)?",
    option_a: "NAS stands for Network Attached Storage",
    option_b: "NAS provides dedicated file-level shared storage over a LAN",
    option_c: "NAS devices commonly support protocols like SMB/CIFS and NFS",
    option_d: "NAS requires a direct USB-only connection to a single PC and cannot be accessed over a network",
    correct_answer: "D",
    explanation: "NAS connects to the network (Ethernet/LAN) so multiple clients can share files simultaneously.\n\n[മലയാളം]: NAS ഒരു നെറ്റ്‌വർക്ക് വഴി (LAN) ഒന്നിലധികം കമ്പ്യൂട്ടറുകൾക്ക് ഫയലുകൾ പങ്കുവെക്കാൻ ഉപയോഗിക്കുന്ന സ്റ്റോറേജാണ്.",
    subtopic: "Module 3: Network Attached Storage (NAS)"
  },
  {
    id: "STMT_M3_028",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "28. What is the primary role of thermal paste applied between the CPU Integrated Heat Spreader (IHS) and the CPU cooler?",
    option_a: "To glue the CPU permanently to the motherboard",
    option_b: "To eliminate microscopic air gaps and improve thermal conductivity",
    option_c: "To insulate the CPU from electrical grounding",
    option_d: "To increase CPU clock speed automatically",
    correct_answer: "B",
    explanation: "Thermal compound fills microscopic air pockets (air is a poor conductor) so heat transfers efficiently to the heatsink.\n\n[മലയാളം]: CPU-വിനും ഹീറ്റ്സിങ്കിനും ഇടയിലുള്ള സൂക്ഷ്മ വിടവുകൾ നികത്തി താപം വേഗത്തിൽ കൈമാറാനാണ് തെർമൽ പേസ്റ്റ് ഉപയോഗിക്കുന്നത്.",
    subtopic: "Module 3: Thermal Cooling"
  },
  {
    id: "STMT_M3_029",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "29. Which RAID level uses block-level striping with distributed parity across at least 3 disks, allowing the array to survive 1 disk failure?",
    option_a: "RAID 0",
    option_b: "RAID 1",
    option_c: "RAID 5",
    option_d: "RAID 0+1",
    correct_answer: "C",
    explanation: "RAID 5 requires at least 3 disks and uses distributed parity to tolerate 1 drive failure.\n\n[മലയാളം]: കുറഞ്ഞത് 3 ഡിസ്കുകൾ ആവശ്യമുള്ളതും ഒരു ഡിസ്ക് തകരാറിലായാലും ഡാറ്റ നഷ്ടപ്പെടാത്തതുമായ ലെവലാണ് RAID 5.",
    subtopic: "Module 3: RAID 5"
  },
  {
    id: "STMT_M3_030",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "30. Which BIOS/UEFI CPU parameter is safely adjusted to perform Overclocking?",
    option_a: "CPU Multiplier / Base Clock (BCLK)",
    option_b: "CMOS Battery Voltage",
    option_c: "SATA Mode (AHCI)",
    option_d: "Boot Order Priority",
    correct_answer: "A",
    explanation: "CPU frequency = Base Clock × Multiplier; increasing the multiplier (on unlocked CPUs) or BCLK overclocks the processor.\n\n[മലയാളം]: CPU Multiplier അല്ലെങ്കിൽ Base Clock വർദ്ധിപ്പിച്ചാണ് ഓവർക്ലോക്കിംഗ് നടത്തുന്നത്.",
    subtopic: "Module 3: Overclocking"
  },

  // =========================================================================
  // MODULE 4: OPERATING SYSTEMS & DEPLOYMENT (10 Marks -> Q31 to Q40)
  // =========================================================================
  {
    id: "STMT_M4_031",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "31. Which of the following statement(s) is/are correct regarding Operating Systems & Software?\n(i) Device drivers and Operating Systems belong to System Software\n(ii) Linux (e.g., Ubuntu, Fedora) is an Open-Source operating system\n(iii) PXE (Preboot Execution Environment) allows booting and installing an OS over a network\n(iv) Windows Sysprep is used to delete the motherboard BIOS",
    option_a: "Only (i) and (ii)",
    option_b: "Only (i), (ii) and (iii)",
    option_c: "Only (ii) and (iv)",
    option_d: "All of the above",
    correct_answer: "B",
    explanation: "Sysprep prepares a Windows installation for imaging/cloning by generalizing SIDs and hardware-specific settings—it has nothing to do with deleting BIOS.\n\n[മലയാളം]: ഡിവൈസ് ഡ്രൈവറുകൾ സിസ്റ്റം സോഫ്റ്റ്‌വെയറാണ്; Linux ഓപ്പൺ സോഴ്‌സ് ആണ്; PXE നെറ്റ്‌വർക്ക് വഴി OS ഇൻസ്റ്റാൾ ചെയ്യാൻ സഹായിക്കുന്നു. Sysprep ഇമേജിംഗിനായി Windows തയ്യാറാക്കാനാണ് ഉപയോഗിക്കുന്നത്.",
    subtopic: "Module 4: OS & Deployment"
  },
  {
    id: "STMT_M4_032",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "32. Match the following Windows Registry root keys or tools with their functions:\n(a) HKEY_LOCAL_MACHINE — (i) Edit Boot Configuration Data (BCD)\n(b) bcdedit — (ii) Hardware & OS settings for all users on the PC\n(c) Sysprep — (iii) Generalizes Windows image for deployment\n(d) GRUB — (iv) Popular Linux multi-boot loader",
    option_a: "(a)-(ii), (b)-(i), (c)-(iii), (d)-(iv)",
    option_b: "(a)-(i), (b)-(ii), (c)-(iii), (d)-(iv)",
    option_c: "(a)-(ii), (b)-(iii), (c)-(i), (d)-(iv)",
    option_d: "(a)-(iv), (b)-(i), (c)-(iii), (d)-(ii)",
    correct_answer: "A",
    explanation: "HKEY_LOCAL_MACHINE (HKLM) stores system-wide hardware/software config (ii); bcdedit edits Windows Boot Configuration Data (i); Sysprep generalizes images (iii); GRUB is the Linux bootloader (iv).\n\n[മലയാളം]: HKLM -> സിസ്റ്റം സെറ്റിംഗ്സ്, bcdedit -> ബൂട്ട് കോൺഫിഗറേഷൻ, Sysprep -> ഇമേജിംഗ്, GRUB -> ലിനക്സ് ബൂട്ട് ലോഡർ.",
    subtopic: "Module 4: Registry & Boot Management"
  },
  {
    id: "STMT_M4_033",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "33. Consider Statement I and Statement II regarding Partition Schemes:\nStatement I: Traditional MBR (Master Boot Record) supports a maximum disk/partition size of 2 TB and up to 4 primary partitions.\nStatement II: GPT (GUID Partition Table) requires UEFI and supports disks larger than 2 TB and up to 128 partitions in Windows.\nWhich of the above is correct?",
    option_a: "Only Statement I",
    option_b: "Only Statement II",
    option_c: "Both Statement I and Statement II",
    option_d: "Neither Statement I nor Statement II",
    correct_answer: "C",
    explanation: "MBR is limited to 2 TB and 4 primary partitions (or 3 primary + 1 extended). GPT supports >2 TB disks, 128 partitions by default in Windows, and works with UEFI.\n\n[മലയാളം]: MBR-ൽ പരമാവധി 2 TB സൈസും 4 പ്രൈമറി പാർട്ടീഷനുകളും മാത്രമേ സാധിക്കൂ; GPT-യിൽ 2 TB-ൽ കൂടുതൽ സൈസും 128 പാർട്ടീഷനുകളും പിന്തുണയ്ക്കുന്നു.",
    subtopic: "Module 4: MBR vs GPT"
  },
  {
    id: "STMT_M4_034",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "34. In the Linux root file system hierarchy, which directory contains system-wide configuration files?",
    option_a: "/bin",
    option_b: "/etc",
    option_c: "/home",
    option_d: "/var",
    correct_answer: "B",
    explanation: "/etc stores host-specific system configuration files in Linux.\n\n[മലയാളം]: ലിനക്സിൽ സിസ്റ്റം കോൺഫിഗറേഷൻ ഫയലുകൾ സൂക്ഷിക്കുന്ന ഡയറക്ടറിയാണ് /etc.",
    subtopic: "Module 4: Linux File System"
  },
  {
    id: "STMT_M4_035",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "35. Which Linux command is used to modify file and directory access permissions (Read, Write, Execute)?",
    option_a: "chown",
    option_b: "chmod",
    option_c: "ls -la",
    option_d: "grep",
    correct_answer: "B",
    explanation: "chmod (change mode) modifies Read (4), Write (2), Execute (1) permissions.\n\n[മലയാളം]: ഫയൽ പെർമിഷനുകൾ മാറ്റാൻ ലിനക്സിൽ chmod കമാൻഡ് ഉപയോഗിക്കുന്നു.",
    subtopic: "Module 4: Linux Basic Commands"
  },
  {
    id: "STMT_M4_036",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "36. Which of the following statement is WRONG regarding Windows Boot Architecture?",
    option_a: "Modern Windows (Vista to Windows 11) uses BOOTMGR and BCD (Boot Configuration Data)",
    option_b: "Legacy Windows XP used NTLDR and boot.ini",
    option_c: "bcdedit.exe is used to view and modify Boot Configuration Data",
    option_d: "Windows 11 requires MBR partitioning and Legacy BIOS exclusively",
    correct_answer: "D",
    explanation: "Windows 11 requires UEFI firmware, GPT partitioning, Secure Boot capability, and TPM 2.0.\n\n[മലയാളം]: Windows 11-ന് UEFI-യും GPT പാർട്ടീഷനും TPM 2.0-ഉം ആണ് ആവശ്യം; പഴയ MBR/Legacy BIOS അല്ല.",
    subtopic: "Module 4: Windows Boot Manager"
  },
  {
    id: "STMT_M4_037",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "37. Which network protocol enables a client computer with an empty hard drive to boot and install an OS directly from a deployment server?",
    option_a: "SMTP",
    option_b: "PXE (Preboot Execution Environment)",
    option_c: "POP3",
    option_d: "SNMP",
    correct_answer: "B",
    explanation: "PXE uses DHCP and TFTP to boot a network interface card and load an OS installer over the network.\n\n[മലയാളം]: നെറ്റ്‌വർക്ക് വഴി OS ബൂട്ട് ചെയ്ത് ഇൻസ്റ്റാൾ ചെയ്യാൻ PXE പ്രോട്ടോക്കോൾ ഉപയോഗിക്കുന്നു.",
    subtopic: "Module 4: OS Deployment"
  },
  {
    id: "STMT_M4_038",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "38. Under standard software classification, which category do Operating Systems and Device Drivers belong to?",
    option_a: "Application Software",
    option_b: "System Software",
    option_c: "Utility Middleware",
    option_d: "Productivity Suite",
    correct_answer: "B",
    explanation: "Operating systems, device drivers, and firmware are System Software.\n\n[മലയാളം]: ഓപ്പറേറ്റിംഗ് സിസ്റ്റവും ഡിവൈസ് ഡ്രൈവറുകളും സിസ്റ്റം സോഫ്റ്റ്‌വെയർ വിഭാഗത്തിൽ പെടുന്നു.",
    subtopic: "Module 4: Software Classification"
  },
  {
    id: "STMT_M4_039",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "39. What is the maximum number of primary partitions allowed on an MBR-partitioned disk (without using an extended partition)?",
    option_a: "2",
    option_b: "4",
    option_c: "16",
    option_d: "128",
    correct_answer: "B",
    explanation: "MBR allows at most 4 primary partitions (or 3 primary + 1 extended partition).\n\n[മലയാളം]: MBR ഡിസ്കിൽ പരമാവധി 4 പ്രൈമറി പാർട്ടീഷനുകൾ മാത്രമേ നിർമ്മിക്കാൻ കഴിയൂ.",
    subtopic: "Module 4: Partition Schemes"
  },
  {
    id: "STMT_M4_040",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "40. Which of the following operating systems is Open-Source?",
    option_a: "Microsoft Windows 11",
    option_b: "Apple macOS",
    option_c: "Ubuntu Linux",
    option_d: "Windows Server 2022",
    correct_answer: "C",
    explanation: "Ubuntu Linux is open-source (GPL/FLOSS), while Windows and macOS are proprietary.\n\n[മലയാളം]: Ubuntu Linux ഒരു ഓപ്പൺ സോഴ്സ് ഓപ്പറേറ്റിംഗ് സിസ്റ്റമാണ്.",
    subtopic: "Module 4: Open Source OS"
  },

  // =========================================================================
  // MODULE 5: SYSTEM UTILITIES & MAINTENANCE (10 Marks -> Q41 to Q50)
  // =========================================================================
  {
    id: "STMT_M5_041",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "41. Which of the following statement(s) is/are correct about 32-bit vs 64-bit Windows?\n(i) A 32-bit (x86) OS can address a maximum of 4 GB of RAM\n(ii) A 64-bit (x64) OS supports far more than 4 GB of RAM\n(iii) 64-bit applications can run natively on a 32-bit OS\n(iv) A 64-bit OS requires a 64-bit capable processor",
    option_a: "Only (i) and (ii)",
    option_b: "Only (i), (ii) and (iv)",
    option_c: "Only (ii) and (iii)",
    option_d: "All of the above",
    correct_answer: "B",
    explanation: "A 32-bit OS cannot run 64-bit applications (only 64-bit OS can run both 64-bit and 32-bit via WoW64). Statements (i), (ii), and (iv) are correct.\n\n[മലയാളം]: 32-ബിറ്റ് OS-ന് പരമാവധി 4 GB RAM മാത്രമേ ഉപയോഗിക്കാൻ കഴിയൂ; 64-ബിറ്റ് ആപ്പുകൾ 32-ബിറ്റ് OS-ൽ പ്രവർത്തിക്കില്ല. (i), (ii), (iv) ശരിയാണ്.",
    subtopic: "Module 5: 32-bit vs 64-bit"
  },
  {
    id: "STMT_M5_042",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "42. Match the following Windows Maintenance Utilities/Commands with their purpose:\n(a) sfc /scannow — (i) Opens Local Group Policy Editor\n(b) gpedit.msc — (ii) Scans and repairs corrupted protected Windows system files\n(c) eventvwr.msc — (iii) Displays System, Security, and Application logs\n(d) Safe Mode — (iv) Boots Windows with minimal drivers and services for troubleshooting",
    option_a: "(a)-(ii), (b)-(i), (c)-(iii), (d)-(iv)",
    option_b: "(a)-(i), (b)-(ii), (c)-(iii), (d)-(iv)",
    option_c: "(a)-(ii), (b)-(iii), (c)-(i), (d)-(iv)",
    option_d: "(a)-(iii), (b)-(i), (c)-(ii), (d)-(iv)",
    correct_answer: "A",
    explanation: "sfc /scannow repairs system files (ii); gpedit.msc opens Group Policy (i); eventvwr.msc opens Event Viewer (iii); Safe Mode loads minimal drivers (iv).\n\n[മലയാളം]: sfc /scannow -> സിസ്റ്റം ഫയലുകൾ ശരിയാക്കുന്നു, gpedit.msc -> ഗ്രൂപ്പ് പോളിസി, eventvwr.msc -> ഇവന്റ് ലോഗുകൾ, Safe Mode -> മിനിമൽ ഡ്രൈവറുകൾ.",
    subtopic: "Module 5: Windows Utilities"
  },
  {
    id: "STMT_M5_043",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "43. Consider Statement I and Statement II regarding SSD Maintenance:\nStatement I: Traditional disk defragmentation should NOT be run regularly on an SSD because it causes unnecessary write wear and reduces lifespan.\nStatement II: Windows uses the TRIM / Optimize command instead of traditional defragmentation for SSDs.\nWhich of the above is correct?",
    option_a: "Only Statement I",
    option_b: "Only Statement II",
    option_c: "Both Statement I and Statement II",
    option_d: "Neither Statement I nor Statement II",
    correct_answer: "C",
    explanation: "SSDs have limited write/erase cycles and zero seek time, so traditional defragmentation harms them; TRIM optimization is used instead.\n\n[മലയാളം]: SSD-കളിൽ ഡിഫ്രാഗ്മെന്റേഷൻ ചെയ്യുന്നത് റൈറ്റ് സൈക്കിളുകൾ നശിപ്പിക്കുകയും ആയുസ്സ് കുറയ്ക്കുകയും ചെയ്യും; പകരം TRIM ആണ് ഉപയോഗിക്കുന്നത്.",
    subtopic: "Module 5: Disk Maintenance & SSD"
  },
  {
    id: "STMT_M5_044",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "44. Where is the local 'hosts' file located in Windows, and what happens if malware modifies it?",
    option_a: "C:\\Windows\\System32\\drivers\\etc\\hosts — it can redirect legitimate domain names to malicious IP addresses",
    option_b: "C:\\Program Files\\hosts — it deletes all user documents",
    option_c: "C:\\Users\\Public\\hosts — it disables the CPU fan",
    option_d: "C:\\Windows\\Temp\\hosts — it formats the hard drive",
    correct_answer: "A",
    explanation: "The hosts file at C:\\Windows\\System32\\drivers\\etc\\hosts maps hostnames to IPs locally before DNS; malware hijacks it for phishing/blocking security sites.\n\n[മലയാളം]: Windows-ൽ hosts ഫയൽ C:\\Windows\\System32\\drivers\\etc\\hosts എന്ന പാതയിലാണുള്ളത്. മാൽവെയറുകൾ ഇതിൽ മാറ്റം വരുത്തി വ്യാജ വെബ്സൈറ്റുകളിലേക്ക് റീഡയറക്ട് ചെയ്യാറുണ്ട്.",
    subtopic: "Module 5: Hosts File & Malware"
  },
  {
    id: "STMT_M5_045",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "45. In Windows PowerShell, what is the standard naming convention used for cmdlets?",
    option_a: "Noun-Verb (e.g., Process-Get)",
    option_b: "Verb-Noun (e.g., Get-Process)",
    option_c: "Class.Method (e.g., System.Get)",
    option_d: "Action_Target (e.g., Get_Process)",
    correct_answer: "B",
    explanation: "PowerShell cmdlets strictly follow the Verb-Noun naming syntax such as Get-Process, Set-ExecutionPolicy, Stop-Service.\n\n[മലയാളം]: PowerShell cmdlet-കൾ Verb-Noun (ഉദാ: Get-Process) എന്ന രീതിയിലാണ് എഴുതുന്നത്.",
    subtopic: "Module 5: PowerShell Basics"
  },
  {
    id: "STMT_M5_046",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "46. Which of the following statement is WRONG regarding Windows Task Manager and UAC?",
    option_a: "Setting a CPU-intensive process priority to 'Realtime' can starve essential OS/input processes and freeze the system",
    option_b: "User Account Control (UAC) prompts for permission or administrator credentials before allowing system-wide changes",
    option_c: "NTFS permissions determine whether a user can read, write, or execute files on an NTFS volume",
    option_d: "UAC automatically disables the Windows Firewall when an app runs",
    correct_answer: "D",
    explanation: "UAC protects the OS by requiring elevation approval; it never disables Windows Firewall automatically.\n\n[മലയാളം]: സിസ്റ്റം മാറ്റങ്ങൾക്ക് മുൻപ് അഡ്മിനിസ്ട്രേറ്റർ അനുമതി ചോദിക്കുന്ന സുരക്ഷാ സംവിധാനമാണ് UAC; ഇത് ഫയർവാളിനെ ഓഫ് ആക്കുന്നില്ല.",
    subtopic: "Module 5: Task Manager & UAC"
  },
  {
    id: "STMT_M5_047",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "47. Which Windows command-line utility scans and repairs corrupted or missing protected system files?",
    option_a: "ipconfig /flushdns",
    option_b: "sfc /scannow",
    option_c: "netstat -ano",
    option_d: "tasklist",
    correct_answer: "B",
    explanation: "System File Checker (sfc /scannow) verifies and restores corrupted Windows system files.\n\n[മലയാളം]: കേടായ Windows സിസ്റ്റം ഫയലുകൾ പരിശോധിച്ച് നന്നാക്കാൻ sfc /scannow ഉപയോഗിക്കുന്നു.",
    subtopic: "Module 5: System File Checker"
  },
  {
    id: "STMT_M5_048",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "48. What is the primary operational state of Windows when booted in 'Safe Mode'?",
    option_a: "Loads all third-party startup programs and overclocking tools",
    option_b: "Loads only basic essential drivers and minimal core services to isolate faults",
    option_c: "Formats the C: drive and reinstalls Windows",
    option_d: "Runs only BIOS without loading the OS kernel",
    correct_answer: "B",
    explanation: "Safe Mode starts Windows with minimal drivers and services so users can remove faulty drivers or malware.\n\n[മലയാളം]: പ്രശ്നങ്ങൾ പരിഹരിക്കാനായി ഏറ്റവും അത്യാവശ്യമുള്ള ബേസിക് ഡ്രൈവറുകൾ മാത്രം ലോഡ് ചെയ്ത് Windows തുറക്കുന്ന രീതിയാണ് Safe Mode.",
    subtopic: "Module 5: Safe Mode"
  },
  {
    id: "STMT_M5_049",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "49. Which Microsoft Management Console (MMC) snap-in records and displays System, Security, and Application logs for troubleshooting?",
    option_a: "Disk Management",
    option_b: "Event Viewer",
    option_c: "Device Manager",
    option_d: "Character Map",
    correct_answer: "B",
    explanation: "Event Viewer (eventvwr.msc) logs application crashes, security logins, and system errors.\n\n[മലയാളം]: സിസ്റ്റം, സെക്യൂരിറ്റി, ആപ്ലിക്കേഷൻ എറർ ലോഗുകൾ പരിശോധിക്കാൻ Event Viewer ഉപയോഗിക്കുന്നു.",
    subtopic: "Module 5: Event Viewer"
  },
  {
    id: "STMT_M5_050",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "50. Which command opens the Local Group Policy Editor in Windows Pro/Enterprise editions?",
    option_a: "regedit",
    option_b: "gpedit.msc",
    option_c: "msconfig",
    option_d: "dxdiag",
    correct_answer: "B",
    explanation: "gpedit.msc launches the Local Group Policy Editor.\n\n[മലയാളം]: ലോക്കൽ ഗ്രൂപ്പ് പോളിസി എഡിറ്റർ തുറക്കാനുള്ള കമാൻഡാണ് gpedit.msc.",
    subtopic: "Module 5: Group Policy"
  },

  // =========================================================================
  // MODULE 6: OFFICE APPLICATIONS (10 Marks -> Q51 to Q60)
  // =========================================================================
  {
    id: "STMT_M6_051",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "51. Which of the following statement(s) is/are correct regarding Word Processing (MS Word / LibreOffice Writer)?\n(i) Mail Merge requires two core files: a Main Document and a Data Source\n(ii) A Section Break is used to apply different page orientations (Portrait/Landscape) or headers within the same document\n(iii) Pressing Ctrl + Enter inserts a Page Break\n(iv) Mail Merge can only send emails and cannot print letters",
    option_a: "Only (i) and (ii)",
    option_b: "Only (i), (ii) and (iii)",
    option_c: "Only (ii) and (iv)",
    option_d: "All of the above",
    correct_answer: "B",
    explanation: "Mail Merge can generate printed letters, labels, envelopes, as well as emails. Statements (i), (ii), and (iii) are correct.\n\n[മലയാളം]: Mail Merge-ന് Main Document, Data Source എന്നീ രണ്ട് ഫയലുകൾ ആവശ്യമാണ്; Section Break വഴി ഒരേ ഡോക്യുമെന്റിൽ വ്യത്യസ്ത പേജ് ലേഔട്ടുകൾ നൽകാം.",
    subtopic: "Module 6: Word Processing & Mail Merge"
  },
  {
    id: "STMT_M6_052",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "52. Consider Statement I and Statement II regarding MS Excel / LibreOffice Calc:\nStatement I: An Absolute Cell Reference uses the dollar sign ($) such as $A$1 so the cell address does not change when copied.\nStatement II: The formula =COUNTIF(A1:A10, \">50\") counts how many cells in A1:A10 contain values greater than 50.\nWhich of the above is correct?",
    option_a: "Only Statement I",
    option_b: "Only Statement II",
    option_c: "Both Statement I and Statement II",
    option_d: "Neither Statement I nor Statement II",
    correct_answer: "C",
    explanation: "$ locks row/column references during copy/autofill, and COUNTIF counts cells matching the given condition.\n\n[മലയാളം]: $ ചിഹ്നം Absolute Cell Reference-നും COUNTIF നിബന്ധനയ്ക്ക് അനുസരിച്ചുള്ള സെല്ലുകൾ എണ്ണാനും ഉപയോഗിക്കുന്നു.",
    subtopic: "Module 6: Spreadsheets & Formulas"
  },
  {
    id: "STMT_M6_053",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "53. Match the following Office Suite features with their functions:\n(a) VLOOKUP — (i) Temporarily hides rows that do not meet specified criteria\n(b) AutoFilter — (ii) Searches for a value in the leftmost column of a table and returns a value in the same row\n(c) Pie Chart — (iii) Best suited for showing proportional percentage parts of a whole\n(d) Slide Master — (iv) Controls consistent themes, fonts, and logos across all slides",
    option_a: "(a)-(ii), (b)-(i), (c)-(iii), (d)-(iv)",
    option_b: "(a)-(i), (b)-(ii), (c)-(iii), (d)-(iv)",
    option_c: "(a)-(ii), (b)-(iii), (c)-(i), (d)-(iv)",
    option_d: "(a)-(iv), (b)-(i), (c)-(iii), (d)-(ii)",
    correct_answer: "A",
    explanation: "VLOOKUP looks up in the leftmost column (ii); Filter hides non-matching rows (i); Pie Chart shows parts of a whole (iii); Slide Master controls global slide layout/branding (iv).\n\n[മലയാളം]: VLOOKUP -> (ii), Filter -> (i), Pie Chart -> (iii), Slide Master -> (iv).",
    subtopic: "Module 6: Excel & PowerPoint Features"
  },
  {
    id: "STMT_M6_054",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "54. Which keyboard shortcut starts a PowerPoint Slide Show from the very first slide, and which starts from the current slide respectively?",
    option_a: "F5 and Shift + F5",
    option_b: "Shift + F5 and F5",
    option_c: "Ctrl + F5 and Alt + F5",
    option_d: "F1 and F2",
    correct_answer: "A",
    explanation: "F5 starts the slideshow from Slide 1; Shift + F5 starts from the currently selected slide.\n\n[മലയാളം]: ആദ്യ സ്ലൈഡിൽ നിന്ന് തുടങ്ങാൻ F5-ഉം, നിലവിലെ സ്ലൈഡിൽ നിന്ന് തുടങ്ങാൻ Shift + F5-ഉം ഉപയോഗിക്കുന്നു.",
    subtopic: "Module 6: Presentation Shortcuts"
  },
  {
    id: "STMT_M6_055",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "55. Which of the following statement is WRONG regarding PowerPoint / LibreOffice Impress?",
    option_a: "A Slide Transition is the visual effect applied when moving from one slide to the next",
    option_b: "A Custom Animation applies motion/entrance effects to individual objects (text, images) on a slide",
    option_c: "Slide Master allows updating the footer/logo across all slides at once",
    option_d: "Slide Transition and Custom Animation are identical terms for changing font size",
    correct_answer: "D",
    explanation: "Slide Transitions apply between slides, whereas Custom Animations apply to individual elements inside a slide.\n\n[മലയാളം]: ഒരു സ്ലൈഡിൽ നിന്ന് അടുത്തതിലേക്ക് മാറുമ്പോഴുള്ള ഇഫക്ടാണ് Transition; സ്ലൈഡിനുള്ളിലെ ചിത്രങ്ങൾക്കും ടെക്സ്റ്റുകൾക്കും നൽകുന്നതാണ് Animation.",
    subtopic: "Module 6: Transitions vs Animations"
  },
  {
    id: "STMT_M6_056",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "56. Which Excel function searches for a value in the leftmost column of a table array and returns a value in the same row from a specified column?",
    option_a: "HLOOKUP",
    option_b: "VLOOKUP",
    option_c: "SUMIF",
    option_d: "CONCATENATE",
    correct_answer: "B",
    explanation: "VLOOKUP (Vertical Lookup) searches down the first column of a table.\n\n[മലയാളം]: ടേബിളിന്റെ ഇടതുവശത്തെ കോളത്തിൽ തിരഞ്ഞ് അതേ വരിയിലെ മറ്റൊരു കോളത്തിലെ വില നൽകുന്ന ഫംഗ്ഷനാണ് VLOOKUP.",
    subtopic: "Module 6: Excel Lookup Functions"
  },
  {
    id: "STMT_M6_057",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "57. In MS Word / LibreOffice Writer, which feature allows sending a personalized invitation or letter to hundreds of recipients using a single template and an address list?",
    option_a: "Track Changes",
    option_b: "Mail Merge",
    option_c: "Macros",
    option_d: "Cross-Reference",
    correct_answer: "B",
    explanation: "Mail Merge combines a template document with a data source (like Excel/CSV) to generate personalized documents.\n\n[മലയാളം]: നിരവധി ആളുകൾക്ക് വ്യക്തിഗത വിവരങ്ങൾ ചേർത്ത് കത്തുകൾ തയ്യാറാക്കാൻ Mail Merge ഉപയോഗിക്കുന്നു.",
    subtopic: "Module 6: Mail Merge"
  },
  {
    id: "STMT_M6_058",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "58. Which spreadsheet chart type is best suited for representing proportional percentage parts of a single whole (totalling 100%)?",
    option_a: "Scatter Plot",
    option_b: "Pie Chart",
    option_c: "Line Chart",
    option_d: "Stock Chart",
    correct_answer: "B",
    explanation: "A Pie Chart displays proportional slices of a 100% total.\n\n[മലയാളം]: ആകെ തുകയുടെ ശതമാന വിഹിതം കാണിക്കാൻ ഏറ്റവും അനുയോജ്യമായത് Pie Chart ആണ്.",
    subtopic: "Module 6: Chart Generation"
  },
  {
    id: "STMT_M6_059",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "59. In MS Excel, which symbol is used to lock a column or row in an Absolute Cell Reference?",
    option_a: "#",
    option_b: "&",
    option_c: "$",
    option_d: "@",
    correct_answer: "C",
    explanation: "The dollar sign ($) creates absolute references like $B$2.\n\n[മലയാളം]: Excel-ൽ Absolute Cell Reference ഉണ്ടാക്കാൻ $ (ഡോളർ) ചിഹ്നം ഉപയോഗിക്കുന്നു.",
    subtopic: "Module 6: Cell References"
  },
  {
    id: "STMT_M6_060",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "60. Which spreadsheet feature temporarily hides rows that do not meet specified criteria without deleting any data?",
    option_a: "Data Filter",
    option_b: "Freeze Panes",
    option_c: "Goal Seek",
    option_d: "Merge & Center",
    correct_answer: "A",
    explanation: "Filtering temporarily hides non-matching rows while keeping the underlying data intact.\n\n[മലയാളം]: ഡാറ്റ ഡിലീറ്റ് ചെയ്യാതെ തന്നെ ആവശ്യമുള്ള വരികൾ മാത്രം കാണിക്കാൻ Filter ഫീച്ചർ ഉപയോഗിക്കുന്നു.",
    subtopic: "Module 6: Sorting & Filtering"
  },

  // =========================================================================
  // MODULE 7: I/O DEVICES & MAINTENANCE (10 Marks -> Q61 to Q70)
  // =========================================================================
  {
    id: "STMT_M7_061",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "61. Which of the following statement(s) is/are correct regarding Display & Video Interfaces?\n(i) OLED displays achieve true deep blacks because each pixel emits its own light and can turn off completely\n(ii) A standard legacy analog VGA (DE-15) connector has 15 pins in 3 rows\n(iii) HDMI carries both uncompressed digital video and digital audio over one cable\n(iv) VGA is a high-definition digital-only interface that carries 7.1 surround audio",
    option_a: "Only (i) and (ii)",
    option_b: "Only (i), (ii) and (iii)",
    option_c: "Only (ii) and (iv)",
    option_d: "All of the above",
    correct_answer: "B",
    explanation: "VGA is an analog video-only 15-pin interface (no audio). Statements (i), (ii), and (iii) are correct.\n\n[മലയാളം]: OLED-ൽ ഓരോ പിക്സലും സ്വയം പ്രകാശിക്കുന്നു; VGA 15-പിൻ അനലോഗ് വീഡിയോ മാത്രം നൽകുന്ന കേബിളാണ്; HDMI-യിൽ വീഡിയോയും ഓഡിയോയും ഡിജിറ്റലായി ലഭിക്കുന്നു.",
    subtopic: "Module 7: Display & Video Interfaces"
  },
  {
    id: "STMT_M7_062",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "62. What is the correct sequential order of the 6 core stages in the Electrophotographic (Laser) Printing process?",
    option_a: "Charging -> Cleaning -> Exposing -> Developing -> Transferring -> Fusing",
    option_b: "Processing/Cleaning -> Charging -> Exposing (Writing) -> Developing -> Transferring -> Fusing",
    option_c: "Fusing -> Charging -> Developing -> Exposing -> Transferring -> Cleaning",
    option_d: "Developing -> Charging -> Transferring -> Exposing -> Fusing -> Cleaning",
    correct_answer: "B",
    explanation: "The standard 6/7-step laser printing sequence: Cleaning -> Conditioning (Charging) -> Writing (Exposing) -> Developing -> Transferring -> Fusing.\n\n[മലയാളം]: ലേസർ പ്രിന്ററിന്റെ ശരിയായ ഘട്ടങ്ങൾ: Cleaning -> Charging -> Exposing -> Developing -> Transferring -> Fusing.",
    subtopic: "Module 7: Laser Printing Process"
  },
  {
    id: "STMT_M7_063",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "63. Match the following PC 99 Audio Color-Codes and Peripheral standards:\n(a) Lime Green 3.5mm jack — (i) Microphone Input\n(b) Pink 3.5mm jack — (ii) Line-Out (Front Speakers / Headphones)\n(c) Light Blue 3.5mm jack — (iii) Line-In (External audio source)\n(d) SuperSpeed USB 3.0 — (iv) 5 Gbps maximum signaling speed",
    option_a: "(a)-(ii), (b)-(i), (c)-(iii), (d)-(iv)",
    option_b: "(a)-(i), (b)-(ii), (c)-(iii), (d)-(iv)",
    option_c: "(a)-(ii), (b)-(iii), (c)-(i), (d)-(iv)",
    option_d: "(a)-(iii), (b)-(i), (c)-(ii), (d)-(iv)",
    correct_answer: "A",
    explanation: "PC 99 Audio standard: Lime Green = Line-Out/Speakers (ii), Pink = Mic-In (i), Light Blue = Line-In (iii). USB 3.0 SuperSpeed = 5 Gbps (iv).\n\n[മലയാളം]: Lime Green -> സ്പീക്കർ/ഹെഡ്ഫോൺ, Pink -> മൈക്രോഫോൺ, Light Blue -> Line-In, USB 3.0 -> 5 Gbps.",
    subtopic: "Module 7: Audio I/O & USB Standards"
  },
  {
    id: "STMT_M7_064",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "64. In an Electrostatic Laser Printer, which assembly applies intense heat and pressure to permanently melt toner powder onto the paper?",
    option_a: "Corona Wire",
    option_b: "Fuser Assembly",
    option_c: "Photosensitive Drum",
    option_d: "Transfer Roller",
    correct_answer: "B",
    explanation: "The Fuser Assembly uses heated rollers and pressure to bond toner particles permanently into the paper fibers.\n\n[മലയാളം]: ടോണർ പൗഡറിനെ ചൂടും മർദ്ദവും ഉപയോഗിച്ച് പേപ്പറിൽ സ്ഥിരമായി ഉറപ്പിക്കുന്ന ഭാഗമാണ് Fuser Assembly.",
    subtopic: "Module 7: Laser Printers"
  },
  {
    id: "STMT_M7_065",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "65. Consider Statement I and Statement II regarding Printers & Scanners:\nStatement I: A Dot Matrix Printer is an Impact Printer that uses solenoid-driven pins striking an inked ribbon, making it capable of printing multi-part carbon copies.\nStatement II: CCD (Charge-Coupled Device) scanners generally offer superior depth of field and optical dynamic range compared to CIS scanners.\nWhich of the above is correct?",
    option_a: "Only Statement I",
    option_b: "Only Statement II",
    option_c: "Both Statement I and Statement II",
    option_d: "Neither Statement I nor Statement II",
    correct_answer: "C",
    explanation: "Both statements are accurate: Dot Matrix is an impact printer suited for multi-part forms, and CCD scanners have better depth of field than CIS.\n\n[മലയാളം]: ഡോട്ട് മാട്രിക്സ് പ്രിന്റർ ഒരു ഇംപാക്ട് പ്രിന്ററാണ് (കാർബൺ കോപ്പികൾ പ്രിന്റ് ചെയ്യാൻ കഴിയും); CCD സ്കാനറുകൾക്ക് മികച്ച ഒപ്റ്റിക്കൽ ഡെപ്ത് ഓഫ് ഫീൽഡ് ഉണ്ട്.",
    subtopic: "Module 7: Impact Printers & Scanners"
  },
  {
    id: "STMT_M7_066",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "66. How many pins are found on a standard legacy analog VGA (DE-15) video connector?",
    option_a: "9 pins",
    option_b: "15 pins",
    option_c: "24 pins",
    option_d: "25 pins",
    correct_answer: "B",
    explanation: "A standard VGA connector (DE-15) has 15 pins arranged in 3 rows of 5.\n\n[മലയാളം]: സാധാരണ VGA കണക്ടറിൽ 3 വരികളിലായി ആകെ 15 പിന്നുകളാണുള്ളത്.",
    subtopic: "Module 7: Video Interfacing"
  },
  {
    id: "STMT_M7_067",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "67. What maximum signaling speed was introduced with the SuperSpeed USB 3.0 standard?",
    option_a: "480 Mbps",
    option_b: "1.5 Gbps",
    option_c: "5 Gbps",
    option_d: "40 Gbps",
    correct_answer: "C",
    explanation: "USB 2.0 Hi-Speed is 480 Mbps; USB 3.0 SuperSpeed introduced 5 Gbps.\n\n[മലയാളം]: USB 3.0 SuperSpeed-ന്റെ വേഗത 5 Gbps ആണ് (USB 2.0-ന്റേത് 480 Mbps).",
    subtopic: "Module 7: Peripheral Bus Standards"
  },
  {
    id: "STMT_M7_068",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "68. Which of the following is an Impact Printer?",
    option_a: "Inkjet Printer",
    option_b: "Thermal Printer",
    option_c: "Dot Matrix Printer",
    option_d: "Laser Printer",
    correct_answer: "C",
    explanation: "Dot Matrix and Daisy Wheel are Impact Printers; Inkjet, Laser, and Thermal are Non-Impact Printers.\n\n[മലയാളം]: Dot Matrix പ്രിന്റർ ഒരു Impact Printer ആണ്.",
    subtopic: "Module 7: Impact Printers"
  },
  {
    id: "STMT_M7_069",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "69. Why do OLED displays achieve true deep black levels compared to traditional backlit LCD displays?",
    option_a: "They use a brighter fluorescent backlight",
    option_b: "Each individual organic pixel emits its own light and turns completely OFF for black",
    option_c: "They operate at 1000V DC",
    option_d: "They use a mechanical shutter over every pixel",
    correct_answer: "B",
    explanation: "OLEDs are self-emissive per pixel, requiring no global backlight.\n\n[മലയാളം]: OLED ഡിസ്പ്ലേകളിൽ ഓരോ പിക്സലും സ്വയം പ്രകാശിക്കുന്നതിനാൽ കറുത്ത നിറം കാണിക്കുമ്പോൾ ആ പിക്സലുകൾ പൂർണ്ണമായും ഓഫ് ചെയ്യാൻ കഴിയും.",
    subtopic: "Module 7: Display Technologies"
  },
  {
    id: "STMT_M7_070",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "70. According to the PC 99 standard audio color-coding specification, what does the Pink 3.5 mm jack represent?",
    option_a: "Speaker / Line-Out",
    option_b: "Microphone Input",
    option_c: "Subwoofer / Center",
    option_d: "MIDI / Game Port",
    correct_answer: "B",
    explanation: "Pink is Microphone In, Lime Green is Line-Out, and Light Blue is Line-In.\n\n[മലയാളം]: പിങ്ക് നിറത്തിലുള്ള 3.5 mm ജാക്ക് മൈക്രോഫോൺ ഇൻപുട്ടിനെ (Microphone Input) സൂചിപ്പിക്കുന്നു.",
    subtopic: "Module 7: Audio I/O Systems"
  },

  // =========================================================================
  // MODULE 8: NETWORKING FUNDAMENTALS (10 Marks -> Q71 to Q80)
  // =========================================================================
  {
    id: "STMT_M8_071",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "71. Which of the following statement(s) is/are correct regarding Network Topologies & Cabling?\n(i) In a Full Mesh topology, every node is directly connected to every other node\n(ii) IEEE 802.11 defines Wireless LAN (Wi-Fi) standards\n(iii) The maximum specified channel distance for a standard UTP Cat6 Ethernet segment is 100 meters\n(iv) A Simplex transmission mode allows simultaneous two-way communication",
    option_a: "Only (i) and (ii)",
    option_b: "Only (i), (ii) and (iii)",
    option_c: "Only (ii) and (iv)",
    option_d: "All of the above",
    correct_answer: "B",
    explanation: "Full-Duplex (not Simplex) allows simultaneous bidirectional communication. Statements (i), (ii), and (iii) are correct.\n\n[മലയാളം]: Full-Duplex ആണ് ഇരുദിശകളിലേക്കും ഒരേസമയം ഡാറ്റ അയക്കാൻ അനുവദിക്കുന്നത് (Simplex ഏകദിശയാണ്). (i), (ii), (iii) എന്നിവ ശരിയാണ്.",
    subtopic: "Module 8: Topologies, Wi-Fi & Cabling"
  },
  {
    id: "STMT_M8_072",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "72. Match the following OSI Model Layers with their Protocol Data Units (PDUs) or Devices:\n(a) Physical Layer (Layer 1) — (i) Packet / Router\n(b) Data Link Layer (Layer 2) — (ii) Segment / TCP & UDP\n(c) Network Layer (Layer 3) — (iii) Frame / Ethernet Switch\n(d) Transport Layer (Layer 4) — (iv) Bits / Hub & Repeater",
    option_a: "(a)-(iv), (b)-(iii), (c)-(i), (d)-(ii)",
    option_b: "(a)-(iii), (b)-(iv), (c)-(i), (d)-(ii)",
    option_c: "(a)-(iv), (b)-(i), (c)-(iii), (d)-(ii)",
    option_d: "(a)-(ii), (b)-(iii), (c)-(i), (d)-(iv)",
    correct_answer: "A",
    explanation: "Layer 1 = Bits (Hub), Layer 2 = Frame (Switch), Layer 3 = Packet (Router), Layer 4 = Segment (TCP/UDP).\n\n[മലയാളം]: Layer 1 -> Bits, Layer 2 -> Frame (Switch), Layer 3 -> Packet (Router), Layer 4 -> Segment.",
    subtopic: "Module 8: OSI Model & Networking Devices"
  },
  {
    id: "STMT_M8_073",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "73. Consider Statement I and Statement II regarding TIA/EIA-568 Wiring Standards:\nStatement I: TIA/EIA-568B starts with White-Orange, Orange on Pins 1 and 2.\nStatement II: TIA/EIA-568A and 568B swap the Green and Orange wire pairs on Pins 1-2 and 3-6.\nWhich of the above is correct?",
    option_a: "Only Statement I",
    option_b: "Only Statement II",
    option_c: "Both Statement I and Statement II",
    option_d: "Neither Statement I nor Statement II",
    correct_answer: "C",
    explanation: "T568B: W/O, O, W/G, Bl, W/Bl, G, W/Br, Br. T568A swaps the Green and Orange pairs.\n\n[മലയാളം]: T568B പിൻ 1, 2 എന്നിവയിൽ White-Orange, Orange ആണ്; T568A-യും T568B-യും തമ്മിൽ പച്ചയും ഓറഞ്ചും ജോഡികൾ പരസ്പരം മാറുന്നു.",
    subtopic: "Module 8: CAT6 Wiring (T568A/T568B)"
  },
  {
    id: "STMT_M8_074",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "74. Which of the following IPv4 address blocks is officially reserved for Private (RFC 1918) networks?",
    option_a: "8.8.8.0/24",
    option_b: "192.168.0.0/16",
    option_c: "172.32.0.0/16",
    option_d: "11.0.0.0/8",
    correct_answer: "B",
    explanation: "RFC 1918 private IPv4 ranges are 10.0.0.0/8, 172.16.0.0/12 (172.16.x.x to 172.31.x.x), and 192.168.0.0/16.\n\n[മലയാളം]: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 എന്നിവയാണ് RFC 1918 പ്രൈവറ്റ് IPv4 റേഞ്ചുകൾ.",
    subtopic: "Module 8: IP Addressing"
  },
  {
    id: "STMT_M8_075",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "75. Which of the following statement is WRONG regarding TCP and UDP?",
    option_a: "TCP is connection-oriented and uses a 3-way handshake (SYN, SYN-ACK, ACK)",
    option_b: "TCP guarantees reliable, ordered delivery with error recovery",
    option_c: "UDP is connectionless and has lower overhead, making it suitable for live streaming/DNS",
    option_d: "UDP guarantees packet retransmission and ordered delivery using sequence numbers",
    correct_answer: "D",
    explanation: "UDP is connectionless and unreliable (best-effort) with no retransmission or ordering guarantees.\n\n[മലയാളം]: UDP കണക്ഷൻ-ലെസ്സ് പ്രോട്ടോക്കോളാണ്; പാക്കറ്റുകൾ കൃത്യമായി എത്തുമെന്നോ റീട്രാൻസ്മിറ്റ് ചെയ്യുമെന്നോ ഉറപ്പ് നൽകുന്നില്ല.",
    subtopic: "Module 8: TCP vs UDP"
  },
  {
    id: "STMT_M8_076",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "76. Which network diagnostic command sends ICMP Echo Request packets to test reachability and round-trip time to a target host?",
    option_a: "ipconfig",
    option_b: "ping",
    option_c: "arp -a",
    option_d: "nslookup",
    correct_answer: "B",
    explanation: "ping uses ICMP Echo Request and Echo Reply messages to verify host connectivity.\n\n[മലയാളം]: ICMP Echo Request പാക്കറ്റുകൾ അയച്ച് നെറ്റ്‌വർക്ക് കണക്ഷൻ പരിശോധിക്കാൻ ping കമാൻഡ് ഉപയോഗിക്കുന്നു.",
    subtopic: "Module 8: TCP/IP Utilities"
  },
  {
    id: "STMT_M8_077",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "77. Which command displays active TCP connections, listening ports, and routing statistics on Windows/Linux?",
    option_a: "netstat",
    option_b: "ping",
    option_c: "tracert",
    option_d: "hostname",
    correct_answer: "A",
    explanation: "netstat displays active network connections, open/listening ports, and protocol statistics.\n\n[മലയാളം]: ആക്ടീവ് TCP കണക്ഷനുകളും ഓപ്പൺ പോർട്ടുകളും കാണിക്കാൻ netstat കമാൻഡ് ഉപയോഗിക്കുന്നു.",
    subtopic: "Module 8: TCP/IP Utilities"
  },
  {
    id: "STMT_M8_078",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "78. At which layer of the OSI model does a standard Ethernet Switch primarily operate using MAC addresses?",
    option_a: "Layer 1 (Physical)",
    option_b: "Layer 2 (Data Link)",
    option_c: "Layer 3 (Network)",
    option_d: "Layer 7 (Application)",
    correct_answer: "B",
    explanation: "Standard switches forward frames based on MAC addresses at Layer 2 (Data Link Layer).\n\n[മലയാളം]: സാധാരണ ഈതർനെറ്റ് സ്വിച്ച് MAC അഡ്രസ് ഉപയോഗിച്ച് OSI ലെയർ 2-ൽ (Data Link Layer) ആണ് പ്രവർത്തിക്കുന്നത്.",
    subtopic: "Module 8: Networking Hardware"
  },
  {
    id: "STMT_M8_079",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "79. Which data transmission mode allows simultaneous bidirectional communication (both parties can transmit and receive at the same time)?",
    option_a: "Simplex",
    option_b: "Half-Duplex",
    option_c: "Full-Duplex",
    option_d: "Multiplex",
    correct_answer: "C",
    explanation: "Full-Duplex supports simultaneous two-way transmission (e.g., telephone calls, switched Ethernet).\n\n[മലയാളം]: ഒരേ സമയം ഇരുവശത്തേക്കും ഡാറ്റ അയക്കാനും സ്വീകരിക്കാനും കഴിയുന്ന രീതിയാണ് Full-Duplex.",
    subtopic: "Module 8: Transmission Modes"
  },
  {
    id: "STMT_M8_080",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "80. What is the maximum specified cable segment length for standard Cat6 Unshielded Twisted Pair (UTP) Ethernet?",
    option_a: "50 meters",
    option_b: "100 meters",
    option_c: "250 meters",
    option_d: "500 meters",
    correct_answer: "B",
    explanation: "Standard Ethernet over UTP (Cat5e/Cat6) has a maximum channel length of 100 meters (328 feet).\n\n[മലയാളം]: സാധാരണ Cat6 UTP കേബിളിന്റെ പരമാവധി ദൂരപരിധി 100 മീറ്ററാണ്.",
    subtopic: "Module 8: Transmission Media"
  },

  // =========================================================================
  // MODULE 9: APPLICATION PROTOCOLS & SERVERS (10 Marks -> Q81 to Q90)
  // =========================================================================
  {
    id: "STMT_M9_081",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "81. Which of the following statement(s) is/are correct regarding DHCP and DNS?\n(i) DHCP uses the 4-step DORA sequence: Discover, Offer, Request, Acknowledge\n(ii) DNS resolves human-readable domain names into IP addresses\n(iii) A DNS 'A' record maps a domain name to an IPv4 address\n(iv) DNS exclusively uses Port 80",
    option_a: "Only (i) and (ii)",
    option_b: "Only (i), (ii) and (iii)",
    option_c: "Only (ii) and (iv)",
    option_d: "All of the above",
    correct_answer: "B",
    explanation: "DNS uses Port 53 (UDP/TCP), whereas Port 80 is used by HTTP. Statements (i), (ii), and (iii) are correct.\n\n[മലയാളം]: DHCP-യുടെ ക്രമം DORA ആണ്; DNS പോർട്ട് 53-ലാണ് പ്രവർത്തിക്കുന്നത് (പോർട്ട് 80 HTTP-യുടേതാണ്). (i), (ii), (iii) ശരിയാണ്.",
    subtopic: "Module 9: DHCP & DNS"
  },
  {
    id: "STMT_M9_082",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "82. Match the following Application Protocols with their default TCP/UDP ports:\n(a) SSH — (i) Port 25\n(b) HTTPS — (ii) Port 22\n(c) SMTP — (iii) Port 443\n(d) DNS — (iv) Port 53",
    option_a: "(a)-(ii), (b)-(iii), (c)-(i), (d)-(iv)",
    option_b: "(a)-(i), (b)-(iii), (c)-(ii), (d)-(iv)",
    option_c: "(a)-(ii), (b)-(i), (c)-(iii), (d)-(iv)",
    option_d: "(a)-(iii), (b)-(ii), (c)-(i), (d)-(iv)",
    correct_answer: "A",
    explanation: "SSH = 22, HTTPS = 443, SMTP = 25, DNS = 53.\n\n[മലയാളം]: SSH (22), HTTPS (443), SMTP (25), DNS (53).",
    subtopic: "Module 9: Protocol Port Numbers"
  },
  {
    id: "STMT_M9_083",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "83. Consider Statement I and Statement II regarding Remote Administration & Email Protocols:\nStatement I: SSH (Port 22) has replaced Telnet (Port 23) because SSH encrypts all traffic including passwords, whereas Telnet sends data in plain text.\nStatement II: SMTP is used for sending outgoing emails, while POP3 and IMAP are used for retrieving incoming emails.\nWhich of the above is correct?",
    option_a: "Only Statement I",
    option_b: "Only Statement II",
    option_c: "Both Statement I and Statement II",
    option_d: "Neither Statement I nor Statement II",
    correct_answer: "C",
    explanation: "Both statements are correct: SSH provides encrypted remote shell access, and SMTP handles outgoing mail while POP3/IMAP handle incoming retrieval.\n\n[മലയാളം]: SSH എൻക്രിപ്റ്റ് ചെയ്ത സുരക്ഷിത കണക്ഷൻ നൽകുന്നു (Telnet പ്ലെയിൻ ടെക്സ്റ്റ് ആണ്). ഇമെയിൽ അയക്കാൻ SMTP-യും സ്വീകരിക്കാൻ POP3/IMAP-ഉം ഉപയോഗിക്കുന്നു.",
    subtopic: "Module 9: SSH, Telnet & Email"
  },
  {
    id: "STMT_M9_084",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "84. What is the primary purpose of deploying Virtual LANs (VLANs) on a managed Ethernet switch?",
    option_a: "To physically double the speed of Cat5e cables",
    option_b: "To logically segment a network into separate broadcast domains for better security and performance",
    option_c: "To convert Ethernet into Wi-Fi without an Access Point",
    option_d: "To replace the need for IP addresses",
    correct_answer: "B",
    explanation: "VLANs logically divide a physical switch into multiple isolated broadcast domains.\n\n[മലയാളം]: ഒരു സ്വിച്ചിനുള്ളിൽ തന്നെ ലോജിക്കലായി വ്യത്യസ്ത ബ്രോഡ്കാസ്റ്റ് ഡൊമെയ്നുകൾ സൃഷ്ടിച്ച് സുരക്ഷയും വേഗതയും വർദ്ധിപ്പിക്കാനാണ് VLAN ഉപയോഗിക്കുന്നത്.",
    subtopic: "Module 9: Virtual LAN (VLAN)"
  },
  {
    id: "STMT_M9_085",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "85. Which enterprise server memory technology incorporates extra bits per word to detect and automatically correct single-bit memory errors?",
    option_a: "GDDR6",
    option_b: "ECC RAM (Error-Correcting Code)",
    option_c: "SO-DIMM",
    option_d: "ROM",
    correct_answer: "B",
    explanation: "ECC RAM detects and corrects single-bit data corruption, preventing server crashes.\n\n[മലയാളം]: സെർവറുകളിൽ മെമ്മറി എററുകൾ സ്വയം കണ്ടെത്തി തിരുത്താൻ ECC RAM ഉപയോഗിക്കുന്നു.",
    subtopic: "Module 9: Server Hardware"
  },
  {
    id: "STMT_M9_086",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "86. Which of the following statement is WRONG regarding Windows & Linux Server Administration?",
    option_a: "Active Directory Domain Services (AD DS) is the central directory database in Windows Server for managing users and computers",
    option_b: "VNC (Virtual Network Computing) commonly uses TCP Port 5900 for remote graphical desktop access",
    option_c: "Cisco Packet Tracer is a popular interactive network packet simulator tool",
    option_d: "HTTPS uses Port 80 in unencrypted plain-text mode",
    correct_answer: "D",
    explanation: "HTTPS uses TLS/SSL encryption on TCP Port 443; HTTP uses Port 80.\n\n[മലയാളം]: HTTPS എൻക്രിപ്റ്റ് ചെയ്ത രീതിയിൽ പോർട്ട് 443 ആണ് ഉപയോഗിക്കുന്നത് (പോർട്ട് 80 HTTP-യുടേതാണ്).",
    subtopic: "Module 9: Server Deployment & Protocols"
  },
  {
    id: "STMT_M9_087",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "87. In Microsoft Windows Server environments, which central directory service manages user accounts, groups, and security policies across a domain?",
    option_a: "Active Directory (AD DS)",
    option_b: "Diskpart",
    option_c: "Notepad++",
    option_d: "Samba Client",
    correct_answer: "A",
    explanation: "Active Directory Domain Services (AD DS) provides centralized authentication and policy management.\n\n[മലയാളം]: വിൻഡോസ് സെർവറിൽ യൂസർ അക്കൗണ്ടുകളും പോളിസികളും കേന്ദ്രീകൃതമായി നിയന്ത്രിക്കുന്നത് Active Directory ആണ്.",
    subtopic: "Module 9: Windows Server"
  },
  {
    id: "STMT_M9_088",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "88. Which email protocol is responsible for transmitting outgoing electronic mail from a client to a mail server or between servers?",
    option_a: "POP3",
    option_b: "IMAP",
    option_c: "SMTP",
    option_d: "FTP",
    correct_answer: "C",
    explanation: "SMTP (Simple Mail Transfer Protocol) pushes outgoing emails.\n\n[മലയാളം]: ഇമെയിലുകൾ അയക്കുന്നതിനായി ഉപയോഗിക്കുന്ന പ്രോട്ടോക്കോളാണ് SMTP.",
    subtopic: "Module 9: Email Protocols"
  },
  {
    id: "STMT_M9_089",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "89. Which transport protocol and default destination port are used when a browser accesses a secure HTTPS website?",
    option_a: "UDP Port 80",
    option_b: "TCP Port 443",
    option_c: "TCP Port 21",
    option_d: "UDP Port 69",
    correct_answer: "B",
    explanation: "HTTPS runs over TCP Port 443.\n\n[മലയാളം]: സുരക്ഷിതമായ വെബ്സൈറ്റുകൾ (HTTPS) TCP പോർട്ട് 443 വഴിയാണ് പ്രവർത്തിക്കുന്നത്.",
    subtopic: "Module 9: HTTP & HTTPS"
  },
  {
    id: "STMT_M9_090",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "90. Which network software tool is widely used as an interactive packet simulator to design and test Cisco/network topologies?",
    option_a: "Cisco Packet Tracer",
    option_b: "Rufus",
    option_c: "Audacity",
    option_d: "7-Zip",
    correct_answer: "A",
    explanation: "Cisco Packet Tracer simulates routers, switches, VLANs, and packet flows.\n\n[മലയാളം]: നെറ്റ്‌വർക്ക് ടോപ്പോളജികൾ പരീക്ഷിച്ചു പഠിക്കാൻ ഉപയോഗിക്കുന്ന സിമുലേറ്ററാണ് Cisco Packet Tracer.",
    subtopic: "Module 9: Packet Simulators"
  },

  // =========================================================================
  // MODULE 10: SECURITY, CLOUD & IT LAW (10 Marks -> Q91 to Q100)
  // =========================================================================
  {
    id: "STMT_M10_091",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "91. Which of the following statement(s) is/are correct regarding Information Security?\n(i) The three pillars of the CIA Triad are Confidentiality, Integrity, and Availability\n(ii) Phishing is a social engineering attack that tricks users into revealing sensitive credentials\n(iii) An IPS (Intrusion Prevention System) actively blocks malicious traffic, whereas an IDS only detects and alerts\n(iv) Asymmetric encryption uses the exact same single key for both encryption and decryption",
    option_a: "Only (i) and (ii)",
    option_b: "Only (i), (ii) and (iii)",
    option_c: "Only (ii) and (iv)",
    option_d: "All of the above",
    correct_answer: "B",
    explanation: "Asymmetric encryption uses a Public/Private key pair (Symmetric encryption uses a single shared key). Statements (i), (ii), and (iii) are correct.\n\n[മലയാളം]: Symmetric എൻക്രിപ്ഷനിലാണ് ഒരൊറ്റ കീ ഉപയോഗിക്കുന്നത്; Asymmetric-ൽ Public, Private എന്നീ രണ്ട് കീകൾ ഉപയോഗിക്കുന്നു. (i), (ii), (iii) ശരിയാണ്.",
    subtopic: "Module 10: Security Concepts"
  },
  {
    id: "STMT_M10_092",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "92. Match the following Cloud Service Models & Hypervisors:\n(a) IaaS — (i) Ready-to-use web software like Google Docs or Gmail\n(b) PaaS — (ii) Virtualized servers, storage, and networking (e.g., AWS EC2)\n(c) SaaS — (iii) Runtime & development platform for coders (e.g., Heroku, App Engine)\n(d) Type-1 Hypervisor — (iv) Bare-metal hypervisor running directly on hardware (e.g., VMware ESXi)",
    option_a: "(a)-(ii), (b)-(iii), (c)-(i), (d)-(iv)",
    option_b: "(a)-(i), (b)-(iii), (c)-(ii), (d)-(iv)",
    option_c: "(a)-(ii), (b)-(i), (c)-(iii), (d)-(iv)",
    option_d: "(a)-(iii), (b)-(ii), (c)-(i), (d)-(iv)",
    correct_answer: "A",
    explanation: "IaaS = Infrastructure (ii), PaaS = Platform (iii), SaaS = Software (i), Type-1 Hypervisor = Bare-metal like ESXi/KVM (iv).\n\n[മലയാളം]: IaaS -> (ii), PaaS -> (iii), SaaS -> (i), Type-1 Hypervisor -> (iv).",
    subtopic: "Module 10: Cloud & Virtualization"
  },
  {
    id: "STMT_M10_093",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "93. Consider Statement I and Statement II regarding the Indian IT Act 2000:\nStatement I: Section 66F of the IT Act 2000 (as amended in 2008) provides punishment for Cyber Terrorism.\nStatement II: Digital Signatures provide legal authentication, integrity, and non-repudiation for electronic documents under the IT Act 2000.\nWhich of the above is correct?",
    option_a: "Only Statement I",
    option_b: "Only Statement II",
    option_c: "Both Statement I and Statement II",
    option_d: "Neither Statement I nor Statement II",
    correct_answer: "C",
    explanation: "Section 66F deals with Cyber Terrorism (punishable up to life imprisonment), and Digital Signatures ensure legal validity under the IT Act 2000.\n\n[മലയാളം]: IT Act 2000 സെക്ഷൻ 66F സൈബർ ഭീകരതയ്ക്കെതിരെയുള്ള ശിക്ഷ വ്യവസ്ഥ ചെയ്യുന്നു; ഡിജിറ്റൽ സിഗ്നേച്ചറുകൾ ഇലക്ട്രോണിക് രേഖകൾക്ക് നിയമപരമായ സാധുത നൽകുന്നു.",
    subtopic: "Module 10: IT Act 2000 & Cyber Law"
  },
  {
    id: "STMT_M10_094",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "94. Which attack occurs when an attacker secretly intercepts, relays, and possibly alters communication between two parties who believe they are communicating directly with each other?",
    option_a: "Brute Force Attack",
    option_b: "Man-in-the-Middle (MitM) Attack",
    option_c: "SQL Injection",
    option_d: "Shoulder Surfing",
    correct_answer: "B",
    explanation: "In a Man-in-the-Middle (MitM) attack, the attacker positions themselves between two communicating endpoints.\n\n[മലയാളം]: രണ്ട് പേർ തമ്മിലുള്ള ആശയവിനിമയം രഹസ്യമായി ഇടയിൽ നിന്ന് ചോർത്തുകയോ മാറ്റം വരുത്തുകയോ ചെയ്യുന്ന ആക്രമണമാണ് Man-in-the-Middle (MitM).",
    subtopic: "Module 10: Network Attacks"
  },
  {
    id: "STMT_M10_095",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "95. Which of the following is an example of a Type-1 (Bare-Metal) Hypervisor that installs directly on physical server hardware without a host OS?",
    option_a: "Oracle VirtualBox",
    option_b: "VMware ESXi",
    option_c: "VMware Workstation Player",
    option_d: "DOSBox",
    correct_answer: "B",
    explanation: "VMware ESXi (and Microsoft Hyper-V / KVM) is a Type-1 bare-metal hypervisor; VirtualBox and VMware Workstation are Type-2 hosted hypervisors.\n\n[മലയാളം]: VMware ESXi ഒരു Type-1 (Bare-Metal) ഹൈപ്പർവൈസറാണ്; VirtualBox ഒരു Type-2 ഹൈപ്പർവൈസറാണ്.",
    subtopic: "Module 10: Hypervisors"
  },
  {
    id: "STMT_M10_096",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "96. Which of the following statement is WRONG regarding Cryptography & Cloud Computing?",
    option_a: "Asymmetric cryptography uses two mathematically linked keys: a Public key and a Private key",
    option_b: "Gmail and Google Docs are examples of Software as a Service (SaaS)",
    option_c: "Server virtualization enables multiple isolated Virtual Machines (VMs) to run on a single physical server",
    option_d: "In Public-Key encryption, the Private key is shared publicly with everyone on the internet",
    correct_answer: "D",
    explanation: "The Public key is shared openly, while the Private key must always remain strictly secret to the owner.\n\n[മലയാളം]: പബ്ലിക് കീ മറ്റുള്ളവരുമായി പങ്കുവെക്കാം, എന്നാൽ പ്രൈവറ്റ് കീ എപ്പോഴും രഹസ്യമായി സൂക്ഷിക്കേണ്ടതാണ്.",
    subtopic: "Module 10: Cryptography & Cloud"
  },
  {
    id: "STMT_M10_097",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "97. Which section of the Indian IT Act 2000 specifically addresses Identity Theft (fraudulently using another person's electronic signature or password)?",
    option_a: "Section 66C",
    option_b: "Section 43",
    option_c: "Section 65",
    option_d: "Section 70",
    correct_answer: "A",
    explanation: "Section 66C of the IT Act 2000 provides punishment for Identity Theft.\n\n[മലയാളം]: മറ്റൊരാളുടെ പാസ്‌വേഡോ ഡിജിറ്റൽ സിഗ്നേച്ചറോ മോഷ്ടിച്ച് ഉപയോഗിക്കുന്നതിനെതിരെ (Identity Theft) സെക്ഷൻ 66C പ്രകാരം ശിക്ഷ ലഭിക്കും.",
    subtopic: "Module 10: IT Act 2000 Sections"
  },
  {
    id: "STMT_M10_098",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "98. What is the primary difference between an Intrusion Detection System (IDS) and an Intrusion Prevention System (IPS)?",
    option_a: "IDS is hardware-only, IPS is software-only",
    option_b: "IDS passively monitors and sends alerts, whereas IPS sits inline and actively blocks threats",
    option_c: "IDS blocks viruses, IPS formats hard drives",
    option_d: "There is no difference between IDS and IPS",
    correct_answer: "B",
    explanation: "IDS is passive (detect & alert), while IPS is active/inline (detect & block/drop).\n\n[മലയാളം]: IDS നുഴഞ്ഞുകയറ്റം കണ്ടെത്തി മുന്നറിയിപ്പ് നൽകുന്നു; IPS അവയെ സജീവമായി തടയുന്നു.",
    subtopic: "Module 10: IDS vs IPS"
  },
  {
    id: "STMT_M10_099",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "99. Which Cloud Computing service model provides virtualized computing resources (VMs, storage, networks) over the internet?",
    option_a: "SaaS",
    option_b: "PaaS",
    option_c: "IaaS (Infrastructure as a Service)",
    option_d: "DaaS",
    correct_answer: "C",
    explanation: "IaaS delivers fundamental compute, storage, and networking infrastructure.\n\n[മലയാളം]: വെർച്വൽ മെഷീനുകളും സ്റ്റോറേജും നെറ്റ്‌വർക്കും നൽകുന്ന ക്ലൗഡ് മോഡലാണ് IaaS.",
    subtopic: "Module 10: Cloud Service Models"
  },
  {
    id: "STMT_M10_100",
    sheetName: "PSC_STATEMENT_MODEL_1",
    question: "100. In Information Security, what do the three letters of the 'CIA Triad' stand for?",
    option_a: "Control, Inspection, Authorization",
    option_b: "Confidentiality, Integrity, Availability",
    option_c: "Cyber, Internet, Access",
    option_d: "Cryptography, Identity, Auditing",
    correct_answer: "B",
    explanation: "The CIA Triad stands for Confidentiality, Integrity, and Availability.\n\n[മലയാളം]: ഇൻഫർമേഷൻ സെക്യൂരിറ്റിയിലെ CIA Triad എന്നാൽ Confidentiality, Integrity, Availability എന്നിവയാണ്.",
    subtopic: "Module 10: CIA Triad"
  }
];
