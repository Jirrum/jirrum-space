export default (Alpine) => {
  Alpine.data('scrollSpy', () => ({
    active: '',
    pinned: null,
    sections: [],

    init() {
      this.sections = [...this.$el.querySelectorAll('article section[id]')];

      const update = () => {
        if (this.pinned) {
          this.active = this.pinned;
          return;
        }
        const line = window.innerHeight * 0.25;
        let current = this.sections[0]?.id ?? '';
        for (const section of this.sections) {
          if (section.getBoundingClientRect().top <= line) current = section.id;
        }
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        if (atBottom && this.sections.length) current = this.sections.at(-1).id;
        this.active = current;
      };

      window.addEventListener('scroll', update, { passive: true });
      ['wheel', 'touchmove', 'keydown'].forEach((type) =>
        window.addEventListener(type, () => (this.pinned = null), { passive: true }),
      );
      update();
    },

    select(id) {
      this.pinned = id;
      this.active = id;
    },
  }));

  Alpine.data('copyCode', () => ({
    copied: false,
    async copy() {
      await navigator.clipboard.writeText(this.$root.querySelector('code').textContent);
      this.copied = true;
      setTimeout(() => (this.copied = false), 1500);
    },
  }));

  Alpine.data('ingredients', (lesson) => ({
    total: 0,
    count: 0,

    init() {
      const key = `ingredients:${lesson}`;
      const boxes = [...this.$el.querySelectorAll('input[type="checkbox"]')];
      const name = (box) => box.closest('label').textContent.trim();
      this.total = boxes.length;

      let saved = [];
      try {
        saved = JSON.parse(localStorage.getItem(key)) ?? [];
      } catch {}
      boxes.forEach((box) => (box.checked = saved.includes(name(box))));
      this.count = boxes.filter((box) => box.checked).length;

      this.$el.addEventListener('change', () => {
        const ticked = boxes.filter((box) => box.checked);
        this.count = ticked.length;
        try {
          localStorage.setItem(key, JSON.stringify(ticked.map(name)));
        } catch {}
      });
    },
  }));

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else if (entry.boundingClientRect.top > 0) {
          entry.target.classList.remove('is-visible');
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );
  document.documentElement.classList.add('js-reveal');
  document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
};
