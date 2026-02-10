import { defineStore } from 'pinia';
import {
	currRoundScore,
	prevRoundScore
} from './lib/currRoundScore.js';
import { currHandScore } from './lib/currHandScore.js';
import { entireGameScore } from './lib/entireGameScore.js';
import { roundIsFinished } from './lib/roundIsFinished.js';
import { scoreOverallGame } from './lib/scoreOverallGame.js';

// Module-level cookie ref (outside Pinia to avoid auto-unwrap issues)
let cookieRef = null;

export const useRummyStore = defineStore('rummyStore', {
	state: () => ({
		currentView: 'StartGame',
		player1: {
			name: ''
		},
		player2: {
			name: ''
		},
		currentHand: {
			player1Deadwood: 0,
			player2Deadwood: 0,
			ginOrKnock: '',
			quitterName: '',
			score: {}
		},
		handsPlayed: [],
		roundsPlayed: [],
		statusMessage: 'hello from status message',
		routerPage: '',
		// Cookie data stored in state for reactivity (ref at module level for writes)
		cookieData: null
	}),
	getters: {
		roundIsFinished,
		currHandScore,
		currRoundScore,
		// historyScore uses state.cookieData for reactivity
		historyScore: (state) => {
			const data = state.cookieData;

			// Get the last entry from gameList (most recent cumulative score)
			if (data?.gameList?.length > 0) {
				return data.gameList[data.gameList.length - 1];
			}
			return { player1: 0, player2: 0 };
		},
		prevRoundScore,
		entireGameScore,
		scoreOverallGame
	},
	actions: {
		// Initialize cookie on client-side
		initCookie() {
			if (import.meta.client) {
				cookieRef = useCookie('scoreRummyHistoryObject', {
					maxAge: 60 * 60 * 24 * 30, // 30 days
					default: () => ({
						version: 1,
						players: ['', ''],
						gameList: []
					})
				});

				// Validate cookie structure - if invalid, clear and use defaults
				let data = cookieRef.value;
				const isValid =
					data.version === 1 &&
					Array.isArray(data.players) &&
					data.players.length === 2 &&
					Array.isArray(data.gameList);

				if (!isValid) {
					console.warn('Invalid cookie structure, clearing:', data);
					cookieRef.value = {
						version: 1,
						players: ['', ''],
						gameList: []
					};
					data = cookieRef.value;
				}

				// Store cookie data in state for reactivity
				this.cookieData = data;

				// Load player names from cookie
				this.player1.name = data.players[0];
				this.player2.name = data.players[1];

				console.log('Cookie initialized:', data);
			}
		},

		saveHistoryReload() {
			if (!cookieRef) {
				throw new Error('Cookie not initialized! Cannot save.');
			}

			// Get current history (default to 0 if not set)
			const currentHistory = this.historyScore;
			const prevRound = this.prevRoundScore;
			const currRound = this.currRoundScore;

			const player1 =
				currentHistory.player1 +
				prevRound.player1.totalPointsAwarded +
				currRound.player1.roundTotal;
			const player2 =
				currentHistory.player2 +
				prevRound.player2.totalPointsAwarded +
				currRound.player2.roundTotal;

			const newScoreObject = {
				date: new Date().toLocaleString(),
				player1,
				player2
			};

			console.log('Saving history:', newScoreObject);

			// Build new cookie value with current player names
			const newCookieValue = {
				version: 1,
				players: [this.player1.name, this.player2.name],
				gameList: [...cookieRef.value.gameList, newScoreObject]
			};

			cookieRef.value = newCookieValue;
			console.log('History saved to cookie:', cookieRef.value);

			location.reload();
		},

		clearHistoryReload(keepNames = false) {
			if (!cookieRef) {
				throw new Error('Cookie not initialized! Cannot clear.');
			}

			if (keepNames) {
				// Keep names, clear games
				cookieRef.value = {
					version: 1,
					players: [this.player1.name, this.player2.name],
					gameList: []
				};
				console.log('History cleared, names kept');
			} else {
				// Delete cookie entirely
				if (import.meta.client) {
					document.cookie = 'scoreRummyHistoryObject=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/';
				}
				console.log('Cookie deleted');
			}
			location.reload();
		},

		clearHistory() {
			if (!cookieRef) {
				throw new Error('Cookie not initialized! Cannot clear.');
			}
			const freshData = {
				version: 1,
				players: ['', ''],
				gameList: []
			};
			cookieRef.value = freshData;
			this.cookieData = freshData;
			this.player1.name = '';
			this.player2.name = '';
			console.log('History cleared (no reload)');
		},

		keepNamesOnly() {
			if (!cookieRef) {
				throw new Error('Cookie not initialized! Cannot clear.');
			}
			const freshData = {
				version: 1,
				players: [this.player1.name, this.player2.name],
				gameList: []
			};
			cookieRef.value = freshData;
			this.cookieData = freshData;
			console.log('Kept names, cleared game history');
		},

		setCurrentView(stepName) {
			this.currentView = stepName;
		},

		newDeal() {
			this.currentHand = {
				player1Deadwood: 0,
				player2Deadwood: 0,
				ginOrKnock: '',
				quitterName: '',
				score: {}
			};
		},

		updateCurrentHandScore(ginOrKnock, quitterName) {
			this.currentHand.ginOrKnock = ginOrKnock;
			this.currentHand.quitterName = quitterName;
		},

		rollRoundsPlayedToGameContainer() {
			this.roundsPlayed.push(this.currRoundScore);
			this.handsPlayed = [];
		}
	}
});
