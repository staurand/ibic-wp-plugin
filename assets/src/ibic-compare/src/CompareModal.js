import React, { useState, useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import Modal from './Modal';
import ImageCompare from './ImageCompare';

/**
 * Modal component specifically for image comparison
 *
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether the modal is open
 * @param {Function} props.onClose - Callback when modal should close
 * @param {string} props.originalImage - URL of the original image
 * @param {string} props.compressedImage - URL of the compressed image
 * @param {number} props.originalSize - Size in bytes of original image
 * @param {number} props.compressedSize - Size in bytes of compressed image
 * @param {Object} props.labels - Custom labels for original/compressed
 */
const CompareModal = ({
	isOpen,
	onClose,
	originalImage,
	compressedImage,
	originalSize,
	compressedSize,
	labels = {
		original: __('Original', 'in-browser-image-compression'),
		compressed: __('Optimized', 'in-browser-image-compression'),
	},
}) => {
	const [isLoading, setIsLoading] = useState(true);
	const [loadError, setLoadError] = useState(null);
	const [sliderPosition, setSliderPosition] = useState(50);

	// Calculate initial slider position based on compression ratio
	useEffect(() => {
		if (originalSize && compressedSize) {
			// Set slider position based on compression percentage
			const compressionRatio = (compressedSize / originalSize) * 100;
			setSliderPosition(Math.round(compressionRatio));
		}
	}, [originalSize, compressedSize]);

	// Preload images
	useEffect(() => {
		if (!isOpen || !originalImage || !compressedImage) {
			return;
		}

		setIsLoading(true);
		setLoadError(null);

		const loadImage = (src) => {
			return new Promise((resolve, reject) => {
				const img = new Image();
				img.onload = () => resolve(src);
				img.onerror = () => reject(new Error(`Failed to load: ${src}`));
				img.src = src;
			});
		};

		Promise.all([loadImage(originalImage), loadImage(compressedImage)])
			.then(() => {
				setIsLoading(false);
			})
			.catch((error) => {
				console.error('Error loading images:', error);
				setLoadError(__('Failed to load images', 'in-browser-image-compression'));
				setIsLoading(false);
			});
	}, [isOpen, originalImage, compressedImage]);

	return (
		<Modal
			isOpen={isOpen}
			onClose={onClose}
			className="ibic-compare-modal"
			title={__('Image Comparison', 'in-browser-image-compression')}
			showCloseButton={true}
			closeOnOverlayClick={true}
			closeOnEsc={true}
		>
			{isLoading ? (
				<div className="ibic-modal-loading">
					<span className="spinner is-active"></span>
					<span>{__('Loading images...', 'in-browser-image-compression')}</span>
				</div>
			) : loadError ? (
				<div className="notice notice-error">
					<p>{loadError}</p>
				</div>
			) : (
				<ImageCompare
					originalImage={originalImage}
					compressedImage={compressedImage}
					originalSize={originalSize}
					compressedSize={compressedSize}
					sliderPosition={sliderPosition}
					labels={labels}
					width="100%"
					height="auto"
					className="ibic-modal-compare"
				/>
			)}
		</Modal>
	);
};

export default CompareModal;