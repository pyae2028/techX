"use client";

import { useMemo, useState } from "react";

type PageName = "home" | "browse" | "compare" | "signin" | "detail";

type Phone = {
  id: string;
  brand: string;
  name: string;
  year: string;
  tagline: string;
  price: number;
  rating: number;
  image: string;
  highlights: string[];
  specs: {
    display: string;
    chipset: string;
    ram: string;
    storage: string;
    rearCamera: string;
    frontCamera: string;
    battery: string;
    charging: string;
    os: string;
  };
};

const phones: Phone[] = [
  {
    id: "xiaomi-14-ultra",
    brand: "Xiaomi",
    name: "Xiaomi 14 Ultra",
    year: "2024",
    tagline: "Leica-engineered quad camera flagship.",
    price: 1499,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Leica quad camera", "Snapdragon 8 Gen 3", "LTPO AMOLED display"],
    specs: {
      display: '6.73" LTPO AMOLED, 120Hz, 3200×1440',
      chipset: "Snapdragon 8 Gen 3",
      ram: "12 / 16 GB LPDDR5X",
      storage: "256 / 512 GB / 1 TB UFS 4.0",
      rearCamera: 'Quad 50MP Leica, 1" Sony LYT-900',
      frontCamera: "32 MP",
      battery: "5000 mAh",
      charging: "90W wired, 80W wireless",
      os: "Android 14",
    },
  },
  {
    id: "xiaomi-14",
    brand: "Xiaomi",
    name: "Xiaomi 14",
    year: "2024",
    tagline: "Compact flagship with Leica optics.",
    price: 899,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Compact flagship", "Leica triple camera", "Fast performance"],
    specs: {
      display: '6.36" LTPO AMOLED, 120Hz, 2670×1200',
      chipset: "Snapdragon 8 Gen 3",
      ram: "8 / 12 / 16 GB",
      storage: "256 / 512 GB / 1 TB",
      rearCamera: "Triple 50MP Leica",
      frontCamera: "32 MP",
      battery: "4610 mAh",
      charging: "90W wired, 50W wireless",
      os: "Android 14",
    },
  },
  {
    id: "redmi-note-13-pro-plus",
    brand: "Xiaomi",
    name: "Redmi Note 13 Pro+",
    year: "2023",
    tagline: "200MP camera, mid-range price.",
    price: 449,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=1200&q=80",
    highlights: ["200MP camera", "Curved AMOLED", "120W fast charging"],
    specs: {
      display: '6.67" AMOLED, 120Hz',
      chipset: "Dimensity 7200 Ultra",
      ram: "8 / 12 / 16 GB",
      storage: "256 / 512 GB",
      rearCamera: "200MP + 8MP + 2MP",
      frontCamera: "16 MP",
      battery: "5000 mAh",
      charging: "120W wired",
      os: "Android 13",
    },
  },
  {
    id: "iphone-15-pro-max",
    brand: "Apple",
    name: "iPhone 15 Pro Max",
    year: "2023",
    tagline: "Titanium flagship with A17 Pro.",
    price: 1199,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=80",
    highlights: ["A17 Pro chip", "Titanium body", "5x telephoto camera"],
    specs: {
      display: '6.7" Super Retina XDR OLED',
      chipset: "Apple A17 Pro",
      ram: "8 GB",
      storage: "256 GB / 512 GB / 1 TB",
      rearCamera: "48MP + 12MP + 12MP",
      frontCamera: "12 MP",
      battery: "4441 mAh",
      charging: "USB-C, MagSafe",
      os: "iOS 17",
    },
  },
  {
    id: "iphone-15",
    brand: "Apple",
    name: "iPhone 15",
    year: "2023",
    tagline: "Dynamic Island comes to the standard iPhone.",
    price: 799,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1607936854279-55e8a4c64888?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Dynamic Island", "USB-C port", "Ceramic Shield front"],
    specs: {
      display: '6.1" Super Retina XDR OLED',
      chipset: "Apple A16 Bionic",
      ram: "6 GB",
      storage: "128 / 256 / 512 GB",
      rearCamera: "48MP + 12MP",
      frontCamera: "12 MP",
      battery: "3349 mAh",
      charging: "USB-C, MagSafe",
      os: "iOS 17",
    },
  },
  {
    id: "galaxy-s24-ultra",
    brand: "Samsung",
    name: "Galaxy S24 Ultra",
    year: "2024",
    tagline: "Premium Android flagship with S Pen.",
    price: 1299,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=1200&q=80",
    highlights: ["S Pen", "200MP camera", "Galaxy AI"],
    specs: {
      display: '6.8" Dynamic AMOLED 2X, 120Hz',
      chipset: "Snapdragon 8 Gen 3 for Galaxy",
      ram: "12 GB",
      storage: "256 / 512 GB / 1 TB",
      rearCamera: "200MP + 50MP + 12MP + 10MP",
      frontCamera: "12 MP",
      battery: "5000 mAh",
      charging: "45W wired",
      os: "Android 14",
    },
  },
  {
    id: "pixel-8-pro",
    brand: "Google",
    name: "Pixel 8 Pro",
    year: "2023",
    tagline: "Google AI camera phone.",
    price: 999,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Tensor G3", "AI photo tools", "Clean Android"],
    specs: {
      display: '6.7" LTPO OLED, 120Hz',
      chipset: "Google Tensor G3",
      ram: "12 GB",
      storage: "128 / 256 / 512 GB / 1 TB",
      rearCamera: "50MP + 48MP + 48MP",
      frontCamera: "10.5 MP",
      battery: "5050 mAh",
      charging: "30W wired",
      os: "Android 14",
    },
  },
];

export default function Home() {
  const [page, setPage] = useState<PageName>("home");
  const [query, setQuery] = useState("");
  const [selectedPhone, setSelectedPhone] = useState<Phone>(phones[0]);
  const [phoneA, setPhoneA] = useState(phones[0].id);
  const [phoneB, setPhoneB] = useState(phones[1].id);

  const filteredPhones = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return phones;
    return phones.filter(
      (phone) =>
        phone.name.toLowerCase().includes(q) ||
        phone.brand.toLowerCase().includes(q) ||
        phone.tagline.toLowerCase().includes(q)
    );
  }, [query]);

  const compareA = phones.find((p) => p.id === phoneA) || phones[0];
  const compareB = phones.find((p) => p.id === phoneB) || phones[1];

  const goToPage = (target: PageName) => {
    setPage(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openDetail = (phone: Phone) => {
    setSelectedPhone(phone);
    goToPage("detail");
  };

  const handleSearch = () => {
    goToPage("browse");
  };

  return (
    <main>
      <Navbar setPage={goToPage} />

      {page === "home" && (
        <>
          <section className="hero">
            <p className="eyebrow">INDEPENDENT · DETAILED · FREE</p>
            <h1>
              Every phone spec.
              <br />
              One clean place.
            </h1>
            <p className="heroText">
              Search any phone model to see its full specifications, real-world
              performance and verdict.
            </p>

            <SearchBar query={query} setQuery={setQuery} onSearch={handleSearch} />

            <div className="popular">
              <span>Popular:</span>
              {["Xiaomi 14 Ultra", "iPhone 15 Pro Max", "Galaxy S24 Ultra", "Pixel 8 Pro"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setQuery(item);
                      goToPage("browse");
                    }}
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          </section>

          <section className="section">
            <div className="sectionHeader">
              <div>
                <h2>Featured devices</h2>
                <p>Hand-picked flagships and value picks.</p>
              </div>
              <button className="linkButton" onClick={() => goToPage("browse")}>
                All phones →
              </button>
            </div>

            <div className="cardGrid">
              {phones.slice(0, 3).map((phone) => (
                <PhoneCard key={phone.id} phone={phone} openDetail={openDetail} />
              ))}
            </div>
          </section>
        </>
      )}

      {page === "browse" && (
        <section className="browsePage">
          <div className="browseHero">
            <h1>Find a phone</h1>
            <SearchBar query={query} setQuery={setQuery} onSearch={handleSearch} />
          </div>

          <div className="resultsHeader">
            <p>
              {filteredPhones.length} results {query && `for "${query}"`}
            </p>
            {query && (
              <button className="linkButton" onClick={() => setQuery("")}>
                Clear
              </button>
            )}
          </div>

          <div className="cardGrid">
            {filteredPhones.map((phone) => (
              <PhoneCard key={phone.id} phone={phone} openDetail={openDetail} />
            ))}
          </div>
        </section>
      )}

      {page === "detail" && (
        <section className="detailPage">
          <div className="detailInfo">
            <button className="backButton" onClick={() => goToPage("browse")}>
              ← Back to browse
            </button>

            <p className="eyebrow">
              {selectedPhone.brand.toUpperCase()} · {selectedPhone.year}
            </p>

            <h1>{selectedPhone.name}</h1>
            <p className="tagline">{selectedPhone.tagline}</p>

            <div className="meta">
              <div>
                <span>PRICE</span>
                <strong>${selectedPhone.price}</strong>
              </div>
              <div>
                <span>RATING</span>
                <strong>★ {selectedPhone.rating}</strong>
              </div>
            </div>

            <ul className="highlights">
              {selectedPhone.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <button className="primaryButton" onClick={() => goToPage("compare")}>
              Compare this phone
            </button>
          </div>

          <img className="detailImage" src={selectedPhone.image} alt={selectedPhone.name} />
        </section>
      )}

      {page === "compare" && (
        <section className="comparePage">
          <div className="compareTop">
            <h1>Compare phones</h1>
            <p>Pick two devices to see their specs side by side.</p>

            <div className="selectGrid">
              <label>
                PHONE A
                <select value={phoneA} onChange={(e) => setPhoneA(e.target.value)}>
                  {phones.map((phone) => (
                    <option key={phone.id} value={phone.id}>
                      {phone.name}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                PHONE B
                <select value={phoneB} onChange={(e) => setPhoneB(e.target.value)}>
                  {phones.map((phone) => (
                    <option key={phone.id} value={phone.id}>
                      {phone.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="compareCards">
            <SmallCompareCard phone={compareA} />
            <SmallCompareCard phone={compareB} />
          </div>

          <div className="specTable">
            <SpecRow label="DISPLAY" a={compareA.specs.display} b={compareB.specs.display} />
            <SpecRow label="CHIPSET" a={compareA.specs.chipset} b={compareB.specs.chipset} />
            <SpecRow label="RAM" a={compareA.specs.ram} b={compareB.specs.ram} />
            <SpecRow label="STORAGE" a={compareA.specs.storage} b={compareB.specs.storage} />
            <SpecRow label="REAR CAMERA" a={compareA.specs.rearCamera} b={compareB.specs.rearCamera} />
            <SpecRow label="FRONT CAMERA" a={compareA.specs.frontCamera} b={compareB.specs.frontCamera} />
            <SpecRow label="BATTERY" a={compareA.specs.battery} b={compareB.specs.battery} />
            <SpecRow label="CHARGING" a={compareA.specs.charging} b={compareB.specs.charging} />
            <SpecRow label="OS" a={compareA.specs.os} b={compareB.specs.os} />
          </div>
        </section>
      )}

      {page === "signin" && (
        <section className="signinPage">
          <div className="signinCard">
            <h1>Welcome back</h1>
            <p>Sign in to access your saved phones.</p>

            <button className="googleButton">G&nbsp;&nbsp; Continue with Google</button>

            <div className="divider">
              <span></span>
              OR
              <span></span>
            </div>

            <label>
              EMAIL
              <input type="email" />
            </label>

            <label>
              PASSWORD
              <input type="password" />
            </label>

            <button className="signinButton">Sign in</button>

            <p className="signupText">
              Don&apos;t have an account? <strong>Sign up</strong>
            </p>
          </div>
        </section>
      )}
    </main>
  );
}

function Navbar({ setPage }: { setPage: (page: PageName) => void }) {
  return (
    <nav className="navbar">
      <div className="brand" onClick={() => setPage("home")}>
        <span>MI</span>
        <strong>PhoneSpecs</strong>
      </div>

      <div className="navLinks">
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("browse")}>Browse</button>
        <button onClick={() => setPage("compare")}>Compare</button>
      </div>

      <button className="signButton" onClick={() => setPage("signin")}>
        Sign in
      </button>
    </nav>
  );
}

function SearchBar({
  query,
  setQuery,
  onSearch,
}: {
  query: string;
  setQuery: (value: string) => void;
  onSearch: () => void;
}) {
  return (
    <div className="searchBox">
      <span>⌕</span>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by phone model... e.g. Xiaomi 14, iPhone 15"
        onKeyDown={(e) => {
          if (e.key === "Enter") onSearch();
        }}
      />
      <button onClick={onSearch}>Search</button>
    </div>
  );
}

function PhoneCard({ phone, openDetail }: { phone: Phone; openDetail: (phone: Phone) => void }) {
  return (
    <article className="phoneCard" onClick={() => openDetail(phone)}>
      <img src={phone.image} alt={phone.name} />
      <div className="phoneCardBody">
        <div className="cardTop">
          <p>{phone.brand.toUpperCase()}</p>
          <span>★ {phone.rating}</span>
        </div>
        <h3>{phone.name}</h3>
        <p className="cardTagline">{phone.tagline}</p>
        <strong>${phone.price}</strong>
      </div>
    </article>
  );
}

function SmallCompareCard({ phone }: { phone: Phone }) {
  return (
    <article className="smallCompareCard">
      <img src={phone.image} alt={phone.name} />
      <h3>{phone.name}</h3>
      <p>
        ${phone.price} · ★ {phone.rating}
      </p>
    </article>
  );
}

function SpecRow({ label, a, b }: { label: string; a: string; b: string }) {
  return (
    <div className="specRow">
      <p>{label}</p>
      <span>{a}</span>
      <span>{b}</span>
    </div>
  );
}
