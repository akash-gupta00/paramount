import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';

const IG_REEL = 'https://www.instagram.com/reel/DbWEtGMCrE5/';
const YT_CHANNEL = 'https://www.youtube.com/@Dr.SandeepDubey';
const WA_CHANNEL = 'https://whatsapp.com/channel/0029VajjcrA1NCrYORdbiv3y';
const SIR_PHOTO_FALLBACK = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80';

const FALLBACK_PHOTOS = [
  'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80'
];

const VIDEO_CAPTIONS = [
  {
    title: 'Guest Speaker Session — Kamla Nehru School, Bhopal',
    desc: 'Dr. Sandeep Dubey addressing students on communication skills, public speaking, and career confidence.'
  },
  {
    title: 'School Felicitation & 1M+ Milestone',
    desc: 'Paramount Institute honoured at Govt. Kamla Nehru Girls Higher Secondary School, Bhopal, celebrating Dr. English crossing 1 Million+ YouTube subscribers.'
  },
  {
    title: 'Interactive Classroom Teaching',
    desc: 'A unique, engaging teaching style where every student participates and speaks without hesitation.'
  },
  {
    title: 'Diwali Celebration at Paramount',
    desc: 'Festive rangoli, diyas, and joyful celebrations with students at Paramount Institute.'
  },
  {
    title: 'Auditorium Keynote & Seminar',
    desc: 'Dr. Sandeep Dubey inspiring a packed auditorium of students on communication and career growth.'
  },
  {
    title: 'Interactive Classroom Session',
    desc: 'Dr. Sandeep Dubey engaging directly with students in an interactive classroom speaking session.'
  }
];

const COURSES = [
  {
    tag: 'Most Popular',
    color: '#ffb000',
    title: 'SET: Spoken English Training',
    desc: 'Structured 3-tier program (Seed, Sapling, Plant) taking you from foundational grammar to natural, fluent English.',
    points: ['• Daily interactive speaking & roleplay', '• Functional grammar & pronunciation', '• Accent neutralization & fluency drills']
  },
  {
    tag: 'Govt & Entrance',
    color: '#06b6d4',
    title: 'CET: Competitive English',
    desc: 'Intensive preparation for SSC, IBPS, SBI, CLAT, CAT, and State SI examinations.',
    points: ['• Advanced grammar & error spotting', '• Reading comprehension & para-jumbles', '• Weekly timed mock tests & analysis']
  },
  {
    tag: 'Confidence',
    color: '#ec4899',
    title: 'PD: Personality Development',
    desc: 'Transform your presence with public speaking, stage confidence, and executive body language.',
    points: ['• Stage & microphone confidence', '• Stress management & positive mindset', '• Corporate etiquette & communication']
  },
  {
    tag: 'Placements',
    color: '#a855f7',
    title: 'CRT: Campus Recruitment',
    desc: 'Specialized training for college students and job seekers targeting top MNC placements.',
    points: ['• Group Discussion (GD) mastery', '• Personal Interview (PI) mock rounds', '• Resume building & professional pitch']
  },
  {
    tag: 'Guidance',
    color: '#10b981',
    title: 'Career Counselling',
    desc: 'One-on-one mentorship to help you choose the right career path and academic milestones.',
    points: ['• Personalized strength assessment', '• Goal setting & roadmap planning', '• Industry & exam guidance']
  }
];

const PILLARS = [
  { title: '18+ Years Legacy', desc: 'Trusted by students and professionals in Bhopal since 2006.' },
  { title: 'Daily Stage Practice', desc: 'Real-world speaking sessions every day to eliminate stage fear.' },
  { title: 'Expert Mentorship', desc: 'Learn directly under the guidance of Dr. Sandeep Dubey.' },
  { title: 'Flexible Timings', desc: 'Morning to evening batches available from 8:00 AM to 8:00 PM.' }
];

const localReply = q => {
  q = q.toLowerCase();
  if (/fee|price|cost|charge/.test(q)) return 'For fee structure and upcoming batch dates, please call +91 98267 81481 or +91 62696 00185.';
  if (/time|timing|when|batch|hour/.test(q)) return 'Paramount Institute is open daily from 8:00 AM to 8:00 PM with flexible batch timings.';
  if (/address|where|location|map/.test(q)) return 'Plot No. 131, Narula Complex (Opposite FCI Office), Zone-II, M.P. Nagar, Bhopal – 462011.';
  if (/course|english|set|cet|pd|crt/.test(q)) return COURSES.map(c => '• ' + c.title).join('\n');
  return 'Ask me about courses, timings, fees, or our Bhopal campus address. Call: +91 98267 81481';
};

const postJson = (u, b) =>
  fetch(u, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(b)
  }).then(r => {
    if (!r.ok) throw new Error('Request failed');
    return r.json();
  });

function Hero3DCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 16;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(3.2, 0.9, 120, 18),
      new THREE.MeshStandardMaterial({
        color: 0x7c3aed,
        emissive: 0x2e1065,
        roughness: 0.25,
        metalness: 0.8,
        wireframe: true
      })
    );
    knot.position.set(5, 0.5, -2);
    group.add(knot);

    const ico = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.1, 0),
      new THREE.MeshStandardMaterial({
        color: 0xffb000,
        emissive: 0x451a03,
        roughness: 0.2,
        metalness: 0.9,
        wireframe: true
      })
    );
    ico.position.set(-5.5, -1.2, -1);
    group.add(ico);

    const pCount = 260;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount * 3; i++) pPos[i] = (Math.random() - 0.5) * 38;
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0x38bdf8, size: 0.09, transparent: true, opacity: 0.75 })
    );
    scene.add(particles);

    const light1 = new THREE.PointLight(0xffb000, 2.5, 40);
    light1.position.set(8, 8, 10);
    scene.add(light1);

    const light2 = new THREE.PointLight(0x06b6d4, 2.5, 40);
    light2.position.set(-8, -6, 8);
    scene.add(light2);

    let mx = 0, my = 0;
    const onMove = e => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove);

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      knot.rotation.x += 0.004;
      knot.rotation.y += 0.006;
      ico.rotation.x -= 0.005;
      ico.rotation.y += 0.004;
      particles.rotation.y += 0.0008;
      group.rotation.y += (mx * 0.25 - group.rotation.y) * 0.05;
      group.rotation.x += (-my * 0.2 - group.rotation.x) * 0.05;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return <div id="bg-3d" ref={mountRef} />;
}

function TiltCard({ c }) {
  const ref = useRef(null);
  const onMove = e => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(8px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = 'rotateY(0deg) rotateX(0deg) translateZ(0px)';
  };
  return (
    <article className="tilt-card" ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}>
      <div>
        <span className="card-badge" style={{ background: c.color + '22', color: c.color }}>{c.tag}</span>
        <h3>{c.title}</h3>
        <p>{c.desc}</p>
        <ul className="course-list">
          {c.points.map((pt, idx) => <li key={idx}>{pt}</li>)}
        </ul>
      </div>
      <a className="card-link" href="#admission">Request Batch Details →</a>
    </article>
  );
}

function EnquiryForm() {
  const [f, setF] = useState({ name: '', phone: '', course: COURSES[0].title });
  const [status, setStatus] = useState('');
  const up = k => e => setF({ ...f, [k]: e.target.value });

  const submit = async () => {
    if (!f.name.trim() || !/^\d{10}$/.test(f.phone)) {
      return setStatus('Please enter your full name and a valid 10-digit mobile number.');
    }
    try {
      await postJson('/api/enquiry', f);
      setStatus('Thank you! Your enquiry has been received. Our team will call you shortly.');
      setF({ name: '', phone: '', course: COURSES[0].title });
    } catch {
      setStatus('Unable to submit online. Please call +91 98267 81481.');
    }
  };

  return (
    <div className="glass-box">
      <h3 style={{ fontSize: '1.6rem', marginBottom: '18px' }}>Book a Free Demo Class</h3>
      <input placeholder="Your Full Name" value={f.name} onChange={up('name')} />
      <input placeholder="10-Digit Mobile Number" inputMode="numeric" value={f.phone} onChange={up('phone')} />
      <select value={f.course} onChange={up('course')}>
        {COURSES.map(c => <option key={c.title}>{c.title}</option>)}
      </select>
      <button className="btn btn-primary" style={{ width: '100%' }} onClick={submit}>Submit Enquiry</button>
      <p role="status" style={{ marginTop: '12px', color: 'var(--gold)', fontSize: '0.9rem' }}>{status}</p>
    </div>
  );
}

function ChatBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ role: 'assistant', content: 'Hello! Ask me anything about Paramount Institute courses, timings, or admissions.' }]);
  const [txt, setTxt] = useState('');
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'nearest' });
  }, [msgs, open]);

  const send = async () => {
    if (!txt.trim() || busy) return;
    const next = [...msgs, { role: 'user', content: txt.trim() }];
    setMsgs(next);
    setTxt('');
    setBusy(true);
    let reply;
    try {
      reply = (await postJson('/api/chat', { messages: next.slice(-8) })).reply;
    } catch {
      reply = localReply(txt);
    }
    setMsgs([...next, { role: 'assistant', content: reply }]);
    setBusy(false);
  };

  return (
    <div>
      {open && (
        <div className="chat">
          <div className="msgs">
            {msgs.map((m, i) => <p key={i} className={m.role === 'user' ? 'me' : ''}>{m.content}</p>)}
            <div ref={endRef} />
          </div>
          <input
            value={txt}
            maxLength={500}
            placeholder={busy ? 'Thinking...' : 'Type your question...'}
            onChange={e => setTxt(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
          />
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={send}>Send</button>
        </div>
      )}
      <button className="btn btn-primary fab" onClick={() => setOpen(!open)}>
        {open ? 'Close ✕' : 'AI Assistant 💬'}
      </button>
    </div>
  );
}

function AdminPanel({ onClose }) {
  const [adminId, setAdminId] = useState('');
  const [key, setKey] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [rows, setRows] = useState(null);
  const [search, setSearch] = useState('');
  const [err, setErr] = useState('');

  const load = async () => {
    setErr('');
    try {
      const r = await fetch('/api/enquiries', {
        headers: { 'x-admin-id': adminId.trim(), 'x-admin-key': key }
      });
      if (!r.ok) throw new Error();
      setRows(await r.json());
    } catch {
      setErr('Invalid Admin ID or Password.');
    }
  };

  const filtered = rows ? rows.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.phone.includes(search) ||
    r.course.toLowerCase().includes(search.toLowerCase())
  ) : [];

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#070913', zIndex: 100, display: 'flex', overflow: 'hidden' }}>
      {!rows ? (
        <div style={{ margin: 'auto', width: 'min(420px, 92vw)', padding: '36px', borderRadius: '24px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <span className="card-badge" style={{ background: 'rgba(255,176,0,0.15)', color: 'var(--gold)' }}>Paramount Admin</span>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '6px' }}>Admin Sign In</h2>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Sign in to manage student leads & admissions</p>
          </div>
          <input placeholder="Admin ID" value={adminId} onChange={e => setAdminId(e.target.value)} autoComplete="off" />
          <div style={{ position: 'relative', marginBottom: '14px' }}>
            <input
              type={showPass ? 'text' : 'password'}
              placeholder="Password"
              value={key}
              onChange={e => setKey(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && load()}
              autoComplete="new-password"
              style={{ marginBottom: 0, paddingRight: '64px' }}
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 0, color: 'var(--gold)', cursor: 'pointer', fontSize: '0.82rem', fontWeight: 600 }}
            >
              {showPass ? 'Hide' : 'Show'}
            </button>
          </div>
          <button className="btn btn-primary" style={{ width: '100%', marginBottom: '12px' }} onClick={load}>Sign In</button>
          <button className="btn btn-glass" style={{ width: '100%' }} onClick={onClose}>← Back to Website</button>
          {err && <p style={{ color: '#f87171', marginTop: '12px', textAlign: 'center', fontSize: '0.9rem' }}>{err}</p>}
        </div>
      ) : (
        <>
          <aside style={{ width: '230px', background: '#0b0e1d', borderRight: '1px solid var(--border)', padding: '24px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flexShrink: 0 }}>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '28px', color: 'var(--gold)' }}>Paramount Admin</div>
              <div style={{ display: 'grid', gap: '8px' }}>
                <div style={{ padding: '10px 14px', borderRadius: '12px', background: 'rgba(255,176,0,0.12)', color: 'var(--gold)', fontWeight: 600, fontSize: '0.92rem' }}>📊 Leads & Enquiries</div>
                <button onClick={onClose} style={{ textAlign: 'left', padding: '10px 14px', borderRadius: '12px', background: 'transparent', border: 0, color: 'var(--muted)', cursor: 'pointer', fontSize: '0.92rem' }}>🌐 View Website</button>
              </div>
            </div>
            <button className="btn btn-glass" style={{ width: '100%', fontSize: '0.85rem' }} onClick={() => setRows(null)}>Sign Out</button>
          </aside>

          <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <header style={{ padding: '16px 28px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', background: '#0b0e1d' }}>
              <input style={{ maxWidth: '380px', marginBottom: 0 }} placeholder="Search student name, phone, or course..." value={search} onChange={e => setSearch(e.target.value)} />
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <button className="btn btn-glass" style={{ padding: '9px 16px', fontSize: '0.85rem' }} onClick={load}>Refresh ↻</button>
                <span style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Admin: <strong style={{ color: '#fff' }}>{adminId || 'admin'}</strong></span>
              </div>
            </header>

            <div style={{ padding: '24px 28px', overflowY: 'auto', flex: 1 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                <div className="pillar"><h4>{rows.length}</h4><p>Total Leads</p></div>
                <div className="pillar"><h4>{rows.filter(r => r.course.includes('SET')).length}</h4><p>Spoken English (SET)</p></div>
                <div className="pillar"><h4>{rows.filter(r => r.course.includes('CET')).length}</h4><p>Competitive (CET)</p></div>
                <div className="pillar"><h4>{rows.filter(r => r.course.includes('PD') || r.course.includes('CRT')).length}</h4><p>PD & Campus (CRT)</p></div>
              </div>

              <div style={{ borderRadius: '18px', border: '1px solid var(--border)', background: '#0b0e1d', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.92rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--muted)', fontSize: '0.82rem', textTransform: 'uppercase' }}>
                      <th style={{ padding: '14px 18px' }}>Student Name</th>
                      <th style={{ padding: '14px 18px' }}>Phone</th>
                      <th style={{ padding: '14px 18px' }}>Course</th>
                      <th style={{ padding: '14px 18px' }}>Time</th>
                      <th style={{ padding: '14px 18px' }}>Status</th>
                      <th style={{ padding: '14px 18px' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.length === 0 ? (
                      <tr><td colSpan="6" style={{ padding: '28px', textAlign: 'center', color: 'var(--muted)' }}>No leads found.</td></tr>
                    ) : filtered.map((r, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <td style={{ padding: '14px 18px', fontWeight: 600 }}>{r.name}</td>
                        <td style={{ padding: '14px 18px' }}>{r.phone}</td>
                        <td style={{ padding: '14px 18px', color: 'var(--muted)' }}>{r.course}</td>
                        <td style={{ padding: '14px 18px', color: 'var(--muted)', fontSize: '0.85rem' }}>{r.time || '—'}</td>
                        <td style={{ padding: '14px 18px' }}><span className="card-badge" style={{ marginBottom: 0, background: 'rgba(16,185,129,0.16)', color: '#10b981' }}>New</span></td>
                        <td style={{ padding: '14px 18px', display: 'flex', gap: '8px' }}>
                          <a className="btn btn-primary" style={{ padding: '6px 14px', fontSize: '0.8rem' }} href={`tel:${r.phone}`}>Call</a>
                          <a className="btn btn-glass" style={{ padding: '6px 14px', fontSize: '0.8rem' }} href={`https://wa.me/91${r.phone}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </main>
        </>
      )}
    </div>
  );
}

export default function App() {
  const [photos, setPhotos] = useState(FALLBACK_PHOTOS);
  const [videos, setVideos] = useState([]);
  const [activeVideo, setActiveVideo] = useState(0);
  const [sirPhoto, setSirPhoto] = useState('/photos/sir.jpg');
  const [showAdmin, setShowAdmin] = useState(window.location.hash === '#admin-panel');

  useEffect(() => {
    const onHash = () => setShowAdmin(window.location.hash === '#admin-panel');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    fetch('/api/photos')
      .then(r => r.json())
      .then(x => { if (x.length) setPhotos(x); })
      .catch(() => {});
    fetch('/api/videos')
      .then(r => r.json())
      .then(x => { if (x.length) setVideos(x); })
      .catch(() => {});
  }, []);

  return (
    <div>
      <nav>
        <a className="brand" href="#">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="9" fill="url(#pg)" />
            <path d="M9 11.5L16 8l7 3.5-7 3.5-7-3.5z" fill="#050611" />
            <path d="M10 15.5v5.5c0 1.8 2.7 3 6 3s6-1.2 6-3v-5.5l-6 3-6-3z" fill="#050611" opacity="0.85" />
            <defs>
              <linearGradient id="pg" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                <stop stopColor="#ffb000" />
                <stop offset="1" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>
          <span>Paramount Institute</span>
        </a>
        <div className="nav-links">
          <a href="#courses">Courses</a>
          <a href="#founder">Founder</a>
          <a href="#achievements">Achievements</a>
          <a href="#gallery">Gallery</a>
          <a href="#admission">Admission</a>
        </div>
        <a className="btn btn-primary" style={{ padding: '9px 18px', fontSize: '0.85rem' }} href="#admission">Join Now</a>
      </nav>

      <header className="hero">
        <Hero3DCanvas />
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="pill">✦ Bhopal's Premier Spoken English & PD Institute Since 2006</div>
          <h1>Speak English <span className="accent">Without Fear.</span></h1>
          <p>Master fluent English, public speaking, and interview confidence. Over 8,000 students have transformed their careers at Paramount Institute.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#admission">Book Free Demo Class</a>
            <a className="btn btn-glass" href={YT_CHANNEL} target="_blank" rel="noopener noreferrer">Watch on YouTube ▶</a>
          </div>
          <div className="stats-bar">
            <div className="stat"><h3>2006</h3><p>Established in Bhopal</p></div>
            <div className="stat"><h3>8,000+</h3><p>Students Trained</p></div>
            <div className="stat"><h3>5</h3><p>Specialized Programs</p></div>
            <div className="stat"><h3>8AM–8PM</h3><p>Flexible Batches</p></div>
          </div>
        </div>
      </header>

      <div className="marq" aria-hidden="true">
        <div className="marq-track">{'SPEAK • GROW • SHINE • CONFIDENCE • FLUENCY • '.repeat(4)}</div>
      </div>

      <section id="achievements">
        <div className="sec-head">
          <h2>Achievements & Video Highlights</h2>
          <p>Milestones, YouTube Gold Play Button recognition, and real classroom moments with Dr. Sandeep Dubey.</p>
        </div>

        <div className="pillars-grid">
          <div className="pillar">
            <h4>1M+ Subscribers</h4>
            <p>YouTube Gold Play Button awarded to Dr. English by Dr. Sandeep Dubey.</p>
          </div>
          <div className="pillar">
            <h4>8,000+ Alumni</h4>
            <p>Students placed in MNCs, banks, and government organizations.</p>
          </div>
          <div className="pillar">
            <h4>18+ Years in Bhopal</h4>
            <p>Delivering spoken English & personality development excellence since 2006.</p>
          </div>
        </div>

        {videos.length > 0 && (
          <div className="video-grid">
            {videos.map((src, i) => {
              const cap = VIDEO_CAPTIONS[i] || {
                title: `Achievement Highlight ${i + 1}`,
                desc: 'Memorable milestone and student training moment at Paramount Institute, Bhopal.'
              };
              return (
                <div className="video-card" key={i}>
                  <video
                    src={src}
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={e => {
                      document.querySelectorAll('video').forEach(v => {
                        if (v !== e.target) v.pause();
                      });
                    }}
                  />
                  <div style={{ padding: '14px 6px 4px' }}>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--gold)', marginBottom: '6px' }}>{cap.title}</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>{cap.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section id="courses">
        <div className="sec-head">
          <h2>Specialized Training Programs</h2>
          <p>Structured, practical, and result-oriented courses tailored for students, job seekers, and working professionals.</p>
        </div>
        <div className="courses-grid">
          {COURSES.map((c, i) => <TiltCard key={i} c={c} />)}
        </div>
      </section>

      <section id="why-us" style={{ paddingTop: '20px' }}>
        <div className="sec-head">
          <h2>Why Choose Paramount Institute?</h2>
          <p>A supportive, practice-first environment designed to build lasting communication skills.</p>
        </div>
        <div className="pillars-grid">
          {PILLARS.map((p, i) => (
            <div className="pillar" key={i}>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="founder">
        <div className="two">
          <div className="founder-card">
            <img
              className="founder-photo"
              src={sirPhoto}
              alt="Dr. Sandeep Dubey - Founder of Paramount Institute"
              onError={() => setSirPhoto(SIR_PHOTO_FALLBACK)}
            />
            <div>
              <span className="card-badge" style={{ background: 'rgba(255,176,0,0.16)', color: 'var(--gold)' }}>Founder & Chief Trainer</span>
              <h2 style={{ fontSize: '2rem', marginBottom: '12px' }}>Dr. Sandeep Dubey</h2>
              <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>
                With over 18 years of teaching excellence, Dr. Sandeep Dubey's contemporary techniques, daily speaking drills, and encouraging mentorship help students overcome hesitation and speak with authority.
              </p>
            </div>
          </div>

          <div className="glass-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '10px' }}>
              <h2 style={{ fontSize: '2rem' }}>Students Speak For Us</h2>
              <a
                className="btn btn-glass"
                style={{ padding: '8px 16px', fontSize: '0.82rem', color: 'var(--gold)' }}
                href="https://www.google.com/maps/search/?api=1&query=Paramount+Institute+Narula+Complex+Zone+II+MP+Nagar+Bhopal"
                target="_blank"
                rel="noopener noreferrer"
              >
                ★ 4.9 Google Reviews ↗
              </a>
            </div>
            <blockquote>
              "I am immensely happy today because I have achieved what I desired. Thank you for inspiring me to be excellent in everything I do."
              <span>— Rashmi, Apex Bank (Clerk)</span>
            </blockquote>
            <blockquote>
              "They made me so strong in English section in which I had fear earlier. So it is said right that 'Dar ke age jeet hai'."
              <span>— Sourabh Tripathi, Platoon Commander</span>
            </blockquote>
            <blockquote>
              "Students are taught in a very unique and innovative manner. Every class was not less than a PD class for me."
              <span>— Vikas Khushwaha</span>
            </blockquote>
            <blockquote>
              "My communication skills improved dramatically, which helped me secure a placement at Cognizant. Sandeep sir, Simmi mam & Simran mam supported a lot."
              <span>— Ajay Singh Sisodiya, Placed in Cognizant</span>
            </blockquote>
            <blockquote>
              "It is just what I wanted and needed to learn more English, and help me to reach my future work and personal goals."
              <span>— Ayush Sharma</span>
            </blockquote>
            <blockquote>
              "Teachers at Paramount are always available to help you and with their suggestions I improved. They gave me the best skills to improve my English."
              <span>— Sunidhi Yaduwanshi</span>
            </blockquote>
          </div>
        </div>
      </section>

      <section id="gallery">
        <div className="sec-head">
          <h2>YouTube, Instagram & Campus Gallery</h2>
          <p>Watch our latest lessons, classroom activities, and student stage performances.</p>
        </div>

        <div className="media-grid">
          <div className="social-banner yt-banner">
            <div>
              <h3 style={{ fontSize: '1.45rem', marginBottom: '8px' }}>Dr. English by Dr. Sandeep Dubey</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.94rem' }}>Subscribe to our official YouTube channel for daily English speaking tips, grammar lessons, and motivational talks.</p>
            </div>
            <a className="btn btn-primary" href={YT_CHANNEL} target="_blank" rel="noopener noreferrer">Visit YouTube Channel ↗</a>
          </div>

          <div className="social-banner ig-banner">
            <div>
              <h3 style={{ fontSize: '1.45rem', marginBottom: '8px' }}>Latest Instagram Reel</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.94rem' }}>Catch our latest classroom reels, stage confidence sessions, and student highlights on Instagram.</p>
            </div>
            <a className="btn btn-glass" href={IG_REEL} target="_blank" rel="noopener noreferrer">Watch Instagram Reel ▶</a>
          </div>

          <div className="social-banner" style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.16), rgba(6, 182, 212, 0.14))', borderColor: 'rgba(16, 185, 129, 0.35)', gridColumn: '1 / -1' }}>
            <div>
              <h3 style={{ fontSize: '1.45rem', marginBottom: '8px' }}>Official WhatsApp Channel</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.94rem' }}>Join our official WhatsApp Channel for daily English tips, batch announcements, and institute updates.</p>
            </div>
            <a className="btn btn-primary" style={{ width: 'fit-content' }} href={WA_CHANNEL} target="_blank" rel="noopener noreferrer">Join WhatsApp Channel ↗</a>
          </div>
        </div>

        <div className="strip">
          <div className="strip-track">
            {[...photos, ...photos].map((src, i) => (
              <img key={i} src={src} alt="Paramount Institute Bhopal" loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      <section id="admission">
        <div className="two">
          <div className="glass-box">
            <h2 style={{ fontSize: '2.2rem', marginBottom: '16px' }}>Visit & Admissions</h2>
            <p style={{ color: 'var(--muted)', marginBottom: '18px' }}>
              <strong>Address:</strong> Plot No. 131, Narula Complex (Above Mahendra / Opposite FCI Office), Zone-II, M.P. Nagar, Bhopal, MP – 462011<br /><br />
              <strong>Timings:</strong> Daily, 8:00 AM to 8:00 PM<br />
              <strong>Mobile:</strong> <a href="tel:9826781481" style={{ color: 'var(--gold)' }}>+91 98267 81481</a>, <a href="tel:6269600185" style={{ color: 'var(--gold)' }}>+91 62696 00185</a><br />
              <strong>Landline:</strong> 0755-4226161<br />
              <strong>Email:</strong> contact@paramountinstitute.in
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a className="btn btn-glass" href="https://wa.me/919826781481" target="_blank" rel="noopener noreferrer">Chat on WhatsApp 💬</a>
              <a className="btn btn-primary" href={WA_CHANNEL} target="_blank" rel="noopener noreferrer">Join WhatsApp Channel ↗</a>
              <a className="btn btn-glass" href="https://www.google.com/maps/search/?api=1&query=Paramount+Institute+Narula+Complex+Zone+II+MP+Nagar+Bhopal" target="_blank" rel="noopener noreferrer">View on Google Maps 📍</a>
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>

      <footer>
        © 2026 Paramount Institute, M.P. Nagar, Bhopal • Spoken English & Personality Development Since 2006
      </footer>
      {showAdmin && <AdminPanel onClose={() => { setShowAdmin(false); window.location.hash = ''; }} />}
      <ChatBot />
    </div>
  );
}
