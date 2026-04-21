const {
  useState,
  useEffect,
  useRef
} = React;

// ========== Nav ==========
function Nav() {
  return /*#__PURE__*/React.createElement("div", {
    className: "nav-wrap"
  }, /*#__PURE__*/React.createElement("nav", {
    className: "nav"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#top",
    className: "logo"
  }, /*#__PURE__*/React.createElement("img", {
    className: "wordmark-img",
    src: "assets/wordmark.svg",
    alt: "Budflow"
  })), /*#__PURE__*/React.createElement("div", {
    className: "nav-links"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#product"
  }, "Product"), /*#__PURE__*/React.createElement("a", {
    href: "#solutions"
  }, "Solutions"), /*#__PURE__*/React.createElement("a", {
    href: "#about"
  }, "About")), /*#__PURE__*/React.createElement("button", {
    className: "nav-cta",
    onClick: () => document.getElementById('demo').scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }, "Book a Demo")));
}

// ========== Hero ==========
function Hero({
  blobOn
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "hero",
    id: "top"
  }, blobOn && /*#__PURE__*/React.createElement("div", {
    className: "hero-bg",
    "aria-hidden": true
  }, /*#__PURE__*/React.createElement("div", {
    className: "blob b1"
  }), /*#__PURE__*/React.createElement("div", {
    className: "blob b2"
  }), /*#__PURE__*/React.createElement("div", {
    className: "blob b3"
  }), /*#__PURE__*/React.createElement("div", {
    className: "blob b4"
  }), /*#__PURE__*/React.createElement("div", {
    className: "blob b5"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hero-noise"
  })), /*#__PURE__*/React.createElement("div", {
    className: "hero-inner container"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "serif"
  }, "Supercharge your dispensary.", /*#__PURE__*/React.createElement("br", null), "Module by module."), /*#__PURE__*/React.createElement("p", {
    className: "sub"
  }, "Your POS runs the store. Budflow is the engine that grows it \u2014 ecommerce, loyalty, personalization, and dynamic pricing that plug right into whatever you're already running."), /*#__PURE__*/React.createElement("div", {
    className: "hero-cta-row"
  }, /*#__PURE__*/React.createElement("a", {
    className: "btn-pill",
    href: "#demo",
    onClick: e => {
      e.preventDefault();
      document.getElementById('demo').scrollIntoView({
        behavior: 'smooth'
      });
    }
  }, "Book a Demo"))));
}

// ========== Growth stack carousel ==========
const STACK_SLIDES = [{
  n: '1/4',
  label: 'E-Commerce',
  title: 'A storefront you actually own.',
  copy: "Not a template. Not a menu widget. A modern shopping experience built around your brand — SEO-ready, with embedded AI / ML and A/B testing to maximize conversions.",
  bg: 'linear-gradient(135deg, #FF6868 0%, #FBFF82 100%)',
  img: 'assets/hero-ecom.png'
}, {
  n: '2/4',
  label: 'Loyalty',
  title: 'Rewards that actually reward.',
  copy: "Tiered programs, personalized offers, and referral flows that turn first-time buyers into regulars — with clean reporting your team will actually open.",
  bg: 'linear-gradient(135deg, #83EDD3 0%, #8287FF 100%)',
  emoji: '🌿'
}, {
  n: '3/4',
  label: 'Personalization',
  title: 'The right product, every visit.',
  copy: "Your site reorganizes mid-session based on live behavior. Customers see the strains, edibles and bundles they actually want — not the ones you have to clear.",
  bg: 'linear-gradient(135deg, #EDE353 0%, #FF8282 100%)',
  emoji: '✨'
}, {
  n: '4/4',
  label: 'Dynamic Pricing',
  title: 'Margin, meet math.',
  copy: "Price by demand, by SKU, by daypart — or all three. Budflow's pricing engine protects your floor while squeezing every point of margin the market will give you.",
  bg: 'linear-gradient(135deg, #7867A5 0%, #90BDB5 100%)',
  emoji: '📈'
}];
function StackCarousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(v => (v + 1) % STACK_SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);
  const s = STACK_SLIDES[i];
  return /*#__PURE__*/React.createElement("section", {
    className: "stack",
    id: "product"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stack-head"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "serif"
  }, "Your dispensary's full growth stack."), /*#__PURE__*/React.createElement("p", null, "Budflow gives every operator the firepower of a ten-person tech and marketing team \u2014 without the headcount. Your team runs smarter. Your margins look better. Your customers get an experience worth coming back for.")), /*#__PURE__*/React.createElement("div", {
    className: "carousel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "carousel-gradient-bg",
    style: {
      background: s.bg
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "carousel-card"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "counter"
  }, s.n, "\xA0\xA0\xA0", s.label), /*#__PURE__*/React.createElement("h3", {
    className: "serif",
    key: 'h' + i
  }, s.title), /*#__PURE__*/React.createElement("p", {
    className: "blurb",
    key: 'p' + i
  }, s.copy), /*#__PURE__*/React.createElement("div", {
    className: "cta-slot"
  }, /*#__PURE__*/React.createElement("a", {
    className: "btn-pill",
    href: "#demo",
    onClick: e => {
      e.preventDefault();
      document.getElementById('demo').scrollIntoView({
        behavior: 'smooth'
      });
    }
  }, "Book a demo"))), /*#__PURE__*/React.createElement("div", {
    className: "visual",
    key: 'v' + i,
    style: {
      background: s.bg
    }
  }, s.img ? /*#__PURE__*/React.createElement("img", {
    src: s.img,
    alt: s.label
  }) : /*#__PURE__*/React.createElement("div", {
    className: "placeholder",
    style: {
      display: 'grid',
      placeItems: 'center',
      fontSize: 180
    }
  }, s.emoji))), /*#__PURE__*/React.createElement("div", {
    className: "dots"
  }, STACK_SLIDES.map((_, k) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: k === i ? 'active' : '',
    onClick: () => setI(k),
    "aria-label": `Slide ${k + 1}`
  })))));
}

// ========== Supercharge ==========
function Supercharge() {
  return /*#__PURE__*/React.createElement("section", {
    className: "super"
  }, /*#__PURE__*/React.createElement("div", {
    className: "super-card"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "serif"
  }, "Plug in. Power up."), /*#__PURE__*/React.createElement("p", {
    className: "lead"
  }, "No migration. No rip-and-replace. Just plug in and start turning on tools that grow your business."), /*#__PURE__*/React.createElement("div", {
    className: "image-mount",
    "aria-hidden": true
  })), /*#__PURE__*/React.createElement("div", {
    className: "super-steps"
  }, /*#__PURE__*/React.createElement("div", {
    className: "super-step"
  }, /*#__PURE__*/React.createElement("div", {
    className: "num"
  }, "1"), /*#__PURE__*/React.createElement("div", {
    className: "txt"
  }, /*#__PURE__*/React.createElement("b", null, "Plug into your POS."), " Whatever you're running. We connect to it \u2014 not replace it.")), /*#__PURE__*/React.createElement("div", {
    className: "super-step"
  }, /*#__PURE__*/React.createElement("div", {
    className: "num"
  }, "2"), /*#__PURE__*/React.createElement("div", {
    className: "txt"
  }, /*#__PURE__*/React.createElement("b", null, "We power what grows your business."), " Ecommerce, loyalty, personalization, pricing \u2014 the revenue-driving stuff your POS wasn't built to do.")), /*#__PURE__*/React.createElement("div", {
    className: "super-step"
  }, /*#__PURE__*/React.createElement("div", {
    className: "num"
  }, "3"), /*#__PURE__*/React.createElement("div", {
    className: "txt"
  }, /*#__PURE__*/React.createElement("b", null, "Connect everything else."), " Klaviyo, Snowflake, Google Analytics, your reporting tools \u2014 it all flows through one engine. One source of truth. Real results your whole team can see.")))));
}

// ========== Plug in anything orbit ==========
// Each module sits on a ring at a given angle (deg). Rings rotate at different speeds & directions.
const ORBITS = [{
  r: 230,
  speed: 46,
  dir: 1,
  items: [{
    t: 'Payments',
    c: '#BD7483',
    a: 30
  }, {
    t: 'CRM',
    c: '#81A7DB',
    a: 150
  }, {
    t: 'Loyalty',
    c: '#63C67D',
    a: 270
  }]
}, {
  r: 360,
  speed: 62,
  dir: -1,
  items: [{
    t: 'Personalization',
    c: '#FFAE23',
    a: 10
  }, {
    t: 'Analytics',
    c: '#7867A5',
    a: 85
  }, {
    t: 'Headless E-Commerce',
    c: '#D3D16E',
    a: 170
  }, {
    t: 'Vendor Data',
    c: '#90BDB5',
    a: 245
  }, {
    t: 'BuddyAi',
    c: '#FF2B2B',
    a: 320
  }]
}, {
  r: 500,
  speed: 82,
  dir: 1,
  items: [{
    t: 'Assortment Planning',
    c: '#FF362A',
    a: 40
  }, {
    t: 'Brand Catalog',
    c: '#FFB223',
    a: 115
  }, {
    t: 'Pricing Engine',
    c: '#D3D16E',
    a: 200
  }, {
    t: 'Finance & Accounting',
    c: '#94A2BC',
    a: 275
  }, {
    t: 'PO & Inventory',
    c: '#9DB2BB',
    a: 345
  }]
}];
function PlugIn() {
  const [hover, setHover] = useState(null); // "ringIdx-itemIdx"
  const hoverRef = React.useRef(null);
  React.useEffect(() => {
    hoverRef.current = hover;
  }, [hover]);
  const refs = React.useRef({}); // id -> { el, r, a0, speed, dir }
  const phaseRef = React.useRef([0, 0, 0]);

  // rAF driver
  React.useEffect(() => {
    let raf;
    let last = performance.now();
    const tick = now => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const h = hoverRef.current;
      const hoveredRing = h ? parseInt(h.split('-')[0], 10) : -1;
      ORBITS.forEach((o, ri) => {
        if (ri === hoveredRing) return;
        phaseRef.current[ri] += o.dir * 360 / o.speed * dt;
      });
      Object.keys(refs.current).forEach(id => {
        const rec = refs.current[id];
        if (!rec || !rec.el) return;
        const [ri] = id.split('-').map(Number);
        const angle = rec.a0 + phaseRef.current[ri];
        const rad = angle * Math.PI / 180;
        const x = Math.cos(rad) * rec.r;
        const y = Math.sin(rad) * rec.r;
        rec.el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Compute initial positions so nothing is stacked before the first tick
  const initialTransform = (a, r) => {
    const rad = a * Math.PI / 180;
    const x = Math.cos(rad) * r;
    const y = Math.sin(rad) * r;
    return `translate(-50%, -50%) translate(${x}px, ${y}px)`;
  };
  return /*#__PURE__*/React.createElement("section", {
    className: "plug",
    id: "solutions"
  }, /*#__PURE__*/React.createElement("div", {
    className: "kicker"
  }, "BUILT TO SET YOU FREE, NOT TRAP YOU"), /*#__PURE__*/React.createElement("h2", {
    className: "serif",
    style: {
      marginTop: 36
    }
  }, "Plug in", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    className: "shimmer-word"
  }, "anything.")), /*#__PURE__*/React.createElement("p", {
    className: "plug-sub"
  }, "Budflow powers what makes you money\u2014", /*#__PURE__*/React.createElement("br", null), "with the freedom to use whatever tools you want."), /*#__PURE__*/React.createElement("div", {
    className: "orbit-wrap"
  }, ORBITS.map((o, ri) => /*#__PURE__*/React.createElement("div", {
    key: `p${ri}`,
    className: "orbit-path",
    style: {
      width: o.r * 2,
      height: o.r * 2
    }
  })), ORBITS.map((o, ri) => o.items.map((m, i) => {
    const id = `${ri}-${i}`;
    const isHover = hover === id;
    return /*#__PURE__*/React.createElement("div", {
      key: id,
      ref: el => {
        if (el) refs.current[id] = {
          el,
          r: o.r,
          a0: m.a,
          speed: o.speed,
          dir: o.dir
        };else delete refs.current[id];
      },
      className: `mod-slot ${isHover ? 'active' : ''}`,
      style: {
        transform: initialTransform(m.a, o.r)
      },
      onMouseEnter: () => setHover(id),
      onMouseLeave: () => setHover(null)
    }, /*#__PURE__*/React.createElement("div", {
      className: "mod"
    }, /*#__PURE__*/React.createElement("span", {
      className: "swatch",
      style: {
        background: m.c,
        boxShadow: `0 0 0 4px ${m.c}22, 0 0 16px ${m.c}66`
      }
    }), /*#__PURE__*/React.createElement("span", {
      className: "mod-label"
    }, m.t)));
  })), /*#__PURE__*/React.createElement("div", {
    className: "orbit-core"
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/budflow-b.png",
    alt: "Budflow"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 40
    }
  }, /*#__PURE__*/React.createElement("a", {
    className: "btn-pill",
    href: "#demo",
    onClick: e => {
      e.preventDefault();
      document.getElementById('demo').scrollIntoView({
        behavior: 'smooth'
      });
    }
  }, "Book a Demo")));
}

// ========== Margin compare ==========
const COMPARE_ROWS = [{
  used: ["A first-time buyer and your best customer get the same deal.", "❌"],
  bud: ["Each customer gets the offer that makes sense for them.", "✅"]
}, {
  used: ["Site looks the same for every visitor.", "❌"],
  bud: ["Site reorganizes mid-session based on live behavior.", "✅"]
}, {
  used: ["SEO as an after-thought.", "❌"],
  bud: ["SEO, AEO and GEO baked into everything, so customers can actually find you.", "✅"]
}, {
  used: ["You compete on discount depth.", "❌"],
  bud: ["You compete on expertise, precision and margin.", "✅"]
}, {
  used: ["Switching tools means starting over. Adding tools is impossible.", "❌"],
  bud: ["Use modern products. Swap anything. Nothing breaks. No lock-ins, ever.", "✅"]
}, {
  used: ["Your data is everywhere and nowhere at the same time.", "❌"],
  bud: ["Data consolidated, organized, and ready to act on — by anyone on the team.", "✅"]
}, {
  used: ["They own your customer, your data and control the outcomes.", "❌"],
  bud: ["You own the customer, the data, and the results.", "✅"]
}];
function Margin() {
  return /*#__PURE__*/React.createElement("section", {
    className: "margin"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "serif"
  }, "More margin.", /*#__PURE__*/React.createElement("br", null), "More customers.", /*#__PURE__*/React.createElement("br", null), "More of what matters."), /*#__PURE__*/React.createElement("div", {
    className: "compare-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "compare-copy"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "serif"
  }, "Outcomes, not just tools."), /*#__PURE__*/React.createElement("p", null, "Real results that hit your bottom line \u2014 not features that sound good in a demo and collect dust after."), /*#__PURE__*/React.createElement("a", {
    className: "btn-pill cta",
    href: "#demo",
    onClick: e => {
      e.preventDefault();
      document.getElementById('demo').scrollIntoView({
        behavior: 'smooth'
      });
    }
  }, "Book a Demo")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "compare-pill",
    "aria-hidden": true
  }), /*#__PURE__*/React.createElement("div", {
    className: "compare-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rhs-bg",
    "aria-hidden": true
  }), /*#__PURE__*/React.createElement("div", {
    className: "head"
  }, /*#__PURE__*/React.createElement("span", null, "WHAT YOU'RE USED TO"), /*#__PURE__*/React.createElement("span", {
    className: "col-bud"
  }, "WITH BUDFLOW")), /*#__PURE__*/React.createElement("div", {
    className: "compare-rows"
  }, COMPARE_ROWS.map((r, i) => /*#__PURE__*/React.createElement("div", {
    className: "row",
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: "used"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mark"
  }, r.used[1]), r.used[0]), /*#__PURE__*/React.createElement("div", {
    className: "bud"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mark"
  }, r.bud[1]), r.bud[0]))))))));
}

// ========== Operators stats ==========
function Operators() {
  return /*#__PURE__*/React.createElement("section", {
    className: "ops",
    id: "about"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ops-head"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "serif"
  }, "Quietly powering California's", /*#__PURE__*/React.createElement("br", null), "largest cannabis operators."), /*#__PURE__*/React.createElement("p", null, "Budflow was co-developed with the fastest-growing retailers in California. Tested in real stores, solving real problems, built by people who actually operate dispensaries.")), /*#__PURE__*/React.createElement("div", {
    className: "ops-logos"
  }, /*#__PURE__*/React.createElement("img", {
    className: "img-logo",
    src: "assets/embarc-logo.png",
    alt: "Embarc",
    style: {
      height: 56,
      width: 'auto'
    }
  }), /*#__PURE__*/React.createElement("img", {
    className: "img-logo",
    src: "assets/partner-logo.png",
    alt: "partner",
    style: {
      height: 28,
      width: 'auto',
      opacity: 0.9
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "stats"
  }, /*#__PURE__*/React.createElement(Stat, {
    v: "50+",
    l: "RETAIL LOCATIONS"
  }), /*#__PURE__*/React.createElement(Stat, {
    v: "200%",
    l: "INCREASE IN ONLINE ORDERS"
  }), /*#__PURE__*/React.createElement(Stat, {
    v: "0",
    l: "DOWN TIME"
  }), /*#__PURE__*/React.createElement(Stat, {
    v: "$1M+",
    l: "SAVED IN CREDITS AND REPORTING"
  })));
}
function Stat({
  v,
  l
}) {
  const [show, setShow] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setShow(true);
    }, {
      threshold: 0.3
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    className: "stat",
    ref: ref,
    style: {
      opacity: show ? 1 : 0,
      transform: show ? 'none' : 'translateY(12px)',
      transition: 'all 0.8s ease'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, v), /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, l));
}

// ========== Built by operators ==========
function BuiltBy() {
  return /*#__PURE__*/React.createElement("section", {
    className: "builtby"
  }, /*#__PURE__*/React.createElement("div", {
    className: "builtby-pill",
    "aria-hidden": true
  }), /*#__PURE__*/React.createElement("h2", {
    className: "serif"
  }, "Built by operators,", /*#__PURE__*/React.createElement("br", null), "for operators."), /*#__PURE__*/React.createElement("p", null, "Budflow isn't what we think you need. It's what we needed. Twenty years in traditional retail and cannabis. Every feature built because we faced the problem first. Proudly independent \u2014 no VC, no board, just real business needs backed by real results.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("br", null), "Cannabis retailers deserve the same caliber of tech as any modern business \u2014 open, flexible, and built to make every customer worth more."));
}

// ========== Demo form + footer ==========
function DemoFooter() {
  const [form, setForm] = useState({
    first: '',
    last: '',
    email: '',
    website: '',
    phone: '',
    pos: '',
    loyalty: '',
    ecom: ''
  });
  const [sent, setSent] = useState(false);
  const set = k => e => setForm(f => ({
    ...f,
    [k]: e.target.value
  }));
  const submit = e => {
    e.preventDefault();
    setSent(true);
  };
  return /*#__PURE__*/React.createElement("section", {
    className: "footer",
    id: "demo"
  }, /*#__PURE__*/React.createElement("div", {
    className: "demo-form-wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "intro"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "serif"
  }, "Ready to grow?"), /*#__PURE__*/React.createElement("p", null, "Fill out the form to book a demo. We'll show you exactly how Budflow plugs in \u2014 and what it'll look like running in your stores.")), sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'rgba(255,255,255,0.05)',
      border: '1px solid #333',
      borderRadius: 16,
      padding: 32,
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 40,
      lineHeight: 1
    }
  }, "Thanks, ", form.first || 'friend', "."), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 16,
      color: '#ccc',
      fontSize: 15
    }
  }, "Someone from the team will reach out at ", /*#__PURE__*/React.createElement("b", null, form.email || 'your email'), " within one business day. No sales pressure \u2014 just a real conversation."), /*#__PURE__*/React.createElement("button", {
    className: "btn-pill submit-pill",
    style: {
      marginTop: 20
    },
    onClick: () => setSent(false)
  }, "Submit another")) : /*#__PURE__*/React.createElement("form", {
    className: "form-block",
    onSubmit: submit
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-grid"
  }, /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "First Name",
    value: form.first,
    onChange: set('first'),
    required: true
  }), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "Last Name",
    value: form.last,
    onChange: set('last'),
    required: true
  })), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    style: {
      marginTop: 2
    },
    placeholder: "Email",
    type: "email",
    value: form.email,
    onChange: set('email'),
    required: true
  }), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    style: {
      marginTop: 2
    },
    placeholder: "Company Website",
    value: form.website,
    onChange: set('website')
  }), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    style: {
      marginTop: 2
    },
    placeholder: "Phone Number",
    value: form.phone,
    onChange: set('phone')
  }), /*#__PURE__*/React.createElement("select", {
    className: "form-input form-select",
    style: {
      marginTop: 2
    },
    value: form.pos,
    onChange: set('pos')
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "Current POS"), /*#__PURE__*/React.createElement("option", null, "Dutchie"), /*#__PURE__*/React.createElement("option", null, "Flowhub"), /*#__PURE__*/React.createElement("option", null, "Treez"), /*#__PURE__*/React.createElement("option", null, "Cova"), /*#__PURE__*/React.createElement("option", null, "Blaze"), /*#__PURE__*/React.createElement("option", null, "Other")), /*#__PURE__*/React.createElement("select", {
    className: "form-input form-select",
    style: {
      marginTop: 2
    },
    value: form.loyalty,
    onChange: set('loyalty')
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "Current Loyalty"), /*#__PURE__*/React.createElement("option", null, "Alpine IQ"), /*#__PURE__*/React.createElement("option", null, "Springbig"), /*#__PURE__*/React.createElement("option", null, "None"), /*#__PURE__*/React.createElement("option", null, "Other")), /*#__PURE__*/React.createElement("select", {
    className: "form-input form-select",
    style: {
      marginTop: 2
    },
    value: form.ecom,
    onChange: set('ecom')
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "Current Ecom"), /*#__PURE__*/React.createElement("option", null, "Dutchie Plus"), /*#__PURE__*/React.createElement("option", null, "Jane"), /*#__PURE__*/React.createElement("option", null, "Weedmaps"), /*#__PURE__*/React.createElement("option", null, "Custom"), /*#__PURE__*/React.createElement("option", null, "None")), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "btn-pill submit-pill"
  }, "Sign Up"))), /*#__PURE__*/React.createElement("div", {
    className: "footer-links"
  }, /*#__PURE__*/React.createElement("div", {
    className: "footer-col"
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      opacity: 0.55,
      fontFamily: 'Roboto Mono',
      fontSize: 12,
      letterSpacing: '0.05em'
    }
  }, "BOOK A DEMO"), /*#__PURE__*/React.createElement("a", {
    href: "#demo"
  }, "About Us")), /*#__PURE__*/React.createElement("div", {
    className: "footer-col"
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      opacity: 0.55,
      fontFamily: 'Roboto Mono',
      fontSize: 12,
      letterSpacing: '0.05em'
    }
  }, "CONTACT"), /*#__PURE__*/React.createElement("a", {
    href: "mailto:hi@budflow.com"
  }, "hi@budflow.com")), /*#__PURE__*/React.createElement("div", {
    className: "footer-col"
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      opacity: 0.55,
      fontFamily: 'Roboto Mono',
      fontSize: 12,
      letterSpacing: '0.05em'
    }
  }, "LEGAL"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Privacy Policy"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Accessibility"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Data Security"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Changelog"))), /*#__PURE__*/React.createElement("img", {
    className: "bigword",
    src: "assets/wordmark.svg",
    alt: "Budflow"
  }));
}

// ========== Tweaks ==========
function Tweaks({
  tweaks,
  setTweaks
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const listener = e => {
      if (e.data?.type === '__activate_edit_mode') setOpen(true);
      if (e.data?.type === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', listener);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', listener);
  }, []);
  const persist = edits => {
    setTweaks(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
  };
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "tweaks-panel open"
  }, /*#__PURE__*/React.createElement("h4", null, "Tweaks"), /*#__PURE__*/React.createElement("label", null, "Blob background"), /*#__PURE__*/React.createElement("div", {
    className: "toggle-row"
  }, /*#__PURE__*/React.createElement("span", null, "Animated blob in hero"), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: tweaks.blobOn,
    onChange: e => persist({
      blobOn: e.target.checked
    })
  })), /*#__PURE__*/React.createElement("label", {
    style: {
      marginTop: 12
    }
  }, "Accent rainbow direction"), /*#__PURE__*/React.createElement("select", {
    value: tweaks.rainbowReverse ? '1' : '0',
    onChange: e => persist({
      rainbowReverse: e.target.value === '1'
    })
  }, /*#__PURE__*/React.createElement("option", {
    value: "0"
  }, "Purple \u2192 Blue"), /*#__PURE__*/React.createElement("option", {
    value: "1"
  }, "Blue \u2192 Purple")), /*#__PURE__*/React.createElement("label", {
    style: {
      marginTop: 12
    }
  }, "Display type scale"), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "0.8",
    max: "1.2",
    step: "0.05",
    value: tweaks.typeScale,
    onChange: e => persist({
      typeScale: parseFloat(e.target.value)
    })
  }));
}

// ========== App ==========
function App() {
  const defaultTweaks = /*EDITMODE-BEGIN*/{
    "blobOn": true,
    "rainbowReverse": false,
    "typeScale": 1
  } /*EDITMODE-END*/;
  const [tweaks, setTweaks] = useState(defaultTweaks);
  useEffect(() => {
    document.documentElement.style.setProperty('--type-scale', tweaks.typeScale);
    const rainbow = tweaks.rainbowReverse ? 'linear-gradient(270deg, #7867A5 0%, #FF2B2B 33%, #FFB223 67%, #FFAC12 69%, #90BDB5 80%, #9DB2BB 85%)' : 'linear-gradient(90deg, #7867A5 0%, #FF2B2B 33%, #FFB223 67%, #FFAC12 69%, #90BDB5 80%, #9DB2BB 85%)';
    document.documentElement.style.setProperty('--rainbow', rainbow);
  }, [tweaks]);
  return /*#__PURE__*/React.createElement("div", {
    className: "page",
    style: {
      fontSize: `calc(1em * ${tweaks.typeScale})`
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "rainbow-bar"
  }), /*#__PURE__*/React.createElement(Nav, null), /*#__PURE__*/React.createElement(Hero, {
    blobOn: tweaks.blobOn
  }), /*#__PURE__*/React.createElement(Supercharge, null), /*#__PURE__*/React.createElement(StackCarousel, null), /*#__PURE__*/React.createElement(PlugIn, null), /*#__PURE__*/React.createElement(Margin, null), /*#__PURE__*/React.createElement(Operators, null), /*#__PURE__*/React.createElement(BuiltBy, null), /*#__PURE__*/React.createElement("div", {
    className: "rainbow-bar"
  }), /*#__PURE__*/React.createElement(DemoFooter, null), /*#__PURE__*/React.createElement("div", {
    className: "rainbow-bar"
  }), /*#__PURE__*/React.createElement(Tweaks, {
    tweaks: tweaks,
    setTweaks: setTweaks
  }));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
