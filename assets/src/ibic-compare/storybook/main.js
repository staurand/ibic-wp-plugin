/** @type { import('@storybook/react-webpack5').StorybookConfig } */
const config = {
	stories: ['../src/**/*.stories.@(js|jsx|ts|tsx)'],
	addons: [
		'@storybook/addon-webpack5-compiler-swc',
		'@storybook/addon-styling-webpack',
	],
	framework: {
		name: '@storybook/react-webpack5',
		options: {},
	},
	staticDirs: ['./static', ],
};

export default config;
