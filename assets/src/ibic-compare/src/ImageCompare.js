import React, { useState, useRef, useEffect, useCallback } from 'react';
import classnames from 'classnames';
import { __ } from '@wordpress/i18n';
import './ImageCompare.css';

const ImageCompare = ({
	originalImage,
	compressedImage,
	originalSize,
	compressedSize,
	className,
	height = 'auto',
	width = '100%',
	sliderPosition: initialSliderPosition = 50,
	labels = {
		original: __('Original', 'in-browser-image-compression'),
		compressed: __('Compressed', 'in-browser-image-compression')
	}
}) => {
	const [sliderPosition, setSliderPosition] = useState(initialSliderPosition);
	const [isDragging, setIsDragging] = useState(false);
	const containerRef = useRef(null);
	const sliderRef = useRef(null);

	// Calculate compression percentage
	const compressionPercentage = originalSize && compressedSize
		? Math.round((1 - compressedSize / originalSize) * 100)
		: 0;

	// Format file size for display
	const formatFileSize = (bytes) => {
		if (!bytes) return 'N/A';
		const sizes = ['Bytes', 'KB', 'MB', 'GB'];
		const i = Math.floor(Math.log(bytes) / Math.log(1024));
		return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
	};

	// Handle mouse down on slider
	const handleMouseDown = useCallback((e) => {
		e.preventDefault();
		setIsDragging(true);
	}, []);

	// Handle touch start on slider
	const handleTouchStart = useCallback((e) => {
		setIsDragging(true);
	}, []);

	// Update slider position based on mouse/touch position
	const updateSliderPosition = useCallback((clientX) => {
		if (!containerRef.current) return;

		const rect = containerRef.current.getBoundingClientRect();
		const x = clientX - rect.left;
		const percentage = (x / rect.width) * 100;

		// Clamp between 0 and 100
		const clampedPercentage = Math.max(0, Math.min(100, percentage));
		setSliderPosition(clampedPercentage);
	}, []);

	// Handle mouse move
	const handleMouseMove = useCallback((e) => {
		if (!isDragging) return;
		updateSliderPosition(e.clientX);
	}, [isDragging, updateSliderPosition]);

	// Handle touch move
	const handleTouchMove = useCallback((e) => {
		if (!isDragging) return;
		updateSliderPosition(e.touches[0].clientX);
	}, [isDragging, updateSliderPosition]);

	// Handle mouse/touch end
	const handleEnd = useCallback(() => {
		setIsDragging(false);
	}, []);

	// Handle keyboard navigation
	const handleKeyDown = useCallback((e) => {
		const step = 5;
		if (e.key === 'ArrowLeft') {
			e.preventDefault();
			setSliderPosition(prev => Math.max(0, prev - step));
		} else if (e.key === 'ArrowRight') {
			e.preventDefault();
			setSliderPosition(prev => Math.min(100, prev + step));
		}
	}, []);

	// Set up event listeners
	useEffect(() => {
		if (isDragging) {
			document.addEventListener('mousemove', handleMouseMove);
			document.addEventListener('mouseup', handleEnd);
			document.addEventListener('touchmove', handleTouchMove);
			document.addEventListener('touchend', handleEnd);

			return () => {
				document.removeEventListener('mousemove', handleMouseMove);
				document.removeEventListener('mouseup', handleEnd);
				document.removeEventListener('touchmove', handleTouchMove);
				document.removeEventListener('touchend', handleEnd);
			};
		}
	}, [isDragging, handleMouseMove, handleEnd, handleTouchMove]);

	return (
		<div
			className={classnames('ibic-image-compare', className, {
				'ibic-image-compare--dragging': isDragging
			})}
			ref={containerRef}
			style={{
				width,
				height,
				aspectRatio: height === 'auto' ? 3/2 : null,
			}}
		>
			{/* Image containers */}
			<div className="ibic-image-compare__images">
				{/* Original image (left) */}
				<div className="ibic-image-compare__image-wrapper ibic-image-compare__image-wrapper--original">
					<img
						src={originalImage}
						alt={labels.original}
						className="ibic-image-compare__image"
						draggable={false}
					/>
					<div className="ibic-image-compare__label ibic-image-compare__label--original">
						{labels.original}
					</div>
				</div>

				{/* Compressed image (right) with clip path */}
				<div
					className="ibic-image-compare__image-wrapper ibic-image-compare__image-wrapper--compressed"
					style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
				>
					<img
						src={compressedImage}
						alt={labels.compressed}
						className="ibic-image-compare__image"
						draggable={false}
					/>
					<div className="ibic-image-compare__label ibic-image-compare__label--compressed">
						{labels.compressed}
					</div>
				</div>
			</div>

			{/* Slider */}
			<div
				className="ibic-image-compare__slider"
				style={{ left: `${sliderPosition}%` }}
				ref={sliderRef}
			>
				<button
					type="button"
					className="ibic-image-compare__slider-handle"
					onMouseDown={handleMouseDown}
					onTouchStart={handleTouchStart}
					onKeyDown={handleKeyDown}
					aria-label={__('Drag to compare images', 'in-browser-image-compression')}
					aria-valuenow={Math.round(sliderPosition)}
					aria-valuemin="0"
					aria-valuemax="100"
					role="slider"
				>
					<svg
						width="40"
						height="40"
						viewBox="0 0 40 40"
						className="ibic-image-compare__slider-icon"
						aria-hidden="true"
					>
						<circle cx="20" cy="20" r="20" fill="white" />
						<path
							d="M13 20L10 20M10 20L13 17M10 20L13 23M10 20H30M27 20L30 20M30 20L27 17M30 20L27 23"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							fill="none"
						/>
					</svg>
				</button>
				<div className="ibic-image-compare__slider-line" aria-hidden="true" />
			</div>

			{/* File size info */}
			{(originalSize || compressedSize) && (
				<div className="ibic-image-compare__info">
					<div className="ibic-image-compare__info-item">
						<span className="ibic-image-compare__info-label">
							{__('Original:', 'in-browser-image-compression')}
						</span>
						<span className="ibic-image-compare__info-value">
							{formatFileSize(originalSize)}
						</span>
					</div>
					<div className="ibic-image-compare__info-item">
						<span className="ibic-image-compare__info-label">
							{__('Compressed:', 'in-browser-image-compression')}
						</span>
						<span className="ibic-image-compare__info-value">
							{formatFileSize(compressedSize)}
						</span>
					</div>
					{compressionPercentage > 0 && (
						<div className="ibic-image-compare__info-item ibic-image-compare__info-item--highlight">
							<span className="ibic-image-compare__info-label">
								{__('Saved:', 'in-browser-image-compression')}
							</span>
							<span className="ibic-image-compare__info-value">
								{compressionPercentage}%
							</span>
						</div>
					)}
				</div>
			)}
		</div>
	);
};

export default ImageCompare;
