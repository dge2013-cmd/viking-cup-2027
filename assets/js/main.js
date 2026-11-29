(function () {
  'use strict';

  var $ = function (selector, context) {
    return (context || document).querySelector(selector);
  };

  var $$ = function (selector, context) {
    return Array.prototype.slice.call((context || document).querySelectorAll(selector));
  };

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header = $('#site-header');
  var menuToggle = $('.menu-toggle');
  var mobileMenu = $('#mobile-menu');
  var navLinks = $$('.nav-link');
  var sections = $$('main section[id]');
  var toTop = $('#to-top');
  var toast = $('#toast');
  var toastMessage = $('#toast-message');
  var toastClose = $('#toast-close');
  var toastTimer = null;
  var menuOpen = false;
  var ticking = false;

  /* ---------------------------------------------------------------------
     Toast + placeholder actions
     --------------------------------------------------------------------- */

  function showToast(message) {
    if (!toast || !toastMessage) {
      return;
    }

    toastMessage.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.hidden = true;
    }, 5200);
  }

  if (toastClose) {
    toastClose.addEventListener('click', function () {
      toast.hidden = true;
    });
  }

  $$('[data-soon]').forEach(function (element) {
    element.addEventListener('click', function (event) {
      event.preventDefault();
      showToast(element.getAttribute('data-soon') || 'This information will be published soon.');
    });
  });

  /* ---------------------------------------------------------------------
     Header, scroll position and active section
     --------------------------------------------------------------------- */

  function updateHeaderState() {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    }

    if (toTop) {
      var visible = window.scrollY > 900;
      toTop.hidden = !visible;
      window.requestAnimationFrame(function () {
        toTop.classList.toggle('is-visible', visible);
      });
    }
  }

  function updateActiveSection() {
    if (!sections.length) {
      return;
    }

    var probe = (header ? header.offsetHeight : 0) + 96;
    var currentId = sections[0].id;

    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= probe) {
        currentId = section.id;
      }
    });

    navLinks.forEach(function (link) {
      var isCurrent = link.getAttribute('href') === '#' + currentId;
      if (isCurrent) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function onScroll() {
    if (ticking) {
      return;
    }

    ticking = true;
    window.requestAnimationFrame(function () {
      updateHeaderState();
      updateActiveSection();
      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  updateHeaderState();
  updateActiveSection();

  /* ---------------------------------------------------------------------
     Mobile navigation
     --------------------------------------------------------------------- */

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) {
      return;
    }

    menuOpen = open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      setMenu(!menuOpen);
    });

    $$('a', mobileMenu).forEach(function (link) {
      link.addEventListener('click', function () {
        setMenu(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuOpen) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    var desktopQuery = window.matchMedia('(min-width: 1081px)');
    var handleDesktopChange = function (event) {
      if (event.matches && menuOpen) {
        setMenu(false);
      }
    };

    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener('change', handleDesktopChange);
    } else if (desktopQuery.addListener) {
      desktopQuery.addListener(handleDesktopChange);
    }
  }

  /* ---------------------------------------------------------------------
     Countdown to the first start
     --------------------------------------------------------------------- */

  var countdown = $('#countdown');
  if (countdown) {
    var target = new Date('2027-09-11T11:00:00-04:00').getTime();
    var countdownFields = {
      days: $('[data-countdown="days"]', countdown),
      hours: $('[data-countdown="hours"]', countdown),
      minutes: $('[data-countdown="minutes"]', countdown),
      seconds: $('[data-countdown="seconds"]', countdown)
    };
    var countdownDate = $('.countdown-card__date');
    var countdownTimer = null;

    var pad = function (value) {
      return String(value).padStart(2, '0');
    };

    var tick = function () {
      var difference = target - Date.now();

      if (difference <= 0) {
        Object.keys(countdownFields).forEach(function (key) {
          if (countdownFields[key]) {
            countdownFields[key].textContent = '00';
          }
        });
        countdown.setAttribute('aria-label', 'The first start is underway.');
        if (countdownDate) {
          countdownDate.textContent = 'Race weekend is here';
        }
        if (countdownTimer) {
          window.clearInterval(countdownTimer);
        }
        return;
      }

      var days = Math.floor(difference / 86400000);
      var hours = Math.floor((difference % 86400000) / 3600000);
      var minutes = Math.floor((difference % 3600000) / 60000);
      var seconds = Math.floor((difference % 60000) / 1000);

      if (countdownFields.days) {
        countdownFields.days.textContent = String(days);
      }
      if (countdownFields.hours) {
        countdownFields.hours.textContent = pad(hours);
      }
      if (countdownFields.minutes) {
        countdownFields.minutes.textContent = pad(minutes);
      }
      if (countdownFields.seconds) {
        countdownFields.seconds.textContent = pad(seconds);
      }

      countdown.setAttribute(
        'aria-label',
        days + ' days, ' + hours + ' hours, ' + minutes + ' minutes and ' + seconds + ' seconds until the first start.'
      );
    };

    tick();
    countdownTimer = window.setInterval(tick, 1000);
  }

  /* ---------------------------------------------------------------------
     Registration pricing phase
     --------------------------------------------------------------------- */

  var pricingStatus = $('#pricing-status');
  var phases = [
    {
      id: 'early',
      start: new Date('2027-01-04T00:00:00-05:00').getTime(),
      end: new Date('2027-07-01T23:59:59-04:00').getTime(),
      live: 'Early pricing is open now · ends 1 July 2027',
      label: 'Until July 1'
    },
    {
      id: 'regular',
      start: new Date('2027-07-02T00:00:00-04:00').getTime(),
      end: new Date('2027-08-20T23:59:59-04:00').getTime(),
      live: 'Regular pricing is open now · ends 20 August 2027',
      label: 'July 2 – August 20'
    },
    {
      id: 'late',
      start: new Date('2027-08-21T00:00:00-04:00').getTime(),
      end: new Date('2027-09-01T23:59:59-04:00').getTime(),
      live: 'Late pricing is open now · online entries close 1 September 2027',
      label: 'August 21 – September 1'
    }
  ];

  (function applyPricingPhase() {
    if (!pricingStatus || !phases.length) {
      return;
    }

    var now = Date.now();
    var active = null;

    phases.forEach(function (phase) {
      if (now >= phase.start && now <= phase.end) {
        active = phase;
      }
    });

    var cells = $$('[data-phase]');
    cells.forEach(function (cell) {
      cell.classList.toggle('is-current', !!active && cell.getAttribute('data-phase') === active.id);
    });

    pricingStatus.classList.remove('is-live', 'is-closed');

    if (active) {
      pricingStatus.textContent = active.live;
      pricingStatus.classList.add('is-live');
    } else if (now < phases[0].start) {
      pricingStatus.textContent = 'Entries open 4 January 2027 · early pricing available';
    } else {
      pricingStatus.textContent = 'Online entries are now closed';
      pricingStatus.classList.add('is-closed');
    }
  })();

  /* ---------------------------------------------------------------------
     Reveal on scroll
     --------------------------------------------------------------------- */

  var revealItems = $$('.reveal');
  if (revealItems.length) {
    if ('IntersectionObserver' in window && !reduceMotion) {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -7% 0px', threshold: 0.06 }
      );

      revealItems.forEach(function (item) {
        revealObserver.observe(item);
      });
    } else {
      revealItems.forEach(function (item) {
        item.classList.add('is-visible');
      });
    }
  }

  /* ---------------------------------------------------------------------
     Copy email address
     --------------------------------------------------------------------- */

  function fallbackCopy(text) {
    var helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();

    var copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (error) {
      copied = false;
    }

    document.body.removeChild(helper);
    return copied;
  }

  $$('[data-copy]').forEach(function (button) {
    button.addEventListener('click', function () {
      var text = button.getAttribute('data-copy');
      var label = $('span', button);

      var finish = function (success) {
        if (!success) {
          showToast('Copy this address: ' + text);
          return;
        }

        showToast('Email address copied to your clipboard.');
        if (label) {
          var original = label.textContent;
          label.textContent = 'Copied';
          window.setTimeout(function () {
            label.textContent = original;
          }, 1800);
        }
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          finish(true);
        }).catch(function () {
          finish(fallbackCopy(text));
        });
      } else {
        finish(fallbackCopy(text));
      }
    });
  });

  /* ---------------------------------------------------------------------
     Contact form → mailto draft
     --------------------------------------------------------------------- */

  var contactForm = $('#contact-form');
  if (contactForm) {
    var formStatus = $('#form-status');
    var fieldNames = ['name', 'email', 'topic', 'message'];
    var fieldElements = {};

    fieldNames.forEach(function (name) {
      fieldElements[name] = contactForm.elements.namedItem(name);
    });

    var setFieldError = function (input, message) {
      if (!input) {
        return;
      }

      var field = input.closest('.field');
      var error = field ? $('.field-error', field) : null;
      if (field) {
        field.classList.add('has-error');
      }
      if (error) {
        error.textContent = message;
      }
      input.setAttribute('aria-invalid', 'true');
    };

    var clearFieldError = function (input) {
      if (!input) {
        return;
      }

      var field = input.closest('.field');
      var error = field ? $('.field-error', field) : null;
      if (field) {
        field.classList.remove('has-error');
      }
      if (error) {
        error.textContent = '';
      }
      input.removeAttribute('aria-invalid');
    };

    fieldNames.forEach(function (name) {
      var input = fieldElements[name];
      if (!input) {
        return;
      }

      input.addEventListener('input', function () {
        clearFieldError(input);
      });
      input.addEventListener('change', function () {
        clearFieldError(input);
      });
    });

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var firstInvalid = null;
      var nameInput = fieldElements.name;
      var emailInput = fieldElements.email;
      var topicInput = fieldElements.topic;
      var messageInput = fieldElements.message;

      if (!nameInput || !emailInput || !topicInput || !messageInput) {
        return;
      }

      fieldNames.forEach(function (name) {
        clearFieldError(fieldElements[name]);
      });

      if (formStatus) {
        formStatus.textContent = '';
        formStatus.classList.remove('is-error');
      }

      var name = nameInput.value.trim();
      var email = emailInput.value.trim();
      var topic = topicInput.value;
      var message = messageInput.value.trim();

      if (name.length < 2) {
        setFieldError(nameInput, 'Please enter your name.');
        firstInvalid = firstInvalid || nameInput;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        setFieldError(emailInput, 'Please enter a valid email address.');
        firstInvalid = firstInvalid || emailInput;
      }

      if (!topic) {
        setFieldError(topicInput, 'Please choose a topic.');
        firstInvalid = firstInvalid || topicInput;
      }

      if (message.length < 10) {
        setFieldError(messageInput, 'Please add a little more detail (at least 10 characters).');
        firstInvalid = firstInvalid || messageInput;
      }

      if (firstInvalid) {
        if (formStatus) {
          formStatus.textContent = 'Please check the highlighted fields and try again.';
          formStatus.classList.add('is-error');
        }
        firstInvalid.focus();
        return;
      }

      var subject = '[Viking Cup 2027] ' + topic + ' — ' + name;
      var body =
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        'Topic: ' + topic + '\n\n' +
        'Message:\n' + message + '\n';

      var mailto =
        'mailto:dge2013@gmail.com?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      window.location.href = mailto;

      if (formStatus) {
        formStatus.textContent = 'Your email app should open with the message ready to send. If it does not, email dge2013@gmail.com directly.';
      }
    });
  }

  /* ---------------------------------------------------------------------
     Back to top
     --------------------------------------------------------------------- */

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? 'auto' : 'smooth'
      });
    });
  }
})();
