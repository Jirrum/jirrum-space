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

  Alpine.data('checklist', (lesson) => ({
    total: 0,
    count: 0,

    init() {
      const key = `checklist:${lesson}`;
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

  Alpine.data('photoViewer', () => ({
    src: '',
    alt: '',

    init() {
      document.addEventListener('click', (event) => {
        const button = event.target.closest('[data-photo]');
        if (!button) return;
        this.src = button.dataset.photo;
        this.alt = button.dataset.alt;
        this.$root.showModal();
      });
    },
  }));

  Alpine.data('search', () => ({
    open: false,
    query: '',
    active: 0,
    items: [],

    init() {
      this.items = JSON.parse(this.$refs.index.textContent);
      this.$watch('query', () => (this.active = 0));
    },

    get results() {
      const words = this.query.toLowerCase().trim().split(/\s+/).filter(Boolean);
      if (!words.length) return this.items.filter((item) => item.start);
      const score = (item) => {
        const title = item.title.toLowerCase();
        if (title.startsWith(words[0])) return 2;
        return words.some((word) => title.includes(word)) ? 1 : 0;
      };
      return this.items
        .filter((item) => words.every((word) => item.find.includes(word)))
        .map((item) => ({ item, rank: score(item) }))
        .sort((a, b) => b.rank - a.rank)
        .map(({ item }) => item);
    },

    show() {
      this.open = true;
      this.query = '';
      this.active = 0;
      document.documentElement.style.overflow = 'hidden';
      this.$nextTick(() => this.$refs.input.focus());
    },

    hide() {
      this.open = false;
      document.documentElement.style.overflow = '';
    },

    move(step) {
      const total = this.results.length;
      if (!total) return;
      this.active = (this.active + step + total) % total;
      this.$nextTick(() =>
        document.getElementById(`search-option-${this.active}`)?.scrollIntoView({ block: 'nearest' }),
      );
    },

    go(item) {
      if (!item) return;
      this.hide();
      window.location.href = item.href;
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
