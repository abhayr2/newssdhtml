document.addEventListener('DOMContentLoaded', () => {

    document.querySelectorAll('.sticky-nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Adjust for sticky nav height
                const navHeight = document.querySelector('.sticky-nav').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme) {
        document.body.classList.add(currentTheme);
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        let theme = 'light-mode';
        if (document.body.classList.contains('dark-mode')) {
            theme = 'dark-mode';
        }
        localStorage.setItem('theme', theme);
    });

    function highlightUpcomingLecture() {
        const table = document.getElementById('lecture-schedule-table');
        if (!table) return;

        const rows = table.querySelectorAll('tbody tr');
        const now = new Date();
        now.setHours(0, 0, 0, 0); 
        
        let upcomingRow = null;

        for (const row of rows) {
            const dateCell = row.cells[1];
            if (dateCell) {
                const dateText = dateCell.textContent.split(' ')[0];
                const lectureDate = new Date(dateText.replace(/-/g, ' '));
                
                if (lectureDate >= now) {
                    upcomingRow = row;
                    break;
                }
            }
        }

        if (upcomingRow) {
            upcomingRow.classList.add('highlight-upcoming');
        }
    }

    highlightUpcomingLecture();

});