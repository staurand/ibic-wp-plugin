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
 * Enqueue scripts for the attachment edit page
 *
 * @param string $hook The current admin page hook.
 */
function ibic_enqueue_metabox_scripts( $hook ) {
	// Only load on attachment edit page.
	if ( 'post.php' !== $hook ) {
		return;
	}

	global $post;
	if ( ! $post || 'attachment' !== $post->post_type ) {
		return;
	}

	// Check if this is an image attachment.
	if ( ! wp_attachment_is_image( $post->ID ) ) {
		return;
	}

	// Check if there are optimized files to show compare buttons for.
	$optimized_files = ibic_get_optimized_files( $post->ID );
	if ( empty( $optimized_files ) ) {
		return;
	}

	// Enqueue the ibic-compare bundle.
	$compare_assets = include IBIC_ASSETS_PATH . 'ibic-compare/index.asset.php';

	wp_enqueue_style(
		'ibic-compare-css',
		IBIC_ASSETS_URL . 'ibic-compare/index.css',
		array(),
		IBIC_VERSION
	);

	wp_enqueue_script(
		'ibic-compare-js',
		IBIC_ASSETS_URL . 'ibic-compare/index.js',
		$compare_assets['dependencies'],
		IBIC_VERSION,
		true
	);

	wp_set_script_translations( 'ibic-compare-js', 'in-browser-image-compression' );

	wp_enqueue_style(
		'ibic-metabox-css',
		plugin_dir_url( IBIC_FILE ) . '/assets/css/metabox.css',
		array(),
		IBIC_VERSION
	);
}
add_action( 'admin_enqueue_scripts', 'ibic_enqueue_metabox_scripts' );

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
	echo '<div class="ibic-metabox__content">';

	if ( '1' === $is_processed ) {
		if ( $has_error ) {
			echo '<div class="ibic-metabox__status">';
			echo '<span class="dashicons dashicons-warning" style="color: #d63638;"></span> ';
			echo '<strong>' . esc_html__( 'Compression failed', 'in-browser-image-compression' ) . '</strong>';
			echo '<p style="margin-top: 5px;">' . esc_html( $has_error ) . '</p>';
			echo '</div>';
		} else {
			echo '<div class="ibic-metabox__status">';
			echo '<span class="dashicons dashicons-yes" style="color: #00a32a;"></span> ';
			echo '<strong>' . esc_html__( 'Compressed', 'in-browser-image-compression' ) . '</strong>';
			echo '</div>';

			// Show optimized versions if they exist.
			$optimized_files = ibic_get_optimized_files( $post->ID );
			if ( ! empty( $optimized_files ) ) {
				$upload_dir = wp_upload_dir();
				echo '<h3>' . esc_html__( 'Optimized versions:', 'in-browser-image-compression' ) . '</h3>';
				echo '<ul style="margin: 0;">';

				// Get original image info.
				$original_file_path = get_attached_file( $post->ID );
				$original_file_url  = wp_get_attachment_url( $post->ID );
				$original_file_size = file_exists( $original_file_path ) ? filesize( $original_file_path ) : 0;

				foreach ( $optimized_files as $file ) {
					// Get the file URL based on the file path.
					$file_url = str_replace( $upload_dir['basedir'], $upload_dir['baseurl'], $file );

					$filename  = basename( $file );
					$file_info = pathinfo( $filename );
					$name      = $file_info['filename'];
					// Truncate name to 10 characters and add ellipsis if needed.
					if ( strlen( $name ) > 10 ) {
						$display_name = substr( $name, 0, 10 );
					} else {
						$display_name = $filename;
					}
					$extension = $file_info['extension'] ?? $display_name;

					// Get compressed file size.
					$compressed_file_size = file_exists( $file ) ? filesize( $file ) : 0;

					// Determine the size label from the filename.
					$size_label = __( 'Full Size', 'in-browser-image-compression' );
					if ( strpos( $filename, '-scaled' ) !== false ) {
						$size_label = __( 'Scaled', 'in-browser-image-compression' );
					} elseif ( preg_match( '/-(\d+x\d+)\./', $filename, $matches ) ) {
						// Extract size from filename (e.g., -150x150.jpg).
						$size_label = $matches[1];
					} elseif ( strpos( $filename, '-thumbnail' ) !== false ) {
						$size_label = __( 'Thumbnail', 'in-browser-image-compression' );
					} elseif ( strpos( $filename, '-medium' ) !== false ) {
						$size_label = __( 'Medium', 'in-browser-image-compression' );
					} elseif ( strpos( $filename, '-large' ) !== false ) {
						$size_label = __( 'Large', 'in-browser-image-compression' );
					}

					// For thumbnails, get the original thumbnail URL.
					$original_url_for_comparison = $original_file_url;
					if ( __( 'Full Size', 'in-browser-image-compression' ) !== $size_label ) {
						// Try to get the URL for the specific size.
						if ( preg_match( '/-(\d+x\d+)\./', $filename, $matches ) ) {
							// Extract dimensions and find matching size.
							$dimensions = explode( 'x', $matches[1] );
							if ( count( $dimensions ) === 2 ) {
								$image_sizes = wp_get_attachment_image_src( $post->ID, array( intval( $dimensions[0] ), intval( $dimensions[1] ) ) );
								if ( $image_sizes && isset( $image_sizes[0] ) ) {
									$original_url_for_comparison = $image_sizes[0];
								}
							}
						}
					}

					// Create clickable link that opens in new tab.
					echo '<li style="margin: 8px 0; line-height: 1.8;">';
					echo '<strong>' . esc_html( $size_label ) . ':</strong> ';
					echo '<a href="' . esc_url( $file_url ) . '" target="_blank" rel="noopener noreferrer" title="' . esc_attr( $filename ) . '">';
					echo esc_html( $extension );
					echo '</a> ';

					// Add compare button.
					echo '<button type="button" class="button button-small ibic-compare-btn" style="margin-left: 5px;" ';
					echo 'data-original="' . esc_attr( $original_url_for_comparison ) . '" ';
					echo 'data-compressed="' . esc_attr( $file_url ) . '" ';
					echo 'data-original-size="' . esc_attr( $original_file_size ) . '" ';
					echo 'data-compressed-size="' . esc_attr( $compressed_file_size ) . '">';
					echo esc_html__( 'Compare', 'in-browser-image-compression' );
					echo '</button>';

					echo '</li>';
				}
				echo '</ul>';

				// Add container for React modal.
				echo '<div id="ibic-compare-modal-root"></div>';
			}
		}

		// Add reset button.
		echo '<p>';
		echo '<button type="button" class="button-link button-link-delete" id="ibic-reset-media" data-media-id="' . esc_attr( $post->ID ) . '">';
		echo esc_html__( 'Reset compression status', 'in-browser-image-compression' );
		echo '</button>';
		echo '</p>';
	} else {
		echo '<div class="ibic-metabox__status">';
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

	// Add inline JavaScript for reset button and compare modal.
	?>
	<script type="text/javascript">
	jQuery(document).ready(function($) {
		// Reset button handler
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

		// Compare button handler
		$(document).on('click', '.ibic-compare-btn', function(e) {
			e.preventDefault();
			var $btn = $(this);

			// Get image URLs and sizes from data attributes
			var originalUrl = $btn.data('original');
			var compressedUrl = $btn.data('compressed');
			var originalSize = parseInt($btn.data('original-size')) || 0;
			var compressedSize = parseInt($btn.data('compressed-size')) || 0;

			// Create modal root if doesn't exist
			if (!$('#ibic-compare-modal-root').length) {
				$('body').append('<div id="ibic-compare-modal-root"></div>');
			}

			// Check if the render function is available
			if (typeof window.renderIbicCompareModal === 'function') {
				// Render modal with comparison
				window.renderIbicCompareModal('ibic-compare-modal-root', {
					originalImage: originalUrl,
					compressedImage: compressedUrl,
					originalSize: originalSize,
					compressedSize: compressedSize,
					labels: {
						original: '<?php echo esc_js( __( 'Original', 'in-browser-image-compression' ) ); ?>',
						compressed: '<?php echo esc_js( __( 'Optimized', 'in-browser-image-compression' ) ); ?>'
					},
					onClose: function() {
						// Optional cleanup callback
						console.log('Modal closed');
					}
				});
			} else {
				console.error('IBIC Compare Modal function not available. Please ensure scripts are loaded.');
			}
		});
	});
	</script>
	<?php
}
