import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

const MyPreset = definePreset(Aura, {
    semantic: {
        primary: {
            50: '#f6f4f3',
            100: '#ece9e7',
            200: '#d1c8c3',
            300: '#b5a79f',
            400: '#7e6457',
            500: '#46220F',
            600: '#3c1d0d',
            700: '#31180a',
            800: '#261308',
            900: '#1c0e06',
            950: '#120804'
        },
        secondary: {
            50: '#f8f6f3',
            100: '#f1ece8',
            200: '#dbd0c4',
            300: '#c6b3a1',
            400: '#9b7b5a',
            500: '#704214',
            600: '#5f3811',
            700: '#4e2e0e',
            800: '#3e240b',
            900: '#2d1a08',
            950: '#1c1005'
        },
        tertiary: {
            50: '#fbf8f6',
            100: '#f6f1ec',
            200: '#eadcd0',
            300: '#ddc7b4',
            400: '#c49e7c',
            500: '#AA7444',
            600: '#90633a',
            700: '#775130',
            800: '#5e4025',
            900: '#442e1b',
            950: '#2a1d11'
        },
        colorScheme: {
            light: {
                surface: {
                    0: '#ffffff',
                    50: '#fefcfa',
                    100: '#fef9f4',
                    200: '#fbefe4',
                    300: '#f9e6d5',
                    400: '#f4d3b5',
                    500: '#F0C095',
                    600: '#cca37f',
                    700: '#a88668',
                    800: '#846a52',
                    900: '#604d3c',
                    950: '#3c3025'
                }
            },
            dark: {
                surface: {
                    0: '#09090b',   // Fondo principal (negro muy oscuro)
                    50: '#120f0d',  // Fondos de tarjetas/elementos secundarios
                    100: '#1c1714', // Superficies levemente elevadas
                    200: '#2a221d', // Bordes/separadores oscuros
                    300: '#3c3025', // Bordes más visibles / inputs
                    400: '#604d3c', // Textos secundarios oscuros
                    500: '#846a52', // Textos e íconos neutros
                    600: '#a88668',
                    700: '#cca37f', // Texto secundario claro
                    800: '#f4d3b5', // Texto principal suave
                    900: '#fef9f4', // Texto principal brillante
                    950: '#ffffff'  // Blanco puro para máximos contrastes
                }
            }
        }
    }
});

export default MyPreset;