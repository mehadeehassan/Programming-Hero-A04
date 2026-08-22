interface QuizSummary {
    total: number;
    average: number;
}

const getQuizSummary = (scores: number[]): QuizSummary => {
    const total: number = scores.reduce((sum: number, score: number) => sum + score, 0);
    const average: number = scores.length === 0 ? 0 : total / scores.length;
    return { total, average };
};