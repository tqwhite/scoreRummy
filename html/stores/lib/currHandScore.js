const calcScoreObject = (handObject, players) => {
	const { ginOrKnock, player1Deadwood, player2Deadwood } = handObject;
	let bonus = ginOrKnock == 'gin' ? 20 : 0;

	const netDeadwood = Math.abs(player1Deadwood - player2Deadwood);

	const player1NetDeadwood =
		player1Deadwood - Math.min(player1Deadwood, player2Deadwood);
	const player2NetDeadwood =
		player2Deadwood - Math.min(player1Deadwood, player2Deadwood);

	const winnerName =
		player1NetDeadwood < player2NetDeadwood
			? players.player1Name
			: players.player2Name;

	if (netDeadwood === 0) {
		return {
			winnerName: '',
			netDeadwood: 0,
			pointScore: 0,
			bonus: 0,
			messageType: 'noScore',
			totalPointsAwarded:0
		};
	} else if (handObject.quitterName != winnerName) {
		bonus = 10;
		return {
			winnerName,
			pointScore: netDeadwood,
			bonus,
			messageType: 'reverseKnock',
			totalPointsAwarded:netDeadwood+bonus
		};
	} else {
		return {
			winnerName,
			pointScore: netDeadwood,
			bonus,
			messageType: 'standardWin',
			totalPointsAwarded:netDeadwood+bonus
		};
	}
};


const currHandScore = state => {
	const score = calcScoreObject(state.currentHand, {
		player1Name: state.player1.name,
		player2Name: state.player2.name
	});

	// Mutate state AND return the score
	state.currentHand.score = score;
	return score;
};

export { currHandScore }
