/**
 * The scripts of usf_homepage.html. The section functions are that file's code as written; the only changes are image
 * addresses (asset) and `signal`, which removes page-wide listeners when the visitor moves to another page.
 * startMenu and slide do what the file's jQuery and a11y-dialog did, with the same timing, without loading either.
 */
import { asset } from "@/lib/original-assets";

/** Runs while the page is still being read, as in the file, so the intro is up before anything is painted. */
export const splashScript = `(() => {
	const splash = document.getElementById('gymkhana-splash');
	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	if (reducedMotion.matches || typeof splash.showModal !== 'function') return;

	try {
		if (sessionStorage.getItem('gymkhana-splash-seen')) return;
		sessionStorage.setItem('gymkhana-splash-seen', '1');
	} catch {
		// The intro can still play when browser storage is unavailable.
	}

	function dismissSplash() {
		if (splash.open) splash.close();
	}

	function onMotionChange(event) {
		if (event.matches) dismissSplash();
	}

	splash.querySelector('img').addEventListener('error', dismissSplash, { once: true });
	splash.showModal();
	const endTimer = setTimeout(dismissSplash, 2240);
	reducedMotion.addEventListener('change', onMotionChange);
	splash.addEventListener('close', () => {
		clearTimeout(endTimer);
		reducedMotion.removeEventListener('change', onMotionChange);
	}, { once: true });
      })();`;

/*
 * Next.js keeps the pages a visitor has left, hidden, and starts their scripts again on return. So a script ends its listeners with the signal,
 * takes away what it added, and looks for its elements on the page that is showing.
 */
/** The element on the page that is showing. */
function shown(selector) {
	const all = [...document.querySelectorAll(selector)];
	return all.find(element => element.getClientRects().length) ?? all[0];
}
/** addEventListener, until the visitor leaves the page. */
const until = signal => (target, type, listener, options) => target.addEventListener(type, listener, { ...options, signal });

/** Slides in anything marked .animate once its top is 100px above the foot of the window. */
function animateSlideIn() {
	const windowBottom = window.scrollY + document.documentElement.clientHeight;
	document.querySelectorAll('.animate').forEach(element => {
		const animateTrigger = element.getBoundingClientRect().top + window.scrollY - 100;
		if (windowBottom > animateTrigger) element.classList.add('animate-trigger');
	});
}

export function startSlideIn(signal) {
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
	animateSlideIn();
	window.addEventListener('scroll', animateSlideIn, { signal });
}

function initHeroParallax(signal) {
	const hero = shown('#hero');
	if (!hero) return;
	let frame = 0;
	let lastOffset;

	function updateOffset() {
		frame = 0;
		const { top, height } = hero.getBoundingClientRect();
		const offset = Math.min(Math.max(-top, 0), height);
		if (offset !== lastOffset) {
			hero.style.setProperty('--hero-scroll-offset', `${offset}px`);
			lastOffset = offset;
		}
	}

	function scheduleUpdate() {
		if (!frame) frame = requestAnimationFrame(updateOffset);
	}

	window.addEventListener('scroll', scheduleUpdate, { passive: true, signal });
	window.addEventListener('resize', scheduleUpdate, { signal });
	updateOffset();
}

function initHeroMotto(signal) {
	if (!Intl.Segmenter || !window.IntersectionObserver) return;

	const motto = shown('.hero__motto');
	const output = motto.querySelector('.hero__motto-output');
	const segmenter = new Intl.Segmenter('sa', { granularity: 'grapheme' });
	const phrases = Array.from(motto.querySelector('.hero__motto-static').children, phrase => ({
		lang: phrase.lang,
		letters: Array.from(segmenter.segment(phrase.textContent), item => item.segment),
	}));
	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

	function* typeMotto() {
		motto.classList.add('hero__motto--animated');
		while (true) {
			for (const { lang, letters } of phrases) {
				output.lang = lang;
				for (const letter of letters) {
					output.textContent += letter;
					yield lang === 'sa' ? 80 : 65;
				}
				yield 1500;
				for (let length = letters.length - 1; length > 0; length--) {
					output.textContent = letters.slice(0, length).join('');
					yield 40;
				}
				output.textContent = '';
				yield 250;
			}
		}
	}

	const animation = typeMotto();
	let visible = false;
	let timer = 0;
	let delay = 0;

	function scheduleMotto() {
		if (!visible || document.hidden || reducedMotion.matches) {
			clearTimeout(timer);
			timer = 0;
			return;
		}
		if (!timer) {
			timer = setTimeout(() => {
				timer = 0;
				delay = animation.next().value;
				scheduleMotto();
			}, delay);
		}
	}

	const observer = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		scheduleMotto();
	});
	observer.observe(motto);
	document.addEventListener('visibilitychange', scheduleMotto, { signal });
	reducedMotion.addEventListener('change', scheduleMotto, { signal });
	signal.addEventListener('abort', () => { observer.disconnect(); clearTimeout(timer); output.textContent = ''; });
}

function initFilmGallery(signal) {
	const on = until(signal);
	const gallery = shown('.film-gallery');
	const viewer = gallery.querySelector('dialog');
	if (typeof viewer.showModal !== 'function') return;

	const reel = gallery.querySelector('.film-gallery__reel');
	const frames = reel.querySelector('.film-gallery__frames');
	const photos = [...frames.querySelectorAll('a')];
	const duplicate = frames.cloneNode(true);
	duplicate.setAttribute('aria-hidden', 'true');
	duplicate.querySelectorAll('a').forEach(frame => { frame.tabIndex = -1; });
	frames.after(duplicate);

	const motion = matchMedia('(prefers-reduced-motion: reduce)');
	const viewerImage = viewer.querySelector('.film-gallery__photo');
	const thumbList = viewer.querySelector('.film-gallery__thumb-list');
	let active = 0;

	const thumbnails = photos.map((frame, index) => {
		const button = document.createElement('button');
		const photo = frame.querySelector('img');
		const preview = document.createElement('img');
		button.type = 'button';
		button.setAttribute('aria-label', 'View photo ' + (index + 1) + ': ' + photo.alt);
		preview.src = frame.href;
		preview.alt = '';
		preview.loading = 'lazy';
		button.append(preview);
		on(button, 'click', () => showPhoto(index));
		thumbList.append(button);
		return button;
	});

	function updateMotion() {
		gallery.classList.toggle('film-gallery--playing', !motion.matches);
		if (!motion.matches) reel.scrollLeft = 0;
	}

	function showPhoto(index) {
		thumbnails[active].removeAttribute('aria-current');
		active = (index + photos.length) % photos.length;
		const frame = photos[active];
		viewerImage.alt = frame.querySelector('img').alt;
		viewerImage.src = frame.href;
		const selected = thumbnails[active];
		selected.setAttribute('aria-current', 'true');
		thumbList.scrollLeft = selected.offsetLeft - (thumbList.clientWidth - selected.offsetWidth) / 2;
	}

	function openPhoto(index) {
		viewer.showModal();
		showPhoto(index);
	}

	motion.addEventListener('change', updateMotion, { signal });
	on(reel, 'focusout', () => {
		requestAnimationFrame(() => {
			if (!motion.matches && !reel.querySelector(':focus-visible')) reel.scrollLeft = 0;
		});
	});
	on(reel, 'click', event => {
		const frame = event.target.closest('a');
		if (!frame || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
		event.preventDefault();
		openPhoto(photos.findIndex(photo => photo.href === frame.href));
	});
	on(viewer.querySelector('.film-gallery__viewer-close'), 'click', () => viewer.close());
	viewer.querySelectorAll('[data-film-step]').forEach(button => {
		on(button, 'click', () => showPhoto(active + Number(button.dataset.filmStep)));
	});
	on(viewer, 'keydown', event => {
		if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
		event.preventDefault();
		showPhoto(active + (event.key === 'ArrowRight' ? 1 : -1));
	});
	const stage = viewer.querySelector('.film-gallery__stage');
	on(stage, 'click', event => { if (event.target === stage) viewer.close(); });
	updateMotion();
	signal.addEventListener('abort', () => { viewer.close(); duplicate.remove(); thumbList.replaceChildren(); });
}

/** The strip of initiative cards and its arrows, on the home page and the President's Office page. */
export function startInitiativeStrip(signal) {
	const on = until(signal);
	const section = shown('.section--initiatives');
	const grid = section.querySelector('.initiatives__grid');
	const [previous, next] = section.querySelectorAll('.initiatives__control');
	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

	function updateControls() {
		previous.setAttribute('aria-disabled', grid.scrollLeft <= 1);
		next.setAttribute('aria-disabled', grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 1);
	}

	for (const control of [previous, next]) {
		on(control, 'click', () => {
			if (control.getAttribute('aria-disabled') === 'true') return;
			const gap = parseFloat(getComputedStyle(grid).columnGap);
			const step = grid.firstElementChild.getBoundingClientRect().width + gap;
			grid.scrollBy({
				left: Number(control.dataset.initiativeStep) * step,
				behavior: reducedMotion.matches ? 'instant' : 'smooth',
			});
		});
	}
	on(grid, 'scroll', updateControls, { passive: true });
	const gridObserver = new ResizeObserver(updateControls);
	gridObserver.observe(grid);
	updateControls();
	signal.addEventListener('abort', () => gridObserver.disconnect());
}

function initInitiatives(signal) {
	startInitiativeStrip(signal);
	const on = until(signal);
	const section = shown('.section--initiatives');
	const grid = section.querySelector('.initiatives__grid');
	const dialog = section.querySelector('.initiatives__dialog');
	const dialogScroll = dialog.querySelector('.initiatives__scroll');
	const dialogContent = dialog.querySelector('.initiatives__dialog-content');
	const description = dialog.querySelector('.initiatives__description');
	const photo = dialog.querySelector('img');
	const owner = dialog.querySelector('.initiatives__owner');
	const title = dialog.querySelector('h2');
	const close = dialog.querySelector('.initiatives__close');

	function updateDialogScroll() {
		const maxScroll = dialogScroll.scrollHeight - dialogScroll.clientHeight;
		const isScrollable = maxScroll > 8;
		const progress = isScrollable ? Math.min(100, Math.max(8, dialogScroll.scrollTop / maxScroll * 100)) : 0;
		dialog.toggleAttribute('data-scrollable', isScrollable);
		dialog.toggleAttribute('data-more-below', isScrollable && maxScroll - dialogScroll.scrollTop > 12);
		dialog.style.setProperty('--scroll-progress', `${progress}%`);
	}

	on(dialogScroll, 'scroll', updateDialogScroll, { passive: true });
	const dialogObserver = new ResizeObserver(updateDialogScroll);
	dialogObserver.observe(dialogScroll);
	dialogObserver.observe(dialogContent);

	on(grid, 'click', event => {
		const button = event.target.closest('.initiatives__open');
		if (!button) return;
		const card = button.closest('.initiatives__card');
		const cardPhoto = card.querySelector('.initiatives__photo');
		photo.src = cardPhoto.currentSrc || cardPhoto.src;
		photo.alt = cardPhoto.alt;
		owner.textContent = card.querySelector('.initiatives__owner').textContent;
		title.textContent = card.querySelector('.initiatives__title').textContent;
		description.replaceChildren(card.querySelector('template').content.cloneNode(true));
		dialog.showModal();
		dialogScroll.scrollTop = 0;
		updateDialogScroll();
	});
	on(close, 'click', () => dialog.close());
	on(dialog, 'click', event => {
		if (event.target === dialog) dialog.close();
	});
	signal.addEventListener('abort', () => { dialog.close(); dialogObserver.disconnect(); });
}

function initLifeAtIitk(signal) {
	const on = until(signal);
	const section = document.querySelector('.life-iitk');
	// Paste any YouTube link (watch, youtu.be, shorts) or a direct remote .mp4 URL.
	const videos = [
		{ url: 'https://www.youtube.com/watch?v=3lAv1eKVeRo', fallback: asset('Lifeatiitk.jpg') },
		{ url: 'https://www.youtube.com/watch?v=ShgKNDcnH88', fallback: asset('ANCUG.jpg') },
		{ url: 'https://www.youtube.com/watch?v=q0GTxDcZsm8', fallback: asset('SnT.jpg') },
		{ url: 'https://www.youtube.com/watch?v=Yjm4sJYfaR8', fallback: asset('GnS.jpg') },
	];

	const cards = [...section.querySelectorAll('.life-iitk__card')];
	const dots = [...section.querySelectorAll('.life-iitk__dot')];
	const status = section.querySelector('.life-iitk__status');
	const dialog = section.querySelector('.life-iitk__preview');
	const player = dialog.querySelector('.life-iitk__player');
	const preview = dialog.querySelector('img');
	const playbackStatus = dialog.querySelector('[role="status"]');
	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	const thumbnailSources = new Map();
	const thumbnailRequests = new WeakMap();
	const thumbnailTransitions = new WeakMap();
	let active = 0;

	function getYouTubeId(url = '') {
		const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|shorts\/|watch\?(?:.*&)?v=))([\w-]{11})/);
		return match ? match[1] : null;
	}

	async function getThumbnailSource({ url, fallback }) {
		const id = getYouTubeId(url);
		if (!id) return fallback;
		const image = new Image();
		const base = `https://i.ytimg.com/vi/${id}/`;
		for (const size of ['hq720', 'mqdefault']) {
			image.src = `${base}${size}.jpg`;
			try {
				await image.decode();
				return image.src;
			} catch {
				// Try the smaller thumbnail before using the local poster.
			}
		}
		return fallback;
	}

	function changeThumbnail(image, source, direction) {
		thumbnailTransitions.get(image)?.();
		const previousSource = image.currentSrc || image.src;
		image.src = source;
		if (!direction || reducedMotion.matches || !previousSource ||
			previousSource === image.src || !image.getClientRects().length) return;

		const previous = new Image();
		previous.src = previousSource;
		previous.alt = '';
		previous.className = 'life-iitk__outgoing';
		previous.setAttribute('aria-hidden', 'true');
		image.after(previous);

		const offset = direction > 0 ? 12 : -12;
		const timing = { duration: 300, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' };
		const exit = previous.animate([
			{ opacity: 1, translate: '0' },
			{ opacity: 0, translate: `${-offset}%` },
		], timing);
		const enter = image.animate([
			{ opacity: 0, translate: `${offset}%` },
			{ opacity: 1, translate: '0' },
		], timing);
		function finish() {
			previous.remove();
			exit.cancel();
			enter.cancel();
			thumbnailTransitions.delete(image);
		}
		thumbnailTransitions.set(image, finish);
		exit.onfinish = finish;
	}

	async function loadThumbnail(image, video, direction = 0) {
		if (!thumbnailSources.has(video)) thumbnailSources.set(video, getThumbnailSource(video));
		const request = {};
		thumbnailRequests.set(image, request);
		const source = await thumbnailSources.get(video);
		if (thumbnailRequests.get(image) === request) changeThumbnail(image, source, direction);
	}

	function select(index) {
		const direction = Math.sign(index - active);
		active = (index + videos.length) % videos.length;
		cards.forEach((card, position) => {
			const videoIndex = (active + position - 1 + videos.length) % videos.length;
			loadThumbnail(card.querySelector('img'), videos[videoIndex], direction);
			const action = videos[videoIndex].url ? 'Play' : 'Preview';
			card.setAttribute('aria-label', `${position === 1 ? action : 'Center'} video ${videoIndex + 1}`);
		});
		dots.forEach((dot, i) => {
			if (i === active) dot.setAttribute('aria-current', 'true');
			else dot.removeAttribute('aria-current');
		});
		status.textContent = `Video ${active + 1} of ${videos.length}`;
	}

	function showPoster(message) {
		player.hidden = true;
		preview.hidden = false;
		playbackStatus.textContent = message;
		playbackStatus.hidden = !message;
	}

	function clearPlayer() {
		player.querySelector('video')?.pause();
		player.replaceChildren();
	}

	function movePreview(step) {
		clearPlayer();
		select(active + step);
		dialog.querySelector('h3').textContent = `Video ${active + 1} preview`;
		showPoster('');
		loadThumbnail(preview, videos[active], step);
	}

	section.querySelectorAll('[data-step]').forEach(control => {
		on(control, 'click', () => select(active + Number(control.dataset.step)));
	});
	dialog.querySelectorAll('[data-modal-step]').forEach(control => {
		on(control, 'click', () => movePreview(Number(control.dataset.modalStep)));
	});
	dots.forEach((dot, index) => on(dot, 'click', () => select(index)));
	on(section, 'keydown', event => {
		if ((event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') || event.target.closest('video')) return;
		event.preventDefault();
		const step = event.key === 'ArrowLeft' ? -1 : 1;
		if (dialog.open) movePreview(step);
		else select(active + step);
	});

	on(cards[1], 'click', () => {
		const videoItem = videos[active];
		const { url } = videoItem;
		const title = `Video ${active + 1}`;
		clearPlayer();
		dialog.querySelector('h3').textContent = title;
		loadThumbnail(preview, videoItem);

		if (!url) {
			showPoster('This video has no playback link yet.');
			dialog.showModal();
			return;
		}

		const ytId = getYouTubeId(url);
		if (ytId) {
			const iframe = document.createElement('iframe');
			iframe.src = `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0`;
			iframe.title = title;
			iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
			iframe.referrerPolicy = 'strict-origin-when-cross-origin';
			iframe.allowFullscreen = true;
			iframe.style.cssText = 'width:100%;height:100%;border:0;display:block;';
			player.replaceChildren(iframe);
		} else {
			const video = document.createElement('video');
			video.src = url;
			video.poster = videoItem.fallback;
			video.controls = true;
			video.playsInline = true;
			video.style.cssText = 'width:100%;height:100%;display:block;';
			video.addEventListener('error', () => {
				if (dialog.open) showPoster('This video could not be loaded.');
			});
			player.replaceChildren(video);
			video.play().catch(() => {});
		}

		player.hidden = false;
		preview.hidden = true;
		playbackStatus.hidden = true;
		dialog.showModal();
	});

	on(dialog, 'click', event => {
		if (event.target === dialog) dialog.close();
	});
	on(dialog, 'close', clearPlayer);
	select(0);
	signal.addEventListener('abort', () => { dialog.close(); clearPlayer(); });
}

function initPresident(signal) {
	const on = until(signal);
	const section = document.querySelector('.president');
	const letter = section.querySelector('.president__letter');
	const scroll = letter.querySelector('.president__letter-scroll');
	const trigger = section.querySelector('.president__trigger');
	const portrait = section.querySelector('.president__portrait img');
	const fallback = section.querySelector('.president__portrait svg');

	function showPortraitFallback() {
		portrait.hidden = true;
		fallback.removeAttribute('hidden');
	}

	if (portrait) {
		on(portrait, 'error', showPortraitFallback);
		if (portrait.complete && !portrait.naturalWidth) showPortraitFallback();
	}

	function updateLetterFade() {
		const remaining = scroll.scrollHeight - scroll.clientHeight - scroll.scrollTop;
		letter.toggleAttribute('data-more-below', remaining > 1);
	}

	on(scroll, 'scroll', updateLetterFade, { passive: true });
	const letterObserver = new ResizeObserver(updateLetterFade);
	letterObserver.observe(scroll);
	letterObserver.observe(letter.querySelector('.president__letter-body'));

	on(trigger, 'click', () => {
		letter.showModal();
		scroll.scrollTop = 0;
		updateLetterFade();
	});

	on(letter, 'click', event => {
		if (event.target !== letter) return;
		const bounds = letter.getBoundingClientRect();
		if (event.clientX < bounds.left || event.clientX > bounds.right ||
			event.clientY < bounds.top || event.clientY > bounds.bottom) letter.close();
	});
	signal.addEventListener('abort', () => { letter.close(); letterObserver.disconnect(); });
}

function initPuzzle(signal) {
	const on = until(signal);
	const section = document.querySelector('.campus-puzzle');
	const heading = section.querySelector('.section__heading--puzzle');
	const board = section.querySelector('.campus-puzzle__board');
	const moveCount = section.querySelector('output');
	const status = section.querySelector('.campus-puzzle__status');
	const peekButton = section.querySelector('[data-puzzle-peek]');
	const shuffleButton = section.querySelector('[data-puzzle-shuffle]');
	const nextButton = section.querySelector('[data-puzzle-next]');
	const photos = [
		['IITK Crow', '01-IITK-Crow'],
		['Library at Sunset', '02-Library-at-Sunset'],
		['Campus Peacock', '03-Campus-Peacock'],
		['Lecture Hall 20', '04-Lecture-Hall-20'],
		['Lecture Hall Complex', '05-Lecture-Hall-Complex'],
		['Campus Tower', '06-Campus-Tower'],
		['Airstrip at Sunset', '07-Airstrip-at-Sunset'],
		['Crow and Library', '08-Crow-and-Library'],
	];
	const size = 3;
	const blank = size * size - 1;
	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	let photoIndex = 0;
	let layout = [];
	let tiles = [];
	let moves = 0;
	let mixing = false;
	let peeking = false;
	let solved = false;
	let drag;
	let swiped = false;

	function fitHeading() {
		heading.style.removeProperty('font-size');
		const text = document.createRange();
		text.selectNodeContents(heading);
		const textWidth = text.getBoundingClientRect().width;
		const availableWidth = heading.getBoundingClientRect().width;
		if (textWidth > availableWidth) {
			const size = parseFloat(getComputedStyle(heading).fontSize);
			heading.style.fontSize = `${Math.floor(size * availableWidth / textWidth * 100) / 100}px`;
		}
	}

	const headingObserver = new ResizeObserver(fitHeading);
	headingObserver.observe(heading.parentElement);
	signal.addEventListener('abort', () => {
		headingObserver.disconnect();
		peek(false);
		// A shuffle that was still running never ends once its tiles are replaced.
		shuffleButton.removeAttribute('aria-disabled');
		nextButton.removeAttribute('aria-disabled');
	});
	document.fonts.ready.then(fitHeading);
	fitHeading();

	function adjacent(i, j) {
		return i >= 0 && i <= blank &&
			Math.abs(i % size - j % size) + Math.abs(Math.floor(i / size) - Math.floor(j / size)) === 1;
	}

	function draw() {
		const gap = layout.indexOf(blank);
		layout.forEach((tile, position) => {
			tiles[tile].style.transform = `translate(${position % size * 100}%, ${Math.floor(position / size) * 100}%)`;
			tiles[tile].toggleAttribute('data-movable', !solved && adjacent(position, gap));
		});
		moveCount.value = moves;
	}

	function move(position) {
		const gap = layout.indexOf(blank);
		if (mixing || peeking || solved || !adjacent(position, gap)) return;
		[layout[position], layout[gap]] = [layout[gap], layout[position]];
		moves++;
		solved = layout.every((tile, index) => tile === index);
		if (solved) {
			board.append(tiles[blank]);
			board.setAttribute('data-solved', '');
			status.textContent = 'Puzzle solved!';
		}
		draw();
	}

	function showPhoto() {
		const [name, basename] = photos[photoIndex];
		const path = asset(`Puzzle/${basename}`);
		board.setAttribute('aria-label', `Sliding photo puzzle: ${name}`);
		board.style.setProperty('--puzzle-photo', `url("${path}.webp")`);

		const image = new Image();
		image.onerror = () => {
			if (photos[photoIndex][1] === basename) {
				board.style.setProperty('--puzzle-photo', `url("${path}.jpg")`);
			}
		};
		image.src = `${path}.webp`;
	}

	function restart(nextLayout) {
		layout = nextLayout;
		moves = 0;
		solved = false;
		status.textContent = '';
		board.removeAttribute('data-solved');
		board.style.setProperty('--puzzle-size', size);
		tiles = layout.map((_, index) => {
			const tile = document.createElement('button');
			tile.type = 'button';
			tile.className = 'campus-puzzle__tile';
			tile.tabIndex = -1;
			tile.dataset.tile = index;
			if (index === blank) tile.setAttribute('aria-hidden', 'true');
			else tile.setAttribute('aria-label', `Tile ${index + 1}`);
			tile.style.backgroundPosition = `${index % size * 100 / (size - 1)}% ${Math.floor(index / size) * 100 / (size - 1)}%`;
			return tile;
		});
		board.replaceChildren(...tiles.slice(0, blank));
		draw();
	}

	function scramble(seed) {
		const nextLayout = Array.from({ length: size * size }, (_, index) => index);
		let gap = blank;
		let previous = -1;
		// Scramble from the solved board using only legal slides.
		for (let i = 0; i < size * size * 3; i++) {
			const choices = [gap - 1, gap + 1, gap - size, gap + size].filter(position => adjacent(position, gap) && position !== previous);
			seed = seed * 16807 % 2147483647;
			const position = choices[seed % choices.length];
			[nextLayout[position], nextLayout[gap]] = [nextLayout[gap], nextLayout[position]];
			previous = gap;
			gap = position;
		}
		return nextLayout;
	}

	function isSolvable3x3(nextLayout) {
		// A 3×3 board is solvable exactly when its non-blank tiles have even inversion parity.
		const pieces = nextLayout.filter(tile => tile !== blank);
		let inversions = 0;
		for (const [index, tile] of pieces.entries()) {
			for (const later of pieces.slice(index + 1)) {
				if (tile > later) inversions++;
			}
		}
		return inversions % 2 === 0;
	}

	function shuffle(seed = Math.floor(Math.random() * 2147483646) + 1) {
		if (mixing) return;
		let nextLayout = scramble(seed);
		while (!isSolvable3x3(nextLayout) ||
			nextLayout.every((tile, index) => tile === index) ||
			nextLayout.every((tile, index) => tile === layout[index])) {
			seed = seed % 2147483646 + 1;
			nextLayout = scramble(seed);
		}

		const oldPositions = tiles.map(tile => tile.style.transform);
		restart(nextLayout);
		if (!oldPositions.length || reducedMotion.matches) return;

		mixing = true;
		shuffleButton.setAttribute('aria-disabled', 'true');
		nextButton.setAttribute('aria-disabled', 'true');
		const animations = tiles.slice(0, blank).map((tile, index) => {
			const from = oldPositions[index];
			const to = tile.style.transform;
			const tilt = index % 2 ? 2 : -2;
			return tile.animate([
				{ transform: `${from} scale(1) rotate(0deg)`, easing: 'ease-out' },
				{ transform: `${from} scale(.89) rotate(${tilt}deg)`, offset: 0.2, easing: 'cubic-bezier(.45,0,.23,1)' },
				{ transform: `${to} scale(.89) rotate(${-tilt}deg)`, offset: 0.8, easing: 'ease-out' },
				{ transform: `${to} scale(1) rotate(0deg)` },
			], { duration: 690, delay: index % 5 * 32, fill: 'backwards' }).finished;
		});
		Promise.allSettled(animations).then(() => {
			mixing = false;
			shuffleButton.removeAttribute('aria-disabled');
			nextButton.removeAttribute('aria-disabled');
		});
	}

	function peek(active) {
		peeking = active;
		board.toggleAttribute('data-peeking', active);
		peekButton.setAttribute('aria-pressed', String(active));
		if (active) drag = undefined;
	}

	on(board, 'click', event => {
		const tile = event.target.closest('[data-tile]');
		if (tile && (!swiped || event.detail === 0)) move(layout.indexOf(Number(tile.dataset.tile)));
	});
	on(board, 'keydown', event => {
		const offset = { ArrowLeft: 1, ArrowRight: -1, ArrowUp: size, ArrowDown: -size }[event.key];
		if (!offset) return;
		event.preventDefault();
		move(layout.indexOf(blank) + offset);
	});
	on(board, 'pointerdown', event => {
		const tile = event.target.closest('[data-tile]');
		if (event.button !== 0 || !event.isPrimary) return;
		swiped = false;
		if (tile) drag = { x: event.clientX, y: event.clientY, tile: Number(tile.dataset.tile) };
	});
	on(board, 'pointerup', event => {
		if (!drag || !event.isPrimary) return;
		const x = event.clientX - drag.x;
		const y = event.clientY - drag.y;
		const position = layout.indexOf(drag.tile);
		drag = undefined;
		if (Math.max(Math.abs(x), Math.abs(y)) < 12) return;
		swiped = true;
		const offset = Math.abs(x) > Math.abs(y) ? Math.sign(x) : size * Math.sign(y);
		if (layout[position + offset] === blank) move(position);
	});
	on(board, 'pointercancel', () => { drag = undefined; });
	on(board, 'pointerleave', () => { drag = undefined; });

	on(peekButton, 'pointerdown', event => {
		if (event.button !== 0 || peeking) return;
		peekButton.setPointerCapture(event.pointerId);
		peek(true);
	});
	const stopPeek = () => peek(false);
	for (const event of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) {
		on(peekButton, event, stopPeek);
	}
	on(peekButton, 'contextmenu', event => event.preventDefault());
	function handlePeekKey(event) {
		if (event.key !== ' ' && event.key !== 'Enter') return;
		event.preventDefault();
		peek(event.type === 'keydown');
	}
	on(peekButton, 'keydown', handlePeekKey);
	on(peekButton, 'keyup', handlePeekKey);
	window.addEventListener('blur', stopPeek, { signal });
	document.addEventListener('visibilitychange', stopPeek, { signal });

	on(shuffleButton, 'click', () => shuffle());
	on(nextButton, 'click', () => {
		if (mixing) return;
		photoIndex = (photoIndex + 1) % photos.length;
		showPhoto();
		shuffle();
	});
	showPhoto();
	shuffle(3423);
}

export function startHome(signal) {
	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const splash = document.getElementById('gymkhana-splash');
	if (splash.open) splash.addEventListener('close', () => initHeroMotto(signal), { once: true, signal });
	else initHeroMotto(signal);
	if (!reducedMotion) {
		initHeroParallax(signal);
		startSlideIn(signal);
	}
	// React leaves "autofocus" out of the page, so it is added here for the panels that name their first button.
	document.querySelectorAll('[data-autofocus]').forEach(element => element.setAttribute('autofocus', ''));
	initFilmGallery(signal);
	initInitiatives(signal);
	initLifeAtIitk(signal);
	initPresident(signal);
	initPuzzle(signal);
	shown('[data-footer-year]').textContent = new Date().getFullYear();
}

/** The parts of the home page that a council page and the About page also have. */
export function startCouncil(signal) {
	if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		initHeroParallax(signal);
		startSlideIn(signal);
	}
	document.querySelectorAll('[data-autofocus]').forEach(element => element.setAttribute('autofocus', ''));
	if (document.querySelector('.film-gallery')) initFilmGallery(signal);
	// A link to one club (/snt#robotics) opens that club.
	const openTarget = () => {
		const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
		if (target instanceof HTMLDetailsElement) { target.open = true; target.scrollIntoView(); }
	};
	openTarget();
	window.addEventListener('hashchange', openTarget, { signal });
	shown('[data-footer-year]').textContent = new Date().getFullYear();
}

/** jQuery's slideDown and slideUp: 400ms, "swing" easing, one after another on the same element. */
const slides = new WeakMap();
const edges = ['height', 'paddingTop', 'paddingBottom', 'marginTop', 'marginBottom'];
function slide(element, open, done) {
	const queue = slides.get(element) ?? [];
	slides.set(element, queue);
	const run = () => {
		const finish = () => {
			element.removeAttribute('style');
			done();
			queue.shift();
			queue[0]?.();
		};
		if (element.getClientRects().length > 0 === open) return finish();
		if (open) element.style.display = 'block';
		const style = getComputedStyle(element);
		const full = edges.map(edge => parseFloat(style[edge]) || 0);
		element.style.overflow = 'hidden';
		const start = performance.now();
		const step = () => {
			const progress = Math.min((performance.now() - start) / 400, 1);
			const eased = 0.5 - Math.cos(progress * Math.PI) / 2;
			edges.forEach((edge, index) => { element.style[edge] = `${full[index] * (open ? eased : 1 - eased)}px`; });
			if (progress < 1 && element.isConnected) requestAnimationFrame(step);
			else finish();
		};
		step();
	};
	queue.push(run);
	if (queue.length === 1) run();
}

/**
 * Every listener ends with the signal: two on one button would open a menu and close it at once.
 * A menu is looked up in its own header, not in a hidden page's.
 */
export function startMenu(header, signal) {
	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const buttons = [...header.querySelectorAll('.collapsible-button')];

	function set(button, open) {
		const content = header.querySelector(`#${button.getAttribute('aria-controls')}`);
		button.classList.toggle('js-collapsible-button-expanded', open);
		button.classList.toggle('js-collapsible-button-collapsed', !open);
		button.setAttribute('aria-expanded', open);
		const settle = () => {
			content.classList.toggle('js-collapsible-content-expanded', open);
			content.classList.toggle('js-collapsible-content-collapsed', !open);
			content.setAttribute('aria-hidden', !open);
		};
		if (reducedMotion) { content.removeAttribute('style'); settle(); }
		else slide(content, open, settle);
	}
	const isOpen = button => button.classList.contains('js-collapsible-button-expanded');
	const collapseAll = () => buttons.filter(isOpen).forEach(button => set(button, false));

	for (const button of buttons) {
		button.addEventListener('click', event => {
			event.preventDefault();
			event.stopPropagation();
			const open = !isOpen(button);
			collapseAll();
			if (open) set(button, true);
		}, { signal });
	}
	// Clicks inside an open menu do not close it. Following a link there does, because this site changes page without reloading.
	// The phone search panel is added to the file's list: there, tapping the search box closed it before anyone could type.
	header.querySelectorAll('.header__nav-menu, .mobile-drawer__search-menu').forEach(menu => menu.addEventListener('click', event => event.stopPropagation(), { signal }));
	document.addEventListener('click', collapseAll, { signal });
	document.addEventListener('keydown', event => { if (event.key === 'Escape') collapseAll(); }, { signal });

	// The phone menu
	const drawer = header.querySelector('.mobile-drawer__content');
	const focusable = 'a[href], button:not(:disabled), input:not([type="hidden"]):not(:disabled)';
	let previouslyFocused = null;
	function showDrawer() {
		if (!drawer.hasAttribute('aria-hidden')) return;
		drawer.removeAttribute('aria-hidden');
		previouslyFocused = document.activeElement;
		drawer.focus();
		document.body.classList.add('mobile-remove-scroll');
	}
	function hideDrawer() {
		document.body.classList.remove('mobile-remove-scroll');
		if (drawer.hasAttribute('aria-hidden')) return;
		drawer.setAttribute('aria-hidden', 'true');
		previouslyFocused?.focus();
	}
	header.querySelector('.mobile-drawer__open-button').addEventListener('click', showDrawer, { signal });
	header.querySelector('.mobile-drawer__close-button').addEventListener('click', hideDrawer, { signal });
	drawer.addEventListener('keydown', event => {
		if (event.key === 'Escape') { event.preventDefault(); hideDrawer(); }
		if (event.key !== 'Tab') return;
		const stops = [...drawer.querySelectorAll(focusable)].filter(element => element.getClientRects().length);
		const edge = event.shiftKey ? stops[0] : stops.at(-1);
		if (document.activeElement !== edge) return;
		event.preventDefault();
		(event.shiftKey ? stops.at(-1) : stops[0]).focus();
	}, { signal });
	document.addEventListener('focusin', event => {
		if (!drawer.hasAttribute('aria-hidden') && !drawer.contains(event.target)) drawer.focus();
	}, { signal });

	const leave = () => { collapseAll(); hideDrawer(); };
	header.addEventListener('click', event => { if (event.target.closest('a[href]')) leave(); }, { capture: true, signal });
	header.addEventListener('submit', leave, { signal });
	signal.addEventListener('abort', leave);
}
