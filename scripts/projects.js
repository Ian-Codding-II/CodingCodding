document.addEventListener('DOMContentLoaded', () => {
  const projects = [
    {
      title: 'LC-3 Klondike Solitaire',
      description: 'A fully playable Klondike Solitaire game written in LC-3 assembly for CS-155.',
      status: 'completed',
      updates: [
        'Presented as my CS-155 final project and finished the following week.'
      ]
    },
    {
      title: 'LC-3 Assembly Programs',
      description: 'Smaller CS-155 programs: a recursive Fibonacci calculator, a custom TRAP x40 Getline handler, a MaxMin array program and string processing.',
      status: 'completed',
      updates: [
        'Completed for CS-155.'
      ]
    },
    {
      title: 'Centipede Game',
      description: 'A Centipede game built as a group final project for CS-151.',
      status: 'completed',
      updates: [
        'Presented the final program with my team.'
      ]
    },
    {
      title: 'Battleship Game',
      description: 'A Battleship game built as a group project for CS-150.',
      status: 'completed',
      updates: [
        'Completed as a group.'
      ]
    },
    {
      title: 'Pasta Pratt Truss Bridge',
      description: 'A Pratt truss bridge made of pasta, a team project for ENGR 130.',
      status: 'completed',
      updates: [
        'Produced a comparative report and presentation.'
      ]
    },
    {
      title: '3D Modeling',
      description: 'Creating detailed 3D models for games and animations using Blender.',
      status: 'in-progress',
      lastUpdated: '2025-07-18',
      updates: [
        '2025-07-18: Started brainstorming posible game setups for implementation.'
      ]
    },
    {
      title: 'Design Thinking and impellers',
      description: 'Applying design thinking principles to solve user-centered problems.',
      status: 'completed',
      thumbnail: 'assets/images/designThinking.png',
      lastUpdated: '2025-06-20',
      updates: [
        '2025-06-20: Presented final design solution.',
        '2025-06-10: Conducted user testing sessions.'
      ]
    },
    {
      title: 'Coding & Problem Solving',
      description: 'Building web apps and solving algorithmic challenges with JavaScript.',
      status: 'in-progress',
      lastUpdated: '2025-06-10',
      updates: [
        '2025-07-10: Implemented new feature for web app.',
        '2025-07-05: Solved LeetCode medium problem.'
      ]
    },
    {
      title: 'Tetrix Game',
      description: 'Fun little tetris offshoot.',
      status: 'completed',
      thumbnail: 'assets/images/tetris.png',
      lastUpdated: '2025-07-29',
      updates: [
        '2025-07-29: Pushed all the code and relative information to github at https://github.com/Ian-Codding-II/TetrixGame'
      ]
    }
  ];

  // Function to convert URLs to clickable links
  function makeLinksClickable(text) {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return text.replace(urlRegex, '<a href="$1" target="_blank" rel="noopener" class="update-link">$1</a>');
  }

  const projectGrid = document.getElementById('project-grid');
  const modal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalUpdates = document.getElementById('modal-updates');
  const modalClose = document.querySelector('.modal-close');

  // Render project cards
  projects.forEach(project => {
    const card = document.createElement('div');
    card.classList.add('project-card');
    card.innerHTML = `
      ${project.thumbnail
        ? `<img src="${project.thumbnail}" alt="${project.title} thumbnail">`
        : `<div class="thumbnail-placeholder" aria-hidden="true">${project.title}</div>`}
      <h2>${project.title}</h2>
      <span class="status-badge ${project.status}">${project.status.replace('-', ' ')}</span>
      <p>${project.description}</p>
      ${project.lastUpdated ? `<p class="update-log">Last Updated: ${project.lastUpdated}</p>` : ''}
      <button class="read-more" data-title="${project.title}">Read More</button>
    `;
    projectGrid.appendChild(card);
  });

  // Handle "Read More" button clicks
  projectGrid.addEventListener('click', (e) => {
    if (e.target.classList.contains('read-more')) {
      const title = e.target.getAttribute('data-title');
      const project = projects.find(p => p.title === title);
      if (project) {
        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;
        modalUpdates.innerHTML = project.updates.map(update => `<li>${makeLinksClickable(update)}</li>`).join('');
        modal.style.display = 'flex';
      }
    }
  });

  // Close modal
  modalClose.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  // Close modal when clicking outside
  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });

  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
      modal.style.display = 'none';
    }
  });
});