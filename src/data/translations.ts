import { Language, Question, ExerciseMeta } from '../types';

export const TRANSLATIONS = {
  en: {
    appTitle: 'Practice with',
    appTitleHighlight: 'Common Expressions',
    appSubtitle: 'Intermediate English • Idioms, Phrasal Verbs & Expressions',
    scoreLabel: 'Score:',
    practiceItemsBadge: '34 Practice Items',
    audioSettingsTitle: 'Audio Settings',
    navPractice: 'Practice Mode',
    navTest: 'Timed Quiz',
    navAnswerKey: 'Answer Key & Explanations',
    navScripts: 'Audio Scripts',
    navBookmarks: 'Bookmarks',

    // Exercise Selector
    exerciseSelectorTitle: 'Listening Exercises',
    exerciseSelectorSubtitle: 'Select an exercise section to practice listening comprehension',
    speechReady: 'Speech Synthesis Ready',
    done: 'Done',
    questionsCount: 'Questions',
    correctCount: 'correct',

    // Question Card
    questionNum: 'Question',
    of: 'of',
    saved: 'Saved',
    saveForReview: 'Save for review',
    nowPlaying: 'Playing Spoken Sentence...',
    clickToListen: 'Click to Listen to Audio',
    listenCarefully: 'Listen carefully before choosing your answer',
    speedLabel: 'Speed:',
    spokenScriptTitle: 'Spoken Audio Script:',
    selectOptionBelow: 'Select one option below:',
    detailedExplanationHeader: 'Detailed Explanation & Linguistic Key',
    grammarCategoryFallback: 'Idioms & Meaning',
    correctAnswerLabel: 'Correct Answer:',
    pronunciationLabel: 'Pronunciation:',
    previous: 'Previous',
    nextQuestion: 'Next Question',
    answerRecorded: 'Answer Recorded',
    selectOptionToViewKey: 'Select an option to view answer key',

    // Question Prompts
    promptEx1A: 'Which option correctly reflects the spoken sentence?',
    promptEx1B: 'Which option correctly answers or interprets the dialogue?',
    promptEx2: 'Which of the given expressions can be substituted in the spoken statement?',
    promptEx3: 'Which option correctly interprets the spoken sentence?',

    // Test Mode
    testBannerTag: 'Official Quiz Assessment Mode',
    testBannerDesc: 'Test your listening comprehension skills without instant answers, then review your final score.',
    retakeTest: 'Retake Test',
    submitQuiz: 'Submit Quiz',
    quizCompleteTitle: 'Quiz Assessment Complete!',
    scoreMessage: 'You scored {correct} out of {total} questions correctly ({percent}%).',
    totalItemsLabel: 'Total',
    correctLabel: 'Correct',
    accuracyLabel: 'Accuracy',
    tryAgain: 'Try Again',
    reviewAnswerKey: 'Review Answer Key & Explanations',

    // Answer Key
    answerKeyTag: 'Complete Solution Guide & Linguistic Key',
    answerKeyTitle: 'Answer Key & Contextual Explanations',
    answerKeyDesc: 'Review detailed solutions, key idiom/grammar notes, and contextual reasoning for all 34 practice items.',
    searchPlaceholder: 'Search target word, script, answer key...',
    filterAll: 'All Exercises (34 items)',
    noResultsTitle: 'No matching questions found.',
    noResultsDesc: 'Try resetting your search query or filter.',
    spokenScriptTag: 'Spoken Script:',
    correctKeyLabel: 'Correct Answer Key:',
    explanationTag: 'Linguistic & Contextual Explanation:',

    // Audio Scripts
    scriptsTag: 'Complete Spoken Transcripts',
    scriptsTitle: 'Audio Practice Scripts',
    scriptsDesc: 'Read and listen to all spoken dialogues and sentences line-by-line.',
    listen: 'Listen',
    stop: 'Stop',
    playing: 'Playing',

    // Bookmarks
    noBookmarksTitle: 'No Bookmarked Items Yet',
    noBookmarksDesc: 'While practicing, click the "Saved" button on any question to save it here for targeted review and study.',
    vaultTag: 'Focused Practice Vault',
    vaultTitle: 'Saved Bookmarks',
    vaultDesc: 'Review and re-test questions you flagged for extra practice.',

    // Audio Settings Modal
    modalHeader: 'Speech Audio & Voice Settings',
    voiceSelectLabel: 'Speaker 1 Voice (Primary):',
    selectVoice2Label: 'Speaker 2 Voice (Dialogue):',
    defaultVoice: 'Default Voice (Auto-select UK / US)',
    defaultVoice2: 'Auto Complementary Voice (Dual-voice pairing)',
    speedSelectLabel: 'Speech Speed Rate:',
    slowSpeed: '0.5x Slow',
    normalSpeed: '1.0x Normal',
    fastSpeed: '1.5x Fast',
    testVoiceBtn: 'Test Voice',
    testDialogueBtn: 'Test 2-Voice Dialogue',
    cancelBtn: 'Cancel',
    saveSettingsBtn: 'Save Settings',

    // Timer
    timerLabel: 'Timer',
    timerReset: 'Reset Timer',
    timerPause: 'Pause Timer',
    timerStart: 'Start Timer',

    // Language Toggle
    langSwitch: 'Tiếng Việt'
  },
  vi: {
    appTitle: 'Luyện tập với',
    appTitleHighlight: 'Cụm từ thông dụng',
    appSubtitle: 'Tiếng Anh Trung cấp • Thành ngữ, Động từ ghép & Cụm từ cố định',
    scoreLabel: 'Điểm số:',
    practiceItemsBadge: '34 Bài tập luyện',
    audioSettingsTitle: 'Cài đặt giọng đọc',
    navPractice: 'Chế độ luyện tập',
    navTest: 'Bài kiểm tra',
    navAnswerKey: 'Đáp án & Giải thích',
    navScripts: 'Kịch bản âm thanh',
    navBookmarks: 'Mục đã lưu',

    // Exercise Selector
    exerciseSelectorTitle: 'Các bài tập nghe',
    exerciseSelectorSubtitle: 'Chọn một phần bài tập để bắt đầu luyện nghe',
    speechReady: 'Sẵn sàng phát âm thanh',
    done: 'Hoàn thành',
    questionsCount: 'câu hỏi',
    correctCount: 'đúng',

    // Question Card
    questionNum: 'Câu hỏi',
    of: '/',
    saved: 'Đã lưu',
    saveForReview: 'Lưu để ôn tập',
    nowPlaying: 'Đang phát âm thanh câu đọc...',
    clickToListen: 'Bấm để nghe âm thanh',
    listenCarefully: 'Lắng nghe kỹ trước khi chọn đáp án',
    speedLabel: 'Tốc độ:',
    spokenScriptTitle: 'Kịch bản nghe gốc:',
    selectOptionBelow: 'Chọn một đáp án bên dưới:',
    detailedExplanationHeader: 'Giải thích chi tiết & Điểm ngữ pháp',
    grammarCategoryFallback: 'Thành ngữ & Ngữ nghĩa',
    correctAnswerLabel: 'Đáp án đúng:',
    pronunciationLabel: 'Phát âm:',
    previous: 'Câu trước',
    nextQuestion: 'Câu tiếp theo',
    answerRecorded: 'Đã ghi nhận đáp án',
    selectOptionToViewKey: 'Chọn đáp án để xem giải thích',

    // Question Prompts
    promptEx1A: 'Lựa chọn nào dưới đây phản ánh đúng nghĩa của thành ngữ trong câu?',
    promptEx1B: 'Lựa chọn nào trả lời hoặc diễn giải đúng ý nghĩa đoạn hội thoại?',
    promptEx2: 'Cụm từ nào dưới đây có thể thay thế cho câu nói?',
    promptEx3: 'Lựa chọn nào diễn giải chính xác ý nghĩa của câu?',

    // Test Mode
    testBannerTag: 'Chế độ bài kiểm tra đánh giá',
    testBannerDesc: 'Kiểm tra kỹ năng nghe mà không xem giải thích ngay, sau đó xem điểm số chung cuộc.',
    retakeTest: 'Làm lại bài test',
    submitQuiz: 'Nộp bài kiểm tra',
    quizCompleteTitle: 'Hoàn thành bài kiểm tra!',
    scoreMessage: 'Bạn đã trả lời đúng {correct} trên tổng số {total} câu ({percent}%).',
    totalItemsLabel: 'Tổng số câu',
    correctLabel: 'Số câu đúng',
    accuracyLabel: 'Tỷ lệ đúng',
    tryAgain: 'Làm lại',
    reviewAnswerKey: 'Xem đáp án & giải thích chi tiết',

    // Answer Key
    answerKeyTag: 'Hướng dẫn lời giải & Điểm thành ngữ đầy đủ',
    answerKeyTitle: 'Đáp án & Giải thích theo ngữ cảnh',
    answerKeyDesc: 'Xem chi tiết đáp án, cấu trúc thành ngữ/động từ ghép và giải thích cho tất cả 34 câu hỏi.',
    searchPlaceholder: 'Tìm kiếm từ, câu, từ khóa...',
    filterAll: 'Tất cả bài tập (34 câu)',
    noResultsTitle: 'Không tìm thấy câu hỏi phù hợp.',
    noResultsDesc: 'Hãy thử tìm kiếm với từ khóa khác hoặc bỏ lọc.',
    spokenScriptTag: 'Kịch bản nghe:',
    correctKeyLabel: 'Đáp án đúng:',
    explanationTag: 'Giải thích ngữ cảnh & Thành ngữ:',

    // Audio Scripts
    scriptsTag: 'Kịch bản âm thanh đầy đủ',
    scriptsTitle: 'Kịch bản bài nghe',
    scriptsDesc: 'Đọc và nghe lại toàn bộ các câu thoại và câu đọc từng dòng.',
    listen: 'Nghe',
    stop: 'Dừng',
    playing: 'Đang phát',

    // Bookmarks
    noBookmarksTitle: 'Chưa có mục nào được lưu',
    noBookmarksDesc: 'Trong lúc luyện tập, bấm nút "Đã lưu" ở bất kỳ câu hỏi nào để save lại tại đây.',
    vaultTag: 'Kho bài tập cần ôn lại',
    vaultTitle: 'Danh sách câu hỏi đã lưu',
    vaultDesc: 'Xem lại và luyện tập lại những câu hỏi bạn đã đánh dấu.',

    // Audio Settings Modal
    modalHeader: 'Cài đặt giọng đọc & âm thanh',
    voiceSelectLabel: 'Giọng đọc 1 (Người nói chính):',
    selectVoice2Label: 'Giọng đọc 2 (Hội thoại):',
    defaultVoice: 'Giọng mặc định (Tự động chọn UK / US)',
    defaultVoice2: 'Tự động ghép cặp giọng đọc thứ 2',
    speedSelectLabel: 'Tốc độ đọc:',
    slowSpeed: '0.5x Chậm',
    normalSpeed: '1.0x Thường',
    fastSpeed: '1.5x Nhanh',
    testVoiceBtn: 'Nghe thử',
    testDialogueBtn: 'Thử hội thoại 2 giọng',
    cancelBtn: 'Hủy',
    saveSettingsBtn: 'Lưu cài đặt',

    // Timer
    timerLabel: 'Bấm giờ',
    timerReset: 'Đặt lại thời gian',
    timerPause: 'Tạm dừng bấm giờ',
    timerStart: 'Bắt đầu bấm giờ',

    // Language Toggle
    langSwitch: 'English'
  }
};

export function getPrompt(question: Question, lang: Language): string {
  if (lang === 'en') {
    if (question.exercise === 1 && question.part === 'A') return TRANSLATIONS.en.promptEx1A;
    if (question.exercise === 1 && question.part === 'B') return TRANSLATIONS.en.promptEx1B;
    if (question.exercise === 2) return TRANSLATIONS.en.promptEx2;
    if (question.exercise === 3) return TRANSLATIONS.en.promptEx3;
    return TRANSLATIONS.en.promptEx1A;
  } else {
    if (question.exercise === 1 && question.part === 'A') return TRANSLATIONS.vi.promptEx1A;
    if (question.exercise === 1 && question.part === 'B') return TRANSLATIONS.vi.promptEx1B;
    if (question.exercise === 2) return TRANSLATIONS.vi.promptEx2;
    if (question.exercise === 3) return TRANSLATIONS.vi.promptEx3;
    return TRANSLATIONS.vi.promptEx1A;
  }
}

export function getExerciseInstruction(ex: ExerciseMeta, lang: Language): { subtitle: string; instruction: string } {
  if (lang === 'vi') {
    return {
      subtitle: ex.subtitleVi || getViSubtitleFallback(ex.id, ex.subtitle),
      instruction: ex.instructionVi || getViInstructionFallback(ex.id, ex.instruction)
    };
  }
  return {
    subtitle: ex.subtitle,
    instruction: ex.instruction
  };
}

function getViSubtitleFallback(id: string, defaultText: string): string {
  switch (id) {
    case 'ex1_a': return 'Thành ngữ trong câu';
    case 'ex1_b': return 'Thành ngữ trong đoạn hội thoại';
    case 'ex2': return 'Động từ ghép trong tiếng Anh';
    case 'ex3': return 'Cụm diễn đạt thông dụng khác';
    default: return defaultText;
  }
}

function getViInstructionFallback(id: string, defaultText: string): string {
  switch (id) {
    case 'ex1_a': return 'Lắng nghe câu đọc. Lựa chọn nào phản ánh đúng nghĩa của thành ngữ?';
    case 'ex1_b': return 'Lắng nghe đoạn hội thoại ngắn. Lựa chọn nào diễn giải đúng nội dung thành ngữ?';
    case 'ex2': return 'Lắng nghe câu đọc. Cụm từ nào có thể thay thế cho câu nói?';
    case 'ex3': return 'Lắng nghe câu đọc. Lựa chọn nào diễn giải đúng cụm từ trong câu?';
    default: return defaultText;
  }
}

export function getQuestionExplanation(question: Question, lang: Language): string {
  if (lang === 'en') {
    return question.detailedExplanation;
  }
  if (question.detailedExplanationVi) {
    return question.detailedExplanationVi;
  }
  return question.detailedExplanation;
}

export function getOptionExplanationNote(note: string | undefined, lang: Language): string | undefined {
  if (!note) return undefined;
  return note;
}
