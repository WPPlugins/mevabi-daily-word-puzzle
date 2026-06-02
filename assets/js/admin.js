/* global jQuery */
( function ( $ ) {
	'use strict';

	$( function () {
		// Activate colour pickers
		$( '.mevabi-dwp-color-picker' ).wpColorPicker();

		// Force uppercase and strip invalid chars from word input
		$( '#word' ).on( 'input', function () {
			var pos = this.selectionStart;
			this.value = this.value.toUpperCase().replace( /[^A-ZÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝÞŸ]/g, '' );
			this.setSelectionRange( pos, pos );
		} );

		// Copy shortcode to clipboard
		$( document ).on( 'click', '.mevabi-dwp-copy-btn', function () {
			var target = $( $( this ).data( 'clipboard-target' ) );
			if ( ! target.length ) return;

			var text = target.text();

			if ( navigator.clipboard && window.isSecureContext ) {
				navigator.clipboard.writeText( text ).then( showCopied );
			} else {
				var ta = document.createElement( 'textarea' );
				ta.value = text;
				ta.style.position = 'fixed';
				ta.style.opacity  = '0';
				document.body.appendChild( ta );
				ta.focus();
				ta.select();
				try { document.execCommand( 'copy' ); } catch ( e ) { /* noop */ }
				document.body.removeChild( ta );
				showCopied();
			}

			function showCopied() {
				var btn  = $( '.mevabi-dwp-copy-btn' );
				var orig = btn.text();
				btn.text( 'Copied!' ).prop( 'disabled', true );
				setTimeout( function () {
					btn.text( orig ).prop( 'disabled', false );
				}, 2000 );
			}
		} );
	} );
}( jQuery ) );