import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

const MyPreset = definePreset(Aura, {
    semantic: {
        primary: {
            50: '{#2d0e01.50}',
            100: '{#2d0e01.100}',
            200: '{#2d0e01.200}',
            300: '{#2d0e01.300}',
            400: '{#2d0e01.400}',
            500: '{#2d0e01.500}',
            600: '{#2d0e01.600}',
            700: '{#2d0e01.700}',
            800: '{#2d0e01.800}',
            900: '{#2d0e01.900}',
            950: '{#2d0e01.950}'
        },
        colorScheme: {
            light: {
                surface: {
                    0: '{zinc.200}',
                    50: '{zinc.50}',
                    100: '{zinc.100}',
                    200: '{zinc.200}',
                    300: '{zinc.300}',
                    400: '{zinc.400}',
                    500: '{zinc.500}',
                    600: '{zinc.600}',
                    700: '{zinc.700}',
                    800: '{zinc.800}',
                    900: '{zinc.900}',
                    950: '{zinc.950}'
                }
            },
            dark: {
                surface: {
                    0: '#09090b', // Ajustado a tono oscuro profundo
                    50: '{#ffe3cd.950}',
                    100: '{#ffe3cd.900}',
                    200: '{#ffe3cd.800}',
                    300: '{#ffe3cd.700}',
                    400: '{#ffe3cd.600}',
                    500: '{#ffe3cd.500}',
                    600: '{#ffe3cd.400}',
                    700: '{#ffe3cd.300}',
                    800: '{#ffe3cd.200}',
                    900: '{#ffe3cd.100}',
                    950: '{#ffe3cd.50}'
                }
            }
        }
    }
});

export default MyPreset;