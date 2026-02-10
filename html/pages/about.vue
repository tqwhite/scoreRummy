<script setup>
</script>

<template>
	<v-app>
		<header class="navbar">
			<span class="title">Gin Rummy Rocks!</span>
			<div>
				<NuxtLink to="/work">Back To Scoring</NuxtLink>
			</div>
		</header>
		<v-main>
			<v-container class="about-container">
				<div class="text">
					<div class="errata">
						<h3>This page explains scoring so that you can understand what this program is doing. If you want to learn how to play gin rummy, visit this page:</h3>
						<div class="demo">
							<a href="https://www.pagat.com/rummy/ginrummy.html" target="_blank">Excellent Gin Rummy Rules and Instructions</a>
						</div>
					</div>

					<h2>Scoring Gin Rummy</h2>

					<p>The basic action of rummy is to group your cards into runs (sequences of the same suit) and sets (groups of the same card rank).</p>

					<h3>The basic game structure is:</h3>
					<ol>
						<li>1) Play a bunch of hands until one of the players accumulates 100 or more points. This is a round.</li>
						<li>2) Play a bunch of rounds, accumulating points, until you are tired of playing. This is a game.</li>
						<li>3) Some people play together for a long time and accumulate points in a series of games. This is called, for the purposes of this program, a tournament. Scoring of tournaments is not yet implemented.</li>
					</ol>

					<h3>Scoring a Hand</h3>

					<p>One's score depends on the cards in your and your opponent's hands that are not part of a run or a set. These cards are called 'deadwood'. A numerical value is calculated based on the rank of the card with face cards all being worth ten points.</p>
					<p>The winner is the person with the least deadwood.</p>
					<p>That person receives points equal to the net deadwood, ie, subtracting the deadwood in the two hands from each other.</p>
					<p>The person also receives a bonus of 20 points for having zero points, ie, calling gin.</p>
					<p>The score for a hand is simply the sum of the net deadwood plus the bonus, if any.</p>
					<p>It is possible to end a hand without calling 'gin' by instead calling 'knock'. In this case, both hands will have deadwood but there is no bonus for calling knock. The score for the winner is equal to the net deadwood.</p>
					<p>There is a special case where the person who calls knock has more deadwood than the opponent. In this program, this is called a 'reverse knock'. When this happens, the person who erroneously called knock is penalized by the granting of a 10 point bonus to the opponent.</p>
					<p>That is, in a reverse knock situation, the person who did not call knock but who has less deadwood receives points equal to the net deadwood plus the 10 point bonus.</p>
					<p>This is repeated until the sum of the points for one of the players totals 100 or more. That completes a round.</p>

					<h3>Scoring a round</h3>

					<p>The score for a round comprises three elements, the point score accumulated from the hands, a bonus based on the number of hands won and a 'big bonus' for the person how passed 100 first.</p>
					<p>Both players receive a 'hands won' bonus of 20 points for each hand they won.</p>
					<p>The big bonus is usually 100 points. However, if the opponent did not win <i>any</i> hands, that bonus is increased to 200 points.</p>
					<p>For the loser of the round, the score is the total point score from the hands plus the hands won bonus.</p>
					<p>For the winner, the score is total points plus hands won plus the big bonus of 100 or 200 points.</p>

					<h3>Games and Tournaments</h3>

					<p>There is no formal definition of the play for games and tournaments. People just play until they are tired of playing and sometimes play again another time.</p>
					<p>Scoring for these is merely the accumulation of points, the sum of the rounds played.</p>
					<p>At present, this program sums the rounds into a score for a game. It has no provision for accumulating separate games played over time into a tournament score.</p>
					<p>Fortunately, pending implementation of a tournament score, subsequent play can be thought of as one big game. The score will be the same.</p>

					<p><strong>SAVING YOUR SCORE:</strong></p>

					<p>ScoreRummy.com can save your cumulative score between sessions using a browser cookie. When you're done playing, click the "Quit Game. SAVE History." button. The next time you come back, your running total will be there waiting for you.</p>
					<p>If you want to start fresh, click "Quit Game. CLEAR History." instead. This zeros out the saved score so you can begin a new series.</p>
					<p>One caveat: if you just close the browser or navigate away without clicking one of those buttons, the current session's score won't be saved. So remember to quit properly when you're done.</p>

					<h3>FINALLY:</h3>

					<p>I am interested in feedback. Please send email to me <a href="mailto:tq@justkidding.com">HERE</a>.</p>
				</div>
			</v-container>
		</v-main>
	</v-app>
</template>

<style scoped>
.navbar {
	font-size: 20px;
	padding-bottom: 10px;
	border-bottom: 2pt solid #999;
	margin: 10px 0px;
	display: flex;
	justify-content: space-around;
	align-items: center;
	flex-direction: row;
}

.title {
	font-weight: bold;
}

.about-container {
	width: 60vw;
	padding-bottom: 100px;
}

.text {
	text-align: left;
}

.errata {
	font-style: italic;
}

.errata h3 {
	font-weight: normal;
}

.demo {
	color: orange;
	margin-left: 25px;
}

h3 {
	font-weight: bold;
	margin: 15px 0px;
}

h2 {
	font-weight: bold;
	margin: 15px 0px;
	font-size: 125%;
}

p {
	margin-bottom: 10px;
}

li {
	margin-left: 10px;
	margin-bottom: 10px;
}
</style>
