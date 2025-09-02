document.addEventListener('DOMContentLoaded', function() {
  // Sample video data - in a real app, this would come from an API
  const videoData = [
    {
      id: 1,
      title: "Transforming FinTech with AI",
      description: "How we helped a financial startup scale to 1M users with our AI solutions.",
      thumbnail: "./img/10.jpg",
      videoUrl: "https://www.youtube.com/embed/8oddSYwIjWI?autoplay=0&rel=0",
      tags: ["finance", "technology"],
      duration: "2:45"
    },
    {
      id: 2,
      title: "Healthcare Data Revolution",
      description: "Our platform helped a hospital network reduce diagnosis time by 40%.",
      thumbnail: "./img/5.jpg",
      videoUrl: "https://www.youtube.com/embed/8oddSYwIjWI?autoplay=0&rel=0",
      tags: ["healthcare"],
      duration: "3:20"
    },
    {
      id: 3,
      title: "Retail Personalization at Scale",
      description: "E-commerce personalization engine increased conversions by 35%.",
      thumbnail: "./img/6.jpg",
      videoUrl: "https://www.youtube.com/embed/8oddSYwIjWI?autoplay=0&rel=0",
      tags: ["retail", "technology"],
      duration: "4:15"
    },
    {
      id: 4,
      title: "Banking Security Overhaul",
      description: "Next-gen security framework for a major banking institution.",
      thumbnail: "./img/6.jpg",
      videoUrl: "https://www.youtube.com/embed/8oddSYwIjWI?autoplay=0&rel=0",
      tags: ["finance"],
      duration: "2:10"
    },
    {
      id: 5,
      title: "Telemedicine Platform",
      description: "Built a scalable telemedicine platform serving 500K patients monthly.",
      thumbnail: "./img/7.jpg",
      videoUrl: "https://www.youtube.com/watch?v=243r21kW3bQ",
      tags: ["healthcare", "technology"],
      duration: "3:45"
    },
    {
      id: 6,
      title: "Supply Chain Optimization",
      description: "AI-powered supply chain reduced costs by 28% for retail chain.",
      thumbnail: "./img/8.jpg",
      videoUrl: "https://www.youtube.com/embed/8oddSYwIjWI?autoplay=0&rel=0",
      tags: ["retail", "technology"],
      duration: "5:00"
    }
  ];

  const galleryGrid = document.querySelector('.video-gallery-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const loadMoreBtn = document.getElementById('loadMore');
  const videoModal = document.getElementById('videoModal');
  const closeModal = document.querySelector('.close-modal');
  const videoContainer = document.getElementById('videoContainer');
  const videoTitle = document.getElementById('videoTitle');
  const videoDescription = document.getElementById('videoDescription');
  
  let currentFilter = 'all';
  let visibleVideos = 4; // Initial number of videos to show
  const videosPerLoad = 2; // Videos to add on "Load More"

  // Initialize the gallery
  function initGallery() {
    renderVideos();
    setupEventListeners();
  }

  // Render videos based on current filter and visible count
  function renderVideos() {
    galleryGrid.innerHTML = '';
    
    const filteredVideos = currentFilter === 'all' 
      ? videoData 
      : videoData.filter(video => video.tags.includes(currentFilter));
    
    const videosToShow = filteredVideos.slice(0, visibleVideos);
    
    if (videosToShow.length === 0) {
      galleryGrid.innerHTML = '<p class="no-results">No videos match the selected filter.</p>';
      return;
    }
    
    videosToShow.forEach(video => {
      const videoItem = createVideoElement(video);
      galleryGrid.appendChild(videoItem);
    });
    
    // Show/hide load more button
    loadMoreBtn.style.display = filteredVideos.length > visibleVideos ? 'block' : 'none';
  }

  // Create video element DOM node
  function createVideoElement(video) {
    const videoItem = document.createElement('div');
    videoItem.className = 'video-item';
    videoItem.dataset.id = video.id;
    videoItem.dataset.tags = video.tags.join(' ');
    
    videoItem.innerHTML = `
      <div class="video-thumbnail">
        <img src="${video.thumbnail}" alt="${video.title}">
        <div class="play-icon">
          <svg viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </div>
        <div class="video-duration">${video.duration}</div>
      </div>
      <div class="video-info">
        <h3>${video.title}</h3>
        <p>${video.description}</p>
        <div class="video-tags">
          ${video.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
      </div>
    `;
    
    return videoItem;
  }

  // Setup event listeners
  function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        currentFilter = button.dataset.filter;
        visibleVideos = 4; // Reset visible count when filter changes
        renderVideos();
      });
    });
    
    // Load more button
    loadMoreBtn.addEventListener('click', () => {
      visibleVideos += videosPerLoad;
      renderVideos();
    });
    
    // Video click to open modal
    galleryGrid.addEventListener('click', (e) => {
      const videoItem = e.target.closest('.video-item');
      if (videoItem) {
        const videoId = parseInt(videoItem.dataset.id);
        const video = videoData.find(v => v.id === videoId);
        openVideoModal(video);
      }
    });
    
    // Close modal
    closeModal.addEventListener('click', closeVideoModal);
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) {
        closeVideoModal();
      }
    });
  }

  // Open video modal
  function openVideoModal(video) {
    videoContainer.innerHTML = `<iframe src="${video.videoUrl}" frameborder="0" allowfullscreen></iframe>`;
    videoTitle.textContent = video.title;
    videoDescription.textContent = video.description;
    videoModal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Prevent scrolling
  }

  // Close video modal
  function closeVideoModal() {
    videoContainer.innerHTML = ''; // Stop video playback
    videoModal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Re-enable scrolling
  }

  // Initialize the gallery
  initGallery();
});