const calculateWeeklyTotal = (expenses: number[]): number => {
    return expenses.reduce((sum: number, expense: number) => sum + expense, 0);
};
