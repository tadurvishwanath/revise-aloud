/*
 * Revise Aloud — sample chapters.
 * Each chapter has six key points, three common mistakes, a glossary of
 * mishearings and a follow-up question per point.
 * `match` is a list of groups: a point counts as explained when the student
 * says at least one phrase from EVERY group (English, Hindi or Telugu).
 */
(function (root) {
  const CHAPTERS = [
    {
      id: 'fixed-variable',
      field: 'Commerce',
      title: 'Fixed Cost vs Variable Cost',
      aliases: ['fixed cost vs variable cost', 'fixed cost and variable cost', 'fixed and variable cost',
        'fixed vs variable', 'fixed cost', 'variable cost', 'cost behaviour', 'cost behavior',
        'స్థిర వ్యయం', 'स्थिर लागत'],
      points: [
        {
          short: 'Fixed cost',
          label: 'Fixed cost stays the same in total, whether you produce more or less (within a range).',
          match: [
            ['fixed cost', 'fixed costs', 'fixed', 'sthira', 'స్థిర', 'स्थिर', 'फिक्स्ड'],
            ['same', 'constant', 'does not change', 'doesn t change', 'doesnt change', 'don t change', 'not change',
              'no change', 'remain', 'remains', 'unchanged', 'maradu', 'maaradu', 'badalta nahi', 'badalti nahi',
              'మారదు', 'नहीं बदल'],
          ],
          followUp: {
            question: 'A factory makes zero units this month. Which cost does it still have to pay: fixed or variable?',
            answer: [['fixed', 'sthira', 'స్థిర', 'स्थिर', 'फिक्स्ड']],
          },
        },
        {
          short: 'Examples of fixed cost',
          label: 'Examples of fixed cost: rent, manager salary, insurance, depreciation.',
          match: [['rent', 'salary', 'salaries', 'insurance', 'depreciation', 'emi', 'kiraya', 'adde', 'jeetham',
            'అద్దె', 'జీతం', 'किराया', 'वेतन', 'तनख्वाह']],
          followUp: {
            question: 'Give one example of a fixed cost for a small shop.',
            answer: [['rent', 'salary', 'salaries', 'insurance', 'depreciation', 'emi', 'kiraya', 'adde',
              'అద్దె', 'జీతం', 'किराया', 'वेतन']],
          },
        },
        {
          short: 'Variable cost',
          label: 'Variable cost changes in total with output: more units, more variable cost.',
          match: [
            ['variable cost', 'variable costs', 'variable', 'వేరియబుల్', 'परिवर्तनशील', 'वेरिएबल'],
            ['change', 'changes', 'increase', 'increases', 'more', 'proportion', 'depends', 'depend', 'perugu',
              'perugutundi', 'peruguthundi', 'perigithe', 'badhta', 'badhti', 'పెరుగు', 'మారు', 'बढ़', 'बदल'],
          ],
          followUp: {
            question: 'If production doubles, what happens to the total variable cost?',
            answer: [['double', 'doubles', 'doubled', 'twice', 'two times', '2 times', 'increase', 'increases',
              'rettimpu', 'doguna', 'రెట్టింపు', 'दोगुना', 'बढ़']],
          },
        },
        {
          short: 'Examples of variable cost',
          label: 'Examples of variable cost: raw material, packing, fuel, sales commission, piece-rate wages.',
          match: [['raw material', 'raw materials', 'material', 'materials', 'packing', 'packaging', 'fuel',
            'commission', 'piece rate', 'direct labour', 'direct labor', 'wages', 'mudi saruku', 'kachcha maal',
            'ముడి', 'సరుకు', 'कच्चा', 'माल']],
          followUp: {
            question: 'Give one example of a variable cost.',
            answer: [['raw material', 'material', 'packing', 'packaging', 'fuel', 'commission', 'wages', 'piece rate',
              'ముడి', 'సరుకు', 'कच्चा']],
          },
        },
        {
          short: 'Per-unit behaviour',
          label: 'Per unit, fixed cost falls as output rises, while variable cost per unit stays the same.',
          match: [
            ['per unit', 'each unit', 'one unit', 'unit ki', 'ప్రతి యూనిట్', 'యూనిట్ కి', 'प्रति यूनिट', 'हर यूनिट'],
            ['decrease', 'decreases', 'falls', 'fall', 'reduce', 'reduces', 'comes down', 'goes down', 'less',
              'takkuva', 'taggutundi', 'kam', 'ghat', 'తగ్గు', 'घट', 'कम'],
          ],
          followUp: {
            question: 'Rent is 10,000 rupees a month. If you make 100 units, what is the rent per unit?',
            answer: [['100', 'hundred', 'vanda', 'sau', 'వంద', 'सौ']],
          },
        },
        {
          short: 'Total cost',
          label: 'Total cost = fixed cost + variable cost.',
          match: [
            ['total cost', 'total costs', 'motham', 'kul lagat', 'మొత్తం', 'कुल लागत'],
            ['fixed', 'plus', 'add', 'sum', 'together', 'kalipi', 'జోడించి', 'కలిపి', 'जोड़'],
          ],
          followUp: {
            question: 'Fixed cost is 5,000 rupees and variable cost is 3,000 rupees. What is the total cost?',
            answer: [['8000', '8 000', 'eight thousand', 'enimidi velu', 'aath hazar', 'ఎనిమిది వేలు', 'आठ हजार']],
          },
        },
      ],
      mistakes: [
        'Saying fixed cost never changes. It stays fixed only within a range of output and time; rent can still rise next year.',
        'Mixing up total and per unit: total variable cost changes with output, but variable cost per unit stays the same.',
        'Calling piece-rate wages a fixed cost. If pay depends on units made, it is a variable cost.',
      ],
      glossary: { 'fix cost': 'fixed cost', 'fixed cast': 'fixed cost', 'variable cast': 'variable cost',
        'very able': 'variable', 'vary able': 'variable', 'raw meterial': 'raw material', 'packaging': 'packing',
        torrent: 'rent', rant: 'rent', rend: 'rent', 'hundred rupees': '100 rupees' },
      confirm: { vegetable: 'variable', cast: 'cost' },
      sample: 'Fixed cost is the cost which remains the same whatever the production, like rent, salary of the ' +
        'manager and insurance. Variable cost changes with production, if we make more units the variable cost ' +
        'increases, for example raw material and packing. Per unit, fixed cost comes down when we produce more ' +
        'units, but variable cost per unit stays the same. Total cost is fixed cost plus variable cost.',
    },
    {
      id: 'human-heart',
      field: 'Medicine',
      title: 'The Human Heart',
      aliases: ['human heart', 'the heart', 'heart', 'గుండె', 'दिल', 'हृदय', 'gunde', 'dil'],
      points: [
        {
          short: 'What the heart does',
          label: 'The heart is a muscle that pumps blood through the body.',
          match: [
            ['pump', 'pumping', 'beat', 'beats', 'push', 'పంప్', 'కొట్టుకుంటుంది', 'पंप', 'धड़क'],
            ['blood', 'rakt', 'rakth', 'raktham', 'khoon', 'రక్తం', 'खून', 'रक्त'],
          ],
          followUp: {
            question: 'What does the heart pump through the body?',
            answer: [['blood', 'rakt', 'raktham', 'khoon', 'రక్తం', 'खून', 'रक्त']],
          },
        },
        {
          short: 'Four chambers',
          label: 'The heart has four chambers: two atria on top and two ventricles below.',
          match: [['four chambers', '4 chambers', 'four parts', '4 parts', 'four rooms', 'atria', 'atrium',
            'ventricle', 'ventricles', 'నాలుగు', 'चार']],
          followUp: {
            question: 'How many chambers does the human heart have?',
            answer: [['4', 'four', 'naalugu', 'char', 'నాలుగు', 'चार']],
          },
        },
        {
          short: 'Right side and lungs',
          label: 'The right side sends blood to the lungs to pick up oxygen.',
          match: [
            ['lung', 'lungs', 'ఊపిరితిత్తు', 'फेफड़', 'fefde', 'phephde'],
            ['oxygen', 'oxygenated', 'fresh', 'pure', 'ఆక్సిజన్', 'ऑक्सीजन', 'शुद्ध'],
          ],
          followUp: {
            question: 'Where does the right side of the heart send blood?',
            answer: [['lung', 'lungs', 'ఊపిరితిత్తు', 'फेफड़']],
          },
        },
        {
          short: 'Left side and the body',
          label: 'The left side pumps oxygen-rich blood to the whole body.',
          match: [
            ['left', 'yedama', 'baayan', 'ఎడమ', 'बाएं', 'बायां'],
            ['body', 'whole body', 'all parts', 'organs', 'sharir', 'శరీరం', 'शरीर'],
          ],
          followUp: {
            question: 'Which side of the heart pumps blood to the whole body?',
            answer: [['left', 'yedama', 'baayan', 'ఎడమ', 'बाएं']],
          },
        },
        {
          short: 'Valves',
          label: 'Valves keep blood flowing in one direction and stop it going back.',
          match: [['valve', 'valves', 'వాల్వ్', 'वाल्व']],
          followUp: {
            question: 'What stops blood from flowing backwards in the heart?',
            answer: [['valve', 'valves', 'వాల్వ్', 'वाल्व']],
          },
        },
        {
          short: 'Heart rate',
          label: 'A normal resting heart rate is about 60 to 100 beats per minute.',
          match: [['heart rate', 'pulse', 'beats per minute', '60', 'sixty', '72', '100', 'nadi', 'నాడి', 'नाड़ी', 'धड़कन']],
          followUp: {
            question: 'Roughly, what is a normal resting heart rate for an adult?',
            answer: [['60', 'sixty', '70', '72', 'seventy', '80', 'eighty', '100', 'hundred']],
          },
        },
      ],
      mistakes: [
        'Thinking all arteries carry pure blood. The pulmonary artery carries impure blood to the lungs.',
        'Mixing up atria (they receive blood) and ventricles (they pump blood out).',
        'Forgetting that the left ventricle has the thickest wall because it pumps to the whole body.',
      ],
      glossary: { 'vent rickle': 'ventricle', ventrical: 'ventricle', ventricals: 'ventricles', lunges: 'lungs',
        oxigen: 'oxygen', 'heart beat': 'heartbeat', 'a tria': 'atria', 'pump s': 'pumps' },
      confirm: { walls: 'valves', lunch: 'lungs' },
      sample: 'The heart is a muscle which pumps blood to the whole body. It has four chambers, two atria on top ' +
        'and two ventricles below. The right side sends blood to the lungs to take oxygen. The left side pumps ' +
        'the oxygen blood to the whole body. Valves make sure blood goes only in one direction. Normal pulse is ' +
        'around 72 beats per minute.',
    },
    {
      id: 'electricity',
      field: 'Engineering',
      title: 'Basics of Electricity',
      aliases: ['basics of electricity', 'electricity', 'current electricity', 'electric current', 'విద్యుత్',
        'కరెంట్', 'बिजली', 'vidyut', 'bijli'],
      points: [
        {
          short: 'Electric current',
          label: 'Electric current is the flow of electric charge (electrons).',
          match: [
            ['current', 'flow', 'కరెంట్', 'करंट', 'प्रवाह'],
            ['charge', 'charges', 'electron', 'electrons', 'ఎలక్ట్రాన్', 'इलेक्ट्रॉन'],
          ],
          followUp: {
            question: 'In one line, what is electric current?',
            answer: [['flow', 'moving', 'movement', 'प्रवाह'], ['charge', 'charges', 'electron', 'electrons']],
          },
        },
        {
          short: 'Voltage',
          label: 'Voltage is the push that makes current flow. It is measured in volts.',
          match: [['voltage', 'potential difference', 'volt', 'volts', 'వోల్టేజ్', 'वोल्टेज']],
          followUp: {
            question: 'What is the unit of voltage?',
            answer: [['volt', 'volts', 'v', 'వోల్ట్', 'वोल्ट']],
          },
        },
        {
          short: 'Resistance',
          label: 'Resistance opposes the flow of current. It is measured in ohms.',
          match: [['resistance', 'resistor', 'ohm', 'ohms', 'oppose', 'opposes', 'రెసిస్టెన్స్', 'प्रतिरोध']],
          followUp: {
            question: 'What is the unit of resistance?',
            answer: [['ohm', 'ohms', 'ఓమ్', 'ओम']],
          },
        },
        {
          short: "Ohm's law",
          label: "Ohm's law: V = I × R, which means voltage = current × resistance.",
          match: [['ohm s law', 'ohms law', 'ohm law', 'v equals i r', 'v is equal to i into r', 'i into r', 'ir',
            'current into resistance', 'current times resistance', 'current multiplied by resistance']],
          followUp: {
            question: 'A bulb has 10 ohms resistance and 2 amperes of current. What is the voltage?',
            answer: [['20', 'twenty', 'iravai', 'bees', 'ఇరవై', 'बीस']],
          },
        },
        {
          short: 'Closed circuit',
          label: 'Current flows only when the circuit is closed (complete).',
          match: [
            ['circuit', 'loop', 'path', 'wire', 'సర్క్యూట్', 'सर्किट'],
            ['closed', 'close', 'complete', 'switch on', 'connected', 'open', 'break', 'broken'],
          ],
          followUp: {
            question: 'Why does a bulb go off when you switch it off?',
            answer: [['open', 'break', 'broken', 'incomplete', 'not complete', 'disconnect', 'disconnected', 'cut', 'circuit']],
          },
        },
        {
          short: 'Electric power',
          label: 'Power = voltage × current. It is measured in watts.',
          match: [['power', 'watt', 'watts', 'పవర్', 'शक्ति', 'पावर']],
          followUp: {
            question: 'In which unit do we measure electric power?',
            answer: [['watt', 'watts', 'kilowatt', 'వాట్', 'वाट']],
          },
        },
      ],
      mistakes: [
        'Thinking current gets used up in a bulb. The same current flows in and out.',
        'Mixing up voltage (the push) and current (the flow).',
        'Forgetting units: volts, amperes, ohms and watts.',
      ],
      glossary: { "home's law": 'ohms law', 'homes law': 'ohms law', 'owns law': 'ohms law', 'volt age': 'voltage',
        'resist ants': 'resistance', 'what s': 'watts', 'circuits': 'circuit' },
      confirm: { home: 'ohm', homes: 'ohms' },
      sample: 'Electric current is the flow of electrons in a wire. Voltage is the push which makes the current ' +
        'flow, measured in volts. Resistance opposes the current and its unit is ohms. Ohms law says V is equal ' +
        'to I into R. Current flows only when the circuit is closed. Power is voltage into current and we ' +
        'measure it in watts.',
    },
  ];

  if (typeof module === 'object' && module.exports) module.exports = CHAPTERS;
  else root.REVISE_CHAPTERS = CHAPTERS;
})(typeof self !== 'undefined' ? self : this);
