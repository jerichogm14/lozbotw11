import React, { useState } from 'react';

// Official-style image links for Breath of the Wild Champions & Concept Art
const characters = [
  {
    id: 'link',
    name: 'Link',
    title: 'The Champion of Hyrule',
    description: 'Awakened after a 100-year slumber in the Shrine of Resurrection, Link must regain his lost memories and claim the Master Sword to defeat Calamity Ganon.',
    image: 'https://cdna.artstation.com/p/assets/images/images/030/952/598/large/francesco-fieni-03-29-link-001.jpg?1602145623',
    quote: "Courage need not be remembered, for it is never forgotten.",
    stats: { Hearts: 15, Stamina: '3 Wheels', Weapon: 'Master Sword' }
  },
  {
    id: 'zelda',
    name: 'Princess Zelda',
    title: 'Prophet of the Sealing Power',
    description: 'A brilliant researcher who struggled for years to awaken her sacred sealing power. For a century, she has fought a lonely battle to keep Calamity Ganon trapped within Hyrule Castle.',
    image: 'https://static.wikia.nocookie.net/zelda_gamepedia_en/images/0/06/BotW_Zelda_The_Champions%27_Ballad_Artwork.png/revision/latest?cb=20180228150051',
    quote: "Whether it takes a day, a month, or a year... I will await your return.",
    stats: { Hearts: 10, Stamina: '2 Wheels', Weapon: 'Bow of Light' }
  },
  {
    id: 'mipha',
    name: 'Mipha',
    title: 'Zora Champion',
    description: 'Princess of the Zora and pilot of the Divine Beast Vah Ruta. Possessing an extraordinary healing power, her deep love for Link lives on through the Zora Armor she crafted for him.',
    image: 'https://static.wikia.nocookie.net/zelda_gamepedia_en/images/f/f0/BotW_Mipha_Artwork.png/revision/latest?cb=20170204170637',
    quote: "If you ever sustain terrible wounds... no matter when or where... I will heal you.",
    stats: { Hearts: 12, Stamina: '2.5 Wheels', Weapon: 'Lightscale Trident' }
  }
];

const regions = [
  { id: 'great-plateau', name: 'The Great Plateau', x: '45%', y: '60%', desc: 'Where the journey begins. Home to the Temple of Time ruins and cold alpine peaks.' },
  { id: 'hyrule-castle', name: 'Hyrule Castle', x: '50%', y: '35%', desc: 'Swirling with Malice. The final battleground where Princess Zelda holds back Calamity Ganon.' },
  { id: 'gerudo-desert', name: 'Gerudo Desert', x: '20%', y: '75%', desc: 'Scorching days, freezing nights. Home of the Gerudo and the Divine Beast Vah Naboris.' }
];

const soundboard = [
  { id: 'korok', label: 'Yahaha!', description: 'Korok Discovery', url: 'https://www.myinstants.com/media/sounds/yahaha.mp3' },
  { id: 'guardian', label: 'Guardian Attack', description: 'Panic piano theme', url: 'https://www.myinstants.com/media/sounds/guardian.mp3' },
  { id: 'cooking', label: 'Cooking Success', description: 'Item cooking jingle', url: 'https://www.myinstants.com/media/sounds/zelda-cooking.mp3' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('map');
  const [selectedRegion, setSelectedRegion] = useState(regions[0]);
  const [selectedChar, setSelectedChar] = useState(characters[0]);
  const [playingId, setPlayingId] = useState(null);

  const playSound = (sound) => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = sound.type;
      osc.frequency.setValueAtTime(sound.freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + sound.duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      setPlayingId(sound.id);
      osc.start();
      osc.stop(ctx.currentTime + sound.duration);
      setTimeout(() => setPlayingId(null), sound.duration * 1000);
    } catch (e) {
      console.log("Audio syntax block handled");
    }
  };

  // Plain CSS Object Styles
  const styles = {
    container: { minHeight: '100vh', backgroundColor: '#030b06', color: '#ccffeb', fontFamily: 'monospace', padding: '20px' },
    slateHeader: { border: '1px solid rgba(0,255,157,0.3)', borderRadius: '8px', padding: '15px', backgroundColor: '#05140b', display: 'flex', justifyContent: 'between', flexWrap: 'wrap', gap: '15px', alignItems: 'center', marginBottom: '20px' },
    glowDot: { width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#00ff9d', boxShadow: '0 0 8px #00ff9d', display: 'inline-block', marginRight: '10px' },
    tabBtn: (isActive) => ({ padding: '8px 16px', borderRadius: '4px', border: '1px solid rgba(0,255,157,0.3)', backgroundColor: isActive ? '#00ff9d' : 'transparent', color: isActive ? '#020704' : '#ccffeb', cursor: 'pointer', fontWeight: 'bold', marginLeft: '8px' }),
    viewScreen: { border: '1px solid rgba(0,255,157,0.2)', borderRadius: '8px', backgroundColor: 'rgba(4,14,8,0.9)', padding: '20px', minHeight: '400px' },
    flexGrid: { display: 'flex', gap: '20px', flexWrap: 'wrap' },
    leftCol: { flex: '1 1 300px' },
    rightCol: { flex: '2 1 400px', backgroundColor: 'rgba(0,255,157,0.03)', border: '1px solid rgba(0,255,157,0.1)', padding: '20px', borderRadius: '8px' },
    charBtn: (isSelected) => ({ width: '100%', textAlign: 'left', padding: '12px', marginBottom: '10px', borderRadius: '4px', border: isSelected ? '1px solid #fbbf24' : '1px solid rgba(0,255,157,0.1)', backgroundColor: isSelected ? 'rgba(5,20,11,0.8)' : 'rgba(0,0,0,0.2)', color: isSelected ? '#fbbf24' : '#ccffeb', cursor: 'pointer' }),
    mapCanvas: { 
      height: '400px', 
      // This loads an official styled map background
      backgroundImage: "url('https://preview.redd.it/all-i-made-a-breath-of-the-wild-world-map-in-the-style-of-v0-a6dvh8j2w4gd1.png?auto=webp&s=8763b31ff830229f8a9a9d5dedeaeb3dc25a12db')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      borderRadius: '6px', 
      position: 'relative', 
      border: '1px solid rgba(0,255,157,0.2)', 
      overflow: 'hidden' 
    },
    mapPin: (isActive) => ({ 
      position: 'absolute', 
      transform: 'translate(-50%, -50%)', 
      width: '18px', 
      height: '18px', 
      borderRadius: '50%', 
      backgroundColor: isActive ? '#fbbf24' : '#00ff9d', 
      border: '2px solid #030b06', 
      cursor: 'pointer', 
      boxShadow: '0 0 10px #00ff9d',
      zIndex: 10,
      padding: 0 // Prevents default browser button padding from breaking position
    }),
  };

  return (
    <div style={styles.container}>
      {/* Sheikah Interface Bar */}
      <div style={styles.slateHeader}>
        <div>
          <span style={styles.glowDot}></span>
          <span style={{ fontSize: '12px', tracking: '0.1em' }}>SHEIKAH SLATE INTERACTIVE // SYSTEM ONLINE</span>
        </div>
        <div>
          <button style={styles.tabBtn(activeTab === 'map')} onClick={() => setActiveTab('map')}>Map Explorer</button>
          <button style={styles.tabBtn(activeTab === 'chars')} onClick={() => setActiveTab('chars')}>Champions</button>
          <button style={styles.tabBtn(activeTab === 'sounds')} onClick={() => setActiveTab('sounds')}>Sound Runes</button>
        </div>
      </div>

      {/* Screen Interface */}
      <div style={styles.viewScreen}>
        
        {/* MAP ROUTE */}
        {activeTab === 'map' && (
          <div style={styles.flexGrid}>
            <div style={styles.leftCol}>
            <div style={styles.mapCanvas}>
  {regions.map(r => (
    <button 
      key={r.id} 
      style={{
        ...styles.mapPin(selectedRegion.id === r.id),
        left: r.x, // This assigns the left-to-right position (e.g., 45%)
        top: r.y   // This assigns the top-to-bottom position (e.g., 60%)
      }}
      onClick={() => setSelectedRegion(r)}
      title={r.name}
    />
  ))}
  <div style={{ position: 'absolute', bottom: '10px', left: '10px', fontSize: '9px', color: '#00ff9d', opacity: 0.5 }}>
    [CLICK PINS TO CHANGE CAMERA REGION]
  </div>
</div>
            </div>
            <div style={styles.rightCol}>
              <span style={{ color: '#fbbf24', fontSize: '11px' }}>// HYRULE REGION TRACKER</span>
              <h2 style={{ fontSize: '24px', color: '#00ff9d', margin: '10px 0' }}>{selectedRegion.name}</h2>
              <p style={{ fontSize: '13px', lineHeight: '1.6', opacity: 0.85 }}>{selectedRegion.desc}</p>
            </div>
          </div>
        )}

        {/* CHAMPIONS GALLERY ROUTE */}
        {activeTab === 'chars' && (
          <div style={styles.flexGrid}>
            <div style={styles.leftCol}>
              {characters.map(c => (
                <button key={c.id} style={styles.charBtn(selectedChar.id === c.id)} onClick={() => setSelectedChar(c)}>
                  <strong>{c.name}</strong>
                  <div style={{ fontSize: '10px', opacity: 0.6, marginTop: '2px' }}>{c.title}</div>
                </button>
              ))}
            </div>
            <div style={styles.rightCol}>
              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                <img 
                  src={selectedChar.image} 
                  alt={selectedChar.name} 
                  style={{ width: '120px', height: '150px', objectCover: 'cover', borderRadius: '4px', border: '1px solid rgba(0,255,157,0.2)' }}
                />
                <div style={{ flex: '1' }}>
                  <h3 style={{ fontSize: '22px', color: '#fbbf24', margin: '0 0 5px 0' }}>{selectedChar.name}</h3>
                  <em style={{ fontSize: '11px', color: '#00ff9d' }}>"{selectedChar.quote}"</em>
                  <p style={{ fontSize: '13px', marginTop: '10px', opacity: 0.8 }}>{selectedChar.description}</p>
                  
                  <div style={{ marginTop: '15px', borderTop: '1px solid rgba(0,255,157,0.1)', paddingTop: '10px', display: 'flex', gap: '10px' }}>
                    {Object.entries(selectedChar.stats).map(([k, v]) => (
                      <div key={k} style={{ fontSize: '11px', background: 'rgba(0,0,0,0.3)', padding: '5px 8px', borderRadius: '4px' }}>
                        <span style={{ color: '#00ff9d' }}>{k}:</span> {v}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

       {/* SOUNDBOARD ROUTE */}
{activeTab === 'sounds' && (
  <div style={{ padding: '10px' }}>
    <h3 style={{ margin: '0 0 5px 0', color: '#00ff9d', fontSize: '18px' }}>AUDIO SYNTHESIZER SLOTS</h3>
    <p style={{ fontSize: '11px', color: '#ccffeb', opacity: 0.6, marginBottom: '20px' }}>
      [TAP A RUNE BLOCK TO GENERATE ANCIENT SOUND FREQUENCIES]
    </p>
    
    {/* Explicit grid wrapping layout */}
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
      gap: '15px',
      width: '100%'
    }}>
      {soundboard.map(s => (
        <button 
          key={s.id} 
          style={{
            padding: '20px', 
            border: playingId === s.id ? '2px solid #00ff9d' : '1px solid rgba(0,255,157,0.3)', 
            backgroundColor: playingId === s.id ? 'rgba(0,255,157,0.15)' : 'rgba(5,20,11,0.6)', 
            borderRadius: '6px', 
            textAlign: 'left', 
            cursor: 'pointer', 
            color: '#ccffeb',
            transition: 'all 0.2s ease'
          }} 
          onClick={() => playSound(s)}
        >
          <strong style={{ display: 'block', fontSize: '16px', color: '#fbbf24', marginBottom: '4px' }}>
            {s.label}
          </strong>
          <div style={{ fontSize: '11px', opacity: 0.7, color: '#00ff9d' }}>
            {s.description}
          </div>
        </button>
      ))}
    </div>
  </div>
)}

      </div>

      <footer style={{ textAlign: 'center', marginTop: '30px', fontSize: '11px', opacity: 0.3 }}>
        TRIFORCE SYSTEMS // DEMO CORE v1.0
      </footer>
    </div>
  );
}