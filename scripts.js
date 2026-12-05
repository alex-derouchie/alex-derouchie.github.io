window.onload = function () {
    writeIntroText();
};

function writeIntroText() {
    setTimeout(function () {
        fading("intro-hi");
    }, 250);
    setTimeout(function () {
        fading("intro-name");
    }, 1200);
}

function fading(elem) {
    var increment = 0.045;
    var opacity = 0;
    var instance = window.setInterval(function () {
        document.getElementById(elem).style.opacity = opacity;
        opacity = opacity + increment;
        if (opacity > 1) {
            window.clearInterval(instance);
        }
    }, 50);
}

var dropped = false;
var nav = document.querySelector('nav');
window.addEventListener('scroll', function () {
    if (window.pageYOffset > 300) {
        nav.classList.add('navbar-darker');
    } else {
        if (!dropped) {
            nav.classList.remove('navbar-darker');
        }
    }
});

var ready = true;
function handleNavBackground() {
    if (ready) {
        if (window.pageYOffset <= 300) {
            nav.classList.toggle('navbar-darker');
        }
        dropped = !dropped;

        // Debounce
        ready = false;
        setTimeout(function () {
            ready = true;
        }, 200);
    }
}

// Smooth-scroll only non-collapse in-page anchor links so mailto, tel, external, PDF, and Bootstrap collapse links work normally.
document.querySelectorAll('a[href^="#"]:not([data-bs-toggle])').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
        var targetSelector = this.getAttribute('href');
        if (!targetSelector || targetSelector === '#') {
            return;
        }
        var target = document.querySelector(targetSelector);
        if (!target) {
            return;
        }
        e.preventDefault();
        var navHeight = nav ? nav.offsetHeight : 0;
        var top = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    });
});
