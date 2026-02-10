// Cookie helper for Nuxt - will be passed from store
let cookieGetter = null;

const setCookieGetter = (getter) => {
	cookieGetter = getter;
};

const currRoundScore = state => {

	const { handsPlayed, currentHand, player1, player2 } = state;
	const player1Name = player1.name;
	const player2Name = player2.name;

	//---------------------------------------------------------------------

	const p1CurrTotalPointsAwarded =
		currentHand.score.winnerName == player1Name
			? currentHand.score.totalPointsAwarded
			: 0;
	const p2CurrTotalPointsAwarded =
		currentHand.score.winnerName == player2Name
			? currentHand.score.totalPointsAwarded
			: 0;
	//---------------------------------------------------------------------

	let p1PrevTotalPointsAwarded = 0;
	let p2PrevTotalPointsAwarded = 0;
	let p1HandsWonCount = 0;
	let p2HandsWonCount = 0;

	handsPlayed.forEach(item => {
		if (item.score.winnerName == player1Name) {
			p1PrevTotalPointsAwarded += item.score.totalPointsAwarded;
			p1HandsWonCount++;
		}
		if (item.score.winnerName == player2Name) {
			p2PrevTotalPointsAwarded += item.score.totalPointsAwarded;
			p2HandsWonCount++;
		}
	});
	//---------------------------------------------------------------------

	const roundOver =
		p1PrevTotalPointsAwarded + p1CurrTotalPointsAwarded > 99 ||
		p2PrevTotalPointsAwarded + p2CurrTotalPointsAwarded > 99;

	//---------------------------------------------------------------------

	const p1CurrHandWinner =
		roundOver && p1CurrTotalPointsAwarded > p2CurrTotalPointsAwarded;
	const p2CurrHandWinner =
		roundOver && p2CurrTotalPointsAwarded > p1CurrTotalPointsAwarded;

	p1HandsWonCount += p1CurrHandWinner ? 1 : 0;
	p2HandsWonCount += p2CurrHandWinner ? 1 : 0;

	//---------------------------------------------------------------------

	let p1HandBonus = roundOver ? p1HandsWonCount * 20 : 0;
	let p2HandBonus = roundOver ? p2HandsWonCount * 20 : 0;


	//---------------------------------------------------------------------

	let bigBonus = 100;
	if (
		(p1CurrHandWinner && p2HandsWonCount == 0) ||
		(p2CurrHandWinner && p1HandsWonCount == 0)
	) {
		bigBonus = 200;
	}

	let p1GameWinBonus = roundOver && p1CurrHandWinner ? bigBonus : 0;
	let p2GameWinBonus = roundOver && p2CurrHandWinner ? bigBonus : 0;

	//---------------------------------------------------------------------

	const p1RoundTotal =
		p1CurrTotalPointsAwarded +
		p1PrevTotalPointsAwarded +
		p1HandBonus +
		p1GameWinBonus;
	const p2RoundTotal =
		p2CurrTotalPointsAwarded +
		p2PrevTotalPointsAwarded +
		p2HandBonus +
		p2GameWinBonus;

	//---------------------------------------------------------------------

	const result = {
		player1: {
			roundOver,
			name: p1PrevTotalPointsAwarded,
			pointsWon: p1CurrTotalPointsAwarded + p1PrevTotalPointsAwarded,
			roundTotal: p1RoundTotal,
			isWinner: p1CurrHandWinner,
			gameWinBonus: p1GameWinBonus,
			handsWonBonus: p1HandBonus
		},

		player2: {
			roundOver,
			name: player2Name,
			pointsWon: p2CurrTotalPointsAwarded + p2PrevTotalPointsAwarded,
			roundTotal: p2RoundTotal,
			isWinner: p2CurrHandWinner,
			gameWinBonus: p2GameWinBonus,
			handsWonBonus: p2HandBonus
		}
	};

	return result;
};

const historyScore = state => {
	// Get cookie data using the passed getter function OR from state
	let cookieData = null;

	if (cookieGetter) {
		cookieData = cookieGetter();
	} else if (state.historyCookie?.value) {
		cookieData = state.historyCookie.value;
	}

	// Get the last entry from gameList (most recent cumulative score)
	const historyResult = cookieData?.gameList?.length > 0
		? cookieData.gameList[cookieData.gameList.length - 1]
		: { player1: 0, player2: 0 };

	return historyResult;
};

const prevRoundScore = state => {
	const { roundsPlayed, player1, player2 } = state;

	const player1Name = player1.name;
	const player2Name = player2.name;


	const result = roundsPlayed.reduce(
		(outObj, oneRound) => {
			outObj.player1.totalPointsAwarded += oneRound.player1.roundTotal;
			outObj.player2.totalPointsAwarded += oneRound.player2.roundTotal;

			return outObj;
		},
		{ player1: { totalPointsAwarded: 0 }, player2: { totalPointsAwarded: 0 } }
	);
	 return result;
};

export {
	currRoundScore,
	prevRoundScore,
	historyScore,
	setCookieGetter
};
