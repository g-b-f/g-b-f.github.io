import type { Config } from '@docusaurus/types';
import * as path from 'path';

const config: Config = {
    title: 'My Blog',
    url: 'https://g-b-f.github.io',
    baseUrl: '/blog/',
    onBrokenLinks: 'throw',
    themeConfig: {
        colorMode: {
            defaultMode: 'dark',
            disableSwitch: true,
            respectPrefersColorScheme: false,
        },
    },
    presets: [
        [
            'classic',
            {
                docs: false,
                blog: { routeBasePath: '/' },
                theme: {
                    customCss: [
                        path.join(__dirname, '../src/index.css'),
                        path.join(__dirname, 'src/css/custom.css'),
                    ],
                },
            }
        ]
    ]
};

export default config;