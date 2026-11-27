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
      id: 'profit-loss',
      field: 'Commerce',
      title: 'Profit and Loss',
      aliases: ['profit and loss', 'profit loss', 'profit', 'loss', 'labh hani', 'లాభ నష్టాలు', 'लाभ और हानि'],
      points: [
        {
          short: 'Cost price',
          label: 'Cost price (CP) is the amount paid to buy an item.',
          match: [['cost price', 'cp', 'buying price', 'purchase price', 'కొన్న', 'ఖరీదు', 'खरीद', 'kharid', 'konna']],
          followUp: {
            question: 'What do we call the price at which a shopkeeper buys goods?',
            answer: [['cost price', 'cp', 'buying price', 'purchase price', 'కొన్న', 'खरीद']],
          },
        },
        {
          short: 'Selling price',
          label: 'Selling price (SP) is the amount you get when you sell the item.',
          match: [['selling price', 'sp', 'sale price', 'sold', 'sell', 'అమ్మిన', 'అమ్మితే', 'बेच', 'ammithe', 'bech']],
          followUp: {
            question: 'What do we call the price at which goods are sold?',
            answer: [['selling price', 'sp', 'sale price', 'అమ్మిన', 'बेच']],
          },
        },
        {
          short: 'Profit',
          label: 'Profit = SP − CP. It happens when the selling price is more than the cost price.',
          match: [
            ['profit', 'gain', 'labh', 'laabh', 'labham', 'fayda', 'munafa', 'లాభం', 'लाभ', 'मुनाफा', 'फायदा'],
            ['minus', 'more than', 'greater', 'higher', 'extra', 'ekkuva', 'zyada', 'jyada', 'ఎక్కువ', 'ज़्यादा', 'ज्यादा'],
          ],
          followUp: {
            question: 'If you buy a pen for 10 rupees and sell it for 12, what is your profit?',
            answer: [['2', 'two', 'rendu', 'do', 'రెండు', 'दो']],
          },
        },
        {
          short: 'Loss',
          label: 'Loss = CP − SP. It happens when the selling price is less than the cost price.',
          match: [
            ['loss', 'nashtam', 'nuksan', 'nuksaan', 'ghata', 'hani', 'నష్టం', 'नुकसान', 'घाटा', 'हानि'],
            ['less', 'lower', 'below', 'minus', 'takkuva', 'kam', 'తక్కువ', 'कम'],
          ],
          followUp: {
            question: 'You buy a bag for 500 rupees and sell it for 450. Is it profit or loss, and how much?',
            answer: [
              ['loss', 'nashtam', 'nuksan', 'ghata', 'నష్టం', 'नुकसान', 'घाटा'],
              ['50', 'fifty', 'yabhai', 'pachas', 'యాభై', 'पचास'],
            ],
          },
        },
        {
          short: 'Profit and loss percentage',
          label: 'Profit % and loss % are always calculated on the cost price.',
          match: [
            ['percent', 'percentage', 'shatam', 'pratishat', 'శాతం', 'प्रतिशत'],
            ['cost price', 'cp', 'buying price', 'కొన్న', 'खरीद'],
          ],
          followUp: {
            question: 'On which price do we always calculate profit percentage?',
            answer: [['cost price', 'cp', 'buying price', 'కొన్న', 'खरीद']],
          },
        },
        {
          short: 'Discount',
          label: 'Discount is given on the marked price (MRP) and reduces the selling price.',
          match: [
            ['discount', 'rebate', 'offer', 'chhoot', 'డిస్కౌంట్', 'छूट', 'डिस्काउंट'],
            ['marked price', 'mrp', 'list price', 'printed price', 'label price', 'reduce', 'less', 'takkuva', 'kam'],
          ],
          followUp: {
            question: 'A shirt has an MRP of 1000 rupees with a 10 percent discount. How much do you pay?',
            answer: [['900', 'nine hundred', 'తొమ్మిది వందలు', 'नौ सौ']],
          },
        },
      ],
      mistakes: [
        'Calculating profit % on the selling price instead of the cost price.',
        'Mixing up the marked price (MRP) with the cost price.',
        'Adding discount % and profit % directly instead of working step by step.',
      ],
      glossary: { prophet: 'profit', prophets: 'profit', 'cost prize': 'cost price', 'selling prize': 'selling price',
        'cost prise': 'cost price', 'sale prize': 'sale price', 'discounts': 'discount', 'm r p': 'mrp' },
      confirm: { lost: 'loss', prize: 'price' },
      sample: 'Cost price ante we buy the item at that price, selling price is the price at which we sell it. ' +
        'If selling price is more than cost price we get profit, profit is SP minus CP. If we sell for less than ' +
        'cost price it is a loss. Profit percentage is always calculated on cost price. Discount is given on the ' +
        'marked price, so the selling price becomes less.',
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
