(function () {
    'use strict';

    function createLauncher() {
        if (document.getElementById('zunoro-studio-launcher')) {
            return;
        }

        const launcher = document.createElement('div');
        launcher.id = 'zunoro-studio-launcher';

        Object.assign(launcher.style, {
            position: 'fixed',
            right: '14px',
            bottom: '110px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            zIndex: '9990'
        });

        function createButton(label, background, action) {
            const button = document.createElement('button');

            button.type = 'button';
            button.textContent = label;

            Object.assign(button.style, {
                padding: '12px 18px',
                borderRadius: '24px',
                border: '1px solid #ffffff33',
                background: background,
                color: '#ffffff',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                boxShadow: '0 4px 14px #00000055'
            });

            button.addEventListener('click', function () {
                if (typeof window[action] === 'function') {
                    window[action]();
                } else {
                    alert('Feature अभी load नहीं हुआ है।');
                }
            });

            return button;
        }

        launcher.appendChild(
            createButton(
                '🎬 Social Studio',
                '#151515',
                'openSocialStudio'
            )
        );

        launcher.appendChild(
            createButton(
                '⬆ Upload Video',
                '#e11d48',
                'openUploadManager'
            )
        );

        document.body.appendChild(launcher);
    }

    if (document.readyState === 'loading') {
        document.addEventListener(
            'DOMContentLoaded',
            createLauncher
        );
    } else {
        createLauncher();
    }
})();
