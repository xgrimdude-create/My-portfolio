document.addEventListener('DOMContentLoaded', () => {
  function initializeBackToTop() {
    const button = document.getElementById('back-to-top');
    if (!button) return;

    function updateVisibility() {
      button.hidden = window.scrollY < 240;
    }

    window.addEventListener('scroll', updateVisibility, { passive: true });
    updateVisibility();

    button.addEventListener('click', () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  function initializeEducationViewer() {
    const thumbnails = [...document.querySelectorAll('.education-image-card img')];
    const dialog = document.getElementById('education-lightbox');
    const dialogImage = document.getElementById('education-lightbox-image');
    const caption = document.getElementById('education-lightbox-caption');
    const closeButton = document.getElementById('education-lightbox-close');
    const zoomButton = document.getElementById('education-lightbox-zoom');
    if (!dialog || !dialogImage || !caption || !closeButton || !zoomButton) return;

    let activeThumbnail = null;

    function setZoomed(zoomed) {
      dialogImage.classList.toggle('is-zoomed', zoomed);
      zoomButton.textContent = zoomed ? 'Zoom out' : 'Zoom in';
      zoomButton.setAttribute('aria-pressed', String(zoomed));
    }

    function openViewer(thumbnail) {
      activeThumbnail = thumbnail;
      dialogImage.src = thumbnail.src;
      dialogImage.alt = thumbnail.alt;
      caption.textContent = thumbnail.alt;
      setZoomed(false);
      dialog.showModal();
      closeButton.focus();
    }

    thumbnails.forEach((thumbnail) => {
      thumbnail.tabIndex = 0;
      thumbnail.setAttribute('role', 'button');
      thumbnail.setAttribute('aria-label', `Open ${thumbnail.alt} in image viewer`);
      thumbnail.addEventListener('click', () => openViewer(thumbnail));
      thumbnail.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openViewer(thumbnail);
        }
      });
    });

    closeButton.addEventListener('click', () => dialog.close());
    zoomButton.addEventListener('click', () => {
      setZoomed(!dialogImage.classList.contains('is-zoomed'));
    });
    dialogImage.addEventListener('click', () => {
      setZoomed(!dialogImage.classList.contains('is-zoomed'));
    });
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
    dialog.addEventListener('close', () => {
      dialogImage.removeAttribute('src');
      dialogImage.alt = '';
      caption.textContent = '';
      setZoomed(false);
      activeThumbnail?.focus();
      activeThumbnail = null;
    });
  }

  initializeBackToTop();
  initializeEducationViewer();

  const secretCodes = {
    PHOEBE: {
      title: 'Classified Artwork:MI PHOEBEE',
      type: 'image',
      src: 'images/BABIII.jpg'
    },
    BABYYY: {
      title: 'Me and Phoebeee',
      type: 'video',
      src: 'images/babyyy.mp4'
    },
    CHEER: {
      title: 'Cheer',
      type: 'image',
      src: 'images/Cheer.jpg'
    },
    GANG: {
      title: 'Gang',
      type: 'image',
      src: 'images/Gang.jpg'
    },
    'DUST ALLERGIES': {
      title: 'Dust Allergies',
      type: 'image',
      src: 'images/Dust Allergies.jpg'
    },
    PATHFIT: {
      title: 'Pathfit',
      type: 'image',
      src: 'images/Pathfit.jpg'

    }
  };

  const form = document.getElementById('secret-code-form');
  if (!form) return;
  const input = document.getElementById('secret-code-input');
  const formStatus = document.getElementById('secret-code-status');
  const lightbox = document.getElementById('secret-lightbox');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxStatus = document.getElementById('lightbox-status');
  const image = document.getElementById('lightbox-img');
  const video = document.getElementById('lightbox-video');
  const closeButton = document.getElementById('lightbox-close-btn');
  const entryScreen = document.getElementById('entry-screen');
  const entryButton = document.getElementById('entry-screen-enter');
  const continueButton = document.getElementById('entry-screen-continue');
  const entryStatus = document.getElementById('entry-screen-status');
  const entryAudio = document.getElementById('entry-screen-audio');
  const musicControls = document.getElementById('home-music-controls');
  const musicToggleButton = document.getElementById('home-music-toggle');
  const musicIcon = document.getElementById('home-music-icon');
  const musicStatus = document.getElementById('home-music-status');

  document.body.classList.add('entry-screen-open');

  function updateMusicControls() {
    const isPlaying = !entryAudio.paused && !entryAudio.ended;
    const label = isPlaying ? 'Pause music' : 'Continue music';
    musicIcon.textContent = isPlaying ? '⏸' : '▶';
    musicToggleButton.setAttribute('aria-label', label);
    musicToggleButton.title = label;
  }

  entryAudio.addEventListener('play', updateMusicControls);
  entryAudio.addEventListener('pause', updateMusicControls);

  function playEntryAudio() {
    let playbackTimeout;
    return Promise.race([
      entryAudio.play(),
      new Promise((_, reject) => {
        playbackTimeout = window.setTimeout(
          () => reject(new Error('Audio playback timed out')),
          8000
        );
      }),
    ]).finally(() => window.clearTimeout(playbackTimeout));
  }

  function leaveEntryScreen() {
    entryScreen.classList.add('is-leaving');
    musicControls.hidden = false;
    updateMusicControls();
    window.setTimeout(() => {
      entryScreen.hidden = true;
      document.body.classList.remove('entry-screen-open');
      document.querySelector('.home-action-primary').focus();
    }, 420);
  }

  entryButton.addEventListener('click', async () => {
    entryStatus.textContent = '';
    continueButton.hidden = true;

    try {
      await playEntryAudio();
      leaveEntryScreen();
    } catch {
      entryAudio.pause();
      entryStatus.textContent = 'Music could not start. Check the MP3 file, or continue without music.';
      continueButton.hidden = false;
      continueButton.focus();
    }
  });

  continueButton.addEventListener('click', leaveEntryScreen);

  musicToggleButton.addEventListener('click', async () => {
    musicStatus.textContent = '';

    if (!entryAudio.paused && !entryAudio.ended) {
      entryAudio.pause();
      updateMusicControls();
      return;
    }

    try {
      await playEntryAudio();
    } catch {
      entryAudio.pause();
      musicStatus.textContent = 'Music could not start. Check the MP3 file.';
    }

    updateMusicControls();
  });

  function closeLightbox() {
    lightbox.hidden = true;
    image.hidden = true;
    image.removeAttribute('src');
    video.pause();
    video.removeAttribute('src');
    video.load();
    video.hidden = true;
    lightboxStatus.textContent = '';
    input.focus();
  }

  function openLightbox(code, media) {
    lightboxTitle.textContent = media.title;
    lightboxStatus.textContent = 'Loading media...';
    lightbox.hidden = false;

    if (media.type === 'image') {
      image.alt = media.title;
      image.hidden = false;
      image.onload = () => {
        lightboxStatus.textContent = '';
      };
      image.onerror = () => {
        lightboxStatus.textContent = `Couldn't load the image for ${code}. Check its file path in Script.js.`;
      };
      image.src = media.src;
    } else {
      video.hidden = false;
      video.onloadeddata = () => {
        lightboxStatus.textContent = '';
      };
      video.onerror = () => {
        lightboxStatus.textContent = `Couldn't load the video for ${code}. Check its file path in Script.js.`;
      };
      video.src = media.src;
    }

    closeButton.focus();
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const code = input.value.trim().toUpperCase();
    const media = secretCodes[code];

    if (!media) {
      formStatus.textContent = 'That code was not recognized.';
      return;
    }

    if (!media.src) {
      formStatus.textContent = `Code ${code} is ready. Add its media file path in Script.js first.`;
      return;
    }

    if (media.type !== 'image' && media.type !== 'video') {
      formStatus.textContent = `The media type for ${code} must be "image" or "video" in Script.js.`;
      return;
    }

    formStatus.textContent = '';
    input.value = '';
    openLightbox(code, media);
  });

  closeButton.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !lightbox.hidden) {
      closeLightbox();
    }
  });
});
