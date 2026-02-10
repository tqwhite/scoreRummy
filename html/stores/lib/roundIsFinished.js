const roundIsFinished = state => {
	const scoreSummaryObject = state.currRoundScore;

	return (
		scoreSummaryObject.player1.roundOver ||
		scoreSummaryObject.player2.roundOver
	);
};

export { roundIsFinished };
