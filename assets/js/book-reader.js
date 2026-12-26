document.addEventListener('DOMContentLoaded', () => {
  const readerRoot = document.querySelector('[data-book-reader]');
  if (!readerRoot) return;

  const storySections = [...document.querySelectorAll('.story-section')];
  const storyTabs = [...document.querySelectorAll('.story-tab')];
  const progressBar = document.getElementById('book-progress-bar');
  const currentPageEl = document.getElementById('book-current-page');
  const totalPagesEl = document.getElementById('book-total-pages');
  const navButtons = [...document.querySelectorAll('.book-reader__nav')];
  const readingModeButton = document.querySelector('.book-reader__mode-button');

  if (!storySections.length) return;

  let activeStoryIndex = 0;
  let currentPageIndex = 0;
  let isFullReading = false;

  const allPages = [...document.querySelectorAll('.book-page')];
  allPages.forEach((page) => {
    const text = page.querySelector('.book-page__text');
    if (text && text.textContent.trim().length > 220) {
      page.classList.add('is-text-long');
    }

    page.querySelectorAll('.book-page__text-line').forEach((line) => {
      const match = line.textContent.match(/^\s*(Bobo|Tuti):\s*/);
      if (!match) return;

      const speaker = match[1];
      const textContent = line.textContent.slice(match[0].length);
      line.classList.add('dialogue-line');
      line.innerHTML = `<strong class="dialogue-speaker dialogue-speaker--${speaker.toLowerCase()}">${speaker}:</strong> <span>${textContent}</span>`;
    });
  });

  const updateReader = () => {
    storySections.forEach((section, storyIndex) => {
      const isActiveStory = storyIndex === activeStoryIndex;
      section.classList.toggle('is-active', isActiveStory);

      const pages = [...section.querySelectorAll('.book-page')];
      pages.forEach((page, pageIndex) => {
        page.classList.toggle('is-active', isActiveStory && pageIndex === currentPageIndex);
      });
    });

    storyTabs.forEach((tab, tabIndex) => {
      tab.classList.toggle('is-active', tabIndex === activeStoryIndex);
    });

    const activePages = [...storySections[activeStoryIndex].querySelectorAll('.book-page')];
    const totalPages = activePages.length;
    const progress = totalPages ? ((currentPageIndex + 1) / totalPages) * 100 : 0;

    if (progressBar) progressBar.style.width = `${progress}%`;
    if (currentPageEl) currentPageEl.textContent = String(currentPageIndex + 1);
    if (totalPagesEl) totalPagesEl.textContent = String(totalPages);
  };

  storyTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeStoryIndex = Number(tab.dataset.storyIndex);
      currentPageIndex = 0;

      if (isFullReading) {
        isFullReading = false;
        readerRoot.classList.remove('is-full-reading');
        readingModeButton.setAttribute('aria-pressed', 'false');
        readingModeButton.textContent = 'Citește la rând';
      }

      updateReader();
    });
  });

  navButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const activePages = [...storySections[activeStoryIndex].querySelectorAll('.book-page')];
      const direction = button.dataset.direction === 'next' ? 1 : -1;
      currentPageIndex = Math.min(Math.max(currentPageIndex + direction, 0), activePages.length - 1);
      updateReader();
    });
  });

  if (readingModeButton) {
    readingModeButton.addEventListener('click', () => {
      isFullReading = !isFullReading;
      readerRoot.classList.toggle('is-full-reading', isFullReading);
      readingModeButton.setAttribute('aria-pressed', String(isFullReading));
      readingModeButton.textContent = isFullReading ? 'Înapoi la paginare' : 'Citește la rând';

      if (isFullReading) {
        storySections.forEach((section, storyIndex) => {
          const isActiveStory = storyIndex === activeStoryIndex;
          section.classList.toggle('is-active', isActiveStory);
          section.querySelectorAll('.book-page').forEach((page) => {
            page.classList.toggle('is-active', isActiveStory);
          });
        });
      } else {
        updateReader();
      }
    });
  }

  updateReader();
});
