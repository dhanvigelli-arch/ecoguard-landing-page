document.addEventListener('DOMContentLoaded', () => {
    // Bottom Navigation Logic
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default link behavior
            
            // Remove active class from all
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked item
            item.classList.add('active');
            
            // In a real app, this would change the visible view/component
        });
    });

    // Quick Action interaction
    const actionBtns = document.querySelectorAll('.action-btn');
    actionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const actionName = btn.querySelector('span').textContent;
            
            // Simple visual feedback
            btn.style.opacity = '0.7';
            setTimeout(() => {
                btn.style.opacity = '1';
                alert(`Starting action: ${actionName}`);
            }, 150);
        });
    });
});
