/* Primary navigation shared by all pages with the site header. */
(() => {
  'use strict';
  const nav = document.getElementById('siteNav');
  const toggle = document.getElementById('navToggle');
  if (!nav || !toggle) return;

  const sections = [
    {
      id: 'motors',
      href: '/linear-induction-motors/',
      links: [
        ['How a LIM works', '/linear-induction-motors/#principle'],
        ['Double-sided LIMs', '/double-sided-lim-dslim/'],
        ['Single-sided vs double-sided LIMs', '/single-sided-vs-double-sided-lim/'],
        ['Primary mounting options', '/linear-induction-motors/#mounting'],
      ],
    },
    {
      id: 'brakes',
      href: '/permanent-magnet-brakes/',
      links: [
        ['Eddy-current braking guide', '/eddy-current-brakes/'],
        ['Brake mounting options', '/permanent-magnet-brakes/#arrangements'],
        ['Duty, heat and system safety', '/permanent-magnet-brakes/#thermal-and-safety'],
      ],
    },
    {
      id: 'design',
      href: '/linear-induction-motor-design/',
      links: [
        ['Operating requirements', '/linear-induction-motor-design/#brief'],
        ['Simulation and analysis', '/linear-induction-motor-design/#analysis'],
        ['Design deliverables', '/linear-induction-motor-design/#deliverables'],
        ['Design and manufacture', '/linear-induction-motor-design/#supply'],
      ],
    },
    {
      id: 'resources',
      href: '/technical-resources/',
      links: [
        ['Linear motor essentials', '/technical-resources/#motor-basics'],
        ['Eddy-current braking essentials', '/technical-resources/#brake-basics'],
        ['Feasibility checklist', '/technical-resources/#feasibility'],
        ['What the analysis tells you', '/technical-resources/#evidence'],
      ],
    },
    {
      id: 'applications',
      href: '/#applications',
      links: [
        ['Launch systems', '/applications/launch-systems/'],
        ['People movers', '/applications/people-movers/'],
        ['Maglev propulsion', '/applications/maglev-propulsion/'],
        ['Material handling', '/applications/material-handling/'],
      ],
    },
  ];

  const mobile = window.matchMedia('(max-width: 940px)');
  let active = null;

  const setSubmenu = next => {
    if (active) {
      active.list.hidden = true;
      active.button.setAttribute('aria-expanded', 'false');
    }
    active = next;
    if (active) {
      active.list.hidden = false;
      active.button.setAttribute('aria-expanded', 'true');
    }
  };

  for (const { id, href, links } of sections) {
    const link = nav.querySelector(':scope > a[href="' + href + '"]');
    if (!link) continue;
    const group = document.createElement('div');
    group.className = 'nav-group';
    group.dataset.section = id;

    const button = document.createElement('button');
    button.className = 'nav-disclosure';
    button.type = 'button';
    button.setAttribute('aria-label', link.textContent.trim() + ' submenu');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', 'submenu-' + id);

    const list = document.createElement('ul');
    list.className = 'nav-submenu';
    list.id = 'submenu-' + id;
    list.hidden = true;
    for (const [label, url] of links) {
      const item = document.createElement('li');
      const entry = document.createElement('a');
      entry.href = url;
      entry.textContent = label;
      if (url === window.location.pathname) entry.setAttribute('aria-current', 'page');
      item.append(entry);
      list.append(item);
    }

    link.before(group);
    group.append(link, button, list);
    const submenu = { group, button, list };

    button.addEventListener('click', () => setSubmenu(active === submenu ? null : submenu));
    group.addEventListener('pointerenter', event => {
      if (mobile.matches || event.pointerType !== 'mouse' || active === submenu) return;
      if (!active?.list.contains(document.activeElement)) setSubmenu(submenu);
    });
    group.addEventListener('pointerleave', event => {
      if (mobile.matches || event.pointerType !== 'mouse' || active !== submenu) return;
      if (!list.contains(document.activeElement)) setSubmenu(null);
    });
  }
  nav.classList.add('nav-with-submenus');

  const setMobileMenu = open => {
    setSubmenu(null);
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (open) nav.querySelector('a')?.focus();
  };

  toggle.addEventListener('click', () => setMobileMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setMobileMenu(false);
  });
  for (const type of ['click', 'focusin']) {
    document.addEventListener(type, event => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) {
        setMobileMenu(false);
      } else if (active && !active.group.contains(event.target)) {
        setSubmenu(null);
      }
    });
  }
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (active) {
      const { button, list } = active;
      if (list.contains(document.activeElement)) button.focus();
      setSubmenu(null);
      event.preventDefault();
    } else if (nav.classList.contains('open')) {
      setMobileMenu(false);
      toggle.focus();
      event.preventDefault();
    }
  });
  mobile.addEventListener('change', () => setMobileMenu(false));
})();
