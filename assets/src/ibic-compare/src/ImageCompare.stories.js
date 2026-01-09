import React from 'react';
import ImageCompare from './ImageCompare';

export default {
	title: 'IBIC/ImageCompare',
	component: ImageCompare,
	parameters: {
		layout: 'centered',
	},
	argTypes: {
		sliderPosition: {
			control: { type: 'range', min: 0, max: 100, step: 1 },
		},
		originalSize: {
			control: { type: 'number' },
		},
		compressedSize: {
			control: { type: 'number' },
		},
		height: {
			control: { type: 'text' },
		},
		width: {
			control: { type: 'text' },
		},
	},
};

// Template for stories
const Template = (args) => <ImageCompare {...args} />;

// Default story with placeholder images
export const Default = Template.bind({});
Default.args = {
	originalImage: '/original.jpg',
	compressedImage: '/compressed.webp',
	originalSize: 65536, // 64 KB
	compressedSize: 29696, // 29 KB
	sliderPosition: 29/64*100,
	width: '800px',
	height: '600px',
};

// Story with custom labels
export const CustomLabels = Template.bind({});
CustomLabels.args = {
	...Default.args,
	labels: {
		original: 'Before',
		compressed: 'After',
	},
};

// Story without file size info
export const WithoutFileSize = Template.bind({});
WithoutFileSize.args = {
	originalImage: '/original.jpg',
	compressedImage: '/compressed.webp',
	sliderPosition: 30,
	width: '800px',
	height: '600px',
};

// Story with high compression
export const HighCompression = Template.bind({});
HighCompression.args = {
	...Default.args,
	originalSize: 5242880, // 5 MB
	compressedSize: 524288, // 512 KB (90% compression)
	sliderPosition: 70,
};

// Story with minimal compression
export const MinimalCompression = Template.bind({});
MinimalCompression.args = {
	...Default.args,
	originalSize: 1048576, // 1 MB
	compressedSize: 943718, // ~920 KB (10% compression)
	sliderPosition: 50,
};

// Responsive story
export const Responsive = Template.bind({});
Responsive.args = {
	...Default.args,
	width: 'max(320px, 100%)',
	height: 'auto',
};

// Small size story
export const SmallSize = Template.bind({});
SmallSize.args = {
	...Default.args,
	width: '400px',
	height: '300px',
};

// Portrait orientation
export const Portrait = Template.bind({});
Portrait.args = {
	originalImage: '/original.jpg',
	compressedImage: '/compressed.webp',
	originalSize: 1536000,
	compressedSize: 384000,
	sliderPosition: 40,
	width: '400px',
	height: '600px',
};
