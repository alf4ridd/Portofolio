
/* ==========================================================
   ALFARID FEFRIAN
   CRIMSON MATRIX — PREMIUM THEME CONTROLLER

   File: resources/js/theme.js

   FEATURES:
   01. Crimson Red Theme
   02. Matrix Green Theme
   03. LocalStorage Persistence
   04. Automatic Theme Restoration
   05. Theme Switcher
   06. Premium Dropdown Controller
   07. Theme Toggle
   08. Button Synchronization
   09. Theme Transitions
   10. Keyboard Support
   11. Custom Theme Events
   12. Public Theme API
   13. Dynamic Button Observer
   14. Error Handling
   15. Accessibility Support
   16. Mobile Support
========================================================== */

(() => {
    'use strict';

    /* ======================================================
       01. CONFIGURATION
    ====================================================== */

    const STORAGE_KEY = 'crimson-matrix-theme';

    const THEMES = Object.freeze({
        RED: 'red',
        GREEN: 'green',
    });

    const DEFAULT_THEME = THEMES.RED;

    const ROOT = document.documentElement;

    const SELECTORS = Object.freeze({
        setButtons: '[data-theme-set]',
        toggleButtons: '[data-theme-toggle]',
        themeLabels: '[data-theme-label]',
        themePanels: '[data-theme-panel]',
        themeStatus: '[data-theme-status]',

        themeDropdown: '.hx-theme',
        dropdownToggle: '#hx-theme-toggle',
        dropdownPanel: '#hx-theme-panel',
    });

    const OPTIONS = Object.freeze({
        transition: true,
        transitionDuration: 350,
        storage: true,
        keyboard: true,
        systemColorScheme: false,
        closeDropdownAfterSelect: true,
    });

    let currentTheme = DEFAULT_THEME;
    let initialized = false;
    let transitionTimer = null;
    let observer = null;

    /* ======================================================
       02. THEME VALIDATION
    ====================================================== */

    function isValidTheme(theme) {
        return (
            theme === THEMES.RED ||
            theme === THEMES.GREEN
        );
    }

    function normalizeTheme(theme) {
        return isValidTheme(theme)
            ? theme
            : DEFAULT_THEME;
    }

    /* ======================================================
       03. SAFE LOCAL STORAGE
    ====================================================== */

    function getSavedTheme() {
        if (!OPTIONS.storage) {
            return DEFAULT_THEME;
        }

        try {
            const savedTheme = localStorage.getItem(
                STORAGE_KEY
            );

            return isValidTheme(savedTheme)
                ? savedTheme
                : DEFAULT_THEME;

        } catch (error) {
            console.warn(
                '[CrimsonMatrix] Tidak dapat membaca tema:',
                error
            );

            return DEFAULT_THEME;
        }
    }

    function saveTheme(theme) {
        if (!OPTIONS.storage) {
            return false;
        }

        try {
            localStorage.setItem(
                STORAGE_KEY,
                normalizeTheme(theme)
            );

            return true;

        } catch (error) {
            console.warn(
                '[CrimsonMatrix] Tidak dapat menyimpan tema:',
                error
            );

            return false;
        }
    }

    function removeSavedTheme() {
        try {
            localStorage.removeItem(STORAGE_KEY);
            return true;

        } catch (error) {
            console.warn(
                '[CrimsonMatrix] Gagal menghapus tema:',
                error
            );

            return false;
        }
    }

    /* ======================================================
       04. THEME TRANSITION
    ====================================================== */

    function startTransition() {
        if (!OPTIONS.transition) return;

        if (
            window.matchMedia &&
            window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches
        ) {
            return;
        }

        ROOT.classList.add('theme-transitioning');

        if (transitionTimer) {
            clearTimeout(transitionTimer);
        }

        transitionTimer = window.setTimeout(() => {
            ROOT.classList.remove(
                'theme-transitioning'
            );

            transitionTimer = null;

        }, OPTIONS.transitionDuration);
    }

    /* ======================================================
       05. UPDATE DOCUMENT THEME
    ====================================================== */

    function updateDocumentTheme(theme) {
        ROOT.setAttribute('data-theme', theme);

        ROOT.style.colorScheme = 'dark';

        if (document.body) {
            document.body.setAttribute(
                'data-theme',
                theme
            );
        }

        const themeColor = document.getElementById(
            'theme-color-meta'
        );

        if (themeColor) {
            themeColor.setAttribute(
                'content',
                theme === THEMES.RED
                    ? '#090909'
                    : '#050D08'
            );
        }
    }

    /* ======================================================
       06. UPDATE THEME BUTTONS
    ====================================================== */

    function updateThemeButtons(theme) {
        document
            .querySelectorAll(SELECTORS.setButtons)
            .forEach((button) => {
                const buttonTheme =
                    button.dataset.themeSet;

                const active =
                    buttonTheme === theme;

                button.classList.toggle(
                    'is-active',
                    active
                );

                button.classList.toggle(
                    'active',
                    active
                );

                button.setAttribute(
                    'aria-pressed',
                    String(active)
                );

                button.setAttribute(
                    'aria-selected',
                    String(active)
                );

                if (active) {
                    button.setAttribute(
                        'aria-current',
                        'true'
                    );
                } else {
                    button.removeAttribute(
                        'aria-current'
                    );
                }
            });
    }

    /* ======================================================
       07. UPDATE TOGGLE BUTTONS
    ====================================================== */

    function updateToggleButtons(theme) {
        const nextTheme =
            theme === THEMES.RED
                ? THEMES.GREEN
                : THEMES.RED;

        const nextLabel =
            nextTheme === THEMES.RED
                ? 'Crimson Red'
                : 'Matrix Green';

        document
            .querySelectorAll(SELECTORS.toggleButtons)
            .forEach((button) => {
                button.setAttribute(
                    'aria-label',
                    `Ganti ke tema ${nextLabel}`
                );

                button.setAttribute(
                    'title',
                    `Ganti ke ${nextLabel}`
                );

                button.dataset.currentTheme = theme;

                button.classList.toggle(
                    'is-red',
                    theme === THEMES.RED
                );

                button.classList.toggle(
                    'is-green',
                    theme === THEMES.GREEN
                );
            });
    }

    /* ======================================================
       08. UPDATE THEME LABELS
    ====================================================== */

    function updateThemeLabels(theme) {
        const label =
            theme === THEMES.RED
                ? 'CRIMSON RED'
                : 'MATRIX GREEN';

        document
            .querySelectorAll(SELECTORS.themeLabels)
            .forEach((element) => {
                element.textContent = label;
            });
    }

    /* ======================================================
       09. UPDATE THEME PANELS
    ====================================================== */

    function updateThemePanels(theme) {
        document
            .querySelectorAll(SELECTORS.themePanels)
            .forEach((panel) => {
                panel.dataset.activeTheme = theme;
            });
    }

    /* ======================================================
       10. UPDATE THEME STATUS
    ====================================================== */

    function updateThemeStatus(theme) {
        const status =
            theme === THEMES.RED
                ? 'SYSTEM: CRIMSON MODE'
                : 'SYSTEM: MATRIX MODE';

        document
            .querySelectorAll(SELECTORS.themeStatus)
            .forEach((element) => {
                element.textContent = status;
            });
    }

    /* ======================================================
       11. UPDATE THEME META
    ====================================================== */

    function updateThemeMeta(theme) {
        const meta = document.getElementById(
            'theme-color-meta'
        );

        if (!meta) return;

        meta.content =
            theme === THEMES.RED
                ? '#090909'
                : '#050D08';
    }

    /* ======================================================
       12. DROPDOWN ELEMENTS
    ====================================================== */

    function getDropdownElements() {
        return {
            dropdown: document.querySelector(
                SELECTORS.themeDropdown
            ),

            toggle: document.querySelector(
                SELECTORS.dropdownToggle
            ),

            panel: document.querySelector(
                SELECTORS.dropdownPanel
            ),
        };
    }

    /* ======================================================
       13. DROPDOWN STATE
    ====================================================== */

    function setDropdown(open) {
        const {
            dropdown,
            toggle,
            panel,
        } = getDropdownElements();

        if (!dropdown || !toggle || !panel) {
            return;
        }

        dropdown.classList.toggle(
            'is-open',
            open
        );

        toggle.setAttribute(
            'aria-expanded',
            String(open)
        );

        panel.setAttribute(
            'aria-hidden',
            String(!open)
        );

        /*
         * Gunakan inert untuk accessibility.
         * Jangan menggunakan hidden karena hidden
         * akan mematikan animasi CSS dropdown.
         */

        if ('inert' in panel) {
            panel.inert = !open;
        }
    }

    function openDropdown() {
        setDropdown(true);
    }

    function closeDropdown() {
        setDropdown(false);
    }

    function toggleDropdown() {
        const { dropdown } =
            getDropdownElements();

        if (!dropdown) return;

        const isOpen =
            dropdown.classList.contains('is-open');

        setDropdown(!isOpen);
    }

    /* ======================================================
       14. INITIALIZE DROPDOWN
    ====================================================== */

    function initializeDropdown() {
        const {
            toggle,
            panel,
        } = getDropdownElements();

        if (!toggle || !panel) {
            return;
        }

        if (
            toggle.dataset.dropdownInitialized === 'true'
        ) {
            return;
        }

        toggle.dataset.dropdownInitialized = 'true';

        toggle.setAttribute(
            'aria-expanded',
            'false'
        );

        panel.setAttribute(
            'aria-hidden',
            'true'
        );

        if ('inert' in panel) {
            panel.inert = true;
        }

        toggle.addEventListener(
            'click',
            (event) => {
                event.preventDefault();
                event.stopPropagation();

                toggleDropdown();
            }
        );
    }

    /* ======================================================
       15. DOCUMENT CLICK HANDLER
    ====================================================== */

    function initializeOutsideClick() {
        if (
            document.documentElement.dataset.themeOutsideClick === 'true'
        ) {
            return;
        }

        document.documentElement.dataset.themeOutsideClick =
            'true';

        document.addEventListener(
            'click',
            (event) => {
                const { dropdown } =
                    getDropdownElements();

                if (!dropdown) return;

                if (!dropdown.contains(event.target)) {
                    closeDropdown();
                }
            }
        );
    }

    /* ======================================================
       16. KEYBOARD DROPDOWN SUPPORT
    ====================================================== */

    function initializeDropdownKeyboard() {
        if (
            document.documentElement.dataset.themeKeyboard === 'true'
        ) {
            return;
        }

        document.documentElement.dataset.themeKeyboard =
            'true';

        document.addEventListener(
            'keydown',
            (event) => {
                if (event.key === 'Escape') {
                    const { dropdown, toggle } =
                        getDropdownElements();

                    if (
                        dropdown &&
                        dropdown.classList.contains('is-open')
                    ) {
                        closeDropdown();
                        toggle?.focus();
                    }
                }
            }
        );
    }

    /* ======================================================
       17. SYNCHRONIZE UI
    ====================================================== */

    function synchronizeUI(theme) {
        updateThemeButtons(theme);
        updateToggleButtons(theme);
        updateThemeLabels(theme);
        updateThemePanels(theme);
        updateThemeStatus(theme);
        updateThemeMeta(theme);
    }

    /* ======================================================
       18. CUSTOM THEME EVENTS
    ====================================================== */

    function dispatchThemeEvent(
        theme,
        previousTheme
    ) {
        const detail = {
            theme,
            previousTheme,

            isRed: theme === THEMES.RED,
            isGreen: theme === THEMES.GREEN,

            timestamp: Date.now(),
        };

        window.dispatchEvent(
            new CustomEvent('themeChanged', {
                detail,
            })
        );

        window.dispatchEvent(
            new CustomEvent('crimson:theme-change', {
                detail,
            })
        );

        window.dispatchEvent(
            new CustomEvent('themechange', {
                detail,
            })
        );
    }

    /* ======================================================
       19. APPLY THEME
    ====================================================== */

    function applyTheme(theme, options = {}) {
        const selectedTheme =
            normalizeTheme(theme);

        const previousTheme =
            currentTheme;

        const changed =
            previousTheme !== selectedTheme;

        if (
            changed &&
            options.animate !== false
        ) {
            startTransition();
        }

        currentTheme = selectedTheme;

        updateDocumentTheme(selectedTheme);

        synchronizeUI(selectedTheme);

        if (options.save !== false) {
            saveTheme(selectedTheme);
        }

        if (OPTIONS.closeDropdownAfterSelect) {
            closeDropdown();
        }

        if (
            changed ||
            options.forceEvent === true
        ) {
            dispatchThemeEvent(
                selectedTheme,
                previousTheme
            );
        }

        return selectedTheme;
    }

    /* ======================================================
       20. SET THEME
    ====================================================== */

    function setTheme(theme) {
        if (!isValidTheme(theme)) {
            console.warn(
                `[CrimsonMatrix] Tema "${theme}" tidak tersedia.`
            );

            return currentTheme;
        }

        return applyTheme(theme);
    }

    /* ======================================================
       21. TOGGLE THEME
    ====================================================== */

    function toggleTheme() {
        const nextTheme =
            currentTheme === THEMES.RED
                ? THEMES.GREEN
                : THEMES.RED;

        return applyTheme(nextTheme);
    }

    /* ======================================================
       22. RESET THEME
    ====================================================== */

    function resetTheme() {
        removeSavedTheme();

        return applyTheme(DEFAULT_THEME, {
            save: false,
        });
    }

    /* ======================================================
       23. INITIALIZE THEME BUTTONS
    ====================================================== */

    function initializeThemeButtons() {
        document
            .querySelectorAll(SELECTORS.setButtons)
            .forEach((button) => {
                if (
                    button.dataset.themeInitialized === 'true'
                ) {
                    return;
                }

                button.dataset.themeInitialized = 'true';

                button.addEventListener(
                    'click',
                    (event) => {
                        event.preventDefault();

                        const theme =
                            button.dataset.themeSet;

                        setTheme(theme);
                    }
                );
            });
    }

    /* ======================================================
       24. INITIALIZE THEME TOGGLE BUTTONS
    ====================================================== */

    function initializeThemeToggle() {
        document
            .querySelectorAll(SELECTORS.toggleButtons)
            .forEach((button) => {
                if (
                    button.dataset.themeInitialized === 'true'
                ) {
                    return;
                }

                button.dataset.themeInitialized = 'true';

                button.addEventListener(
                    'click',
                    (event) => {
                        event.preventDefault();

                        toggleTheme();
                    }
                );
            });
    }

    /* ======================================================
       25. KEYBOARD THEME SHORTCUTS

       ALT + SHIFT + R = CRIMSON RED
       ALT + SHIFT + G = MATRIX GREEN
    ====================================================== */

    function initializeKeyboard() {
        if (!OPTIONS.keyboard) return;

        if (
            document.documentElement.dataset.themeShortcuts === 'true'
        ) {
            return;
        }

        document.documentElement.dataset.themeShortcuts =
            'true';

        document.addEventListener(
            'keydown',
            (event) => {
                const target = event.target;

                const isTyping =
                    target instanceof HTMLElement &&
                    (
                        target.isContentEditable ||
                        [
                            'INPUT',
                            'TEXTAREA',
                            'SELECT',
                        ].includes(target.tagName)
                    );

                if (isTyping) return;

                if (
                    event.altKey &&
                    event.shiftKey &&
                    event.key.toLowerCase() === 'r'
                ) {
                    event.preventDefault();

                    setTheme(THEMES.RED);
                }

                if (
                    event.altKey &&
                    event.shiftKey &&
                    event.key.toLowerCase() === 'g'
                ) {
                    event.preventDefault();

                    setTheme(THEMES.GREEN);
                }
            }
        );
    }

    /* ======================================================
       26. SYSTEM COLOR SCHEME
    ====================================================== */

    function initializeSystemColorScheme() {
        if (!OPTIONS.systemColorScheme) return;

        if (!window.matchMedia) return;

        const media = window.matchMedia(
            '(prefers-color-scheme: dark)'
        );

        const update = () => {
            /*
             * Pilihan pengguna tetap diprioritaskan.
             */
            const saved = getSavedTheme();

            if (!isValidTheme(saved)) {
                applyTheme(DEFAULT_THEME);
            }
        };

        if (media.addEventListener) {
            media.addEventListener('change', update);
        } else if (media.addListener) {
            media.addListener(update);
        }
    }

    /* ======================================================
       27. DYNAMIC BUTTON OBSERVER
    ====================================================== */

    function initializeObserver() {
        if (!('MutationObserver' in window)) {
            return;
        }

        if (observer) {
            observer.disconnect();
        }

        observer = new MutationObserver((mutations) => {
            const hasNewElements = mutations.some(
                (mutation) =>
                    mutation.addedNodes.length > 0
            );

            if (!hasNewElements) return;

            initializeThemeButtons();
            initializeThemeToggle();
            initializeDropdown();

            synchronizeUI(currentTheme);
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
        });
    }

    /* ======================================================
       28. INITIALIZE ALL
    ====================================================== */

    function initializeTheme() {
        if (initialized) return;

        initialized = true;

        currentTheme = getSavedTheme();

        /*
         * Terapkan tema pertama tanpa animasi.
         */
        applyTheme(currentTheme, {
            save: false,
            animate: false,
            forceEvent: false,
        });

        initializeThemeButtons();
        initializeThemeToggle();
        initializeDropdown();

        initializeOutsideClick();
        initializeDropdownKeyboard();

        initializeKeyboard();
        initializeSystemColorScheme();

        initializeObserver();

        console.info(
            `[CrimsonMatrix] Theme initialized: ${currentTheme.toUpperCase()}`
        );
    }

    /* ======================================================
       29. PUBLIC THEME API
    ====================================================== */

    window.CrimsonMatrixTheme = Object.freeze({

        set: setTheme,

        get() {
            return currentTheme;
        },

        toggle: toggleTheme,

        reset: resetTheme,

        save() {
            return saveTheme(currentTheme);
        },

        restore() {
            return applyTheme(
                getSavedTheme(),
                {
                    save: false,
                }
            );
        },

        openDropdown() {
            openDropdown();
        },

        closeDropdown() {
            closeDropdown();
        },

        isRed() {
            return currentTheme === THEMES.RED;
        },

        isGreen() {
            return currentTheme === THEMES.GREEN;
        },

        getAvailableThemes() {
            return Object.values(THEMES);
        },

        version: '2.2.0',
    });

    /* ======================================================
       30. START CONTROLLER
    ====================================================== */

    if (document.readyState === 'loading') {
        document.addEventListener(
            'DOMContentLoaded',
            initializeTheme,
            { once: true }
        );
    } else {
        initializeTheme();
    }

})();
