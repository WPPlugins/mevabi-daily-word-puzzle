<?php
/**
 * Admin panel: shortcode generator (no data stored).
 *
 * @package MevabiDWP
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Mevabi_DWP_Admin {

	public function __construct() {
		add_action( 'admin_menu',            array( $this, 'register_menus' ) );
		add_action( 'admin_enqueue_scripts', array( $this, 'enqueue_assets' ) );
	}

	/* -----------------------------------------------------------------
	 * Menu
	 * -------------------------------------------------------------- */
	public function register_menus() {
		add_menu_page(
			__( 'Mevabi Daily Word Puzzle', 'mevabi-daily-word-puzzle' ),
			__( 'Daily Word Puzzle', 'mevabi-daily-word-puzzle' ),
			'manage_options',
			'mevabi-dwp',
			array( $this, 'render_generator_page' ),
			'dashicons-editor-table',
			30
		);
	}

	/* -----------------------------------------------------------------
	 * Assets
	 * -------------------------------------------------------------- */
	public function enqueue_assets( $hook ) {
		if ( 'toplevel_page_mevabi-dwp' !== $hook ) {
			return;
		}

		wp_enqueue_style( 'wp-color-picker' );
		wp_enqueue_style(
			'mevabi-dwp-admin',
			MEVABI_DWP_URL . 'assets/css/admin.css',
			array(),
			MEVABI_DWP_VERSION
		);
		wp_enqueue_script(
			'mevabi-dwp-admin',
			MEVABI_DWP_URL . 'assets/js/admin.js',
			array( 'jquery', 'wp-color-picker' ),
			MEVABI_DWP_VERSION,
			true
		);
	}

	/* -----------------------------------------------------------------
	 * Generator page
	 * -------------------------------------------------------------- */
	public function render_generator_page() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}

		$submitted = isset( $_GET['mevabi_dwp_generate'] ) && isset( $_GET['_wpnonce'] )
			&& wp_verify_nonce( sanitize_key( wp_unslash( $_GET['_wpnonce'] ) ), 'mevabi_dwp_generate' );

		$word      = '';
		$correct   = '#6aaa64';
		$present   = '#c9b458';
		$absent    = '#787c7e';
		$shortcode = '';

		if ( $submitted ) {
			$word    = strtoupper( preg_replace( '/[^A-Za-zÀ-ÖØ-öø-ÿ]/', '', sanitize_text_field( wp_unslash( $_GET['word'] ?? '' ) ) ) );
			$correct = sanitize_hex_color( wp_unslash( $_GET['color_correct'] ?? '' ) ) ?: '#6aaa64';
			$present = sanitize_hex_color( wp_unslash( $_GET['color_present'] ?? '' ) ) ?: '#c9b458';
			$absent  = sanitize_hex_color( wp_unslash( $_GET['color_absent']  ?? '' ) ) ?: '#787c7e';

			if ( ! empty( $word ) && mb_strlen( $word ) <= MEVABI_DWP_MAX_LETTERS ) {
				$shortcode = sprintf(
					'[mevabiwd 1="%s" correct="%s" present="%s" absent="%s"]',
					esc_attr( $word ),
					esc_attr( $correct ),
					esc_attr( $present ),
					esc_attr( $absent )
				);
			}
		}

		/* Build the nonce URL for the form action */
		$form_action = wp_nonce_url(
			admin_url( 'admin.php?page=mevabi-dwp&mevabi_dwp_generate=1' ),
			'mevabi_dwp_generate'
		);
		?>
		<div class="wrap">
			<h1><?php esc_html_e( 'Daily Word Puzzle — Shortcode Generator', 'mevabi-daily-word-puzzle' ); ?></h1>
			<p class="description">
				<?php esc_html_e( 'Fill in the word and choose your colours, then click "Generate Shortcode". Copy the result and paste it into any post, page or widget.', 'mevabi-daily-word-puzzle' ); ?>
			</p>
			<hr>

			<?php if ( isset( $_GET['mevabi_dwp_generate'] ) && empty( $shortcode ) ) : ?>
			<div class="notice notice-error inline">
				<p><?php esc_html_e( 'Please enter a valid word (1–5 letters, no numbers or symbols).', 'mevabi-daily-word-puzzle' ); ?></p>
			</div>
			<?php endif; ?>

			<form method="get" action="<?php echo esc_url( admin_url( 'admin.php' ) ); ?>">
				<input type="hidden" name="page"                value="mevabi-dwp">
				<input type="hidden" name="mevabi_dwp_generate" value="1">
				<?php wp_nonce_field( 'mevabi_dwp_generate' ); ?>

				<table class="form-table" role="presentation">
					<tr>
						<th scope="row">
							<label for="word"><?php esc_html_e( 'Word (1–5 letters)', 'mevabi-daily-word-puzzle' ); ?></label>
						</th>
						<td>
							<input
								type="text"
								id="word"
								name="word"
								value="<?php echo esc_attr( $word ); ?>"
								class="regular-text mevabi-dwp-word-input"
								maxlength="5"
								required
								autocomplete="off"
								pattern="[A-Za-zÀ-ÖØ-öø-ÿ]{1,5}"
							>
							<p class="description">
								<?php esc_html_e( 'Maximum 5 letters. This will be the answer the player must guess.', 'mevabi-daily-word-puzzle' ); ?>
							</p>
						</td>
					</tr>
					<tr>
						<th scope="row"><?php esc_html_e( 'Correct letter colour', 'mevabi-daily-word-puzzle' ); ?></th>
						<td>
							<input type="text" name="color_correct" value="<?php echo esc_attr( $correct ); ?>" class="mevabi-dwp-color-picker" data-default-color="#6aaa64">
							<p class="description"><?php esc_html_e( 'Letter is in the word and in the right position.', 'mevabi-daily-word-puzzle' ); ?></p>
						</td>
					</tr>
					<tr>
						<th scope="row"><?php esc_html_e( 'Present letter colour', 'mevabi-daily-word-puzzle' ); ?></th>
						<td>
							<input type="text" name="color_present" value="<?php echo esc_attr( $present ); ?>" class="mevabi-dwp-color-picker" data-default-color="#c9b458">
							<p class="description"><?php esc_html_e( 'Letter is in the word but in the wrong position.', 'mevabi-daily-word-puzzle' ); ?></p>
						</td>
					</tr>
					<tr>
						<th scope="row"><?php esc_html_e( 'Absent letter colour', 'mevabi-daily-word-puzzle' ); ?></th>
						<td>
							<input type="text" name="color_absent" value="<?php echo esc_attr( $absent ); ?>" class="mevabi-dwp-color-picker" data-default-color="#787c7e">
							<p class="description"><?php esc_html_e( 'Letter is not in the word at all.', 'mevabi-daily-word-puzzle' ); ?></p>
						</td>
					</tr>
				</table>

				<?php submit_button( __( 'Generate Shortcode', 'mevabi-daily-word-puzzle' ), 'primary', 'submit', false ); ?>
			</form>

			<?php if ( ! empty( $shortcode ) ) : ?>
			<div class="mevabi-dwp-shortcode-result">
				<h2><?php esc_html_e( 'Your Shortcode', 'mevabi-daily-word-puzzle' ); ?></h2>
				<div class="mevabi-dwp-shortcode-box">
					<code id="mevabi-dwp-sc-output"><?php echo esc_html( $shortcode ); ?></code>
					<button type="button" class="button mevabi-dwp-copy-btn" data-clipboard-target="#mevabi-dwp-sc-output">
						<?php esc_html_e( 'Copy', 'mevabi-daily-word-puzzle' ); ?>
					</button>
				</div>
				<p class="description">
					<?php esc_html_e( 'Paste this shortcode into any post, page or text widget.', 'mevabi-daily-word-puzzle' ); ?>
				</p>
				<div class="mevabi-dwp-colour-preview">
					<span class="mevabi-dwp-color-dot" style="background:<?php echo esc_attr( $correct ); ?>;" title="<?php esc_attr_e( 'Correct', 'mevabi-daily-word-puzzle' ); ?>"></span>
					<span class="mevabi-dwp-color-dot" style="background:<?php echo esc_attr( $present ); ?>;" title="<?php esc_attr_e( 'Present', 'mevabi-daily-word-puzzle' ); ?>"></span>
					<span class="mevabi-dwp-color-dot" style="background:<?php echo esc_attr( $absent ); ?>;"  title="<?php esc_attr_e( 'Absent',  'mevabi-daily-word-puzzle' ); ?>"></span>
				</div>
			</div>
			<?php endif; ?>
		</div>
		<?php
	}
}