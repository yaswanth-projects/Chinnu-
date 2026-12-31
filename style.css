
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap');

:root {
  --bg: #050914;
  --panel: #0b1425;
  --cyan: #00eaff;
  --blue: #168bff;
  --white: #f3f8ff;
  --muted: #91a4bd;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  scroll-behavior: smooth;
}

body {
  background: var(--bg);
  color: var(--white);
  font-family: 'Poppins', sans-serif;
  overflow-x: hidden;
}

a {
  text-decoration: none;
  color: inherit;
}

.navbar {
  width: 100%;
  padding: 20px 8%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(5, 9, 20, .9);
  border-bottom: 1px solid rgba(0, 234, 255, .12);
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(15px);
}

.brand {
  font-family: 'Orbitron', sans-serif;
  font-weight: 800;
  font-size: 22px;
  letter-spacing: 2px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.brand-icon {
  width: 35px;
  height: 35px;
  border: 2px solid var(--cyan);
  color: var(--cyan);
  display: grid;
  place-items: center;
  border-radius: 10px;
}

.brand-ai, h1 span, h2 span {
  color: var(--cyan);
}

nav {
  display: flex;
  gap: 30px;
}

nav a {
  color: var(--muted);
  font-size: 13px;
  transition: .3s;
}

nav a:hover {
  color: var(--cyan);
}

.nav-button, .primary-button {
  padding: 11px 20px;
  border-radius: 6px;
  background: var(--cyan);
  color: #00111c;
  font-weight: 700;
  font-size: 13px;
  transition: .3s;
}

.nav-button:hover, .primary-button:hover {
  box-shadow: 0 0 25px rgba(0, 234, 255, .4);
  transform: translateY(-2px);
}

.hero {
  min-height: 650px;
  padding: 100px 10%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 45px;
  position: relative;
  background:
    radial-gradient(ellipse at 80% 50%, rgba(0, 100, 180, .15), transparent 45%);
}

.hero-content {
  max-width: 600px;
  z-index: 1;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 8px 13px;
  border: 1px solid rgba(0, 234, 255, .25);
  color: var(--cyan);
  border-radius: 30px;
  font-size: 10px;
  letter-spacing: 2px;
  margin-bottom: 35px;
}

.status span {
  width: 8px;
  height: 8px;
  background: #00ff9d;
  border-radius: 50%;
  box-shadow: 0 0 12px #00ff9d;
}

.eyebrow {
  color: var(--cyan);
  letter-spacing: 4px;
  font-size: 11px;
  font-weight: 600;
  margin-bottom: 18px;
}

.hero h1 {
  font-family: 'Orbitron', sans-serif;
  font-size: clamp(40px, 7vw, 76px);
  letter-spacing: 3px;
}

.hero h2 {
  font-size: clamp(17px, 2.5vw, 24px);
  margin: 15px 0;
  font-weight: 400;
}

.hero-description, .section-description {
  color: var(--muted);
  line-height: 1.9;
  font-size: 14px;
  max-width: 520px;
}

.hero-buttons {
  display: flex;
  gap: 15px;
  margin-top: 32px;
  flex-wrap: wrap;
}

.secondary-button {
  padding: 11px 20px;
  border: 1px solid rgba(0, 234, 255, .35);
  border-radius: 6px;
  font-size: 13px;
  transition: .3s;
}

.secondary-button:hover {
  background: rgba(0, 234, 255, .1);
}

.hero-note {
  color: #65758d;
  font-size: 9px;
  letter-spacing: 2px;
  margin-top: 50px;
}

.core-area {
  width: 340px;
  height: 340px;
  position: relative;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.core {
  width: 145px;
  height: 145px;
  border-radius: 50%;
  background: radial-gradient(circle, #a8ffff 0%, #00c9ff 20%, #0056a5 50%, #06152e 75%);
  box-shadow: 0 0 35px #00cfff, 0 0 90px rgba(0, 170, 255, .5);
  display: grid;
  place-items: center;
  animation: corePulse 3s infinite alternate;
  z-index: 2;
}

.core-inner {
  width: 65px;
  height: 65px;
  border-radius: 50%;
  border: 2px solid white;
  display: grid;
  place-items: center;
  font-family: 'Orbitron', sans-serif;
  font-size: 32px;
  color: white;
  box-shadow: 0 0 20px white;
}

.orbit {
  position: absolute;
  border: 1px solid rgba(0, 234, 255, .4);
  border-radius: 50%;
}

.orbit-one {
  width: 230px;
  height: 230px;
  animation: rotate 9s linear infinite;
  border-top-color: white;
}

.orbit-two {
  width: 290px;
  height: 290px;
  transform: rotateX(65deg);
  animation: rotate 12s linear infinite reverse;
}

.orbit-three {
  width: 320px;
  height: 320px;
  transform: rotateY(65deg);
  animation: rotate 15s linear infinite;
}

.core-caption {
  position: absolute;
  bottom: -5px;
  color: var(--cyan);
  letter-spacing: 4px;
  font-size: 10px;
}

@keyframes rotate {
  to { transform: rotate(360deg); }
}

@keyframes corePulse {
  from { transform: scale(.94); }
  to { transform: scale(1.06); }
}

.section {
  padding: 100px 10%;
  text-align: center;
}

.section h2 {
  font-family: 'Orbitron', sans-serif;
  font-size: clamp(25px, 4vw, 40px);
  line-height: 1.5;
}

.section-description {
  margin: 20px auto 0;
}

.about {
  background: #080f1e;
}

.features {
  background: var(--bg);
}

.feature-grid {
  margin-top: 50px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.feature-card {
  background: linear-gradient(145deg, #101d31, #080e1c);
  border: 1px solid rgba(0, 234, 255, .13);
  border-radius: 12px;
  padding: 30px 20px;
  text-align: left;
  transition: .3s;
}

.feature-card:hover {
  transform: translateY(-7px);
  border-color: var(--cyan);
  box-shadow: 0 10px 35px rgba(0, 234, 255, .08);
}

.feature-icon {
  font-size: 30px;
  color: var(--cyan);
  margin-bottom: 20px;
}

.feature-card h3 {
  font-size: 16px;
  margin-bottom: 12px;
}

.feature-card p {
  font-size: 12px;
  line-height: 1.8;
  color: var(--muted);
}

.voice-section {
  background: radial-gradient(ellipse at center, #0d2541, #050914 70%);
}

.assistant-panel {
  max-width: 550px;
  margin: 45px auto 0;
  padding: 35px;
  border: 1px solid rgba(0, 234, 255, .3);
  border-radius: 18px;
  background: rgba(10, 24, 43, .75);
  box-shadow: 0 0 50px rgba(0, 160, 255, .08);
}

.mini-core {
  margin: auto;
  width: 85px;
  height: 85px;
  border-radius: 50%;
  background: radial-gradient(circle, #baffff, #00bfff 40%, #05234c);
  box-shadow: 0 0 35px #00bfff;
  display: grid;
  place-items: center;
  animation: corePulse 2s infinite alternate;
}

.mini-core-inner {
  font-family: 'Orbitron', sans-serif;
  font-size: 25px;
  border: 2px solid white;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  display: grid;
  place-items: center;
}

.assistant-status {
  color: var(--cyan);
  font-size: 11px;
  letter-spacing: 3px;
  margin: 25px 0;
}

.conversation {
  display: grid;
  gap: 12px;
}

.message {
  font-size: 13px;
  line-height: 1.8;
  padding: 13px;
  border-radius: 9px;
  text-align: left;
}

.bot-message {
  background: rgba(0, 234, 255, .08);
  border: 1px solid rgba(0, 234, 255, .15);
}

.user-message {
  color: var(--muted);
  background: rgba(255, 255, 255, .04);
}

.voice-controls {
  margin-top: 25px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
}

.mic-button {
  width: 65px;
  height: 65px;
  border-radius: 50%;
  border: none;
  color: #00111c;
  background: var(--cyan);
  font-size: 25px;
  cursor: pointer;
  box-shadow: 0 0 25px rgba(0, 234, 255, .4);
}

.mic-button.listening {
  background: #ff5252;
  color: white;
  animation: corePulse .7s infinite alternate;
}

.stop-button, #sendButton {
  background: transparent;
  border: 1px solid var(--cyan);
  color: var(--cyan);
  padding: 11px 16px;
  border-radius: 6px;
  cursor: pointer;
}

.voice-hint {
  color: var(--muted);
  font-size: 11px;
  margin-top: 17px;
}

.text-controls {
  display: flex;
  gap: 8px;
  margin-top: 20px;
}

.text-controls input {
  flex: 1;
  min-width: 0;
  padding: 12px;
  border-radius: 6px;
  background: #07101f;
  border: 1px solid #243951;
  color: white;
  outline: none;
}

.text-controls input:focus {
  border-color: var(--cyan);
}

#sendButton {
  background: var(--cyan);
  color: #00111c;
  font-weight: 700;
}

footer {
  text-align: center;
  padding: 45px 15px;
  background: #030711;
  border-top: 1px solid rgba(0, 234, 255, .12);
}

footer .brand {
  justify-content: center;
}

footer p {
  color: var(--muted);
  font-size: 12px;
  margin-top: 12px;
}

footer .copyright {
  color: #58677c;
  font-size: 10px;
}

#loader {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: #050914;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 18px;
  transition: opacity .5s, visibility .5s;
}

#loader.hidden {
  opacity: 0;
  visibility: hidden;
}

.loader-core {
  width: 65px;
  height: 65px;
  border-radius: 50%;
  border: 3px solid transparent;
  border-top-color: var(--cyan);
  border-bottom-color: var(--blue);
  box-shadow: 0 0 25px var(--cyan);
  animation: rotate 1s linear infinite;
}

#loader h2 {
  font-family: 'Orbitron', sans-serif;
  letter-spacing: 5px;
  color: var(--cyan);
}

#loader p {
  color: var(--muted);
  font-size: 10px;
  letter-spacing: 3px;
}

@media(max-width: 900px) {
  .hero {
    padding: 80px 7%;
  }
  .feature-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  nav {
    gap: 15px;
  }
}

@media(max-width: 650px) {
  .navbar {
    padding: 15px 5%;
    flex-wrap: wrap;
    gap: 15px;
  }
  nav {
    order: 3;
    width: 100%;
    justify-content: space-between;
    gap: 8px;
  }
  nav a {
    font-size: 11px;
  }
  .nav-button {
    padding: 9px 12px;
    font-size: 11px;
  }
  .brand {
    font-size: 18px;
  }
  .hero {
    padding: 65px 7%;
    flex-direction: column;
    text-align: center;
  }
  .hero-content {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .hero-description {
    font-size: 13px;
  }
  .hero-note {
    margin-top: 30px;
  }
  .core-area {
    width: 280px;
    height: 300px;
    transform: scale(.85);
  }
  .section {
    padding: 75px 7%;
  }
  .feature-grid {
    grid-template-columns: 1fr;
  }
  .assistant-panel {
    padding: 22px 15px;
  }
  .text-controls {
    flex-direction: column;
  }
}
