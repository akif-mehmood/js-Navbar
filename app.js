 const hamburger = document.getElementById('hamburger');
    const sidebar = document.getElementById('sidebar');
    const closeBtn = document.getElementById('closeBtn');
    const overlay = document.getElementById('overlay');
    const body = document.body;

    
    function openSidebar() {
      
      sidebar.classList.add('open');
      overlay.classList.add('active');
      hamburger.classList.add('active');  
      body.classList.add('no-scroll');
    }
    
    function closeSidebar() {
      
      sidebar.classList.remove('open'); 
      overlay.classList.remove('active');      
      hamburger.classList.remove('active');   
      body.classList.remove('no-scroll');
    }
   
    
    hamburger.addEventListener('click', function() {
     
      if (sidebar.classList.contains('open')) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });

    
    closeBtn.addEventListener('click', closeSidebar);
    
    overlay.addEventListener('click', closeSidebar);

   
    document.addEventListener('keydown', function(event) {
      if (event.key === 'Escape' && sidebar.classList.contains('open')) {
        closeSidebar();
      }
    });

    
    const sidebarLinks = document.querySelectorAll('.sidebar-links a');
    
    sidebarLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        closeSidebar();
      });
    });

    
    window.addEventListener('resize', function() {
      // If window width exceeds mobile breakpoint (768px)
      if (window.innerWidth > 768 && sidebar.classList.contains('open')) {
        closeSidebar();
      }
    });