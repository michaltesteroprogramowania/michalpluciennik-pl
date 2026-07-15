const header = document.querySelector("[data-header]");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const dialog = document.querySelector("[data-article-dialog]");

const articles = {
  java: {
    meta: "Technologia · 8 min czytania · 12.07.2026",
    title: "Od pierwszej klasy do działającej aplikacji",
    content: `
      <p>Znajomość składni to dopiero początek. Prawdziwy przełom przychodzi wtedy, gdy zaczynamy łączyć małe elementy w coś, czego można użyć.</p>
      <p>W mojej nauce najlepiej sprawdza się krótki cykl: poznaj jedną rzecz, zastosuj ją w małym zadaniu, a potem opisz własnymi słowami. Dzięki temu teoria szybko dostaje kontekst.</p>
      <p>Ten wpis jest treścią demonstracyjną. W finalnej wersji rozbudujemy go o Twoje doświadczenia, fragmenty kodu i konkretne wnioski.</p>
    `,
  },
  learning: {
    meta: "Rozwój · 5 min czytania · 28.06.2026",
    title: "Jak uczę się regularnie i nie gubię kierunku",
    content: `
      <p>Regularność nie musi oznaczać wielu godzin dziennie. Ważniejszy jest system, do którego łatwo wrócić nawet po trudniejszym tygodniu.</p>
      <p>Pomaga mi jeden cel na tydzień, krótka lista zadań i niedzielne podsumowanie: co działało, co było blokadą i jaki powinien być następny krok.</p>
      <p>To szkic przykładowego artykułu. Zastąpimy go Twoją historią i sprawdzonymi metodami pracy.</p>
    `,
  },
  "clean-code": {
    meta: "Technologia · 6 min czytania · 10.06.2026",
    title: "Czysty kod zaczyna się od dobrej nazwy",
    content: `
      <p>Kod czytamy znacznie częściej, niż go piszemy. Dobra nazwa zmiennej lub metody potrafi więc wyjaśnić intencję szybciej niż komentarz.</p>
      <p>Warto nazywać elementy przez ich rolę, unikać niejasnych skrótów i traktować zmianę nazw jako naturalną część refaktoryzacji.</p>
      <p>Właściwy artykuł może później zawierać przykłady przed i po oraz praktyczną checklistę.</p>
    `,
  },
};

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  navigation.classList.remove("open");
  document.body.classList.remove("menu-open");
}

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 32), { passive: true });

const observer = new IntersectionObserver(
  (entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  }),
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelectorAll("[data-category]").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

document.querySelectorAll("[data-open-article]").forEach((button) => {
  button.addEventListener("click", () => {
    const article = articles[button.dataset.openArticle];
    dialog.querySelector("[data-dialog-meta]").textContent = article.meta;
    dialog.querySelector("[data-dialog-title]").textContent = article.title;
    dialog.querySelector("[data-dialog-content]").innerHTML = article.content;
    dialog.showModal();
  });
});

dialog.querySelector("[data-close-dialog]").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

document.querySelector("[data-year]").textContent = new Date().getFullYear();
