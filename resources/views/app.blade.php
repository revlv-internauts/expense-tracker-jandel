<!DOCTYPE html>
<html 
  lang="{{ str_replace('_', '-', app()->getLocale()) }}"
  @class(['dark' => ($appearance ?? 'system') == 'dark'])
>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    {{-- 
        🌗 THEME HANDLING
        -----------------------------------------------------
        This script checks the user's system color scheme (light/dark)
        and applies a matching theme before the page fully loads.
        This prevents a "flash" of the wrong theme when loading.
    --}}
    <script>
        (function() {
            const appearance = '{{ $appearance ?? "system" }}';
            if (appearance === 'system') {
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (prefersDark) {
                    document.documentElement.classList.add('dark');
                }
            }
        })();
    </script>

    {{-- 
        🎨 BASIC THEME COLORS
        -----------------------------------------------------
        These styles set background colors for light and dark mode.
        They correspond to the color variables in your Tailwind (app.css).
    --}}
    <style>
        html {
            background-color: oklch(1 0 0); /* Light mode background */
        }
        html.dark {
            background-color: oklch(0.145 0 0); /* Dark mode background */
        }
    </style>

    {{-- 
        🏷️ PAGE TITLE
        -----------------------------------------------------
        Inertia automatically updates this title based on <Head title="..." /> in your React pages.
    --}}
    <title inertia>{{ config('app.name', 'Laravel') }}</title>

    {{-- 
        📱 ICONS & FAVICONS
        -----------------------------------------------------
        Defines how your app icon appears on browser tabs and mobile home screens.
    --}}
    <link rel="icon" href="/favicon.ico" sizes="any">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">

    {{-- 
        🔤 FONTS
        -----------------------------------------------------
        Using Bunny.net CDN for fast, privacy-friendly font delivery.
        The "Instrument Sans" font is used across the UI.
    --}}
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />

    {{-- 
        ⚡ VITE + REACT + TYPESCRIPT INTEGRATION
        -----------------------------------------------------
        These directives:
        - Enable hot reload during development
        - Compile your React + TypeScript files
        - Automatically load the correct page component via Inertia
    --}}
    @viteReactRefresh
    @vite(['resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])

    {{-- 
        🧠 INERTIA HEAD
        -----------------------------------------------------
        Handles dynamic <head> elements such as title, meta, etc.
        Controlled by your React components via <Head />.
    --}}
    @inertiaHead
</head>

<body class="font-sans antialiased">
    {{-- 
        ⚛️ INERTIA ROOT MOUNT POINT
        -----------------------------------------------------
        This is where your React app renders.
        The <App /> component (in app.tsx) is injected here.
    --}}
    @inertia
</body>
</html>
