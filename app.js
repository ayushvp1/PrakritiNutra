// ===================================
// PrakritiNutra™ Application Logic
// ===================================

// === APPLICATION STATE ===
const state = {
  currentView: 'home',
  currentQuestion: 0,
  answers: [],
  doshaScores: { vata: 0, pitta: 0, kapha: 0 },
  primaryDosha: null,
  secondaryDosha: null
};

// === QUESTION BANK ===
const questions = [
  {
    id: 1,
    category: 'Physical Constitution',
    question: 'How would you describe your body frame?',
    answers: [
      { text: 'Thin, light build with prominent bones', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Medium build with good muscle tone', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Large, sturdy frame with strong bones', vata: 0, pitta: 0, kapha: 3 }
    ]
  },
  {
    id: 2,
    category: 'Physical Constitution',
    question: 'What is your skin type typically like?',
    answers: [
      { text: 'Dry, rough, thin with visible veins', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Warm, oily, prone to redness or acne', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Thick, smooth, cool, and well-moisturized', vata: 0, pitta: 0, kapha: 3 }
    ]
  },
  {
    id: 3,
    category: 'Physical Constitution',
    question: 'How is your natural body weight?',
    answers: [
      { text: 'Underweight, difficult to gain weight', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Moderate, relatively easy to maintain', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Overweight, difficult to lose weight', vata: 0, pitta: 0, kapha: 3 }
    ]
  },
  {
    id: 4,
    category: 'Digestion & Metabolism',
    question: 'How is your appetite throughout the day?',
    answers: [
      { text: 'Variable and irregular, often forget to eat', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Strong and regular, get irritable when hungry', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Steady but can skip meals without discomfort', vata: 0, pitta: 0, kapha: 3 }
    ]
  },
  {
    id: 5,
    category: 'Digestion & Metabolism',
    question: 'How is your digestion?',
    answers: [
      { text: 'Irregular, prone to gas and bloating', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Quick and strong, prone to acidity or heartburn', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Slow and steady, sometimes feel heavy after eating', vata: 0, pitta: 0, kapha: 3 }
    ]
  },
  {
    id: 6,
    category: 'Energy & Activity',
    question: 'What is your energy level like?',
    answers: [
      { text: 'Fluctuating, bursts of energy followed by fatigue', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Intense and consistent, can push through tasks', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Steady and enduring, slow to start but sustained', vata: 0, pitta: 0, kapha: 3 }
    ]
  },
  {
    id: 7,
    category: 'Energy & Activity',
    question: 'How do you prefer to exercise?',
    answers: [
      { text: 'Light, flexible activities like yoga or dance', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Intense, competitive sports or workouts', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Steady, moderate activities like walking or swimming', vata: 0, pitta: 0, kapha: 3 }
    ]
  },
  {
    id: 8,
    category: 'Mental & Emotional',
    question: 'How do you handle stress?',
    answers: [
      { text: 'Become anxious, worried, or overwhelmed', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Get angry, impatient, or irritable', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Withdraw, become lethargic or sad', vata: 0, pitta: 0, kapha: 3 }
    ]
  },
  {
    id: 9,
    category: 'Mental & Emotional',
    question: 'How would you describe your mind?',
    answers: [
      { text: 'Quick, creative, but restless and forgetful', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Sharp, focused, analytical, and ambitious', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Calm, steady, methodical, and slow to change', vata: 0, pitta: 0, kapha: 3 }
    ]
  },
  {
    id: 10,
    category: 'Mental & Emotional',
    question: 'How is your memory?',
    answers: [
      { text: 'Quick to learn but also quick to forget', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Sharp and precise, good retention', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Slow to learn but excellent long-term memory', vata: 0, pitta: 0, kapha: 3 }
    ]
  },
  {
    id: 11,
    category: 'Lifestyle Patterns',
    question: 'How is your sleep?',
    answers: [
      { text: 'Light, interrupted, difficulty falling asleep', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Sound but short, wake up easily', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Deep, long, difficult to wake up', vata: 0, pitta: 0, kapha: 3 }
    ]
  },
  {
    id: 12,
    category: 'Lifestyle Patterns',
    question: 'How do you feel about routine?',
    answers: [
      { text: 'Dislike routine, prefer variety and spontaneity', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Like structure but adapt when necessary', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Thrive on routine and dislike change', vata: 0, pitta: 0, kapha: 3 }
    ]
  },
  {
    id: 13,
    category: 'Physical Characteristics',
    question: 'What is your hair type?',
    answers: [
      { text: 'Dry, thin, brittle, or frizzy', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Fine, oily, prone to early graying or thinning', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Thick, lustrous, oily, and strong', vata: 0, pitta: 0, kapha: 3 }
    ]
  },
  {
    id: 14,
    category: 'Physical Characteristics',
    question: 'How do you react to weather?',
    answers: [
      { text: 'Dislike cold and wind, prefer warmth', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Dislike heat, prefer cool environments', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Dislike cold and damp, prefer dry warmth', vata: 0, pitta: 0, kapha: 3 }
    ]
  },
  {
    id: 15,
    category: 'Social Behavior',
    question: 'How do you interact socially?',
    answers: [
      { text: 'Enthusiastic but tire easily from socializing', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Outgoing, assertive, enjoy leading conversations', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Calm, supportive, prefer listening to talking', vata: 0, pitta: 0, kapha: 3 }
    ]
  }
];

// === PRODUCT CATALOG ===
const products = [
  {
    id: 1,
    name: 'Golden Morning Malt',
    category: 'Breakfast Malt',
    image: 'assets/breakfast_malt_1768643140882.png',
    doshaType: 'vata',
    benefits: [
      'Grounding and nourishing for light body types',
      'Balances irregular digestion',
      'Promotes steady energy throughout the day'
    ],
    macros: { protein: 20, carbs: 60, fats: 20 },
    price: 75
  },
  {
    id: 2,
    name: 'Energize Malt Blend',
    category: 'Breakfast Malt',
    image: 'assets/breakfast_malt_1768643140882.png',
    doshaType: 'pitta',
    benefits: [
      'Cooling and moderating for intense metabolism',
      'Supports digestive fire without overheating',
      'Provides sustained mental clarity'
    ],
    macros: { protein: 25, carbs: 55, fats: 20 },
    price: 75
  },
  {
    id: 3,
    name: 'Vitality Malt Mix',
    category: 'Breakfast Malt',
    image: 'assets/breakfast_malt_1768643140882.png',
    doshaType: 'kapha',
    benefits: [
      'Energizing and light for heavy body types',
      'Stimulates metabolism and digestion',
      'Promotes activity and mental alertness'
    ],
    macros: { protein: 30, carbs: 45, fats: 25 },
    price: 75
  },
  {
    id: 4,
    name: 'Air Element Protein',
    category: 'Protein Blend',
    image: 'assets/protein_blend_1768643157880.png',
    doshaType: 'vata',
    benefits: [
      'Easily digestible pulse proteins',
      'Grounding adaptogenic herbs',
      'Supports muscle building and stability'
    ],
    macros: { protein: 70, carbs: 15, fats: 15 },
    price: 95
  },
  {
    id: 5,
    name: 'Fire Balance Protein',
    category: 'Protein Blend',
    image: 'assets/protein_blend_1768643157880.png',
    doshaType: 'pitta',
    benefits: [
      'Cooling and anti-inflammatory botanicals',
      'Supports lean muscle maintenance',
      'Balances intense physical activity'
    ],
    macros: { protein: 65, carbs: 20, fats: 15 },
    price: 95
  },
  {
    id: 6,
    name: 'Earth Element Protein',
    category: 'Protein Blend',
    image: 'assets/protein_blend_1768643157880.png',
    doshaType: 'kapha',
    benefits: [
      'Lightweight, high-protein formula',
      'Metabolism-boosting spices',
      'Reduces heaviness and promotes energy'
    ],
    macros: { protein: 75, carbs: 10, fats: 15 },
    price: 95
  },
  {
    id: 7,
    name: 'Vata Gut Harmony',
    category: 'Synbiotic Drink',
    image: 'assets/gut_drink_1768643174975.png',
    doshaType: 'vata',
    benefits: [
      'Reduces gas and bloating',
      'Promotes regular digestion',
      'Contains warming digestive spices'
    ],
    macros: { protein: 5, carbs: 20, fats: 5 },
    price: 85
  },
  {
    id: 8,
    name: 'Pitta Gut Calm',
    category: 'Synbiotic Drink',
    image: 'assets/gut_drink_1768643174975.png',
    doshaType: 'pitta',
    benefits: [
      'Soothes acidity and inflammation',
      'Cooling probiotic strains',
      'Supports balanced gut microbiome'
    ],
    macros: { protein: 5, carbs: 18, fats: 5 },
    price: 85
  },
  {
    id: 9,
    name: 'Kapha Gut Energize',
    category: 'Synbiotic Drink',
    image: 'assets/gut_drink_1768643174975.png',
    doshaType: 'kapha',
    benefits: [
      'Activates sluggish digestion',
      'Reduces mucus and congestion',
      'Energizing fermented botanicals'
    ],
    macros: { protein: 5, carbs: 15, fats: 5 },
    price: 85
  },
  {
    id: 10,
    name: 'Vata Energy Bar',
    category: 'Nutrition Bar',
    image: 'assets/nutrition_bar_1768643194355.png',
    doshaType: 'vata',
    benefits: [
      'Grounding nuts and dates',
      'Sustained energy release',
      'Warming spices like cinnamon'
    ],
    macros: { protein: 15, carbs: 60, fats: 25 },
    price: 50
  },
  {
    id: 11,
    name: 'Pitta Power Bar',
    category: 'Nutrition Bar',
    image: 'assets/nutrition_bar_1768643194355.png',
    doshaType: 'pitta',
    benefits: [
      'Cooling coconut and mint',
      'Balanced macros for performance',
      'Anti-inflammatory seeds'
    ],
    macros: { protein: 18, carbs: 55, fats: 27 },
    price: 50
  },
  {
    id: 12,
    name: 'Kapha Vitality Bar',
    category: 'Nutrition Bar',
    image: 'assets/nutrition_bar_1768643194355.png',
    doshaType: 'kapha',
    benefits: [
      'Light, energizing ingredients',
      'Metabolism-boosting ginger',
      'Lower glycemic index'
    ],
    macros: { protein: 20, carbs: 45, fats: 35 },
    price: 50
  },
  {
    id: 13,
    name: 'Vata Rejuvenation Paste',
    category: 'Therapeutic Paste',
    image: 'assets/therapeutic_paste_1768643214565.png',
    doshaType: 'vata',
    benefits: [
      'Deeply nourishing Ayurvedic herbs',
      'Supports nervous system health',
      'Promotes restful sleep'
    ],
    macros: { protein: 5, carbs: 40, fats: 10 },
    price: 120
  },
  {
    id: 14,
    name: 'Pitta Cooling Paste',
    category: 'Therapeutic Paste',
    image: 'assets/therapeutic_paste_1768643214565.png',
    doshaType: 'pitta',
    benefits: [
      'Cooling amla and herbs',
      'Supports liver and blood health',
      'Anti-inflammatory botanicals'
    ],
    macros: { protein: 5, carbs: 38, fats: 8 },
    price: 120
  },
  {
    id: 15,
    name: 'Kapha Revitalizing Paste',
    category: 'Therapeutic Paste',
    image: 'assets/therapeutic_paste_1768643214565.png',
    doshaType: 'kapha',
    benefits: [
      'Energizing and detoxifying',
      'Supports respiratory health',
      'Metabolism-boosting formulation'
    ],
    macros: { protein: 6, carbs: 35, fats: 12 },
    price: 120
  }
];

// === DOSHA CHARACTERISTICS ===
const doshaCharacteristics = {
  vata: {
    name: 'Vata',
    element: 'Air & Space',
    qualities: 'Light, Dry, Cold, Mobile, Subtle',
    physical: 'Thin build, variable appetite, dry skin, active mind',
    mental: 'Creative, enthusiastic, quick-thinking, adaptable',
    dietary: 'Warm, moist, grounding foods; regular meal times; cooked vegetables and grains',
    lifestyle: 'Routine and stability; warm environments; calming practices like yoga'
  },
  pitta: {
    name: 'Pitta',
    element: 'Fire & Water',
    qualities: 'Hot, Sharp, Intense, Light, Fluid',
    physical: 'Medium build, strong appetite, warm skin, good muscle tone',
    mental: 'Intelligent, focused, ambitious, competitive',
    dietary: 'Cooling, moderate foods; avoid excessive spice; fresh fruits and vegetables',
    lifestyle: 'Avoid overheating; moderate exercise; relaxation and leisure time'
  },
  kapha: {
    name: 'Kapha',
    element: 'Earth & Water',
    qualities: 'Heavy, Slow, Cool, Oily, Stable',
    physical: 'Large build, steady appetite, smooth skin, strong endurance',
    mental: 'Calm, patient, nurturing, methodical',
    dietary: 'Light, warm, stimulating foods; reduce dairy and heavy foods; spices and greens',
    lifestyle: 'Regular vigorous exercise; variety and stimulation; stay active'
  }
};

// === VIEW MANAGEMENT ===
function showView(viewId) {
  // Hide all views
  document.querySelectorAll('.view').forEach(view => {
    view.classList.remove('active');
  });
  
  // Show target view
  const targetView = document.getElementById(viewId);
  if (targetView) {
    targetView.classList.add('active');
    state.currentView = viewId;
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// === QUIZ FUNCTIONALITY ===
function startAssessment() {
  state.currentQuestion = 0;
  state.answers = [];
  state.doshaScores = { vata: 0, pitta: 0, kapha: 0 };
  
  showView('assessment');
  renderQuestion();
}

function renderQuestion() {
  const question = questions[state.currentQuestion];
  const progress = ((state.currentQuestion) / questions.length) * 100;
  
  // Update progress bar
  document.getElementById('progressFill').style.width = `${progress}%`;
  document.getElementById('questionNumber').textContent = `Question ${state.currentQuestion + 1} of ${questions.length}`;
  
  // Render question
  const questionHtml = `
    <div class="question-card animate-slide-up">
      <span class="question-category">${question.category}</span>
      <h3 class="question-text">${question.question}</h3>
      <div class="answers-grid">
        ${question.answers.map((answer, index) => `
          <div class="answer-option" onclick="selectAnswer(${index})">
            <input type="radio" name="answer" id="answer${index}" value="${index}">
            <label for="answer${index}">${answer.text}</label>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  
  document.getElementById('questionContainer').innerHTML = questionHtml;
  
  // Update navigation buttons
  document.getElementById('prevBtn').style.display = state.currentQuestion === 0 ? 'none' : 'inline-flex';
}

function selectAnswer(answerIndex) {
  const question = questions[state.currentQuestion];
  state.answers[state.currentQuestion] = answerIndex;
  
  // Visual feedback
  document.querySelectorAll('.answer-option').forEach((option, index) => {
    if (index === answerIndex) {
      option.style.borderColor = 'var(--brand-primary)';
      option.style.background = 'var(--bg-tertiary)';
    }
  });
  
  // Auto-advance after short delay
  setTimeout(() => {
    nextQuestion();
  }, 300);
}

function nextQuestion() {
  if (state.currentQuestion < questions.length - 1) {
    state.currentQuestion++;
    renderQuestion();
  } else {
    calculateResults();
  }
}

function previousQuestion() {
  if (state.currentQuestion > 0) {
    state.currentQuestion--;
    renderQuestion();
  }
}

function calculateResults() {
  // Calculate dosha scores
  state.answers.forEach((answerIndex, questionIndex) => {
    const answer = questions[questionIndex].answers[answerIndex];
    state.doshaScores.vata += answer.vata;
    state.doshaScores.pitta += answer.pitta;
    state.doshaScores.kapha += answer.kapha;
  });
  
  // Find primary and secondary doshas
  const totalScore = state.doshaScores.vata + state.doshaScores.pitta + state.doshaScores.kapha;
  const doshaPercentages = {
    vata: Math.round((state.doshaScores.vata / totalScore) * 100),
    pitta: Math.round((state.doshaScores.pitta / totalScore) * 100),
    kapha: Math.round((state.doshaScores.kapha / totalScore) * 100)
  };
  
  // Sort doshas by score
  const sortedDoshas = Object.entries(state.doshaScores)
    .sort((a, b) => b[1] - a[1]);
  
  state.primaryDosha = sortedDoshas[0][0];
  
  // Check for dual-dosha (if difference less than 10%)
  if (doshaPercentages[sortedDoshas[0][0]] - doshaPercentages[sortedDoshas[1][0]] < 10) {
    state.secondaryDosha = sortedDoshas[1][0];
  }
  
  // Store percentages
  state.doshaPercentages = doshaPercentages;
  
  // Show results
  showResults();
}

function showResults() {
  const dosha = state.primaryDosha;
  const characteristics = doshaCharacteristics[dosha];
  
  // Update dosha hero
  const doshaHero = document.getElementById('doshaHero');
  doshaHero.className = `dosha-hero ${dosha}`;
  doshaHero.innerHTML = `
    <h1>Your Prakriti: ${characteristics.name}</h1>
    <p class="hero-subtitle">${characteristics.element}</p>
  `;
  
  // Update dosha scores visualization
  document.getElementById('doshaScores').innerHTML = `
    <div class="dosha-score vata">
      <span class="dosha-percentage">${state.doshaPercentages.vata}%</span>
      <span class="dosha-label">Vata</span>
    </div>
    <div class="dosha-score pitta">
      <span class="dosha-percentage">${state.doshaPercentages.pitta}%</span>
      <span class="dosha-label">Pitta</span>
    </div>
    <div class="dosha-score kapha">
      <span class="dosha-percentage">${state.doshaPercentages.kapha}%</span>
      <span class="dosha-label">Kapha</span>
    </div>
  `;
  
  // Update characteristics
  document.getElementById('doshaCharacteristics').innerHTML = `
    <div class="card">
      <h3>Physical Characteristics</h3>
      <p>${characteristics.physical}</p>
    </div>
    <div class="card">
      <h3>Mental Qualities</h3>
      <p>${characteristics.mental}</p>
    </div>
    <div class="card">
      <h3>Dietary Guidelines</h3>
      <p>${characteristics.dietary}</p>
    </div>
    <div class="card">
      <h3>Lifestyle Recommendations</h3>
      <p>${characteristics.lifestyle}</p>
    </div>
  `;
  
  showView('results');
}

function viewProducts() {
  renderProducts(state.primaryDosha);
  showView('products');
}

function renderProducts(filterDosha = null) {
  const filteredProducts = filterDosha 
    ? products.filter(p => p.doshaType === filterDosha)
    : products;
  
  const productsHtml = filteredProducts.map(product => `
    <div class="card product-card">
      <div style="position: relative;">
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <span class="product-badge ${product.doshaType}">${product.doshaType.toUpperCase()}</span>
      </div>
      <h3 class="product-title">${product.name}</h3>
      <p class="product-category">${product.category}</p>
      <ul class="product-benefits">
        ${product.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
      </ul>
      <div class="macros-chart">
        <div class="macro-bar protein" style="flex: ${product.macros.protein}" title="Protein ${product.macros.protein}%"></div>
        <div class="macro-bar carbs" style="flex: ${product.macros.carbs}" title="Carbs ${product.macros.carbs}%"></div>
        <div class="macro-bar fats" style="flex: ${product.macros.fats}" title="Fats ${product.macros.fats}%"></div>
      </div>
      <div class="product-price">₹${product.price}</div>
    </div>
  `).join('');
  
  document.getElementById('productsGrid').innerHTML = productsHtml;
}

// === INITIALIZATION ===
document.addEventListener('DOMContentLoaded', () => {
  showView('home');
  
  // Render all products on products page
  renderProducts();
});
