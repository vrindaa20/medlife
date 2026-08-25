import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const medicines = [
  {
    name: "Meftal Spas",
    generic: "Mefenamic Acid + Dicyclomine",
    strength: "Typically 250 mg + 10 mg",
    category: "Pain relief / antispasmodic",
    use: "Commonly used for painful cramps and spasmodic abdominal pain.",
    caution: "Take only as advised by a doctor/pharmacist. Avoid self-medicating if you have stomach ulcers, certain kidney problems, NSAID allergies, or other contraindications.",
    tag: "Popular"
  },
  {
    name: "Paracetamol",
    generic: "Acetaminophen",
    strength: "Common tablets: 500 mg",
    category: "Analgesic / antipyretic",
    use: "Used for fever and mild-to-moderate pain.",
    caution: "Do not exceed the recommended dose. Too much can seriously damage the liver.",
    tag: "Everyday"
  },
  {
    name: "Cetirizine",
    generic: "Cetirizine hydrochloride",
    strength: "Common tablets: 10 mg",
    category: "Antihistamine",
    use: "Used to relieve allergy symptoms such as sneezing, itching and runny nose.",
    caution: "May cause drowsiness in some people. Follow the label or professional advice.",
    tag: "Allergy"
  }
];

const defaultContacts = [
  { name: "Mum", phone: "+91 98XXXXXX01" },
  { name: "Dad", phone: "+91 98XXXXXX02" }
];
function LoginPage({ onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function submitLogin(e) {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("Please fill in all the fields.");
      return;
    }

    const userDetails = {
      name: name,
      email: email,
      password: password
    };

    onLogin(userDetails);
  }

  return (
    <div className="login-page">

      <div className="login-decoration login-star">✦</div>
      <div className="login-decoration login-heart">♥</div>
      <div className="login-decoration login-cross">✚</div>

      {/* LEFT SIDE */}
      <div className="login-left">

        <div className="login-brand">
          <span>✦</span>
          MediLife
        </div>

        <div className="login-heading">

          <span className="eyebrow">
            WELCOME TO YOUR HEALTH SPACE
          </span>

          <h1>
            Your body
            <br />
            <em>has lore.</em>
          </h1>

          <p>
            Medicine information, emergency care,
            your medical essentials and a little calm —
            all in one place.
          </p>

        </div>

        <div className="login-stickers">
          <span>♡ YOUR HEALTH</span>
          <span>✚ MEDICAL ID</span>
          <span>☁ CALM CORNER</span>
        </div>

      </div>


      {/* LOGIN CARD */}
      <div className="login-card">

        <div className="login-card-top">
          <span>MEDILIFE / 001</span>
          <span>✦</span>
        </div>

        <div className="login-icon">
          ♥
        </div>

        <h2>Welcome back.</h2>

        <p className="login-subtitle">
          Let's get your health space ready.
        </p>


        <form onSubmit={submitLogin}>

          <label>
            YOUR NAME

            <input
              type="text"
              placeholder="e.g. Vrinda Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

          </label>


          <label>
            EMAIL

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

          </label>


          <label>
            PASSWORD

            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

          </label>


          <button
            className="login-button"
            type="submit"
          >
            ENTER MEDILIFE

            <span>→</span>

          </button>

        </form>


        <div className="login-note">
          ✦ Demo authentication — your data stays in this browser.
        </div>

      </div>

    </div>
  );
}
function handleLogin(userDetails) {
  localStorage.setItem("medilife_logged_in", "true");

  localStorage.setItem(
    "medilife_user",
    JSON.stringify(userDetails)
  );

  setUser(userDetails);
  setLoggedIn(true);
  setActive("home");
}


function handleLogout() {
  localStorage.removeItem("medilife_logged_in");
  localStorage.removeItem("medilife_user");

  setUser(null);
  setLoggedIn(false);
}




function App() {
  const [loggedIn, setLoggedIn] = useState(() => {
  return localStorage.getItem("medilife_logged_in") === "true";
});

const [user, setUser] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("medilife_user")) || null;
  } catch {
    return null;
  }
});

  const [active, setActive] = useState("home");
  const [query, setQuery] = useState("");
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [contacts, setContacts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("medilife_contacts")) || defaultContacts;
    } catch {
      return defaultContacts;
    }
  });
  const [message, setMessage] = useState(
    "SOS — I need help. Please check on me and call me immediately."
  );
  const [sosActive, setSosActive] = useState(false);
  const [toast, setToast] = useState("");
  const [chat, setChat] = useState([
    { from: "bot", text: "Hey. I'm here. Take one slow breath with me — in for 4, out for 6. What are you feeling right now?" }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [medical, setMedical] = useState({
    blood: "O+",
    allergies: "Penicillin",
    conditions: "None added",
    medications: "None added",
    doctor: "Dr. A. Mehra",
    note: "Emergency information can be updated from your profile."
  });

  useEffect(() => {
    localStorage.setItem("medilife_contacts", JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    let timer;
    if (toast) timer = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  // Triple-click anywhere = SOS
  useEffect(() => {
    let clicks = 0;
    let last = 0;

    const handler = () => {
      const now = Date.now();
      if (now - last > 650) clicks = 0;
      clicks++;
      last = now;
      if (clicks === 3) {
        clicks = 0;
        triggerSOS();
      }
    };

    window.addEventListener("click", handler);
    return () => window.removeEventListener("click", handler);
  }, [contacts, message]);

  const filtered = medicines.filter((m) =>
    `${m.name} ${m.generic} ${m.category}`.toLowerCase().includes(query.toLowerCase())
  );

  function triggerSOS() {
    setSosActive(true);
    setToast(`SOS ready — ${contacts.length} emergency contact(s) notified in demo mode.`);
    setTimeout(() => setSosActive(false), 4500);
  }

  function addContact() {
    const name = prompt("Contact name:");
    if (!name) return;
    const phone = prompt("Phone number:");
    if (!phone) return;
    setContacts([...contacts, { name, phone }]);
    setToast("Emergency contact saved.");
  }

  function removeContact(index) {
    setContacts(contacts.filter((_, i) => i !== index));
  }

  function sendChat() {
    const text = chatInput.trim();
    if (!text) return;

    const lower = text.toLowerCase();
    let reply =
      "You're not alone. Put both feet on the floor, loosen your shoulders, and take a slow 4-second breath in and a 6-second breath out.";

    if (lower.includes("panic") || lower.includes("attack")) {
      reply =
        "Okay, let's make the room smaller. Name 5 things you can see, 4 things you can touch, 3 things you can hear, 2 things you can smell, and 1 thing you can taste. If you feel unsafe or have severe symptoms, contact emergency services or someone you trust.";
    } else if (lower.includes("anxious") || lower.includes("anxiety")) {
      reply =
        "That sounds really overwhelming. Try this: inhale gently for 4, hold for 2, exhale for 6. Repeat five times. You don't have to solve everything right now.";
    } else if (lower.includes("sad") || lower.includes("cry")) {
      reply =
        "It's okay to let the feeling exist without fixing it instantly. Sip some water, sit somewhere safe, and consider reaching out to a trusted person.";
    }

    setChat([...chat, { from: "user", text }, { from: "bot", text: reply }]);
    setChatInput("");
  }

  function NavButton({ id, children }) {
    return (
      <button className={`nav-item ${active === id ? "active" : ""}`} onClick={() => setActive(id)}>
        {children}
      </button>
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand" onClick={() => setActive("home")}>
          <div className="brand-mark">✦</div>
          <div>
            <strong>MediLife</strong>
            <span>health, but human</span>
          </div>
        </div>

        <div className="nav-label">YOUR SPACE</div>
        <NavButton id="home">⌂ <span>Home</span></NavButton>
        <NavButton id="medicines">⌕ <span>Medicine Finder</span></NavButton>
        <NavButton id="vault">▣ <span>Medical Vault</span></NavButton>
        <NavButton id="contacts">♡ <span>SOS Contacts</span></NavButton>
        <NavButton id="calm">☁ <span>Calm Corner</span></NavButton>

        <div className="sidebar-bottom">
          <div className="mini-card">
            <span className="pulse-dot"></span>
            <div>
              <b>You're protected</b>
              <small>Triple-click SOS is on</small>
            </div>
          </div>
          <button className="sidebar-sos" onClick={triggerSOS}>SOS</button>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="mobile-brand">✦ MediLife</div>
          <div className="status-pill">● System ready</div>
          <button className="profile" onClick={() => setActive("vault")}>
            <span className="avatar">V</span>
            <span><b>Vrinda</b><small>My health space</small></span>
            <span>⌄</span>
          </button>
        </header>

        {active === "home" && (
          <section className="page home-page">
            <div className="hero">
              <div className="hero-copy">
                <span className="eyebrow">A softer kind of healthcare ✦</span>
                <h1>Your health,<br /><em>in one place.</em></h1>
                <p>
                  Find medicine information, keep your emergency details close,
                  store your medical essentials, and get a little calm when life gets loud.
                </p>
                <div className="hero-actions">
                  <button className="primary-btn" onClick={() => setActive("medicines")}>Find a medicine <span>→</span></button>
                  <button className="ghost-btn" onClick={() => setActive("vault")}>Open my vault</button>
                </div>
              </div>
              <div className="hero-art">
                <div className="orbit orbit-one"></div>
                <div className="orbit orbit-two"></div>
                <div className="heart-card">
                  <span className="heart">♥</span>
                  <b>HEALTH ID</b>
                  <small>Ready when you need it.</small>
                </div>
                <div className="floating-note note-one">💊 Medicine made simple</div>
                <div className="floating-note note-two">♡ Breathe. You're okay.</div>
              </div>
            </div>

            <div className="section-heading">
              <div>
                <span className="eyebrow">QUICK ACCESS</span>
                <h2>Everything important, one tap away.</h2>
              </div>
              <span className="tiny-hint">Triple-click anywhere for SOS</span>
            </div>

            <div className="feature-grid">
              <button className="feature-card lilac" onClick={() => setActive("medicines")}>
                <span className="feature-icon">✚</span>
                <div><h3>Medicine Finder</h3><p>What is it? What is it for? Strength, uses & cautions.</p></div>
                <span className="arrow">↗</span>
              </button>
              <button className="feature-card peach" onClick={() => setActive("vault")}>
                <span className="feature-icon">⌁</span>
                <div><h3>Medical Vault</h3><p>Your allergies, conditions, medications and emergency info.</p></div>
                <span className="arrow">↗</span>
              </button>
              <button className="feature-card mint" onClick={() => setActive("contacts")}>
                <span className="feature-icon">♥</span>
                <div><h3>Emergency SOS</h3><p>Save trusted contacts and your own emergency message.</p></div>
                <span className="arrow">↗</span>
              </button>
              <button className="feature-card butter" onClick={() => setActive("calm")}>
                <span className="feature-icon">☁</span>
                <div><h3>Calm Corner</h3><p>A gentle breathing companion for stressful moments.</p></div>
                <span className="arrow">↗</span>
              </button>
            </div>

            <div className="emergency-strip">
              <div><span className="emergency-icon">☎</span><div><b>Need urgent help?</b><small>Call emergency services in your area.</small></div></div>
              <a href="tel:112" className="call-btn">Call 112 <span>→</span></a>
            </div>
          </section>
        )}

        {active === "medicines" && (
          <section className="page">
            <div className="page-intro">
              <span className="eyebrow">MEDICINE FINDER</span>
              <h1>Know what you're taking.</h1>
              <p>Search a medicine and get a simple, readable overview. Always verify with a qualified healthcare professional.</p>
            </div>
            <div className="medicine-search">
              <span>⌕</span>
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try “Meftal Spas”..." />
              <kbd>SEARCH</kbd>
            </div>
            <div className="medicine-layout">
              <div className="medicine-list">
                {filtered.map((m) => (
                  <button className={`medicine-row ${selectedMedicine?.name === m.name ? "selected" : ""}`} key={m.name} onClick={() => setSelectedMedicine(m)}>
                    <span className="med-circle">✚</span>
                    <div><b>{m.name}</b><small>{m.generic}</small></div>
                    <span className="med-tag">{m.tag}</span>
                    <span>→</span>
                  </button>
                ))}
                {!filtered.length && <div className="empty">No medicine found in this demo database. Try Meftal Spas, Paracetamol or Cetirizine.</div>}
              </div>
              <div className="medicine-detail">
                {selectedMedicine ? (
                  <>
                    <div className="detail-top"><span className="detail-pill">{selectedMedicine.category}</span><span>♡ Save</span></div>
                    <h2>{selectedMedicine.name}</h2>
                    <p className="generic">{selectedMedicine.generic}</p>
                    <div className="detail-stat"><span>STRENGTH</span><b>{selectedMedicine.strength}</b></div>
                    <div className="detail-block"><span>WHAT IT'S USED FOR</span><p>{selectedMedicine.use}</p></div>
                    <div className="caution"><b>⚠ Important</b><p>{selectedMedicine.caution}</p></div>
                    <small className="disclaimer">Demo educational content — not a substitute for medical advice.</small>
                  </>
                ) : (
                  <div className="detail-empty"><div>✦</div><h3>Select a medicine</h3><p>Its information will bloom here.</p></div>
                )}
              </div>
            </div>
          </section>
        )}

        {active === "vault" && (
          <section className="page">
            <div className="page-intro split">
              <div><span className="eyebrow">MEDICAL VAULT</span><h1>Your health ID.</h1><p>Keep the important stuff together so you don't have to remember it during an emergency.</p></div>
              <div className="qr-card"><div className="fake-qr">{Array.from({length: 49}).map((_, i) => <i key={i} className={((i*17+i)%5)<2 ? "on": ""}></i>)}</div><div><b>MEDI-ID</b><small>Scan to view emergency profile</small></div></div>
            </div>
            <div className="vault-grid">
              <div className="info-card"><span>01 · BLOOD GROUP</span><strong>{medical.blood}</strong><small>Visible on emergency ID</small></div>
              <div className="info-card"><span>02 · ALLERGIES</span><strong>{medical.allergies}</strong><small>Important for medication safety</small></div>
              <div className="info-card wide"><span>03 · CURRENT MEDICATIONS</span><strong>{medical.medications}</strong><small>Add prescribed medicines here</small></div>
              <div className="info-card wide"><span>04 · HEALTH CONDITIONS</span><strong>{medical.conditions}</strong><small>Keep this updated</small></div>
              <div className="doctor-card"><span>PRIMARY DOCTOR</span><h3>{medical.doctor}</h3><p>Care contact stored in your vault.</p><button onClick={() => setToast("Doctor details editing is ready for your next module.")}>Edit details →</button></div>
            </div>
            <div className="scan-banner"><div className="scan-icon">⌁</div><div><b>Emergency QR profile</b><p>In a full production version, this can be linked to a secure QR identity that authorised responders can scan.</p></div><button onClick={() => setToast("Demo QR profile generated.")}>Preview ID</button></div>
          </section>
        )}

        {active === "contacts" && (
          <section className="page">
            <div className="page-intro"><span className="eyebrow">SOS SYSTEM</span><h1>Your people, on standby.</h1><p>Save trusted contacts and a message that can be sent when you trigger SOS.</p></div>
            <div className="sos-layout">
              <div className="sos-panel">
                <div className="sos-ring"><span>SOS</span></div>
                <h2>Emergency mode</h2>
                <p>Press the button or triple-click anywhere on the page. This prototype shows the action locally.</p>
                <button className="big-sos" onClick={triggerSOS}>ACTIVATE SOS</button>
                <a className="ambulance" href="tel:112">☎ Call emergency services — 112</a>
              </div>
              <div className="contact-panel">
                <div className="panel-title"><div><span className="eyebrow">TRUSTED PEOPLE</span><h2>Emergency contacts</h2></div><button className="add-btn" onClick={addContact}>+ Add</button></div>
                {contacts.map((c, i) => (
                  <div className="contact-row" key={`${c.name}-${i}`}><span className="contact-avatar">{c.name[0]}</span><div><b>{c.name}</b><small>{c.phone}</small></div><button onClick={() => removeContact(i)}>×</button></div>
                ))}
                <label className="message-label">YOUR SOS MESSAGE</label>
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} />
                <small className="disclaimer">Real SMS/WhatsApp delivery requires a secure backend and a messaging provider. This React-only demo does not send messages.</small>
              </div>
            </div>
          </section>
        )}

        {active === "calm" && (
          <section className="page calm-page">
            <div className="calm-hero">
              <div className="moon">☾</div>
              <span className="eyebrow">CALM CORNER</span>
              <h1>Let's make this moment<br /><em>a little softer.</em></h1>
              <p>This companion offers grounding and breathing prompts. It doesn't diagnose or replace professional mental-health care.</p>
            </div>
            <div className="chat-card">
              <div className="chat-head"><div className="bot-avatar">☁</div><div><b>Mellow</b><small>your grounding companion</small></div><span className="online">● here</span></div>
              <div className="chat-body">
                {chat.map((m, i) => <div key={i} className={`bubble ${m.from}`}>{m.text}</div>)}
              </div>
              <div className="quick-prompts">
                <button onClick={() => setChatInput("I'm having a panic attack")}>I'm panicking</button>
                <button onClick={() => setChatInput("I'm feeling anxious")}>I'm anxious</button>
                <button onClick={() => setChatInput("Help me breathe")}>Help me breathe</button>
              </div>
              <div className="chat-input"><input value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendChat()} placeholder="Tell Mellow what's happening..." /><button onClick={sendChat}>→</button></div>
            </div>
          </section>
        )}

        <footer>MEDILIFE · A student project prototype · Not medical advice</footer>
      </main>

      {sosActive && <div className="sos-overlay"><div className="sos-modal"><div className="sos-big">SOS</div><h2>Emergency mode activated</h2><p>Your saved emergency message is ready to be shared with your trusted contacts.</p><div className="notified">{contacts.map(c => <span key={c.name}>✓ {c.name}</span>)}</div><button onClick={() => setSosActive(false)}>I'm safe — close</button></div></div>}
      {toast && <div className="toast">✦ {toast}</div>}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);







































// import React, { useEffect, useState } from "react";
// import { createRoot } from "react-dom/client";
// import "./styles.css";

// const medicines = [
//   {
//     name: "Meftal Spas",
//     generic: "Mefenamic Acid + Dicyclomine",
//     strength: "Typically 250 mg + 10 mg",
//     category: "Pain relief / antispasmodic",
//     use: "Commonly used for painful cramps and spasmodic abdominal pain.",
//     caution:
//       "Take only as advised by a doctor/pharmacist. Avoid self-medicating if you have stomach ulcers, certain kidney problems, NSAID allergies, or other contraindications.",
//     tag: "Popular"
//   },
//   {
//     name: "Paracetamol",
//     generic: "Acetaminophen",
//     strength: "Common tablets: 500 mg",
//     category: "Analgesic / antipyretic",
//     use: "Used for fever and mild-to-moderate pain.",
//     caution:
//       "Do not exceed the recommended dose. Too much can seriously damage the liver.",
//     tag: "Everyday"
//   },
//   {
//     name: "Cetirizine",
//     generic: "Cetirizine hydrochloride",
//     strength: "Common tablets: 10 mg",
//     category: "Antihistamine",
//     use:
//       "Used to relieve allergy symptoms such as sneezing, itching and runny nose.",
//     caution:
//       "May cause drowsiness in some people. Follow the label or professional advice.",
//     tag: "Allergy"
//   }
// ];

// const defaultContacts = [
//   { name: "Mum", phone: "+91 98XXXXXX01" },
//   { name: "Dad", phone: "+91 98XXXXXX02" }
// ];

// function LoginPage({ onLogin }) {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   function submitLogin(e) {
//     e.preventDefault();

//     if (!name || !email || !password) {
//       alert("Please fill in all the fields.");
//       return;
//     }

//     const userDetails = {
//       name: name,
//       email: email,
//       password: password
//     };

//     onLogin(userDetails);
//   }

//   return (
//     <div className="login-page">

//       <div className="login-decoration login-star">✦</div>
//       <div className="login-decoration login-heart">♥</div>
//       <div className="login-decoration login-cross">✚</div>

//       {/* LEFT SIDE */}
//       <div className="login-left">

//         <div className="login-brand">
//           <span>✦</span>
//           MediLife
//         </div>

//         <div className="login-heading">

//           <span className="eyebrow">
//             WELCOME TO YOUR HEALTH SPACE
//           </span>

//           <h1>
//             Your body
//             <br />
//             <em>has lore.</em>
//           </h1>

//           <p>
//             Medicine information, emergency care,
//             your medical essentials and a little calm —
//             all in one place.
//           </p>

//         </div>

//         <div className="login-stickers">
//           <span>♡ YOUR HEALTH</span>
//           <span>✚ MEDICAL ID</span>
//           <span>☁ CALM CORNER</span>
//         </div>

//       </div>

//       {/* LOGIN CARD */}
//       <div className="login-card">

//         <div className="login-card-top">
//           <span>MEDILIFE / 001</span>
//           <span>✦</span>
//         </div>

//         <div className="login-icon">
//           ♥
//         </div>

//         <h2>Welcome back.</h2>

//         <p className="login-subtitle">
//           Let's get your health space ready.
//         </p>

//         <form onSubmit={submitLogin}>

//           <label>
//             YOUR NAME

//             <input
//               type="text"
//               placeholder="e.g. Vrinda Sharma"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//             />

//           </label>

//           <label>
//             EMAIL

//             <input
//               type="email"
//               placeholder="you@example.com"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />

//           </label>

//           <label>
//             PASSWORD

//             <input
//               type="password"
//               placeholder="••••••••"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//             />

//           </label>

//           <button
//             className="login-button"
//             type="submit"
//           >
//             ENTER MEDILIFE

//             <span>→</span>

//           </button>

//         </form>

//         <div className="login-note">
//           ✦ Demo authentication — your data stays in this browser.
//         </div>

//       </div>

//     </div>
//   );
// }

// function App() {

//   const [loggedIn, setLoggedIn] = useState(() => {
//     return localStorage.getItem("medilife_logged_in") === "true";
//   });

//   const [user, setUser] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("medilife_user")) || null;
//     } catch {
//       return null;
//     }
//   });

//   const [active, setActive] = useState("home");
//   const [query, setQuery] = useState("");
//   const [selectedMedicine, setSelectedMedicine] = useState(null);

//   const [contacts, setContacts] = useState(() => {
//     try {
//       return (
//         JSON.parse(localStorage.getItem("medilife_contacts")) ||
//         defaultContacts
//       );
//     } catch {
//       return defaultContacts;
//     }
//   });

//   const [message, setMessage] = useState(
//     "SOS — I need help. Please check on me and call me immediately."
//   );

//   const [sosActive, setSosActive] = useState(false);
//   const [toast, setToast] = useState("");

//   const [chat, setChat] = useState([
//     {
//       from: "bot",
//       text:
//         "Hey. I'm here. Take one slow breath with me — in for 4, out for 6. What are you feeling right now?"
//     }
//   ]);

//   const [chatInput, setChatInput] = useState("");

//   const [medical, setMedical] = useState({
//     blood: "O+",
//     allergies: "Penicillin",
//     conditions: "None added",
//     medications: "None added",
//     doctor: "Dr. A. Mehra",
//     note: "Emergency information can be updated from your profile."
//   });

//   /* LOGIN */

//   // function handleLogin(userDetails) {
//   //   localStorage.setItem("medilife_logged_in", "true");

//   //   localStorage.setItem(
//   //     "medilife_user",
//   //     JSON.stringify(userDetails)
//   //   );

//   //   setUser(userDetails);
//   //   setLoggedIn(true);
//   //   setActive("home");
//   // }

//   // /* LOGOUT */

//   // function handleLogout() {
//   //   localStorage.removeItem("medilife_logged_in");
//   //   localStorage.removeItem("medilife_user");

//   //   setUser(null);
//   //   setLoggedIn(false);
//   // }

//   /*
//     If the user is NOT logged in,
//     show the login page instead of the main website.
//   */

//   if (!loggedIn) {
//     return <LoginPage onLogin={handleLogin} />;
//   }

//   useEffect(() => {
//     localStorage.setItem(
//       "medilife_contacts",
//       JSON.stringify(contacts)
//     );
//   }, [contacts]);

//   useEffect(() => {
//     let timer;

//     if (toast) {
//       timer = setTimeout(() => setToast(""), 2500);
//     }

//     return () => clearTimeout(timer);
//   }, [toast]);

//   // Triple-click anywhere = SOS

//   useEffect(() => {
//     let clicks = 0;
//     let last = 0;

//     const handler = () => {
//       const now = Date.now();

//       if (now - last > 650) {
//         clicks = 0;
//       }

//       clicks++;
//       last = now;

//       if (clicks === 3) {
//         clicks = 0;
//         triggerSOS();
//       }
//     };

//     window.addEventListener("click", handler);

//     return () =>
//       window.removeEventListener("click", handler);
//   }, [contacts, message]);

//   const filtered = medicines.filter((m) =>
//     `${m.name} ${m.generic} ${m.category}`
//       .toLowerCase()
//       .includes(query.toLowerCase())
//   );

//   function triggerSOS() {
//     setSosActive(true);

//     setToast(
//       `SOS ready — ${contacts.length} emergency contact(s) notified in demo mode.`
//     );

//     setTimeout(() => setSosActive(false), 4500);
//   }

//   function addContact() {
//     const name = prompt("Contact name:");

//     if (!name) return;

//     const phone = prompt("Phone number:");

//     if (!phone) return;

//     setContacts([
//       ...contacts,
//       {
//         name,
//         phone
//       }
//     ]);

//     setToast("Emergency contact saved.");
//   }

//   function removeContact(index) {
//     setContacts(
//       contacts.filter((_, i) => i !== index)
//     );
//   }

//   function sendChat() {
//     const text = chatInput.trim();

//     if (!text) return;

//     const lower = text.toLowerCase();

//     let reply =
//       "You're not alone. Put both feet on the floor, loosen your shoulders, and take a slow 4-second breath in and a 6-second breath out.";

//     if (
//       lower.includes("panic") ||
//       lower.includes("attack")
//     ) {
//       reply =
//         "Okay, let's make the room smaller. Name 5 things you can see, 4 things you can touch, 3 things you can hear, 2 things you can smell, and 1 thing you can taste. If you feel unsafe or have severe symptoms, contact emergency services or someone you trust.";
//     } else if (
//       lower.includes("anxious") ||
//       lower.includes("anxiety")
//     ) {
//       reply =
//         "That sounds really overwhelming. Try this: inhale gently for 4, hold for 2, exhale for 6. Repeat five times. You don't have to solve everything right now.";
//     } else if (
//       lower.includes("sad") ||
//       lower.includes("cry")
//     ) {
//       reply =
//         "It's okay to let the feeling exist without fixing it instantly. Sip some water, sit somewhere safe, and consider reaching out to a trusted person.";
//     }

//     setChat([
//       ...chat,
//       {
//         from: "user",
//         text
//       },
//       {
//         from: "bot",
//         text: reply
//       }
//     ]);

//     setChatInput("");
//   }

//   function NavButton({ id, children }) {
//     return (
//       <button
//         className={`nav-item ${active === id ? "active" : ""
//           }`}
//         onClick={() => setActive(id)}
//       >
//         {children}
//       </button>
//     );
//   }
//   return (
//     <div className="app-shell">

//       <aside className="sidebar">

//         <div
//           className="brand"
//           onClick={() => setActive("home")}
//         >
//           <div className="brand-mark">✦</div>

//           <div>
//             <strong>MediLife</strong>
//             <span>health, but human</span>
//           </div>
//         </div>

//         <div className="nav-label">
//           YOUR SPACE
//         </div>

//         <NavButton id="home">
//           ⌂ <span>Home</span>
//         </NavButton>

//         <NavButton id="medicines">
//           ⌕ <span>Medicine Finder</span>
//         </NavButton>

//         <NavButton id="vault">
//           ▣ <span>Medical Vault</span>
//         </NavButton>

//         <NavButton id="contacts">
//           ♡ <span>SOS Contacts</span>
//         </NavButton>

//         <NavButton id="calm">
//           ☁ <span>Calm Corner</span>
//         </NavButton>

//         <div className="sidebar-bottom">

//           <div className="mini-card">

//             <span className="pulse-dot"></span>

//             <div>
//               <b>You're protected</b>
//               <small>
//                 Triple-click SOS is on
//               </small>
//             </div>

//           </div>

//           <button
//             className="sidebar-sos"
//             onClick={triggerSOS}
//           >
//             SOS
//           </button>

//           <button
//             className="logout-btn"
//             onClick={handleLogout}
//           >
//             ↪ Logout
//           </button>

//         </div>

//       </aside>

//       <main className="main">

//         <header className="topbar">

//           <div className="mobile-brand">
//             ✦ MediLife
//           </div>

//           <div className="status-pill">
//             ● System ready
//           </div>

//           <button
//             className="profile"
//             onClick={() => setActive("vault")}
//           >

//             <span className="avatar">
//               {user?.name
//                 ?.charAt(0)
//                 .toUpperCase() || "U"}
//             </span>

//             <span>
//               <b>
//                 {user?.name || "User"}
//               </b>

//               <small>
//                 My health space
//               </small>
//             </span>

//             <span>⌄</span>

//           </button>

//         </header>

//         {active === "home" && (
//           <section className="page home-page">

//             <div className="hero">

//               <div className="hero-copy">

//                 <span className="eyebrow">
//                   A softer kind of healthcare ✦
//                 </span>

//                 <h1>
//                   Your health,
//                   <br />
//                   <em>in one place.</em>
//                 </h1>

//                 <p>
//                   Find medicine information, keep your
//                   emergency details close, store your
//                   medical essentials, and get a little calm
//                   when life gets loud.
//                 </p>

//                 <div className="hero-actions">

//                   <button
//                     className="primary-btn"
//                     onClick={() =>
//                       setActive("medicines")
//                     }
//                   >
//                     Find a medicine
//                     <span>→</span>
//                   </button>

//                   <button
//                     className="ghost-btn"
//                     onClick={() =>
//                       setActive("vault")
//                     }
//                   >
//                     Open my vault
//                   </button>

//                 </div>

//               </div>

//               <div className="hero-art">

//                 <div className="orbit orbit-one"></div>
//                 <div className="orbit orbit-two"></div>

//                 <div className="heart-card">

//                   <span className="heart">
//                     ♥
//                   </span>

//                   <b>HEALTH ID</b>

//                   <small>
//                     Ready when you need it.
//                   </small>

//                 </div>

//                 <div className="floating-note note-one">
//                   💊 Medicine made simple
//                 </div>

//                 <div className="floating-note note-two">
//                   ♡ Breathe. You're okay.
//                 </div>

//               </div>

//             </div>

//             <div className="section-heading">

//               <div>

//                 <span className="eyebrow">
//                   QUICK ACCESS
//                 </span>

//                 <h2>
//                   Everything important, one tap away.
//                 </h2>

//               </div>

//               <span className="tiny-hint">
//                 Triple-click anywhere for SOS
//               </span>

//             </div>

//             <div className="feature-grid">

//               <button
//                 className="feature-card lilac"
//                 onClick={() =>
//                   setActive("medicines")
//                 }
//               >

//                 <span className="feature-icon">
//                   ✚
//                 </span>

//                 <div>
//                   <h3>Medicine Finder</h3>

//                   <p>
//                     What is it? What is it for?
//                     Strength, uses & cautions.
//                   </p>
//                 </div>

//                 <span className="arrow">
//                   ↗
//                 </span>

//               </button>

//               <button
//                 className="feature-card peach"
//                 onClick={() =>
//                   setActive("vault")
//                 }
//               >

//                 <span className="feature-icon">
//                   ⌁
//                 </span>

//                 <div>
//                   <h3>Medical Vault</h3>

//                   <p>
//                     Your allergies, conditions,
//                     medications and emergency info.
//                   </p>
//                 </div>

//                 <span className="arrow">
//                   ↗
//                 </span>

//               </button>

//               <button
//                 className="feature-card mint"
//                 onClick={() =>
//                   setActive("contacts")
//                 }
//               >

//                 <span className="feature-icon">
//                   ♥
//                 </span>

//                 <div>
//                   <h3>Emergency SOS</h3>

//                   <p>
//                     Save trusted contacts and your
//                     own emergency message.
//                   </p>
//                 </div>

//                 <span className="arrow">
//                   ↗
//                 </span>

//               </button>

//               <button
//                 className="feature-card butter"
//                 onClick={() =>
//                   setActive("calm")
//                 }
//               >

//                 <span className="feature-icon">
//                   ☁
//                 </span>

//                 <div>
//                   <h3>Calm Corner</h3>

//                   <p>
//                     A gentle breathing companion
//                     for stressful moments.
//                   </p>
//                 </div>

//                 <span className="arrow">
//                   ↗
//                 </span>

//               </button>

//             </div>

//             <div className="emergency-strip">

//               <div>

//                 <span className="emergency-icon">
//                   ☎
//                 </span>

//                 <div>
//                   <b>Need urgent help?</b>

//                   <small>
//                     Call emergency services in your area.
//                   </small>
//                 </div>

//               </div>

//               <a
//                 href="tel:112"
//                 className="call-btn"
//               >
//                 Call 112
//                 <span>→</span>
//               </a>

//             </div>

//           </section>
//         )}

//         {active === "medicines" && (
//           <section className="page">

//             <div className="page-intro">

//               <span className="eyebrow">
//                 MEDICINE FINDER
//               </span>

//               <h1>
//                 Know what you're taking.
//               </h1>

//               <p>
//                 Search a medicine and get a simple,
//                 readable overview. Always verify with
//                 a qualified healthcare professional.
//               </p>

//             </div>

//             <div className="medicine-search">

//               <span>⌕</span>

//               <input
//                 value={query}
//                 onChange={(e) =>
//                   setQuery(e.target.value)
//                 }
//                 placeholder="Try “Meftal Spas”..."
//               />

//               <kbd>
//                 SEARCH
//               </kbd>

//             </div>

//             <div className="medicine-layout">

//               <div className="medicine-list">

//                 {filtered.map((m) => (

//                   <button
//                     className={`medicine-row ${selectedMedicine?.name === m.name
//                         ? "selected"
//                         : ""
//                       }`}
//                     key={m.name}
//                     onClick={() =>
//                       setSelectedMedicine(m)
//                     }
//                   >

//                     <span className="med-circle">
//                       ✚
//                     </span>

//                     <div>
//                       <b>{m.name}</b>
//                       <small>{m.generic}</small>
//                     </div>

//                     <span className="med-tag">
//                       {m.tag}
//                     </span>

//                     <span>→</span>

//                   </button>

//                 ))}

//                 {!filtered.length && (
//                   <div className="empty">
//                     No medicine found in this demo
//                     database. Try Meftal Spas,
//                     Paracetamol or Cetirizine.
//                   </div>
//                 )}

//               </div>

//               <div className="medicine-detail">

//                 {selectedMedicine ? (
//                   <>

//                     <div className="detail-top">

//                       <span className="detail-pill">
//                         {selectedMedicine.category}
//                       </span>

//                       <span>
//                         ♡ Save
//                       </span>

//                     </div>

//                     <h2>
//                       {selectedMedicine.name}
//                     </h2>

//                     <p className="generic">
//                       {selectedMedicine.generic}
//                     </p>

//                     <div className="detail-stat">

//                       <span>
//                         STRENGTH
//                       </span>

//                       <b>
//                         {selectedMedicine.strength}
//                       </b>

//                     </div>

//                     <div className="detail-block">

//                       <span>
//                         WHAT IT'S USED FOR
//                       </span>

//                       <p>
//                         {selectedMedicine.use}
//                       </p>

//                     </div>

//                     <div className="caution">

//                       <b>
//                         ⚠ Important
//                       </b>

//                       <p>
//                         {selectedMedicine.caution}
//                       </p>

//                     </div>

//                     <small className="disclaimer">
//                       Demo educational content —
//                       not a substitute for medical advice.
//                     </small>

//                   </>

//                 ) : (

//                   <div className="detail-empty">

//                     <div>✦</div>

//                     <h3>
//                       Select a medicine
//                     </h3>

//                     <p>
//                       Its information will bloom here.
//                     </p>

//                   </div>

//                 )}

//               </div>

//             </div>

//           </section>
//         )}
//         {active === "vault" && (
//           <section className="page">

//             <div className="page-intro split">

//               <div>

//                 <span className="eyebrow">
//                   MEDICAL VAULT
//                 </span>

//                 <h1>
//                   Your health ID.
//                 </h1>

//                 <p>
//                   Keep the important stuff together so
//                   you don't have to remember it during
//                   an emergency.
//                 </p>

//               </div>

//               <div className="qr-card">

//                 <div className="fake-qr">

//                   {Array.from({ length: 49 }).map(
//                     (_, i) => (
//                       <i
//                         key={i}
//                         className={
//                           ((i * 17 + i) % 5) < 2
//                             ? "on"
//                             : ""
//                         }
//                       ></i>
//                     )
//                   )}

//                 </div>

//                 <div>

//                   <b>MEDI-ID</b>

//                   <small>
//                     Scan to view emergency profile
//                   </small>

//                 </div>

//               </div>

//             </div>

//             <div className="vault-grid">

//               <div className="info-card">

//                 <span>
//                   01 · BLOOD GROUP
//                 </span>

//                 <strong>
//                   {medical.blood}
//                 </strong>

//                 <small>
//                   Visible on emergency ID
//                 </small>

//               </div>

//               <div className="info-card">

//                 <span>
//                   02 · ALLERGIES
//                 </span>

//                 <strong>
//                   {medical.allergies}
//                 </strong>

//                 <small>
//                   Important for medication safety
//                 </small>

//               </div>

//               <div className="info-card wide">

//                 <span>
//                   03 · CURRENT MEDICATIONS
//                 </span>

//                 <strong>
//                   {medical.medications}
//                 </strong>

//                 <small>
//                   Add prescribed medicines here
//                 </small>

//               </div>

//               <div className="info-card wide">

//                 <span>
//                   04 · HEALTH CONDITIONS
//                 </span>

//                 <strong>
//                   {medical.conditions}
//                 </strong>

//                 <small>
//                   Keep this updated
//                 </small>

//               </div>

//               <div className="doctor-card">

//                 <span>
//                   PRIMARY DOCTOR
//                 </span>

//                 <h3>
//                   {medical.doctor}
//                 </h3>

//                 <p>
//                   Care contact stored in your vault.
//                 </p>

//                 <button
//                   onClick={() =>
//                     setToast(
//                       "Doctor details editing is ready for your next module."
//                     )
//                   }
//                 >
//                   Edit details →
//                 </button>

//               </div>

//             </div>

//             <div className="scan-banner">

//               <div className="scan-icon">
//                 ⌁
//               </div>

//               <div>

//                 <b>
//                   Emergency QR profile
//                 </b>

//                 <p>
//                   In a full production version,
//                   this can be linked to a secure QR
//                   identity that authorised responders
//                   can scan.
//                 </p>

//               </div>

//               <button
//                 onClick={() =>
//                   setToast(
//                     "Demo QR profile generated."
//                   )
//                 }
//               >
//                 Preview ID
//               </button>

//             </div>

//           </section>
//         )}

//         {active === "contacts" && (
//           <section className="page">

//             <div className="page-intro">

//               <span className="eyebrow">
//                 SOS SYSTEM
//               </span>

//               <h1>
//                 Your people, on standby.
//               </h1>

//               <p>
//                 Save trusted contacts and a message
//                 that can be sent when you trigger SOS.
//               </p>

//             </div>

//             <div className="sos-layout">

//               <div className="sos-panel">

//                 <div className="sos-ring">

//                   <span>
//                     SOS
//                   </span>

//                 </div>

//                 <h2>
//                   Emergency mode
//                 </h2>

//                 <p>
//                   Press the button or triple-click
//                   anywhere on the page. This prototype
//                   shows the action locally.
//                 </p>

//                 <button
//                   className="big-sos"
//                   onClick={triggerSOS}
//                 >
//                   ACTIVATE SOS
//                 </button>

//                 <a
//                   className="ambulance"
//                   href="tel:112"
//                 >
//                   ☎ Call emergency services — 112
//                 </a>

//               </div>

//               <div className="contact-panel">

//                 <div className="panel-title">

//                   <div>

//                     <span className="eyebrow">
//                       TRUSTED PEOPLE
//                     </span>

//                     <h2>
//                       Emergency contacts
//                     </h2>

//                   </div>

//                   <button
//                     className="add-btn"
//                     onClick={addContact}
//                   >
//                     + Add
//                   </button>

//                 </div>

//                 {contacts.map((c, i) => (

//                   <div
//                     className="contact-row"
//                     key={`${c.name}-${i}`}
//                   >

//                     <span className="contact-avatar">
//                       {c.name[0]}
//                     </span>

//                     <div>

//                       <b>
//                         {c.name}
//                       </b>

//                       <small>
//                         {c.phone}
//                       </small>

//                     </div>

//                     <button
//                       onClick={() =>
//                         removeContact(i)
//                       }
//                     >
//                       ×
//                     </button>

//                   </div>

//                 ))}

//                 <label className="message-label">
//                   YOUR SOS MESSAGE
//                 </label>

//                 <textarea
//                   value={message}
//                   onChange={(e) =>
//                     setMessage(e.target.value)
//                   }
//                 />

//                 <small className="disclaimer">
//                   Real SMS/WhatsApp delivery requires
//                   a secure backend and a messaging provider.
//                   This React-only demo does not send messages.
//                 </small>

//               </div>

//             </div>

//           </section>
//         )}

//         {active === "calm" && (
//           <section className="page calm-page">

//             <div className="calm-hero">

//               <div className="moon">
//                 ☾
//               </div>

//               <span className="eyebrow">
//                 CALM CORNER
//               </span>

//               <h1>
//                 Let's make this moment
//                 <br />
//                 <em>a little softer.</em>
//               </h1>

//               <p>
//                 This companion offers grounding and
//                 breathing prompts. It doesn't diagnose
//                 or replace professional mental-health care.
//               </p>

//             </div>

//             <div className="chat-card">

//               <div className="chat-head">

//                 <div className="bot-avatar">
//                   ☁
//                 </div>

//                 <div>

//                   <b>
//                     Mellow
//                   </b>

//                   <small>
//                     your grounding companion
//                   </small>

//                 </div>

//                 <span className="online">
//                   ● here
//                 </span>

//               </div>

//               <div className="chat-body">

//                 {chat.map((m, i) => (

//                   <div
//                     key={i}
//                     className={`bubble ${m.from}`}
//                   >
//                     {m.text}
//                   </div>

//                 ))}

//               </div>

//               <div className="quick-prompts">

//                 <button
//                   onClick={() =>
//                     setChatInput(
//                       "I'm having a panic attack"
//                     )
//                   }
//                 >
//                   I'm panicking
//                 </button>

//                 <button
//                   onClick={() =>
//                     setChatInput(
//                       "I'm feeling anxious"
//                     )
//                   }
//                 >
//                   I'm anxious
//                 </button>

//                 <button
//                   onClick={() =>
//                     setChatInput(
//                       "Help me breathe"
//                     )
//                   }
//                 >
//                   Help me breathe
//                 </button>

//               </div>

//               <div className="chat-input">

//                 <input
//                   value={chatInput}
//                   onChange={(e) =>
//                     setChatInput(e.target.value)
//                   }
//                   onKeyDown={(e) =>
//                     e.key === "Enter" &&
//                     sendChat()
//                   }
//                   placeholder="Tell Mellow what's happening..."
//                 />

//                 <button
//                   onClick={sendChat}
//                 >
//                   →
//                 </button>

//               </div>

//             </div>

//           </section>
//         )}

//         <footer>
//           MEDILIFE · A student project prototype ·
//           Not medical advice
//         </footer>

//       </main>

//       {sosActive && (

//         <div className="sos-overlay">

//           <div className="sos-modal">

//             <div className="sos-big">
//               SOS
//             </div>

//             <h2>
//               Emergency mode activated
//             </h2>

//             <p>
//               Your saved emergency message is ready
//               to be shared with your trusted contacts.
//             </p>

//             <div className="notified">

//               {contacts.map((c) => (

//                 <span key={c.name}>
//                   ✓ {c.name}
//                 </span>

//               ))}

//             </div>

//             <button
//               onClick={() =>
//                 setSosActive(false)
//               }
//             >
//               I'm safe — close
//             </button>

//           </div>

//         </div>

//       )}

//       {toast && (
//         <div className="toast">
//           ✦ {toast}
//         </div>
//       )}

//     </div>
//   );
// }

// createRoot(
//   document.getElementById("root")
// ).render(
//   <App />
// );