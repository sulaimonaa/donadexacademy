"use client";

import { useMemo, useState } from "react";

const courses = [
  {
    title: "Product Design from Zero to One",
    category: "Design",
    level: "Beginner",
    lessons: 24,
    rating: "4.9",
    students: "2.4k",
    price: "$49",
    image: "design",
    instructor: "Maya Johnson",
    initials: "MJ",
    color: "lavender",
  },
  {
    title: "The Complete Web Development Bootcamp",
    category: "Development",
    level: "Intermediate",
    lessons: 38,
    rating: "4.8",
    students: "3.1k",
    price: "$69",
    image: "code",
    instructor: "Daniel Kim",
    initials: "DK",
    color: "mint",
  },
  {
    title: "Build a Brand People Remember",
    category: "Business",
    level: "All levels",
    lessons: 18,
    rating: "4.9",
    students: "1.8k",
    price: "$39",
    image: "brand",
    instructor: "Amara Okafor",
    initials: "AO",
    color: "peach",
  },
];

const categories = ["All courses", "Design", "Development", "Business", "Marketing"];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All courses");
  const [search, setSearch] = useState("");

  const visibleCourses = useMemo(() => {
    const term = search.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesCategory =
        activeCategory === "All courses" || course.category === activeCategory;
      const matchesSearch =
        !term ||
        `${course.title} ${course.category} ${course.instructor}`
          .toLowerCase()
          .includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        <p>New courses just dropped — find your next big idea.</p>
        <a href="#courses">
          Explore now <ArrowIcon />
        </a>
      </div>

      <header className="site-header">
        <a className="brand" href="#" aria-label="DonadeX Academy home">
          <span className="brand-mark">d<span>.</span></span>
          <span>donadex<span className="brand-light">academy</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a className="nav-active" href="#courses">Explore</a>
          <a href="#why-us">Our approach</a>
          <a href="#mentors">For mentors</a>
        </nav>
        <div className="header-actions">
          <a className="login-link" href="#courses">Log in</a>
          <a className="button button-dark button-small" href="#courses">
            Get started <ArrowIcon />
          </a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span /> YOUR NEXT CHAPTER STARTS HERE</div>
          <h1>Learn a skill.<br />Change your <em>story.</em></h1>
          <p className="hero-description">
            Practical, expert-led courses to help you do work you love — and
            build a future you&apos;re proud of.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#courses">
              Explore courses <ArrowIcon />
            </a>
            <a className="text-link" href="#why-us">How it works <ArrowIcon /></a>
          </div>
          <div className="social-proof">
            <div className="avatar-stack" aria-hidden="true">
              <span className="avatar avatar-one">J</span>
              <span className="avatar avatar-two">A</span>
              <span className="avatar avatar-three">M</span>
              <span className="avatar avatar-four">S</span>
            </div>
            <div>
              <div className="proof-stars" aria-label="Rated 4.9 out of 5">★★★★★</div>
              <p><strong>12,000+</strong> learners growing with us</p>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo">
            <div className="photo-caption">
              <span className="caption-play">▶</span>
              <span><strong>Make room for more</strong><small>Learn on your own terms</small></span>
            </div>
          </div>
          <div className="floating-note note-top">
            <span className="note-icon">✳</span>
            <span><strong>Skills that stick</strong><small>Learn by doing</small></span>
          </div>
          <div className="floating-note note-bottom">
            <span className="note-check">✓</span>
            <span><strong>Your pace, your path</strong><small>Start anytime</small></span>
          </div>
          <span className="hero-sparkle sparkle-one">✳</span>
          <span className="hero-sparkle sparkle-two">✳</span>
        </div>
        <div className="hero-footer">
          <span>BUILT FOR THE CURIOUS</span>
          <div className="hero-footer-line" />
          <span>DESIGNED FOR WHAT&apos;S NEXT</span>
        </div>
      </section>

      <section className="course-section" id="courses">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span /> LEARN SOMETHING NEW</div>
            <h2>Find your next <em>thing.</em></h2>
            <p>Good things happen when you keep getting curious.</p>
          </div>
          <label className="search-box">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
              <circle cx="8.8" cy="8.8" r="5.8" />
              <path d="m13.2 13.2 4 4" />
            </svg>
            <input
              type="search"
              placeholder="What do you want to learn?"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search courses"
            />
            <kbd>⌘ K</kbd>
          </label>
        </div>

        <div className="course-toolbar">
          <div className="category-list" role="group" aria-label="Filter courses by category">
            {categories.map((category) => (
              <button
                className={`category-chip${activeCategory === category ? " selected" : ""}`}
                key={category}
                onClick={() => setActiveCategory(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>
          <a className="text-link all-courses-link" href="#courses">
            View all courses <ArrowIcon />
          </a>
        </div>

        <div className="course-grid">
          {visibleCourses.map((course) => (
            <article className="course-card" key={course.title}>
              <div className={`course-image ${course.image}`}>
                <span className="course-tag">{course.category}</span>
                <span className="course-image-label">{course.image === "design" ? "IDEAS INTO IMPACT" : course.image === "code" ? "BUILD WHAT MATTERS" : "MAKE YOUR MARK"}</span>
                <span className="course-image-orb" />
              </div>
              <div className="course-details">
                <div className="course-meta">
                  <span>{course.level}</span><span className="meta-divider">·</span><span>{course.lessons} lessons</span>
                  <span className="course-rating">★ {course.rating} <small>({course.students})</small></span>
                </div>
                <h3>{course.title}</h3>
                <div className="instructor-row">
                  <span className={`instructor-avatar ${course.color}`}>{course.initials}</span>
                  <span className="instructor-name">{course.instructor}</span>
                  <span className="course-price">{course.price}</span>
                </div>
              </div>
              <a className="course-card-link" href="#why-us" aria-label={`Learn more about ${course.title}`} />
            </article>
          ))}
          {visibleCourses.length === 0 && (
            <div className="empty-results">
              <span>✳</span>
              <h3>No courses found just yet</h3>
              <p>Try a different search or browse all of our courses.</p>
              <button
                className="text-link"
                onClick={() => { setSearch(""); setActiveCategory("All courses"); }}
                type="button"
              >
                Clear filters <ArrowIcon />
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="why-section" id="why-us">
        <div className="why-copy">
          <div className="eyebrow"><span /> NOT JUST ANOTHER COURSE</div>
          <h2>Learning should<br />feel like <em>momentum.</em></h2>
          <p>Less passive watching. More doing, sharing, and seeing how far you&apos;ve come. We make learning fit real life — not the other way around.</p>
          <a className="text-link" href="#courses">Find your starting point <ArrowIcon /></a>
        </div>
        <div className="why-steps">
          <div className="why-step">
            <span className="step-number">01</span>
            <div><h3>Learn from people who do it</h3><p>Real-world know-how, taught by working experts.</p></div>
            <span className="step-symbol">↗</span>
          </div>
          <div className="why-step">
            <span className="step-number">02</span>
            <div><h3>Make something along the way</h3><p>Hands-on projects turn new ideas into real skills.</p></div>
            <span className="step-symbol">✳</span>
          </div>
          <div className="why-step">
            <span className="step-number">03</span>
            <div><h3>Keep going, at your pace</h3><p>A little progress, whenever you have the time.</p></div>
            <span className="step-symbol">∞</span>
          </div>
        </div>
      </section>

      <section className="mentor-banner" id="mentors">
        <div>
          <span className="mentor-kicker">GOT SOMETHING TO TEACH?</span>
          <h2>Good ideas grow<br />when they&apos;re <em>shared.</em></h2>
        </div>
        <a className="button button-light" href="mailto:hello@donadexacademy.com">
          Become a mentor <ArrowIcon />
        </a>
        <span className="banner-star">✳</span>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#" aria-label="DonadeX Academy home">
          <span className="brand-mark">d<span>.</span></span>
          <span>donadex<span className="brand-light">academy</span></span>
        </a>
        <p>Make room for what&apos;s next.</p>
        <span>© 2026 DonadeX Academy</span>
      </footer>
    </main>
  );
}
