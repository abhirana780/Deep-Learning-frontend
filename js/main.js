const API_URL = location.hostname === "localhost" || location.hostname === "127.0.0.1" 
  ? "" 
  : "https://deep-learning-backend-ibbq.onrender.com"; // Deployed Render backend link
const emojis = {
  laptop: '💻', shirt: '👕', pizza: '🍕', phone: '📱', 
  sneaker: '👟', cat: '🐱', dog: '🐶', circle: '🟢', square: '🟦', triangle: '🔺'
};

const appState = {
  level: 1,
  init() {
    this.fetchExplanations();
    this.setupCNN();
    this.setupRNN();
    this.updateUI();
  },
  
  async fetchExplanations() {
    try {
      const res = await fetch(`${API_URL}/explain?topic=all`);
      const data = await res.json();
      if (data.success) {
        const dl = data.explanations.deep_learning;
        
        // Update foundations section
        const analogyEl = document.getElementById('dl-analogy');
        if (analogyEl) {
          analogyEl.innerHTML = `<strong>Analogy:</strong> ${dl.analogy}`;
        }
        
        const stepsContainer = document.getElementById('dl-how');
        if (stepsContainer) {
          stepsContainer.innerHTML = '';
          dl.how_it_works.forEach((step, idx) => {
            const num = idx + 1;
            const text = step.replace(/^Step \d+:\s*/i, ''); // remove "Step N:" prefix
            const item = document.createElement('div');
            item.className = 'step-item';
            item.innerHTML = `
              <div class="step-num">${num}</div>
              <div class="step-text">${text}</div>`;
            stepsContainer.appendChild(item);
            // Staggered fade-in animation
            setTimeout(() => item.classList.add('visible'), 300 + idx * 700);
          });
        }
      }
    } catch (err) {
      console.error(err);
    }
  },

  setupCNN() {
    const cards = document.querySelectorAll('.img-card');
    cards.forEach(card => {
      card.addEventListener('click', async () => {
        cards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        const imgKey = card.getAttribute('data-img');
        this.runCNNPrediction(imgKey);
      });
    });
  },

  async runCNNPrediction(imgKey) {
    this.showToast(`🔍 Analyzing ${imgKey} — watch the AI think!`);
    
    const businessInsights = {
      laptop:  "In manufacturing, CNNs detect if a laptop is missing keys or has screen scratches with 99% accuracy — replacing manual QC teams.",
      shirt:   "Retailers use this to identify counterfeit clothing by analyzing fabric weave patterns, reducing supply chain fraud by 80%.",
      pizza:   "Quick-service restaurants use CNNs to ensure every pizza has the correct amount of toppings before it leaves the kitchen.",
      phone:   "Recycling plants use this to sort electronics by model and battery type automatically, reducing hazardous waste costs.",
      sneaker: "Logistics companies use CNNs to verify brand authenticity and detect returns fraud before shipping to customers.",
      cat:     "Security systems use this to distinguish between a pet and a human intruder, reducing false alarm costs by 70%."
    };

    const stageData = [
      {
        title: "Data Capture — Raw Pixel",
        body: `The AI receives the image as a grid of numbers. For a 224×224 image, that's 150,000 values from 0–255 representing brightness it must process at once.`,
        analogy: "Business analogy: This is like receiving a 10,000-row spreadsheet — raw data, no meaning yet. The AI's job begins now.",
        color: "var(--text-dim)",
        borderColor: "var(--text-dim)",
        getVisual: (img) => `
          <div class="vis-grid pixel-grid">
            <div style="background: rgba(148,163,184,0.1)"></div>
            <div style="background: rgba(148,163,184,0.3)"></div>
            <div style="background: rgba(148,163,184,0.1)"></div>
            <div style="background: rgba(148,163,184,0.2)"></div>
            <div style="display: flex; align-items: center; justify-content: center; font-size: 32px; opacity: 0.8; background: rgba(148,163,184,0.3)">${emojis[img] || '❓'}</div>
            <div style="background: rgba(148,163,184,0.4)"></div>
            <div style="background: rgba(148,163,184,0.1)"></div>
            <div style="background: rgba(148,163,184,0.2)"></div>
            <div style="background: rgba(148,163,184,0.1)"></div>
          </div>
        `
      },
      {
        title: "Edge Scan — Boundaries",
        body: `Convolutional filters slide across the image looking for sharp transitions between light and dark. These transitions = edges.`,
        analogy: "Business analogy: Like highlighting all headers and row borders in your spreadsheet — the AI understands the structure.",
        color: "var(--cyan)",
        borderColor: "var(--cyan)",
        getVisual: (img) => `
          <div class="vis-grid edge-grid">
            <div style="border-right: 2px solid var(--cyan)"></div>
            <div></div>
            <div></div>
            <div style="border-bottom: 2px solid var(--cyan)"></div>
            <div style="border: 2px solid var(--cyan); display: flex; align-items: center; justify-content: center; font-size: 32px;">${emojis[img] || '❓'}</div>
            <div style="border-left: 2px solid var(--cyan)"></div>
            <div></div>
            <div style="border-top: 2px solid var(--cyan)"></div>
            <div></div>
          </div>
        `
      },
      {
        title: "Feature Map — Shapes",
        body: `Layer 2 combines detected edges into geometric shapes — curves, corners, rectangles. The AI begins to 'see' meaningful patterns.`,
        analogy: "Business analogy: Like identifying that your spreadsheet has 'Revenue', 'Cost', and 'Profit' columns — structure becomes meaning.",
        color: "var(--violet)",
        borderColor: "var(--violet)",
        getVisual: (img) => `
          <div class="vis-shapes">
            <div class="v-circle"></div>
            <div class="v-square"></div>
            <div class="v-triangle"></div>
            <div style="position: absolute; top: 12px; left: 16px; font-size: 36px;">${emojis[img] || '❓'}</div>
          </div>
        `
      },
      {
        title: "Object Core — Feature Fusion",
        body: `A fully-connected layer combines shapes into objects: a keyboard, a screen. This is high-level reasoning — the AI recognizes the OBJECT.`,
        analogy: "Business analogy: Like recognizing 'this spreadsheet is a P&L Statement' from its pattern of numbers — intuitive classification.",
        color: "var(--emerald)",
        borderColor: "var(--emerald)",
        getVisual: (img) => `
          <div class="vis-object">
            <div class="v-emoji">${emojis[img] || '❓'}</div>
            <div class="v-nodes">
              <span></span><span></span><span></span><span></span>
            </div>
          </div>
        `
      },
      {
        title: "Logic Block — Final Decision",
        body: `The output layer applies a SoftMax function, producing a probability distribution. The highest probability wins — the final prediction!`,
        analogy: "Business analogy: Like a board vote — each department (feature) cast its vote, and the majority decision is the final answer.",
        color: "var(--amber)",
        borderColor: "var(--amber)",
        getVisual: () => `
          <div class="vis-bars">
            <div class="v-bar" style="height: 20%"></div>
            <div class="v-bar" style="height: 35%"></div>
            <div class="v-bar highlight" style="height: 85%"></div>
            <div class="v-bar" style="height: 10%"></div>
            <div class="v-bar" style="height: 45%"></div>
          </div>
        `
      }
    ];

    const STAGE_DURATION = 1500; // ms between dropping down next stage
    const stages  = document.querySelectorAll('.stage-box');
    const arrows  = document.querySelectorAll('.pipeline-arrow');
    const panelList = document.getElementById('stage-details-list');

    // Reset
    stages.forEach(s => s.classList.remove('lit','active-stage'));
    arrows.forEach(a => a.classList.remove('lit'));
    document.getElementById('cnn-result').classList.remove('visible');
    document.getElementById('cnn-strategy-card').style.display = 'none';
    if (panelList) panelList.innerHTML = '';

    // Fetch result from API in background
    let apiData = null;
    try {
      const res = await fetch(`${API_URL}/image_predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: imgKey })
      });
      apiData = await res.json();
    } catch (e) { /* will show error at end */ }

    // Animate each stage sequentially — waterfall dropdown
    for (let i = 0; i < stages.length; i++) {
      // First stage: small initial pause; subsequent stages: full duration
      await new Promise(r => setTimeout(r, i === 0 ? 500 : STAGE_DURATION));

      // Light up all previous stages as 'done'
      for (let j = 0; j < i; j++) {
        stages[j].classList.add('lit');
        stages[j].classList.remove('active-stage');
      }
      // Current stage gets the active glow + pulse ring
      stages[i].classList.add('lit', 'active-stage');
      if (i < arrows.length) arrows[i].classList.add('lit');

      // Update UI by appending a new waterfall card
      const sd = stageData[i];
      const card = document.createElement('div');
      card.className = 'stage-detail-panel visible'; // Reusing panel CSS for each drop
      card.style.borderLeftColor = sd.borderColor;
      card.style.marginTop = '0';
      
      card.innerHTML = `
        <div class="sdp-header">
          <span class="sdp-step-badge" style="background: ${sd.color}; color: white; border: none;">Step ${i + 1} of 5</span>
          <span class="sdp-title">${sd.title}</span>
        </div>
        <div class="sdp-content-row">
          <div class="sdp-text-col">
            <p class="sdp-body">${sd.body}</p>
          </div>
          <div class="sdp-visual-box">
            ${sd.getVisual(imgKey)}
          </div>
        </div>
        <div class="sdp-analogy">
          <i class="fa-solid fa-lightbulb" style="color: ${sd.color}"></i>
          <span>${sd.analogy}</span>
        </div>
      `;
      
      if (panelList) panelList.appendChild(card);
      
      // Scroll the new card so the user can follow along
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Brief pause before showing result
    await new Promise(r => setTimeout(r, 900));
    stages[stages.length - 1].classList.remove('active-stage');

    // Show final result
    if (apiData && apiData.success) {
      document.getElementById('cnn-result').classList.add('visible');
      document.getElementById('res-emoji').innerText = emojis[imgKey] || '❓';
      document.getElementById('res-label').innerText = apiData.label;
      document.getElementById('res-desc').innerText  = apiData.description;
      document.getElementById('res-conf-txt').innerText = `${apiData.confidence}%`;
      const bar = document.getElementById('res-conf-bar');
      bar.style.width = '0%';
      setTimeout(() => { bar.style.width = `${apiData.confidence}%`; }, 80);

      const stratCard = document.getElementById('cnn-strategy-card');
      stratCard.style.display = 'block';
      document.getElementById('cnn-business-insight').innerText =
        businessInsights[imgKey] || "Enables automated decision making at scale.";
    } else {
      this.showToast("Error connecting to AI API");
    }
  },

  setupRNN() {
    const sentCards = document.querySelectorAll('.sentence-card');
    sentCards.forEach(card => {
      card.addEventListener('click', async () => {
        sentCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        const sentence = card.getAttribute('data-sent');
        this.runRNNPrediction(sentence);
      });
    });
  },

  async runRNNPrediction(sentence) {
    this.showToast("Recalling memory context...");
    document.getElementById('rnn-result').classList.remove('visible');
    const memContainer = document.getElementById('rnn-memory');
    memContainer.innerHTML = '<div class="spinner"></div>';
    
    try {
      const res = await fetch(`${API_URL}/next_word`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ sentence })
      });
      const data = await res.json();
      if (data.success) {
        memContainer.innerHTML = '';
        const memories = data.memory_chain || [];
        
        // Populate memory chain
        for (let i = 0; i < memories.length; i++) {
          await new Promise(r => setTimeout(r, 300));
          const mem = memories[i];
          const div = document.createElement('div');
          div.className = 'memory-word';
          const isHigh = mem.influence === 'high';
          const bClass = isHigh ? 'high' : 'medium';
          div.innerHTML = `
            <div class="mem-bubble ${bClass}">${mem.word}</div>
            <div class="mem-weight">wt: ${mem.memory_weight}</div>
          `;
          memContainer.appendChild(div);
          
          if (i < memories.length - 1) {
            const arr = document.createElement('div');
            arr.className = `mem-arrow ${isHigh ? 'high' : ''}`;
            arr.innerHTML = `<i class="fa-solid fa-arrow-right"></i>`;
            memContainer.appendChild(arr);
          }
        }
        
        await new Promise(r => setTimeout(r, 500));
        
        // Show predicted word
        document.getElementById('rnn-result').classList.add('visible');
        document.getElementById('rnn-main-word').innerText = data.predicted_word;
        document.getElementById('rnn-expl').innerText = data.explanation;
        
        const altContainer = document.getElementById('rnn-alt-words');
        altContainer.innerHTML = '';
        data.all_predictions.forEach(w => {
          if(w !== data.predicted_word) {
            altContainer.innerHTML += `<div class="alt-word">${w}</div>`;
          }
        });
      }
    } catch (err) {
      this.showToast("Error connecting to AI API");
    }
  },

  nextLevel() {
    if (this.level < 4) {
      this.level++;
      this.updateUI();
    }
  },
  
  prevLevel() {
    if (this.level > 1) {
      this.level--;
      this.updateUI();
    }
  },

  updateUI() {
    document.querySelectorAll('.level-section').forEach(s => s.classList.remove('active'));
    document.getElementById(`level-${this.level}`).classList.add('active');
    
    document.querySelectorAll('.level-dot').forEach((dot, idx) => {
      dot.classList.remove('active', 'completed');
      if (idx + 1 < this.level) dot.classList.add('completed');
      if (idx + 1 === this.level) dot.classList.add('active');
    });

    const percent = ((this.level - 1) / 3) * 100;
    document.getElementById('progress-bar').style.width = `${percent}%`;
    document.getElementById('progress-percent').innerText = `${Math.round(percent)}%`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  async loadExplanation(topic, element) {
    document.querySelectorAll('.module-card').forEach(c => c.classList.remove('active-module'));
    if (element) element.classList.add('active-module');

    try {
      const resp = await fetch(`http://localhost:5000/explain?topic=${topic}`);
      const data = await resp.json();
      
      if (data.success) {
        document.getElementById('module-empty-state').style.display = 'none';
        document.getElementById('module-content').style.display = 'block';
        
        const exp = data.explanation;
        
        document.getElementById('mod-simple-name').innerText = exp.simple_name;
        document.getElementById('mod-title').innerText = exp.title;
        document.getElementById('mod-analogy').innerText = exp.analogy;
        
        const stepsContainer = document.getElementById('mod-steps');
        stepsContainer.innerHTML = '';
        exp.how_it_works.forEach(step => {
          stepsContainer.innerHTML += `<li class="mod-step-item">${step}</li>`;
        });
        
        const usesContainer = document.getElementById('mod-uses');
        usesContainer.innerHTML = '';
        exp.business_uses.forEach(use => {
          usesContainer.innerHTML += `
            <div class="mod-use-item">
              <i class="fa-solid fa-check"></i>
              ${use}
            </div>`;
        });
      }
    } catch(err) {
      this.showToast("Failed to load explanation.");
    }
  },

  showToast(msg) {
    const t = document.getElementById('toast');
    t.innerText = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  appState.init();
});
