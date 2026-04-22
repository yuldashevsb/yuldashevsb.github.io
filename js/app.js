/* ==========================================================================
   Swiper Initialization
   ========================================================================== */

const swiper = new Swiper('.swiper', {
	mousewheel: {
		sensitivity: 2.5,
	},
	direction: 'vertical',
	speed: 1700,
	parallax: true,
	followFinger: false,
	breakpoints: {
		0: {
			speed: 800,
			touchRatio: 2,
			shortSwipes: true,
			longSwipesRatio: 0.1
		},
		768: {
			speed: 1700,
			touchRatio: 1,
			longSwipesRatio: 0.5
		}
	}
});

/* ==========================================================================
   Letter Animation
   ========================================================================== */

document.querySelectorAll('.header-content h1').forEach(function (el) {
	el.innerHTML = el.textContent
		.replace(/ (-|#|@){1}/g, function (s) { return s[1] + s[0]; })
		.replace(/(\S*)/g, function (m) {
			return m.replace(/\S(-|#|@)?/g, '<span class="letter">$&</span>');
		});

	el.querySelectorAll('.letter').forEach(function (letter, i) {
		letter.setAttribute('style', 'z-index: -' + i + '; transition-duration: ' + (i / 5 + 1) + 's');
	});
});

/* ==========================================================================
   Slide Change
   ========================================================================== */

swiper.on('slideChange', function () {
	document.querySelectorAll('.header-content__slide').forEach(function (el, i) {
		if (swiper.activeIndex === i) {
			el.classList.add('active');
		} else {
			el.classList.remove('active');
		}
	});

	document.querySelectorAll('.main-menu li').forEach(function (el, i) {
		if (swiper.activeIndex === i) {
			el.classList.add('active');
		} else {
			el.classList.remove('active');
		}
	});
});

/* ==========================================================================
   Mobile Menu
   ========================================================================== */

const submenu = document.querySelector('.submenu');
const mobileNav = document.querySelector('.mobile-nav');

if (submenu && mobileNav) {
	submenu.addEventListener('click', function (e) {
		e.preventDefault();
		mobileNav.classList.toggle('open');
	});
}

/* ==========================================================================
   Navigation Links
   ========================================================================== */

document.querySelectorAll('.main-menu a, .mobile-nav a').forEach(function (link) {
	link.addEventListener('click', function (e) {
		e.preventDefault();

		const slideIndex = parseInt(this.getAttribute('data-slide'));
		if (!isNaN(slideIndex)) {
			swiper.slideTo(slideIndex);
		}

		if (mobileNav && mobileNav.classList.contains('open')) {
			mobileNav.classList.remove('open');

			if (submenu.classList.contains('anim-menu-btn--state-b')) {
				submenu.click();
				mobileNav.classList.remove('open');
			}
		}
	});
});

/* ==========================================================================
   CV Dropdown
   ========================================================================== */

const cvDropdownBtn = document.querySelector('.cv-dropdown-btn');
const cvDropdown = document.querySelector('.cv-dropdown');

if (cvDropdownBtn && cvDropdown) {
	cvDropdownBtn.addEventListener('click', function (e) {
		e.preventDefault();
		cvDropdown.classList.toggle('active');
	});

	document.addEventListener('click', function (e) {
		if (!cvDropdown.contains(e.target)) {
			cvDropdown.classList.remove('active');
		}
	});
}
