const themeToggle = document.getElementById('theme-toggle');

// Läs användarens tidigare val
const savedTheme = localStorage.getItem('theme');

// Aktivera mörkt läge bara om användaren valt det
document.body.classList.toggle(
    'dark-mode',
    savedTheme === 'dark'
);

// Uppdatera knappens text
function updateButton() {
    if (!themeToggle) return;

    const isDarkMode = document.body.classList.contains('dark-mode');

    themeToggle.textContent = isDarkMode
        ? 'Ljust läge'
        : 'Mörkt läge';

    themeToggle.setAttribute('aria-pressed', String(isDarkMode));
}

// Lyssna efter klick
if (themeToggle) {
    updateButton();

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');

        const isDarkMode =
            document.body.classList.contains('dark-mode');

        localStorage.setItem(
            'theme',
            isDarkMode ? 'dark' : 'light'
        );

        updateButton();
    });
}