import React, { useState } from 'react';
import Modal from './Modal';
import './Modal.css';

export default {
	title: 'IBIC/Modal',
	component: Modal,
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: 'A reusable modal component for WordPress admin interfaces with accessibility features and customizable behavior.',
			},
		},
	},
	argTypes: {
		isOpen: {
			control: 'boolean',
			description: 'Controls whether the modal is visible',
		},
		title: {
			control: 'text',
			description: 'Optional title displayed at the top of the modal',
		},
		showCloseButton: {
			control: 'boolean',
			description: 'Whether to show the close button',
			defaultValue: true,
		},
		closeOnOverlayClick: {
			control: 'boolean',
			description: 'Whether clicking the overlay closes the modal',
			defaultValue: true,
		},
		closeOnEsc: {
			control: 'boolean',
			description: 'Whether pressing ESC key closes the modal',
			defaultValue: true,
		},
		className: {
			control: 'text',
			description: 'Additional CSS classes for the modal container',
		},
		onClose: {
			action: 'closed',
			description: 'Callback function when modal is closed',
		},
	},
};

// Template with state management for interactive stories
const Template = (args) => {
	const [isOpen, setIsOpen] = useState(args.isOpen ?? false);

	return (
		<>
			<button
				type="button"
				className="button button-primary"
				onClick={() => setIsOpen(true)}
			>
				Open Modal
			</button>
			<Modal
				{...args}
				isOpen={isOpen}
				onClose={() => {
					setIsOpen(false);
					args.onClose?.();
				}}
			/>
		</>
	);
};

// Default modal with simple content
export const Default = Template.bind({});
Default.args = {
	isOpen: false,
	children: (
		<div style={{ padding: '20px' }}>
			<p>This is the default modal content.</p>
			<p>You can close it by:</p>
			<ul>
				<li>Clicking the close button</li>
				<li>Pressing the ESC key</li>
				<li>Clicking the overlay background</li>
			</ul>
		</div>
	),
};

// Modal with title
export const WithTitle = Template.bind({});
WithTitle.args = {
	isOpen: false,
	title: 'Modal with Title',
	children: (
		<div>
			<p>This modal has a title header that helps provide context.</p>
			<p>The title is also used for accessibility (aria-labelledby).</p>
		</div>
	),
};

// Modal without close button
export const WithoutCloseButton = Template.bind({});
WithoutCloseButton.args = {
	isOpen: false,
	title: 'No Close Button',
	showCloseButton: false,
	children: (
		<div>
			<p>This modal doesn't have a close button.</p>
			<p>You can still close it by:</p>
			<ul>
				<li>Pressing ESC</li>
				<li>Clicking the overlay</li>
			</ul>
			<button type="button" className="button">Action Button</button>
		</div>
	),
};

// Modal that doesn't close on overlay click
export const NoOverlayClose = Template.bind({});
NoOverlayClose.args = {
	isOpen: false,
	title: 'Persistent Modal',
	closeOnOverlayClick: false,
	children: (
		<div>
			<p>Clicking the overlay won't close this modal.</p>
			<p>This is useful for critical actions that require explicit confirmation.</p>
			<p>You can still close it using the close button or ESC key.</p>
		</div>
	),
};

// Modal with no ESC key closing
export const NoEscapeClose = Template.bind({});
NoEscapeClose.args = {
	isOpen: false,
	title: 'No ESC Key Closing',
	closeOnEsc: false,
	children: (
		<div>
			<p>Pressing the ESC key won't close this modal.</p>
			<p>This might be useful for modals with forms where ESC shouldn't lose data.</p>
		</div>
	),
};

// Fully persistent modal (only close button works)
export const FullyPersistent = Template.bind({});
FullyPersistent.args = {
	isOpen: false,
	title: 'Fully Persistent Modal',
	closeOnOverlayClick: false,
	closeOnEsc: false,
	children: (
		<div>
			<p><strong>⚠️ Important Action Required</strong></p>
			<p>This modal can only be closed using the close button.</p>
			<p>Neither overlay clicks nor ESC key will close it.</p>
			<p>Use this pattern sparingly for critical user decisions.</p>
		</div>
	),
};

// Modal with form content
export const WithForm = Template.bind({});
WithForm.args = {
	isOpen: false,
	title: 'Settings Form',
	children: (
		<form style={{ minWidth: '400px' }}>
			<div style={{ marginBottom: '15px' }}>
				<label htmlFor="name" style={{ display: 'block', marginBottom: '5px' }}>
					Name:
				</label>
				<input
					type="text"
					id="name"
					className="regular-text"
					placeholder="Enter your name"
				/>
			</div>
			<div style={{ marginBottom: '15px' }}>
				<label htmlFor="email" style={{ display: 'block', marginBottom: '5px' }}>
					Email:
				</label>
				<input
					type="email"
					id="email"
					className="regular-text"
					placeholder="user@example.com"
				/>
			</div>
			<div style={{ marginBottom: '15px' }}>
				<label htmlFor="message" style={{ display: 'block', marginBottom: '5px' }}>
					Message:
				</label>
				<textarea
					id="message"
					className="large-text"
					rows="4"
					placeholder="Enter your message"
				></textarea>
			</div>
			<div style={{ textAlign: 'right' }}>
				<button type="button" className="button" style={{ marginRight: '10px' }}>
					Cancel
				</button>
				<button type="submit" className="button button-primary">
					Submit
				</button>
			</div>
		</form>
	),
};

// Modal with large content (scrollable)
export const WithLargeContent = Template.bind({});
WithLargeContent.args = {
	isOpen: false,
	title: 'Large Content Modal',
	children: (
		<div style={{ maxHeight: '400px', overflowY: 'auto' }}>
			<h3>Terms and Conditions</h3>
			{[...Array(10)].map((_, i) => (
				<div key={i}>
					<h4>Section {i + 1}</h4>
					<p>
						Lorem ipsum dolor sit amet, consectetur adipiscing elit.
						Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
						Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
						nisi ut aliquip ex ea commodo consequat.
					</p>
					<p>
						Duis aute irure dolor in reprehenderit in voluptate velit esse
						cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
						cupidatat non proident, sunt in culpa qui officia deserunt mollit
						anim id est laborum.
					</p>
				</div>
			))}
		</div>
	),
};

// Modal with custom styling
export const CustomStyled = Template.bind({});
CustomStyled.args = {
	isOpen: false,
	title: 'Custom Styled Modal',
	className: 'custom-modal-style',
	children: (
		<div>
			<style>{`
				.custom-modal-style {
					background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
					color: white;
					border-radius: 16px;
				}
				.custom-modal-style .ibic-modal-title {
					color: white;
				}
				.custom-modal-style .ibic-modal-header {
					border-bottom-color: rgba(255, 255, 255, 0.2);
				}
				.custom-modal-style .ibic-modal-close {
					color: white;
				}
				.custom-modal-style .ibic-modal-close:hover {
					background-color: rgba(255, 255, 255, 0.2);
				}
			`}</style>
			<p>This modal demonstrates custom styling capabilities.</p>
			<p>You can override the default styles using the className prop.</p>
		</div>
	),
};

// Modal with loading state
export const LoadingState = Template.bind({});
LoadingState.args = {
	isOpen: false,
	title: 'Loading Content',
	children: (
		<div className="ibic-modal-loading">
			<span className="spinner is-active"></span>
			<span>Loading content...</span>
		</div>
	),
};

// Modal with error state
export const ErrorState = Template.bind({});
ErrorState.args = {
	isOpen: false,
	title: 'Error',
	children: (
		<div className="notice notice-error">
			<p>
				<strong>Error:</strong> Failed to load the requested content.
			</p>
			<p>Please try again or contact support if the problem persists.</p>
			<button type="button" className="button">Retry</button>
		</div>
	),
};

// Modal with image/media content
export const MediaContent = Template.bind({});
MediaContent.args = {
	isOpen: false,
	title: 'Image Preview',
	children: (
		<div style={{ textAlign: 'center' }}>
			<img
				src="https://via.placeholder.com/600x400/764ba2/ffffff?text=Sample+Image"
				alt="Sample"
				style={{ maxWidth: '100%', height: 'auto', borderRadius: '4px' }}
			/>
			<p style={{ marginTop: '15px' }}>
				<strong>image-sample.jpg</strong> • 2.4 MB • 600×400
			</p>
			<div style={{ marginTop: '15px' }}>
				<button type="button" className="button">Download</button>
				<button type="button" className="button" style={{ marginLeft: '10px' }}>
					Edit
				</button>
			</div>
		</div>
	),
};

// Confirmation dialog pattern
export const ConfirmationDialog = Template.bind({});
ConfirmationDialog.args = {
	isOpen: false,
	title: 'Confirm Action',
	closeOnOverlayClick: false,
	children: (
		<div>
			<p>
				<span className="dashicons dashicons-warning" style={{ color: '#d63638' }}></span>
				{' '}Are you sure you want to delete this item?
			</p>
			<p>This action cannot be undone.</p>
			<div style={{ marginTop: '20px', textAlign: 'right' }}>
				<button type="button" className="button" style={{ marginRight: '10px' }}>
					Cancel
				</button>
				<button type="button" className="button button-primary">
					Delete
				</button>
			</div>
		</div>
	),
};

// Small/compact modal
export const CompactModal = Template.bind({});
CompactModal.args = {
	isOpen: false,
	children: (
		<div style={{ padding: '10px', minWidth: '200px', textAlign: 'center' }}>
			<span className="dashicons dashicons-yes" style={{ fontSize: '48px', color: '#00a32a' }}></span>
			<p style={{ margin: '10px 0 0' }}>Success!</p>
		</div>
	),
};

// Interactive demo with multiple modals
export const InteractiveDemo = () => {
	const [modal1Open, setModal1Open] = useState(false);
	const [modal2Open, setModal2Open] = useState(false);
	const [modal3Open, setModal3Open] = useState(false);

	return (
		<div>
			<h3>Interactive Modal Demo</h3>
			<p>Click the buttons to open different modal configurations:</p>
			<div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
				<button
					type="button"
					className="button"
					onClick={() => setModal1Open(true)}
				>
					Basic Modal
				</button>
				<button
					type="button"
					className="button"
					onClick={() => setModal2Open(true)}
				>
					Form Modal
				</button>
				<button
					type="button"
					className="button"
					onClick={() => setModal3Open(true)}
				>
					Nested Modal
				</button>
			</div>

			<Modal
				isOpen={modal1Open}
				onClose={() => setModal1Open(false)}
				title="Basic Modal"
			>
				<p>This is a basic modal example.</p>
				<p>It contains simple text content.</p>
			</Modal>

			<Modal
				isOpen={modal2Open}
				onClose={() => setModal2Open(false)}
				title="Form Modal"
			>
				<form>
					<label htmlFor="field1">Field 1:</label>
					<input type="text" id="field1" className="regular-text" />
					<div style={{ marginTop: '15px', textAlign: 'right' }}>
						<button
							type="button"
							className="button"
							onClick={() => setModal2Open(false)}
						>
							Close
						</button>
					</div>
				</form>
			</Modal>

			<Modal
				isOpen={modal3Open}
				onClose={() => setModal3Open(false)}
				title="Modal with Action"
			>
				<p>This modal can open another modal!</p>
				<button
					type="button"
					className="button"
					onClick={() => {
						setModal3Open(false);
						setTimeout(() => setModal1Open(true), 300);
					}}
				>
					Open Basic Modal
				</button>
			</Modal>
		</div>
	);
};