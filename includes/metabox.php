<?php
/**
 * IBIC Media metabox functionality
 *
 * @package Ibic
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
} // Exit if accessed directly

/**
 * Register metabox for the media attachment edit screen
 */
function ibic_add_media_metabox() {
	add_meta_box(
		'ibic_media_compression',
		__( 'IBIC Compression Status', 'in-browser-image-compression' ),
		'ibic_media_metabox_content',
		'attachment',
		'side',
		'default'
	);
}
add_action( 'add_meta_boxes', 'ibic_add_media_metabox' );

/**
 * Display the metabox content
 *
 * @param WP_Post $post The post object.
 */
function ibic_media_metabox_content( $post ) {
	// Check if this is an image.
	if ( ! wp_attachment_is_image( $post->ID ) ) {
		echo '<p>' . esc_html__( 'Not an image', 'in-browser-image-compression' ) . '</p>';
		return;
	}

	// Check mime type - only JPEG and PNG are supported.
	$mime_type = get_post_mime_type( $post->ID );
	if ( ! in_array( $mime_type, IBIC_MIME_TYPES, true ) ) {
		echo '<p>' . esc_html__( 'Image format not supported by IBIC (only JPEG and PNG)', 'in-browser-image-compression' ) . '</p>';
		return;
	}

	// Get compression status.
	$is_processed = get_post_meta( $post->ID, '_ibic_processed', true );
	$has_error    = get_post_meta( $post->ID, '_ibic_error', true );

	// Add nonce for security.
	wp_nonce_field( 'ibic_media_metabox', 'ibic_media_metabox_nonce' );

	// Display status.
	echo '<div class="ibic-metabox-content">';

	if ( '1' === $is_processed ) {
		if ( $has_error ) {
			echo '<div class="ibic-status">';
			echo '<span class="dashicons dashicons-warning" style="color: #d63638;"></span> ';
			echo '<strong>' . esc_html__( 'Compression failed', 'in-browser-image-compression' ) . '</strong>';
			echo '<p style="margin-top: 5px;">' . esc_html( $has_error ) . '</p>';
			echo '</div>';
		} else {
			echo '<div class="ibic-status">';
			echo '<span class="dashicons dashicons-yes" style="color: #00a32a;"></span> ';
			echo '<strong>' . esc_html__( 'Compressed', 'in-browser-image-compression' ) . '</strong>';
			echo '</div>';

			// Show optimized versions if they exist.
			$optimized_files = ibic_get_optimized_files( $post->ID );
			if ( ! empty( $optimized_files ) ) {
				echo '<h4>' . esc_html__( 'Optimized versions:', 'in-browser-image-compression' ) . '</h4>';
				echo '<ul>';
				foreach ( $optimized_files as $file ) {
					echo '<li>' . esc_html( basename( $file ) ) . '</li>';
				}
				echo '</ul>';
			}
		}

		// Add reset button.
		echo '<p>';
		echo '<button type="button" class="button" id="ibic-reset-media" data-media-id="' . esc_attr( $post->ID ) . '">';
		echo esc_html__( 'Reset compression status', 'in-browser-image-compression' );
		echo '</button>';
		echo '</p>';
	} else {
		echo '<div class="ibic-status">';
		echo '<span class="dashicons dashicons-clock" style="color: #2271b1;"></span> ';
		echo '<strong>' . esc_html__( 'Not yet compressed', 'in-browser-image-compression' ) . '</strong>';
		echo '</div>';

		// Add compress button.
		echo '<p>';
		echo '<a href="' . esc_url( admin_url( 'admin.php?page=ibic-image-compression' ) ) . '" class="button button-primary">';
		echo esc_html__( 'Check progress', 'in-browser-image-compression' );
		echo '</a>';
		echo '</p>';
	}

	echo '</div>';

	// Add inline JavaScript for reset button.
	?>
	<script type="text/javascript">
	jQuery(document).ready(function($) {
		$('#ibic-reset-media').on('click', function(e) {
			e.preventDefault();
			var button = $(this);
			var mediaId = button.data('media-id');

			button.prop('disabled', true).text('<?php echo esc_js( __( 'Resetting...', 'in-browser-image-compression' ) ); ?>');

			$.post(ajaxurl, {
				action: 'ibic_reset_media',
				id: mediaId,
				_ajax_nonce: '<?php echo esc_js( wp_create_nonce( 'ibic_reset_media' ) ); ?>'
			})
			.done(function(response) {
				if (response.success) {
					button.text('<?php echo esc_js( __( 'Reset successful', 'in-browser-image-compression' ) ); ?>');
					location.reload();
				} else {
					button.prop('disabled', false).text('<?php echo esc_js( __( 'Reset failed', 'in-browser-image-compression' ) ); ?>');
				}
			})
			.fail(function() {
				button.prop('disabled', false).text('<?php echo esc_js( __( 'Reset failed', 'in-browser-image-compression' ) ); ?>');
			});
		});
	});
	</script>
	<?php
}
