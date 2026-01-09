import React, { useEffect, useCallback } from 'react';
import classNames from 'classnames';
import './Modal.css';

/**
 * Generic modal component for WordPress admin
 *
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether the modal is open
 * @param {Function} props.onClose - Callback when modal should close
 * @param {React.ReactNode} props.children - Modal content
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.title - Optional modal title
 * @param {boolean} props.showCloseButton - Whether to show close button (default: true)
 * @param {boolean} props.closeOnOverlayClick - Whether clicking overlay closes modal (default: true)
 * @param {boolean} props.closeOnEsc - Whether ESC key closes modal (default: true)
 */
const Modal = ({
	isOpen,
	onClose,
	children,
	className = '',
	title = '',
	showCloseButton = true,
	closeOnOverlayClick = true,
	closeOnEsc = true,
}) => {
	// Handle ESC key press
	const handleKeyDown = useCallback(
		(e) => {
			if (closeOnEsc && e.key === 'Escape') {
				onClose();
			}
		},
		[closeOnEsc, onClose]
	);

	// Handle overlay click
	const handleOverlayClick = useCallback(
		(e) => {
			if (closeOnOverlayClick && e.target === e.currentTarget) {
				onClose();
			}
		},
		[closeOnOverlayClick, onClose]
	);

	// Add/remove event listeners
	useEffect(() => {
		if (isOpen) {
			document.addEventListener('keydown', handleKeyDown);
			// Prevent body scroll when modal is open
			document.body.style.overflow = 'hidden';
		}

		return () => {
			document.removeEventListener('keydown', handleKeyDown);
			document.body.style.overflow = '';
		};
	}, [isOpen, handleKeyDown]);

	// Don't render if not open
	if (!isOpen) {
		return null;
	}

	return (
		<div
			className={classNames('ibic-modal-overlay', {
				'ibic-modal-open': isOpen,
			})}
			onClick={handleOverlayClick}
			role="dialog"
			aria-modal="true"
			aria-labelledby={title ? 'ibic-modal-title' : undefined}
		>
			<div className={classNames('ibic-modal-container', className)}>
				{showCloseButton && (
					<button
						type="button"
						className="ibic-modal-close"
						onClick={onClose}
						aria-label="Close modal"
					>
						<span className="dashicons dashicons-no-alt"></span>
					</button>
				)}

				{title && (
					<div className="ibic-modal-header">
						<h2 id="ibic-modal-title" className="ibic-modal-title">
							{title}
						</h2>
					</div>
				)}

				<div className="ibic-modal-content">
					{children}
				</div>
			</div>
		</div>
	);
};

export default Modal;