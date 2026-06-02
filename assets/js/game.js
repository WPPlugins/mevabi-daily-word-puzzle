/**
 * Mevabi Daily Word Puzzle — front-end game engine.
 * Vanilla JS, no dependencies.
 *
 * @package MevabiDWP
 */
( function () {
	'use strict';

	function initGame( wrap ) {
		var SECRET    = wrap.dataset.word;
		var LEN       = parseInt( wrap.dataset.len,   10 );
		var TRIES     = parseInt( wrap.dataset.tries,  10 );
		var C_CORRECT = wrap.dataset.correct;
		var C_PRESENT = wrap.dataset.present;
		var C_ABSENT  = wrap.dataset.absent;

		var currentRow   = 0;
		var currentCol   = 0;
		var currentGuess = [];
		var gameOver     = false;

		wrap.style.setProperty( '--mw-correct', C_CORRECT );
		wrap.style.setProperty( '--mw-present', C_PRESENT );
		wrap.style.setProperty( '--mw-absent',  C_ABSENT  );

		var messageEl = wrap.querySelector( '.mevabi-message' );
		var resetBtn  = wrap.querySelector( '.mevabi-reset' );

		/* ---------------------------------------------------------------
		 * Tile helpers
		 * ------------------------------------------------------------ */
		function getTile( row, col ) {
			return wrap.querySelector( '.mevabi-tile[data-row="' + row + '"][data-col="' + col + '"]' );
		}

		function getKeyBtn( key ) {
			return wrap.querySelector( '.mevabi-key[data-key="' + key.toUpperCase() + '"]' );
		}

		/* ---------------------------------------------------------------
		 * Input
		 * ------------------------------------------------------------ */
		function handleKey( key ) {
			if ( gameOver ) return;
			key = key.toUpperCase();
			if ( key === 'ENTER' ) {
				submitGuess();
			} else if ( key === 'BACKSPACE' ) {
				deleteLetter();
			} else if ( /^[A-ZÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝÞŸ]$/.test( key ) ) {
				addLetter( key );
			}
		}

		function addLetter( letter ) {
			if ( currentCol >= LEN ) return;
			var tile = getTile( currentRow, currentCol );
			tile.textContent = letter;
			tile.dataset.state = 'active';
			tile.setAttribute( 'aria-label', letter );
			currentGuess.push( letter );
			currentCol++;
		}

		function deleteLetter() {
			if ( currentCol <= 0 ) return;
			currentCol--;
			currentGuess.pop();
			var tile = getTile( currentRow, currentCol );
			tile.textContent = '';
			tile.dataset.state = '';
			tile.setAttribute( 'aria-label', '' );
		}

		/* ---------------------------------------------------------------
		 * Submit
		 * ------------------------------------------------------------ */
		function submitGuess() {
			if ( currentCol < LEN ) {
				showMessage( 'Not enough letters' );
				shakeRow( currentRow );
				return;
			}

			var guess  = currentGuess.join( '' );
			var result = evaluateGuess( guess, SECRET );

			revealRow( currentRow, result, function () {
				updateKeyboard( currentGuess, result );

				if ( result.every( function ( r ) { return r === 'correct'; } ) ) {
					gameOver = true;
					showMessage( '🎉 ' + guess + '!' );
					return;
				}

				currentRow++;

				if ( currentRow >= TRIES ) {
					gameOver = true;
					showMessage( SECRET );
					return;
				}

				currentCol   = 0;
				currentGuess = [];
			} );
		}

		/* ---------------------------------------------------------------
		 * Evaluate — handles duplicates correctly
		 * ------------------------------------------------------------ */
		function evaluateGuess( guess, secret ) {
			var result     = new Array( LEN ).fill( 'absent' );
			var secretLeft = secret.split( '' );
			var guessArr   = guess.split( '' );

			// First pass: correct
			for ( var i = 0; i < LEN; i++ ) {
				if ( guessArr[ i ] === secretLeft[ i ] ) {
					result[ i ]     = 'correct';
					secretLeft[ i ] = null;
					guessArr[ i ]   = null;
				}
			}

			// Second pass: present
			for ( var j = 0; j < LEN; j++ ) {
				if ( guessArr[ j ] === null ) continue;
				var idx = secretLeft.indexOf( guessArr[ j ] );
				if ( idx !== -1 ) {
					result[ j ]       = 'present';
					secretLeft[ idx ] = null;
				}
			}

			return result;
		}

		/* ---------------------------------------------------------------
		 * Reveal row with flip animation
		 * ------------------------------------------------------------ */
		function revealRow( row, result, callback ) {
			var delay = 0;
			var FLIP  = 350;

			for ( var c = 0; c < LEN; c++ ) {
				( function ( col, state ) {
					setTimeout( function () {
						var tile = getTile( row, col );
						tile.classList.add( 'mevabi-tile--bounce' );
						tile.dataset.state = state;
						tile.setAttribute( 'aria-label', tile.textContent + ' ' + state );
						setTimeout( function () {
							tile.classList.remove( 'mevabi-tile--bounce' );
						}, 300 );
					}, delay );
				}( c, result[ c ] ) );
				delay += FLIP;
			}

			setTimeout( callback, delay );
		}

		/* ---------------------------------------------------------------
		 * Keyboard colour update
		 * ------------------------------------------------------------ */
		var KEY_PRIORITY = { correct: 3, present: 2, absent: 1 };

		function updateKeyboard( guessArr, result ) {
			for ( var i = 0; i < guessArr.length; i++ ) {
				var btn = getKeyBtn( guessArr[ i ] );
				if ( ! btn ) continue;
				var current  = btn.dataset.state || '';
				var newState = result[ i ];
				if ( ( KEY_PRIORITY[ newState ] || 0 ) > ( KEY_PRIORITY[ current ] || 0 ) ) {
					btn.dataset.state = newState;
				}
			}
		}

		/* ---------------------------------------------------------------
		 * Animations & messages
		 * ------------------------------------------------------------ */
		function shakeRow( row ) {
			var rowEl = wrap.querySelector( '.mevabi-row[data-row="' + row + '"]' );
			rowEl.classList.add( 'mevabi-row--shake' );
			setTimeout( function () { rowEl.classList.remove( 'mevabi-row--shake' ); }, 500 );
		}

		function showMessage( msg ) {
			messageEl.textContent = msg;
			setTimeout( function () {
				if ( ! gameOver ) messageEl.textContent = '';
			}, 2000 );
		}

		/* ---------------------------------------------------------------
		 * Reset
		 * ------------------------------------------------------------ */
		function reset() {
			currentRow   = 0;
			currentCol   = 0;
			currentGuess = [];
			gameOver     = false;
			messageEl.textContent = '';

			wrap.querySelectorAll( '.mevabi-tile' ).forEach( function ( t ) {
				t.textContent  = '';
				t.dataset.state = '';
				t.setAttribute( 'aria-label', '' );
			} );

			wrap.querySelectorAll( '.mevabi-key' ).forEach( function ( k ) {
				k.dataset.state = '';
			} );
		}

		/* ---------------------------------------------------------------
		 * Event listeners
		 * ------------------------------------------------------------ */
		document.addEventListener( 'keydown', function ( e ) {
			var active = document.activeElement;
			if ( active && ( active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' ) ) return;
			handleKey( e.key );
		} );

		wrap.querySelector( '.mevabi-keyboard' ).addEventListener( 'click', function ( e ) {
			var btn = e.target.closest( '.mevabi-key' );
			if ( btn ) handleKey( btn.dataset.key );
		} );

		if ( resetBtn ) {
			resetBtn.addEventListener( 'click', reset );
		}
	}

	/* ---------------------------------------------------------------
	 * Boot all game instances on the page
	 * ------------------------------------------------------------ */
	function boot() {
		document.querySelectorAll( '.mevabi-dwp-wrap' ).forEach( initGame );
	}

	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', boot );
	} else {
		boot();
	}
}() );