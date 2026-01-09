import React from 'react';
import ReactDOM from 'react-dom';
import ImageCompare from './ImageCompare';
import CompareModal from './CompareModal';

/**
 * Render the IBIC Image Compare component
 *
 * @param {Object} config - Configuration object
 * @param {string} config.elementId - ID of the DOM element to render into
 * @param {string} config.originalImage - URL of the original image
 * @param {string} config.compressedImage - URL of the compressed image
 * @param {number} config.originalSize - Size of original image in bytes
 * @param {number} config.compressedSize - Size of compressed image in bytes
 * @param {number} config.sliderPosition - Initial slider position (0-100)
 * @param {Object} config.labels - Custom labels for the component
 * @param {string} config.height - Height of the component
 * @param {string} config.width - Width of the component
 * @param {string} config.className - Additional CSS class
 */
const renderIbicImageCompare = (config) => {
	const {
		elementId = 'ibic-image-compare',
		originalImage,
		compressedImage,
		originalSize,
		compressedSize,
		sliderPosition = 50,
		labels,
		height = 'auto',
		width = '100%',
		className = ''
	} = config;

	const element = document.getElementById(elementId);

	if (!element) {
		console.error(`IBIC Image Compare: Element with ID "${elementId}" not found`);
		return;
	}

	if (!originalImage || !compressedImage) {
		console.error('IBIC Image Compare: Both originalImage and compressedImage URLs are required');
		return;
	}

	ReactDOM.render(
		<React.StrictMode>
			<ImageCompare
				originalImage={originalImage}
				compressedImage={compressedImage}
				originalSize={originalSize}
				compressedSize={compressedSize}
				sliderPosition={sliderPosition}
				labels={labels}
				height={height}
				width={width}
				className={className}
			/>
		</React.StrictMode>,
		element
	);
};

/**
 * Render the IBIC Image Compare Modal
 *
 * @param {string} elementId - ID of the DOM element to render into
 * @param {Object} config - Configuration object
 * @param {string} config.originalImage - URL of the original image
 * @param {string} config.compressedImage - URL of the compressed image
 * @param {number} config.originalSize - Size of original image in bytes
 * @param {number} config.compressedSize - Size of compressed image in bytes
 * @param {Object} config.labels - Custom labels for the component
 * @param {Function} config.onClose - Callback when modal is closed
 */
const renderIbicCompareModal = (elementId, config) => {
	const {
		originalImage,
		compressedImage,
		originalSize,
		compressedSize,
		labels,
		onClose = () => {}
	} = config;

	const element = document.getElementById(elementId);

	if (!element) {
		console.error(`IBIC Compare Modal: Element with ID "${elementId}" not found`);
		return;
	}

	if (!originalImage || !compressedImage) {
		console.error('IBIC Compare Modal: Both originalImage and compressedImage URLs are required');
		return;
	}

	const handleClose = () => {
		// Unmount the React component
		ReactDOM.unmountComponentAtNode(element);
		// Call the provided onClose callback
		onClose();
	};

	ReactDOM.render(
		<React.StrictMode>
			<CompareModal
				isOpen={true}
				onClose={handleClose}
				originalImage={originalImage}
				compressedImage={compressedImage}
				originalSize={originalSize}
				compressedSize={compressedSize}
				labels={labels}
			/>
		</React.StrictMode>,
		element
	);
};

// Expose the render functions to the window object for use in WordPress
window.renderIbicImageCompare = renderIbicImageCompare;
window.renderIbicCompareModal = renderIbicCompareModal;

// Also export for module usage
export { ImageCompare, CompareModal, renderIbicImageCompare, renderIbicCompareModal };
