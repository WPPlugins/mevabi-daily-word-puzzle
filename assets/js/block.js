/**
 * Mevabi Daily Word Puzzle — Gutenberg block definition.
 *
 * @package MevabiDWP
 */
( function ( blocks, element, blockEditor, components, i18n ) {
	var el                = element.createElement;
	var __                = i18n.__;
	var InspectorControls = blockEditor.InspectorControls;
	var PanelBody         = components.PanelBody;
	var TextControl       = components.TextControl;
	var ColorPicker       = components.ColorPicker;
	var BaseControl       = components.BaseControl;

	blocks.registerBlockType( 'mevabi-daily/game', {
		title:       __( 'Mevabi Daily Word Puzzle', 'mevabi-daily-word' ),
		description: __( 'Embed an interactive daily word puzzle game.', 'mevabi-daily-word' ),
		category:    'widgets',
		icon:        'editor-table',
		keywords:    [ 'daily', 'word', 'puzzle', 'game', 'mevabi', 'letters' ],
		supports: {
			html:      false,
			align:     [ 'center', 'wide' ],
			className: true,
		},

		edit: function ( props ) {
			var attributes    = props.attributes;
			var setAttributes = props.setAttributes;
			var word    = attributes.word    || '';
			var correct = attributes.correct || '#6aaa64';
			var present = attributes.present || '#c9b458';
			var absent  = attributes.absent  || '#787c7e';

			var displayWord = word
				.toUpperCase()
				.replace( /[^A-ZÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝÞŸ]/g, '' )
				.slice( 0, 5 );

			return el(
				element.Fragment,
				null,
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: __( 'Game Settings', 'mevabi-daily-word' ), initialOpen: true },
						el( TextControl, {
							label:    __( 'Word (1–5 letters)', 'mevabi-daily-word' ),
							value:    word,
							maxLength: 5,
							onChange: function ( val ) {
								setAttributes( {
									word: val
										.toUpperCase()
										.replace( /[^A-ZÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝÞŸ]/g, '' )
										.slice( 0, 5 ),
								} );
							},
							help: __( 'Maximum 5 letters, no numbers or symbols.', 'mevabi-daily-word' ),
						} ),
						el( BaseControl, { label: __( 'Correct letter colour', 'mevabi-daily-word' ) },
							el( ColorPicker, {
								color: correct,
								onChangeComplete: function ( val ) { setAttributes( { correct: val.hex } ); },
								disableAlpha: true,
							} )
						),
						el( BaseControl, { label: __( 'Present letter colour', 'mevabi-daily-word' ) },
							el( ColorPicker, {
								color: present,
								onChangeComplete: function ( val ) { setAttributes( { present: val.hex } ); },
								disableAlpha: true,
							} )
						),
						el( BaseControl, { label: __( 'Absent letter colour', 'mevabi-daily-word' ) },
							el( ColorPicker, {
								color: absent,
								onChangeComplete: function ( val ) { setAttributes( { absent: val.hex } ); },
								disableAlpha: true,
							} )
						)
					)
				),
				el(
					'div',
					{ className: 'mevabi-dwp-block-preview' },
					el( 'div', { className: 'mevabi-dwp-block-preview__title' },
						__( 'Mevabi Daily Word Puzzle', 'mevabi-daily-word' )
					),
					displayWord
						? el( 'div', { className: 'mevabi-dwp-block-preview__word' }, displayWord.split( '' ).join( ' ' ) )
						: el( 'p', null, __( 'Enter a word in the block settings →', 'mevabi-daily-word' ) ),
					el( 'div', { className: 'mevabi-dwp-block-preview__dots' },
						el( 'div', { className: 'mevabi-dwp-block-preview__dot', style: { background: correct } } ),
						el( 'div', { className: 'mevabi-dwp-block-preview__dot', style: { background: present } } ),
						el( 'div', { className: 'mevabi-dwp-block-preview__dot', style: { background: absent  } } )
					),
					el( 'p', { style: { fontSize: '0.8rem', color: '#555', marginTop: '8px' } },
						__( 'Preview renders on the front-end. Save the post to see the live game.', 'mevabi-daily-word' )
					)
				)
			);
		},

		save: function () {
			return null; // server-side render
		},
	} );

}(
	window.wp.blocks,
	window.wp.element,
	window.wp.blockEditor,
	window.wp.components,
	window.wp.i18n
) );