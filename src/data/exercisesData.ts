import { ExerciseMeta, Question } from '../types';

export const EXERCISES_META: ExerciseMeta[] = [
  {
    id: 'ex1_a',
    unit: 3,
    number: 1,
    part: 'A',
    title: 'Exercise 1A: Practice with Idioms',
    subtitle: 'Sentences with Idioms',
    subtitleVi: 'Thành ngữ trong câu',
    instruction: 'Listen to the spoken sentence. Which of the given options is correct?',
    instructionVi: 'Lắng nghe câu nói. Lựa chọn nào dưới đây là đúng?',
    description: 'Practice understanding common English idioms used in everyday spoken sentences.',
    descriptionVi: 'Rèn luyện khả năng hiểu các thành ngữ tiếng Anh phổ biến trong câu nói hàng ngày.',
    questionCount: 10,
    type: 'time_sentence'
  },
  {
    id: 'ex1_b',
    unit: 3,
    number: 1,
    part: 'B',
    title: 'Exercise 1B: Practice with Idioms',
    subtitle: 'Conversations with Idioms',
    subtitleVi: 'Thành ngữ trong đoạn hội thoại',
    instruction: 'Listen to the conversations. Which of the given options is correct?',
    instructionVi: 'Lắng nghe đoạn hội thoại. Lựa chọn nào dưới đây là đúng?',
    description: 'Understand conversational idioms and colloquial expressions in dialogue context.',
    descriptionVi: 'Hiểu các thành ngữ và quán ngữ hội thoại trong ngữ cảnh giao tiếp thực tế.',
    questionCount: 10,
    type: 'time_dialogue'
  },
  {
    id: 'ex2',
    unit: 3,
    number: 2,
    part: null,
    title: 'Exercise 2: Practice with Phrasal Verbs',
    subtitle: 'Sentences with Phrasal Verbs',
    subtitleVi: 'Động từ ghép trong tiếng Anh',
    instruction: 'Listen to the spoken sentence. Which of the given expressions can be substituted in the spoken statement?',
    instructionVi: 'Lắng nghe câu nói. Lựa chọn nào có thể thay thế cụm từ trong câu?',
    description: 'Master phrasal verbs like get over, make of, bring off, take after, turn down, put across, look up to, and run into.',
    descriptionVi: 'Nắm vững các động từ ghép thông dụng như get over, make of, bring off, take after, turn down, put across, look up to, run into.',
    questionCount: 8,
    type: 'quantity_dialogue'
  },
  {
    id: 'ex3',
    unit: 3,
    number: 3,
    part: null,
    title: 'Exercise 3: Practice with Other Expressions',
    subtitle: 'Sentences with Other Expressions',
    subtitleVi: 'Cụm diễn đạt thông dụng khác',
    instruction: 'Listen to the spoken sentence. Which of the given options is correct?',
    instructionVi: 'Lắng nghe câu nói. Lựa chọn nào dưới đây là đúng?',
    description: 'Understand fixed English expressions like in the long run, little by little, right away, time after time, state of affairs, and talk of the town.',
    descriptionVi: 'Hiểu các cụm diễn đạt cố định như in the long run, little by little, right away, time after time, state of affairs, talk of the town.',
    questionCount: 6,
    type: 'comparison_sentence'
  }
];

export const QUESTIONS_DATA: Question[] = [
  // ==========================================
  // EXERCISE 1 PART A: Practice with Idioms (10 Questions)
  // ==========================================
  {
    id: 'ex1_a_1',
    unit: 3,
    exercise: 1,
    part: 'A',
    exerciseTitle: 'Exercise 1A: Practice with Idioms',
    questionNumber: 1,
    targetWord: "play to their heart's content",
    script: "My children play to their heart's content.",
    options: [
      { id: 'opt_1', text: 'The children are happy because they can play.', isCorrect: false, explanationNote: "Does not capture the full meaning of 'to one's heart's content'." },
      { id: 'opt_2', text: 'The children play as much as they want.', isCorrect: true, explanationNote: "'To one's heart's content' means as much or as long as one desires." }
    ],
    correctAnswerId: 'opt_2',
    correctAnswerText: 'The children play as much as they want.',
    detailedExplanation: "The idiom 'to one's heart's content' means as much or as long as one desires until completely satisfied. Therefore, the children play as much as they want.",
    detailedExplanationVi: "Thành ngữ 'to one's heart's content' nghĩa là thỏa thích, bao nhiêu tùy thích cho đến khi hoàn toàn hài lòng. Do đó, bọn trẻ chơi bao nhiêu tùy thích.",
    phoneticTip: "to one's heart's content = as much as wanted",
    grammarCategory: 'Idiom: Emotion & Satisfaction'
  },
  {
    id: 'ex1_a_2',
    unit: 3,
    exercise: 1,
    part: 'A',
    exerciseTitle: 'Exercise 1A: Practice with Idioms',
    questionNumber: 2,
    targetWord: 'beside herself with joy',
    script: 'When Julia passed the exam at last, she was beside herself with joy.',
    options: [
      { id: 'opt_1', text: 'Julia celebrated her success with her friend.', isCorrect: false, explanationNote: 'Incorrect interpretation.' },
      { id: 'opt_2', text: 'Julia was very happy.', isCorrect: true, explanationNote: "'Beside oneself with joy' means overwhelmed with intense happiness." }
    ],
    correctAnswerId: 'opt_2',
    correctAnswerText: 'Julia was very happy.',
    detailedExplanation: "'Beside oneself with joy' means overwhelmed by intense emotion, specifically being extremely happy and overjoyed.",
    detailedExplanationVi: "Thành ngữ 'beside oneself with joy' nghĩa là cực kỳ vui mừng, sung sướng đến phát cuồng. Do đó, Julia rất hạnh phúc.",
    phoneticTip: 'beside oneself with joy = extremely happy',
    grammarCategory: 'Idiom: Extreme Emotion'
  },
  {
    id: 'ex1_a_3',
    unit: 3,
    exercise: 1,
    part: 'A',
    exerciseTitle: 'Exercise 1A: Practice with Idioms',
    questionNumber: 3,
    targetWord: 'flew into a rage',
    script: 'Unable to control himself, Tom flew into a rage.',
    options: [
      { id: 'opt_1', text: 'Tom was extremely angry.', isCorrect: true, explanationNote: "'Fly into a rage' means to suddenly become extremely angry." },
      { id: 'opt_2', text: 'Tom went by flight.', isCorrect: false, explanationNote: "Literal misinterpretation of 'flew'." }
    ],
    correctAnswerId: 'opt_1',
    correctAnswerText: 'Tom was extremely angry.',
    detailedExplanation: "'Fly into a rage' means to suddenly become furious or lose one's temper violently.",
    detailedExplanationVi: "Thành ngữ 'fly into a rage' có nghĩa là nổi giận đùng đùng, cực kỳ tức giận.",
    phoneticTip: 'fly into a rage = become very angry',
    grammarCategory: 'Idiom: Anger & Temper'
  },
  {
    id: 'ex1_a_4',
    unit: 3,
    exercise: 1,
    part: 'A',
    exerciseTitle: 'Exercise 1A: Practice with Idioms',
    questionNumber: 4,
    targetWord: 'poking his nose into',
    script: "I don't like John poking his nose into my personal life.",
    options: [
      { id: 'opt_1', text: 'John has a dirty long nose.', isCorrect: false, explanationNote: 'Literal misinterpretation.' },
      { id: 'opt_2', text: 'John has an interfering nature.', isCorrect: true, explanationNote: "'Poke one's nose into something' means to meddle or interfere in private matters." }
    ],
    correctAnswerId: 'opt_2',
    correctAnswerText: 'John has an interfering nature.',
    detailedExplanation: "'Poke one's nose into something' means to interfere in or pry into other people's private business. Thus, John has an interfering nature.",
    detailedExplanationVi: "Thành ngữ 'poke one's nose into something' nghĩa là xía mũi vào / can thiệp vào chuyện riêng của người khác.",
    phoneticTip: "poke one's nose into = interfere",
    grammarCategory: 'Idiom: Privacy & Behavior'
  },
  {
    id: 'ex1_a_5',
    unit: 3,
    exercise: 1,
    part: 'A',
    exerciseTitle: 'Exercise 1A: Practice with Idioms',
    questionNumber: 5,
    targetWord: 'head over heels in love',
    script: 'Rita and Robert are head over heels in love.',
    options: [
      { id: 'opt_1', text: 'Robert and Rita are deeply in love.', isCorrect: true, explanationNote: "'Head over heels in love' means completely and deeply in love." },
      { id: 'opt_2', text: 'Rita and Robert bang their heads and heels.', isCorrect: false, explanationNote: 'Literal misinterpretation.' }
    ],
    correctAnswerId: 'opt_1',
    correctAnswerText: 'Robert and Rita are deeply in love.',
    detailedExplanation: "'Head over heels in love' is an idiom that means completely, deeply, and passionately in love.",
    detailedExplanationVi: "Thành ngữ 'head over heels in love' nghĩa là yêu say đắm, yêu tha thiết.",
    phoneticTip: 'head over heels = deeply in love',
    grammarCategory: 'Idiom: Relationships'
  },
  {
    id: 'ex1_a_6',
    unit: 3,
    exercise: 1,
    part: 'A',
    exerciseTitle: 'Exercise 1A: Practice with Idioms',
    questionNumber: 6,
    targetWord: "didn't lift a finger",
    script: "I was really surprised. Sam didn't lift a finger during the preparation of the program.",
    options: [
      { id: 'opt_1', text: 'Sam had some problem with his finger.', isCorrect: false, explanationNote: 'Literal misinterpretation.' },
      { id: 'opt_2', text: "Sam didn't do anything at all.", isCorrect: true, explanationNote: "'Not lift a finger' means to make no effort whatsoever to help." }
    ],
    correctAnswerId: 'opt_2',
    correctAnswerText: "Sam didn't do anything at all.",
    detailedExplanation: "'Not lift a finger' means to make no effort to help or do any work at all.",
    detailedExplanationVi: "Thành ngữ 'not lift a finger' nghĩa là không động tay động chân, không giúp đỡ gì cả.",
    phoneticTip: 'not lift a finger = do nothing',
    grammarCategory: 'Idiom: Effort & Assistance'
  },
  {
    id: 'ex1_a_7',
    unit: 3,
    exercise: 1,
    part: 'A',
    exerciseTitle: 'Exercise 1A: Practice with Idioms',
    questionNumber: 7,
    targetWord: 'foot the bill',
    script: "I know you're going to foot the bill tonight.",
    options: [
      { id: 'opt_1', text: 'You are going to pay the bill.', isCorrect: true, explanationNote: "'Foot the bill' means to pay for something." },
      { id: 'opt_2', text: 'You are going to step on the bill.', isCorrect: false, explanationNote: 'Literal misinterpretation.' }
    ],
    correctAnswerId: 'opt_1',
    correctAnswerText: 'You are going to pay the bill.',
    detailedExplanation: "'Foot the bill' is an idiom meaning to pay the total cost or cover the expense for something.",
    detailedExplanationVi: "Thành ngữ 'foot the bill' có nghĩa là thanh toán tiền, trả hóa đơn.",
    phoneticTip: 'foot the bill = pay the bill',
    grammarCategory: 'Idiom: Money & Expense'
  },
  {
    id: 'ex1_a_8',
    unit: 3,
    exercise: 1,
    part: 'A',
    exerciseTitle: 'Exercise 1A: Practice with Idioms',
    questionNumber: 8,
    targetWord: 'made my hair stand on end',
    script: 'That film really made my hair stand on end.',
    options: [
      { id: 'opt_1', text: 'I was frightened while watching the film.', isCorrect: true, explanationNote: "'Make one's hair stand on end' means to frighten or terrify someone." },
      { id: 'opt_2', text: 'I stood at the end and watched the film.', isCorrect: false, explanationNote: 'Literal misinterpretation.' }
    ],
    correctAnswerId: 'opt_1',
    correctAnswerText: 'I was frightened while watching the film.',
    detailedExplanation: "'Make one's hair stand on end' means to frighten or terrify someone deeply.",
    detailedExplanationVi: "Thành ngữ 'make one's hair stand on end' nghĩa là làm cho dựng tóc móc đầu, cực kỳ sợ hãi.",
    phoneticTip: 'make hair stand on end = frighten someone',
    grammarCategory: 'Idiom: Fear & Horror'
  },
  {
    id: 'ex1_a_9',
    unit: 3,
    exercise: 1,
    part: 'A',
    exerciseTitle: 'Exercise 1A: Practice with Idioms',
    questionNumber: 9,
    targetWord: "pull her weight",
    script: "Her team members complain that Meena doesn't pull her weight.",
    options: [
      { id: 'opt_1', text: "Meena doesn't do her share of work.", isCorrect: true, explanationNote: "'Pull one's weight' means to do one's fair share of work in a group." },
      { id: 'opt_2', text: "Meena doesn't do anything to reduce her weight.", isCorrect: false, explanationNote: 'Literal misinterpretation.' }
    ],
    correctAnswerId: 'opt_1',
    correctAnswerText: "Meena doesn't do her share of work.",
    detailedExplanation: "'Pull one's weight' means to do one's fair share of work or responsibility in a team.",
    detailedExplanationVi: "Thành ngữ 'pull one's weight' nghĩa là làm tròn trách nhiệm / đóng góp phần việc tương xứng của mình.",
    phoneticTip: 'pull one weight = do one share of work',
    grammarCategory: 'Idiom: Work & Responsibility'
  },
  {
    id: 'ex1_a_10',
    unit: 3,
    exercise: 1,
    part: 'A',
    exerciseTitle: 'Exercise 1A: Practice with Idioms',
    questionNumber: 10,
    targetWord: 'call it a day',
    script: "Oh, it's already 6 o'clock. I think we should call it a day.",
    options: [
      { id: 'opt_1', text: 'I think we should give a name to the day.', isCorrect: false, explanationNote: 'Literal misinterpretation.' },
      { id: 'opt_2', text: 'I think we should end work for the day.', isCorrect: true, explanationNote: "'Call it a day' means to stop working for the rest of the day." }
    ],
    correctAnswerId: 'opt_2',
    correctAnswerText: 'I think we should end work for the day.',
    detailedExplanation: "'Call it a day' means to stop working or cease an activity for the remainder of the day.",
    detailedExplanationVi: "Thành ngữ 'call it a day' nghĩa là kết thúc công việc trong ngày, nghỉ tay.",
    phoneticTip: 'call it a day = finish working for today',
    grammarCategory: 'Idiom: Work & Routines'
  },

  // ==========================================
  // EXERCISE 1 PART B: Practice with Idioms (10 Questions)
  // ==========================================
  {
    id: 'ex1_b_1',
    unit: 3,
    exercise: 1,
    part: 'B',
    exerciseTitle: 'Exercise 1B: Practice with Idioms',
    questionNumber: 1,
    targetWord: 'down in the dumps',
    script: "— What's wrong with Rita these days?\n— Yes, she certainly looks down in the dumps.",
    options: [
      { id: 'opt_1', text: 'Rita dumps rubbish everywhere.', isCorrect: false, explanationNote: 'Literal misinterpretation.' },
      { id: 'opt_2', text: 'Rita seems depressed.', isCorrect: true, explanationNote: "'Down in the dumps' means feeling sad or depressed." }
    ],
    correctAnswerId: 'opt_2',
    correctAnswerText: 'Rita seems depressed.',
    detailedExplanation: "'Down in the dumps' is an informal idiom meaning feeling sad, gloomy, or depressed.",
    detailedExplanationVi: "Thành ngữ 'down in the dumps' có nghĩa là buồn bã, chán nản, u sầu.",
    phoneticTip: 'down in the dumps = depressed / sad',
    grammarCategory: 'Idiom: Feelings & Mood'
  },
  {
    id: 'ex1_b_2',
    unit: 3,
    exercise: 1,
    part: 'B',
    exerciseTitle: 'Exercise 1B: Practice with Idioms',
    questionNumber: 2,
    targetWord: "a stone's throw",
    script: "— Where's your office?\n— It's just a stone's throw from here.",
    options: [
      { id: 'opt_1', text: 'It is quite near.', isCorrect: true, explanationNote: "'A stone's throw' means a very short distance / very close." },
      { id: 'opt_2', text: 'It is very far.', isCorrect: false, explanationNote: 'Opposite meaning.' }
    ],
    correctAnswerId: 'opt_1',
    correctAnswerText: 'It is quite near.',
    detailedExplanation: "'A stone's throw' means a short distance away, very near or close by.",
    detailedExplanationVi: "Thành ngữ 'a stone's throw' nghĩa là cách đây không xa, rất gần.",
    phoneticTip: "a stone's throw = very close by",
    grammarCategory: 'Idiom: Distance'
  },
  {
    id: 'ex1_b_3',
    unit: 3,
    exercise: 1,
    part: 'B',
    exerciseTitle: 'Exercise 1B: Practice with Idioms',
    questionNumber: 3,
    targetWord: 'catch a ride',
    script: "— Can I catch a ride with you?\n— Hurry up!",
    options: [
      { id: 'opt_1', text: 'Take a lift.', isCorrect: true, explanationNote: "'Catch a ride' means to get a lift in someone's vehicle." },
      { id: 'opt_2', text: 'Catch the woman.', isCorrect: false, explanationNote: 'Literal misinterpretation.' }
    ],
    correctAnswerId: 'opt_1',
    correctAnswerText: 'Take a lift.',
    detailedExplanation: "'Catch a ride' means to get a ride or take a lift in another person's vehicle.",
    detailedExplanationVi: "Thành ngữ 'catch a ride' có nghĩa là đi nhờ xe / quá giang.",
    phoneticTip: 'catch a ride = take a lift',
    grammarCategory: 'Idiom: Travel & Transport'
  },
  {
    id: 'ex1_b_4',
    unit: 3,
    exercise: 1,
    part: 'B',
    exerciseTitle: 'Exercise 1B: Practice with Idioms',
    questionNumber: 4,
    targetWord: 'rings a bell',
    script: "— Do you know Ravi Thapa?\n— That name rings a bell.",
    options: [
      { id: 'opt_1', text: "The man doesn't know Ravi Thapa.", isCorrect: false, explanationNote: 'Incorrect.' },
      { id: 'opt_2', text: 'The man might know Ravi Thapa.', isCorrect: true, explanationNote: "'Ring a bell' means to sound vaguely familiar." }
    ],
    correctAnswerId: 'opt_2',
    correctAnswerText: 'The man might know Ravi Thapa.',
    detailedExplanation: "'Ring a bell' means to sound familiar or remind someone of something, suggesting he might know the person.",
    detailedExplanationVi: "Thành ngữ 'ring a bell' nghĩa là nghe quen quen, có vẻ quen thuộc.",
    phoneticTip: 'ring a bell = sound familiar',
    grammarCategory: 'Idiom: Memory & Recognition'
  },
  {
    id: 'ex1_b_5',
    unit: 3,
    exercise: 1,
    part: 'B',
    exerciseTitle: 'Exercise 1B: Practice with Idioms',
    questionNumber: 5,
    targetWord: 'money to burn',
    script: "— Roshan is throwing a party tomorrow.\n— He really has money to burn.",
    options: [
      { id: 'opt_1', text: 'Roshan has a lot of money.', isCorrect: true, explanationNote: "'Money to burn' means having a lot of money to spend freely." },
      { id: 'opt_2', text: 'Roshan sets money on fire during parties.', isCorrect: false, explanationNote: 'Literal misinterpretation.' }
    ],
    correctAnswerId: 'opt_1',
    correctAnswerText: 'Roshan has a lot of money.',
    detailedExplanation: "'Money to burn' means having an abundance of excess money to spend freely or lavishly.",
    detailedExplanationVi: "Thành ngữ 'money to burn' nghĩa là có rất nhiều tiền, thừa mứa tiền bạc để tiêu xài.",
    phoneticTip: 'money to burn = wealthy / rich',
    grammarCategory: 'Idiom: Wealth & Money'
  },
  {
    id: 'ex1_b_6',
    unit: 3,
    exercise: 1,
    part: 'B',
    exerciseTitle: 'Exercise 1B: Practice with Idioms',
    questionNumber: 6,
    targetWord: 'oddball',
    script: "— By the way, how do you find Mr. Regmi?\n— Well, I find him a bit of an oddball.",
    options: [
      { id: 'opt_1', text: 'He is a little strange.', isCorrect: true, explanationNote: "'An oddball' is an eccentric or strange person." },
      { id: 'opt_2', text: 'He plays football at odd times.', isCorrect: false, explanationNote: 'Literal misinterpretation.' }
    ],
    correctAnswerId: 'opt_1',
    correctAnswerText: 'He is a little strange.',
    detailedExplanation: "An 'oddball' is an informal term for a strange, peculiar, or eccentric person.",
    detailedExplanationVi: "Từ 'oddball' chỉ người kỳ lạ, lập dị, hơi khác người.",
    phoneticTip: 'oddball = strange person',
    grammarCategory: 'Idiom: Character & Personality'
  },
  {
    id: 'ex1_b_7',
    unit: 3,
    exercise: 1,
    part: 'B',
    exerciseTitle: 'Exercise 1B: Practice with Idioms',
    questionNumber: 7,
    targetWord: "from the horse's mouth",
    script: "— You know Tina's having a baby soon?\n— Really? Where did you hear that?\n— Right from the horse's mouth.",
    options: [
      { id: 'opt_1', text: 'She came to know while horse-riding.', isCorrect: false, explanationNote: 'Literal misinterpretation.' },
      { id: 'opt_2', text: 'Tina told her.', isCorrect: true, explanationNote: "'From the horse's mouth' means directly from the person involved (Tina)." }
    ],
    correctAnswerId: 'opt_2',
    correctAnswerText: 'Tina told her.',
    detailedExplanation: "'From the horse's mouth' means hearing information directly from the original source or person concerned (Tina herself).",
    detailedExplanationVi: "Thành ngữ 'from the horse's mouth' nghĩa là nghe trực tiếp từ chính chủ (từ chính Tina).",
    phoneticTip: "from the horse's mouth = directly from source",
    grammarCategory: 'Idiom: Information & News'
  },
  {
    id: 'ex1_b_8',
    unit: 3,
    exercise: 1,
    part: 'B',
    exerciseTitle: 'Exercise 1B: Practice with Idioms',
    questionNumber: 8,
    targetWord: 'take the bull by the horns',
    script: "— My boss is a big bully. I don't know what to do.\n— It's best if you take the bull by the horns.",
    options: [
      { id: 'opt_1', text: 'The woman should take a bull with horns.', isCorrect: false, explanationNote: 'Literal misinterpretation.' },
      { id: 'opt_2', text: 'The woman should do something brave to face the boss.', isCorrect: true, explanationNote: "'Take the bull by the horns' means to deal bravely with a difficult situation." }
    ],
    correctAnswerId: 'opt_2',
    correctAnswerText: 'The woman should do something brave to face the boss.',
    detailedExplanation: "'Take the bull by the horns' means to face a difficult or threatening situation with courage and direct action.",
    detailedExplanationVi: "Thành ngữ 'take the bull by the horns' nghĩa là dũng cảm trực tiếp đối mặt giải quyết khó khăn.",
    phoneticTip: 'take bull by horns = face difficulty bravely',
    grammarCategory: 'Idiom: Courage & Problem Solving'
  },
  {
    id: 'ex1_b_9',
    unit: 3,
    exercise: 1,
    part: 'B',
    exerciseTitle: 'Exercise 1B: Practice with Idioms',
    questionNumber: 9,
    targetWord: 'in a fix',
    script: "— Why do you look so tense?\n— I'm in a fix. I've got two meetings booked for 2 o'clock.",
    options: [
      { id: 'opt_1', text: 'He is in a difficult situation.', isCorrect: true, explanationNote: "'In a fix' means in a dilemma or difficult situation." },
      { id: 'opt_2', text: 'He cannot fix the clock.', isCorrect: false, explanationNote: 'Literal misinterpretation.' }
    ],
    correctAnswerId: 'opt_1',
    correctAnswerText: 'He is in a difficult situation.',
    detailedExplanation: "'In a fix' is an idiom that means in a difficult, troublesome, or awkward situation.",
    detailedExplanationVi: "Thành ngữ 'in a fix' nghĩa là đang gặp rắc rối, lâm vào thế khó xử.",
    phoneticTip: 'in a fix = in a difficult situation',
    grammarCategory: 'Idiom: Difficulties & Dilemmas'
  },
  {
    id: 'ex1_b_10',
    unit: 3,
    exercise: 1,
    part: 'B',
    exerciseTitle: 'Exercise 1B: Practice with Idioms',
    questionNumber: 10,
    targetWord: 'throw in the towel',
    script: "— It's not worth practicing anymore. I don't think I'll be selected for the tournament.\n— Don't throw in the towel just yet. Who knows, you might make it at the last moment.",
    options: [
      { id: 'opt_1', text: 'The man should not quit trying.', isCorrect: true, explanationNote: "'Throw in the towel' means to give up. So 'don't throw in the towel' means keep trying." },
      { id: 'opt_2', text: 'The man should not throw his towel.', isCorrect: false, explanationNote: 'Literal misinterpretation.' }
    ],
    correctAnswerId: 'opt_1',
    correctAnswerText: 'The man should not quit trying.',
    detailedExplanation: "'Throw in the towel' means to surrender or quit trying. Telling someone 'don't throw in the towel' means advising them not to give up.",
    detailedExplanationVi: "Thành ngữ 'throw in the towel' (đầu hàng, từ bỏ). 'Don't throw in the towel' khuyên không nên bỏ cuộc.",
    phoneticTip: 'throw in towel = give up / surrender',
    grammarCategory: 'Idiom: Perseverance & Advice'
  },

  // ==========================================
  // EXERCISE 2: Practice with Phrasal Verbs (8 Questions)
  // ==========================================
  {
    id: 'ex2_1',
    unit: 3,
    exercise: 2,
    part: null,
    exerciseTitle: 'Exercise 2: Practice with Phrasal Verbs',
    questionNumber: 1,
    targetWord: 'recover from illness',
    script: "You'll soon recover from your illness.",
    options: [
      { id: 'opt_1', text: 'get over your illness', isCorrect: true, explanationNote: "'Get over' means to recover from an illness." },
      { id: 'opt_2', text: 'get away with illness', isCorrect: false, explanationNote: "'Get away with' means avoid punishment." },
      { id: 'opt_3', text: 'get beyond your illness', isCorrect: false, explanationNote: 'Not a standard phrasal verb.' },
      { id: 'opt_4', text: 'get round your illness', isCorrect: false, explanationNote: "'Get round' means persuade or overcome a problem." }
    ],
    correctAnswerId: 'opt_1',
    correctAnswerText: 'get over your illness',
    detailedExplanation: "'Get over' means to recover from an illness, shock, or setback.",
    detailedExplanationVi: "Động từ ghép 'get over' có nghĩa là bình phục, vượt qua bệnh tật.",
    phoneticTip: 'recover from = get over',
    grammarCategory: 'Phrasal Verb: Health & Recovery'
  },
  {
    id: 'ex2_2',
    unit: 3,
    exercise: 2,
    part: null,
    exerciseTitle: 'Exercise 2: Practice with Phrasal Verbs',
    questionNumber: 2,
    targetWord: 'think of him',
    script: 'What do you think of him?',
    options: [
      { id: 'opt_1', text: 'make for him', isCorrect: false, explanationNote: "'Make for' means move towards." },
      { id: 'opt_2', text: 'make of him', isCorrect: true, explanationNote: "'What do you make of...' means what is your opinion of someone." },
      { id: 'opt_3', text: 'make up for him', isCorrect: false, explanationNote: "'Make up for' means compensate." },
      { id: 'opt_4', text: 'make up to him', isCorrect: false, explanationNote: "'Make up to' means flatter someone." }
    ],
    correctAnswerId: 'opt_2',
    correctAnswerText: 'make of him',
    detailedExplanation: "'What do you make of someone?' is an idiom asking for your opinion or assessment of that person.",
    detailedExplanationVi: "'Make of someone' được dùng trong 'What do you make of him?' nghĩa là bạn đánh giá/nghĩ thế nào về anh ấy.",
    phoneticTip: 'think of = make of',
    grammarCategory: 'Phrasal Verb: Opinion & Impression'
  },
  {
    id: 'ex2_3',
    unit: 3,
    exercise: 2,
    part: null,
    exerciseTitle: 'Exercise 2: Practice with Phrasal Verbs',
    questionNumber: 3,
    targetWord: 'succeed',
    script: "Don't give up. I'm sure you'll succeed.",
    options: [
      { id: 'opt_1', text: 'bring it up', isCorrect: false, explanationNote: "'Bring up' means raise a topic or child." },
      { id: 'opt_2', text: 'bring it about', isCorrect: false, explanationNote: "'Bring about' means cause to happen." },
      { id: 'opt_3', text: 'bring it down', isCorrect: false, explanationNote: "'Bring down' means lower or overthrow." },
      { id: 'opt_4', text: 'bring it off', isCorrect: true, explanationNote: "'Bring off' means to achieve something difficult successfully." }
    ],
    correctAnswerId: 'opt_4',
    correctAnswerText: 'bring it off',
    detailedExplanation: "'Bring something off' means to achieve something difficult successfully.",
    detailedExplanationVi: "'Bring it off' có nghĩa là gặt hái thành công, thực hiện thành công một việc khó khăn.",
    phoneticTip: 'succeed = bring it off',
    grammarCategory: 'Phrasal Verb: Achievement & Success'
  },
  {
    id: 'ex2_4',
    unit: 3,
    exercise: 2,
    part: null,
    exerciseTitle: 'Exercise 2: Practice with Phrasal Verbs',
    questionNumber: 4,
    targetWord: 'resemble his father',
    script: "Doesn't Sam resemble his father?",
    options: [
      { id: 'opt_1', text: 'take to his father', isCorrect: false, explanationNote: "'Take to' means begin to like." },
      { id: 'opt_2', text: 'take after his father', isCorrect: true, explanationNote: "'Take after' means to resemble an older family member." },
      { id: 'opt_3', text: 'taken in by his father', isCorrect: false, explanationNote: "'Take in' means deceive or accommodate." },
      { id: 'opt_4', text: 'take on his father', isCorrect: false, explanationNote: "'Take on' means fight or undertake." }
    ],
    correctAnswerId: 'opt_2',
    correctAnswerText: 'take after his father',
    detailedExplanation: "'Take after' means to resemble a parent or older relative in appearance or character.",
    detailedExplanationVi: "'Take after' nghĩa là giống ai đó trong gia đình (về ngoại hình hoặc tính cách).",
    phoneticTip: 'resemble = take after',
    grammarCategory: 'Phrasal Verb: Family & Appearance'
  },
  {
    id: 'ex2_5',
    unit: 3,
    exercise: 2,
    part: null,
    exerciseTitle: 'Exercise 2: Practice with Phrasal Verbs',
    questionNumber: 5,
    targetWord: 'proposal was refused',
    script: "Tom's proposal was refused.",
    options: [
      { id: 'opt_1', text: 'turned up', isCorrect: false, explanationNote: "'Turn up' means arrive or increase volume." },
      { id: 'opt_2', text: 'turned off', isCorrect: false, explanationNote: "'Turn off' means switch off or repel." },
      { id: 'opt_3', text: 'turned down', isCorrect: true, explanationNote: "'Turn down' means reject or refuse an offer." },
      { id: 'opt_4', text: 'turned around', isCorrect: false, explanationNote: "'Turn around' means reverse direction." }
    ],
    correctAnswerId: 'opt_3',
    correctAnswerText: 'turned down',
    detailedExplanation: "'Turn down' means to reject or refuse a proposal, offer, or request.",
    detailedExplanationVi: "'Turn down' nghĩa là bác bỏ, từ chối một lời đề nghị hoặc đề xuất.",
    phoneticTip: 'refused = turned down',
    grammarCategory: 'Phrasal Verb: Rejection & Refusal'
  },
  {
    id: 'ex2_6',
    unit: 3,
    exercise: 2,
    part: null,
    exerciseTitle: 'Exercise 2: Practice with Phrasal Verbs',
    questionNumber: 6,
    targetWord: 'convey your ideas',
    script: 'It all depends on how well you convey your ideas.',
    options: [
      { id: 'opt_1', text: 'put your ideas across', isCorrect: true, explanationNote: "'Put across' means communicate or convey ideas clearly." },
      { id: 'opt_2', text: 'put away your idea', isCorrect: false, explanationNote: "'Put away' means store or discard." },
      { id: 'opt_3', text: 'put off your idea', isCorrect: false, explanationNote: "'Put off' means postpone." },
      { id: 'opt_4', text: 'put up with your ideas', isCorrect: false, explanationNote: "'Put up with' means tolerate." }
    ],
    correctAnswerId: 'opt_1',
    correctAnswerText: 'put your ideas across',
    detailedExplanation: "'Put across' means to communicate or express ideas clearly so that people understand them.",
    detailedExplanationVi: "'Put across' có nghĩa là truyền đạt, diễn đạt ý tưởng một cách rõ ràng và hiệu quả.",
    phoneticTip: 'convey = put across',
    grammarCategory: 'Phrasal Verb: Communication'
  },
  {
    id: 'ex2_7',
    unit: 3,
    exercise: 2,
    part: null,
    exerciseTitle: 'Exercise 2: Practice with Phrasal Verbs',
    questionNumber: 7,
    targetWord: 'respected his brother',
    script: 'He has always respected his brother.',
    options: [
      { id: 'opt_1', text: 'looked for his brother', isCorrect: false, explanationNote: "'Look for' means search." },
      { id: 'opt_2', text: 'looked up to his brother', isCorrect: true, explanationNote: "'Look up to' means admire and respect someone." },
      { id: 'opt_3', text: 'looked after his brother', isCorrect: false, explanationNote: "'Look after' means take care of." },
      { id: 'opt_4', text: 'looked over his brother', isCorrect: false, explanationNote: "'Look over' means inspect." }
    ],
    correctAnswerId: 'opt_2',
    correctAnswerText: 'looked up to his brother',
    detailedExplanation: "'Look up to' means to admire, respect, or hold someone in high regard.",
    detailedExplanationVi: "'Look up to' nghĩa là kính trọng, ngưỡng mộ ai đó.",
    phoneticTip: 'respected = looked up to',
    grammarCategory: 'Phrasal Verb: Respect & Admiration'
  },
  {
    id: 'ex2_8',
    unit: 3,
    exercise: 2,
    part: null,
    exerciseTitle: 'Exercise 2: Practice with Phrasal Verbs',
    questionNumber: 8,
    targetWord: 'unexpectedly met Tom',
    script: 'I unexpectedly met Tom yesterday.',
    options: [
      { id: 'opt_1', text: 'ran Tom off', isCorrect: false, explanationNote: "'Run off' means chase away or print." },
      { id: 'opt_2', text: 'ran over Tom', isCorrect: false, explanationNote: "'Run over' means hit with a vehicle." },
      { id: 'opt_3', text: 'ran away with Tom', isCorrect: false, explanationNote: "'Run away with' means elope." },
      { id: 'opt_4', text: 'ran into Tom', isCorrect: true, explanationNote: "'Run into' means meet unexpectedly by chance." }
    ],
    correctAnswerId: 'opt_4',
    correctAnswerText: 'ran into Tom',
    detailedExplanation: "'Run into someone' means to meet a person unexpectedly or by chance.",
    detailedExplanationVi: "'Run into' nghĩa là tình cờ gặp lại ai đó.",
    phoneticTip: 'unexpectedly met = ran into',
    grammarCategory: 'Phrasal Verb: Meeting & Chance'
  },

  // ==========================================
  // EXERCISE 3: Practice with Other Expressions (6 Questions)
  // ==========================================
  {
    id: 'ex3_1',
    unit: 3,
    exercise: 3,
    part: null,
    exerciseTitle: 'Exercise 3: Practice with Other Expressions',
    questionNumber: 1,
    targetWord: 'in the long run',
    script: 'This will benefit all of us in the long run.',
    options: [
      { id: 'opt_1', text: 'This will be good for us eventually.', isCorrect: true, explanationNote: "'In the long run' means over a long period / eventually." },
      { id: 'opt_2', text: 'The long run will benefit.', isCorrect: false, explanationNote: 'Grammatically nonsensical.' }
    ],
    correctAnswerId: 'opt_1',
    correctAnswerText: 'This will be good for us eventually.',
    detailedExplanation: "'In the long run' means over an extended period of time or in the ultimate outcome (eventually).",
    detailedExplanationVi: "Cụm từ 'in the long run' có nghĩa là về lâu về dài, rốt cuộc/cuối cùng thì.",
    phoneticTip: 'in the long run = eventually',
    grammarCategory: 'Expression: Time & Future Outcome'
  },
  {
    id: 'ex3_2',
    unit: 3,
    exercise: 3,
    part: null,
    exerciseTitle: 'Exercise 3: Practice with Other Expressions',
    questionNumber: 2,
    targetWord: 'Little by little',
    script: 'Little by little, things became much better for Rita.',
    options: [
      { id: 'opt_1', text: 'Things seemed small to Rita.', isCorrect: false, explanationNote: 'Literal misinterpretation.' },
      { id: 'opt_2', text: 'Gradually, things turned out to work well for Rita.', isCorrect: true, explanationNote: "'Little by little' means gradually or step by step." }
    ],
    correctAnswerId: 'opt_2',
    correctAnswerText: 'Gradually, things turned out to work well for Rita.',
    detailedExplanation: "'Little by little' is an adverbial expression meaning slowly, gradually, or step by step.",
    detailedExplanationVi: "Cụm từ 'Little by little' có nghĩa là dần dần, từng chút một, từng bước một.",
    phoneticTip: 'little by little = gradually',
    grammarCategory: 'Expression: Gradual Change'
  },
  {
    id: 'ex3_3',
    unit: 3,
    exercise: 3,
    part: null,
    exerciseTitle: 'Exercise 3: Practice with Other Expressions',
    questionNumber: 3,
    targetWord: 'right away',
    script: 'If you sense any security problem, notify the police right away.',
    options: [
      { id: 'opt_1', text: 'Inform the police rightly.', isCorrect: false, explanationNote: 'Incorrect interpretation.' },
      { id: 'opt_2', text: 'Inform the police immediately.', isCorrect: true, explanationNote: "'Right away' means immediately / without delay." }
    ],
    correctAnswerId: 'opt_2',
    correctAnswerText: 'Inform the police immediately.',
    detailedExplanation: "'Right away' means immediately, without any delay.",
    detailedExplanationVi: "Cụm từ 'right away' có nghĩa là ngay lập tức, không chậm trễ.",
    phoneticTip: 'right away = immediately',
    grammarCategory: 'Expression: Immediacy & Time'
  },
  {
    id: 'ex3_4',
    unit: 3,
    exercise: 3,
    part: null,
    exerciseTitle: 'Exercise 3: Practice with Other Expressions',
    questionNumber: 4,
    targetWord: 'time after time',
    script: "I've warned him time after time not to travel during the night.",
    options: [
      { id: 'opt_1', text: 'I have warned him on time.', isCorrect: false, explanationNote: 'Incorrect interpretation.' },
      { id: 'opt_2', text: 'I have warned him repeatedly.', isCorrect: true, explanationNote: "'Time after time' means repeatedly or again and again." }
    ],
    correctAnswerId: 'opt_2',
    correctAnswerText: 'I have warned him repeatedly.',
    detailedExplanation: "'Time after time' (or time and time again) means repeatedly or on many occasions.",
    detailedExplanationVi: "Cụm từ 'time after time' nghĩa là lặp đi lặp lại, hết lần này đến lần khác.",
    phoneticTip: 'time after time = repeatedly',
    grammarCategory: 'Expression: Repetition & Frequency'
  },
  {
    id: 'ex3_5',
    unit: 3,
    exercise: 3,
    part: null,
    exerciseTitle: 'Exercise 3: Practice with Other Expressions',
    questionNumber: 5,
    targetWord: 'state of affairs',
    script: "I'm not satisfied with the current state of affairs.",
    options: [
      { id: 'opt_1', text: "I'm not satisfied with the country.", isCorrect: false, explanationNote: 'Incorrect interpretation.' },
      { id: 'opt_2', text: "I'm not satisfied with the present situation.", isCorrect: true, explanationNote: "'State of affairs' means the current situation or circumstances." }
    ],
    correctAnswerId: 'opt_2',
    correctAnswerText: "I'm not satisfied with the present situation.",
    detailedExplanation: "'State of affairs' refers to a current situation, set of circumstances, or state of things.",
    detailedExplanationVi: "Cụm từ 'state of affairs' có nghĩa là tình hình hiện tại, cục diện hiện thời.",
    phoneticTip: 'state of affairs = current situation',
    grammarCategory: 'Expression: Situations & Circumstances'
  },
  {
    id: 'ex3_6',
    unit: 3,
    exercise: 3,
    part: null,
    exerciseTitle: 'Exercise 3: Practice with Other Expressions',
    questionNumber: 6,
    targetWord: 'talk of the town',
    script: 'The new film is the talk of the town.',
    options: [
      { id: 'opt_1', text: 'The film is a hit.', isCorrect: true, explanationNote: "'The talk of the town' means widely discussed / a major popular hit." },
      { id: 'opt_2', text: 'The film is a flop.', isCorrect: false, explanationNote: 'Opposite meaning.' }
    ],
    correctAnswerId: 'opt_1',
    correctAnswerText: 'The film is a hit.',
    detailedExplanation: "'The talk of the town' describes a person, event, or object that is the main topic of conversation and popular interest everywhere (a huge hit).",
    detailedExplanationVi: "Cụm từ 'the talk of the town' nghĩa là đề tài được mọi người bàn tán xôn xao, một hiện tượng/tác phẩm rất nổi tiếng và thành công.",
    phoneticTip: 'talk of the town = a popular hit',
    grammarCategory: 'Expression: Popularity & Fame'
  }
];
