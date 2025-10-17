    function toggleTheme() {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('themeMode', isDark ? 'dark' : 'light');
    }

    function loadTheme() {
        const savedThemeMode = localStorage.getItem('themeMode');
        if (savedThemeMode) {
            document.documentElement.classList.toggle('dark', savedThemeMode === 'dark');
        }
    }

    function toggleSidebar() {
        document.getElementById('sidebar').classList.toggle('open');
    }

    function loadSection(section) {
    // Remove active class from all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    // Add active class to clicked nav item
    const activeItem = Array.from(document.querySelectorAll('.nav-item')).find(item => {
        return item.textContent.trim().toLowerCase().includes(section.toLowerCase());
    });
    
    if (activeItem) {
        activeItem.classList.add('active');
    }

    // Save the active section to localStorage
    localStorage.setItem('activeSection', section);

    // Format section name: capitalize first letter and make the rest lowercase
    const formattedSection = section.charAt(0).toUpperCase() + section.slice(1).toLowerCase();
    
    // Find the h1 with matching text content
    const h1Elements = document.querySelectorAll('h1');
    const targetH1 = Array.from(h1Elements).find(h1 => 
        h1.textContent.trim().toLowerCase() === formattedSection.toLowerCase()
    );

    if (targetH1) {
        targetH1.scrollIntoView({ behavior: 'smooth' });
    }
}

// Load the saved section on page load
document.addEventListener('DOMContentLoaded', function() {
    const savedSection = localStorage.getItem('activeSection');
    if (savedSection) {
        loadSection(savedSection);
    }
});

// Load the saved section on page load
document.addEventListener('DOMContentLoaded', function() {
    const savedSection = localStorage.getItem('activeSection');
    if (savedSection) {
        loadSection(savedSection);
    }
});

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        const sidebar = document.getElementById('sidebar');
        const menuBtn = document.querySelector('.mobile-menu-btn');
        
        if (window.innerWidth <= 768 && 
            !sidebar.contains(e.target) && 
            !menuBtn.contains(e.target) &&
            sidebar.classList.contains('open')) {
            sidebar.classList.remove('open');
        }
    });

    // Load theme on page load
    document.addEventListener('DOMContentLoaded', loadTheme);