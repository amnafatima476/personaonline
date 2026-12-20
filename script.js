const questions = [
 {cat:'ONLINE SELF-EXPRESSION',q:'When you share something online, what matters most to you?',opts:['Expressing what I genuinely think or feel','Sharing something that reflects how I want to be seen','Connecting with people who have similar interests','I rarely share personal things online'],dim:'expression',persona:true},
 {cat:'ONLINE SELF-EXPRESSION',q:'How different is the way you communicate online compared with face-to-face?',opts:['Very similar in both settings','I feel more confident online','I am more careful and reserved online','It depends on the platform and people'],dim:'anonymity',persona:true},
 {cat:'ONLINE SELF-EXPRESSION',q:'How often do you think about how others might judge your posts?',opts:['Rarely','Sometimes','Often','Almost every time'],dim:'validation',persona:true,reverse:true},
 {cat:'SOCIAL INFLUENCE',q:'You notice a trend becoming popular among your friends. What are you most likely to do?',opts:['Join only if it genuinely interests me','Explore it because everyone is talking about it','Feel pressure not to miss out','Avoid it because popularity does not matter to me'],dim:'influence',persona:true},
 {cat:'SOCIAL INFLUENCE',q:'A post you share receives fewer reactions than expected. What would you most likely do?',opts:['Think little of it and move on','Wonder why people did not respond','Consider deleting or editing it','Check whether I posted at a suitable time'],dim:'validation',persona:true},
 {cat:'SOCIAL INFLUENCE',q:'How often do other people’s posts affect how you feel about your own life?',opts:['Rarely','Sometimes','Often','Very often'],dim:'comparison',persona:true,reverse:true},
 {cat:'PRIVACY & DIGITAL FOOTPRINT',q:'A new app asks for access to your contacts and location. What do you do?',opts:['Check whether each permission is necessary','Allow them to get started quickly','Allow only what seems essential','Look for the privacy information first'],dim:'permissions',risk:true},
 {cat:'PRIVACY & DIGITAL FOOTPRINT',q:'How often do you review the privacy settings on your social media accounts?',opts:['Regularly','Occasionally','Only when something happens','I have never reviewed them'],dim:'privacy',risk:true},
 {cat:'PRIVACY & DIGITAL FOOTPRINT',q:'Someone you recently met online asks for personal details, such as your address or daily routine.',opts:['I would not share sensitive details','I would share a little if they seem trustworthy','I might share if we have talked for a while','I would probably answer openly'],dim:'oversharing',risk:true},
 {cat:'PRIVACY & DIGITAL FOOTPRINT',q:'Before posting a photo, do you consider what personal information it might reveal?',opts:['Usually','Sometimes','Rarely','I have not thought about it'],dim:'oversharing',risk:true},
 {cat:'MANIPULATION AWARENESS',q:'A message says your account will be closed in ten minutes unless you click a link. What do you do?',opts:['Avoid the link and verify through the official app or site','Click quickly because the warning sounds serious','Ask the sender if the message is genuine','Inspect the message and sender before deciding'],dim:'urgency',risk:true},
 {cat:'MANIPULATION AWARENESS',q:'An online store shows “Only 1 item left” and a countdown timer. How do you respond?',opts:['Pause and compare before buying','Feel pushed to buy immediately','Check whether the offer is genuine','Ignore the pressure if I do not need it'],dim:'fomo',risk:true},
 {cat:'MANIPULATION AWARENESS',q:'A friend’s account sends you an unexpected link with a request to log in.',opts:['Verify with my friend through another channel','Open it because I know the person','Check the link carefully first','Ignore it if the message seems unusual'],dim:'trust',risk:true},
 {cat:'COMMUNICATION & ANONYMITY',q:'Do you feel more comfortable expressing an unpopular opinion when your identity is hidden?',opts:['No, I communicate similarly either way','Yes, anonymity makes me more confident','Sometimes, depending on the topic','I avoid sharing controversial opinions'],dim:'anonymity',persona:true},
 {cat:'COMMUNICATION & ANONYMITY',q:'When a discussion becomes hostile online, what are you most likely to do?',opts:['Step away or disengage','Respond immediately to defend my view','Try to calm the conversation','Mute, block or report if necessary'],dim:'communication',persona:true}
];
const state={index:0,answers:[]};
const $=id=>document.getElementById(id);
function openAssessment() {
  state.index = 0;
  state.answers = [];

  $('results').classList.add('hidden');
  $('assessment').classList.remove('hidden');

  renderQuestion();
}
function closePanels(){$('assessment').classList.add('hidden');$('results').classList.add('hidden');document.body.style.overflow=''}
function renderQuestion(){const q=questions[state.index];$('progressText').textContent=`QUESTION ${String(state.index+1).padStart(2,'0')} OF ${questions.length}`;$('progressPercent').textContent=`${Math.round((state.index+1)/questions.length*100)}%`;$('progressFill').style.width=`${(state.index+1)/questions.length*100}%`;$('questionArea').innerHTML=`<div class="question-category">${q.cat}</div><h1 class="question-title">${q.q}</h1><p class="question-help">Choose the response that best reflects what you would usually do. There are no perfect answers.</p><div class="answer-list">${q.opts.map((o,i)=>`<button class="answer-option ${state.answers[state.index]===i?'selected':''}" data-answer="${i}"><span class="option-dot"></span>${o}</button>`).join('')}</div>`;document.querySelectorAll('.answer-option').forEach(b=>b.addEventListener('click',()=>{state.answers[state.index]=Number(b.dataset.answer);renderQuestion()}));$('backBtn').disabled=state.index===0;$('nextBtn').disabled=state.answers[state.index]===undefined;$('nextBtn').textContent=state.index===questions.length-1?'See my results →':'Continue →'}
function next(){if(state.answers[state.index]===undefined)return;if(state.index<questions.length-1){state.index++;renderQuestion()}else showResults()}
function back(){if(state.index>0){state.index--;renderQuestion()}}
// Question-specific scoring key.
// Higher scores indicate more constructive awareness-related responses.
const scoringKey = [
  [90, 65, 80, 45],  // Q1: Self-expression
  [75, 85, 50, 70],  // Q2: Online communication
  [90, 70, 40, 20],  // Q3: Concern about judgement
  [90, 65, 25, 80],  // Q4: Social influence
  [90, 60, 35, 50],  // Q5: Online validation
  [90, 70, 40, 20],  // Q6: Social comparison
  [90, 20, 80, 95],  // Q7: App permissions
  [95, 75, 45, 20],  // Q8: Privacy settings
  [95, 50, 30, 10],  // Q9: Sharing personal information
  [95, 65, 30, 20],  // Q10: Photo privacy
  [100, 0, 50, 80],  // Q11: Urgent messages
  [95, 15, 85, 90],  // Q12: FOMO and buying pressure
  [100, 10, 70, 90], // Q13: Unexpected links
  [75, 85, 65, 50],  // Q14: Anonymity
  [90, 35, 85, 95]   // Q15: Hostile communication
];

// Get the score for an individual question.
function scoreQuestion(questionIndex, answerIndex) {
  const scores = scoringKey[questionIndex];

  if (!scores || answerIndex < 0 || answerIndex >= scores.length) {
    return 0;
  }

  return scores[answerIndex];
}
// Calculate the assessment results.
function calculate() {
  const dims = {
    expression: [],
    anonymity: [],
    validation: [],
    influence: [],
    comparison: [],
    permissions: [],
    privacy: [],
    oversharing: [],
    urgency: [],
    fomo: [],
    trust: [],
    communication: []
  };

  questions.forEach((question, index) => {
    const answer = state.answers[index];

    if (answer === undefined) return;

    const score = scoreQuestion(index, answer);
    dims[question.dim].push(score);
  });

  // Calculate average score for selected dimensions.
  function average(keys) {
    const values = keys.flatMap(key => dims[key]);

    if (values.length === 0) return 0;

    return Math.round(
      values.reduce((total, value) => total + value, 0) / values.length
    );
  }

  return {
    persona: {
      expression: average(['expression']),
      social: average(['influence', 'validation', 'comparison']),
      communication: average(['anonymity', 'communication'])
    },

    risk: {
      privacy: average(['permissions', 'privacy', 'oversharing']),
      manipulation: average(['urgency', 'fomo', 'trust'])
    }
  };
}

function bar(label, value) {
  return `
    <div class="score-row">
      <div class="score-label">
        <span>${label}</span>
        <b>${value}/100</b>
      </div>
      <div class="score-track">
        <i style="width:${value}%"></i>
      </div>
    </div>
  `;
}

function showResults() {
  const s = calculate();
  const p = s.persona;
  const r = s.risk;

  const personaAvg = Math.round(
    (p.expression + p.social + p.communication) / 3
  );

  // Digital Persona Profile
  let profile;

  if (personaAvg >= 75) {
    profile = {
      title: 'Intentional Digital Communicator',
      description:
        'Your answers show a relatively strong pattern of thoughtful online expression and interaction. You appear comfortable making your own choices while considering how digital spaces influence communication. Your strength is intentional participation. Keep checking that online feedback does not become the main measure of your self-worth.'
    };
  } else if (personaAvg >= 50) {
    profile = {
      title: 'Context-Aware Digital Connector',
      description:
        'Your answers suggest that your online behaviour can change with the platform, audience and situation. You may balance self-expression with the desire to connect and fit in. Your strength is adaptability. Try to notice when trends, comparisons or reactions begin influencing your decisions.'
    };
  } else {
    profile = {
      title: 'Selective Digital Observer',
      description:
        'Your answers suggest a more reserved or selective pattern of online participation. You may prefer to observe, think carefully or limit what you share. This can support thoughtful communication, but remember that you can also participate confidently when a situation feels appropriate and safe.'
    };
  }

  $('personaTitle').textContent = profile.title;
  $('personaDesc').textContent = profile.description;

  $('personaBars').innerHTML =
    bar('Self-expression', p.expression) +
    bar('Social influence awareness', p.social) +
    bar('Communication flexibility', p.communication);

  // Digital Risk Profile
  const riskAvg = Math.round(
    (r.privacy + r.manipulation) / 2
  );

  $('riskTitle').textContent =
    riskAvg >= 75
      ? 'Stronger Awareness Habits'
      : riskAvg >= 50
      ? 'Developing Awareness'
      : 'More Awareness to Build';

  $('riskDesc').textContent =
    riskAvg >= 75
      ? 'Your answers indicate several cautious habits around privacy and suspicious online requests. Continue reviewing your decisions as platforms and threats change.'
      : riskAvg >= 50
      ? 'Your answers show a mix of protective and less cautious habits. A few consistent checks can strengthen your everyday online safety.'
      : 'Your answers highlight opportunities to build safer online habits. Start with privacy settings, careful link checking and pausing before sharing information.';

  $('riskBars').innerHTML =
    bar('Privacy awareness', r.privacy) +
    bar('Manipulation recognition', r.manipulation);

  // Personalised Recommendations
  const rec = [];

  if (r.privacy < 70) {
    rec.push(
      'Review app permissions and social media privacy settings. Share only information needed for a clear purpose.'
    );
  }

  if (r.manipulation < 70) {
    rec.push(
      'Pause when a message creates urgency, fear or excitement. Verify requests through a separate, trusted channel.'
    );
  }

  if (p.social < 70) {
    rec.push(
      'Notice when likes, trends or comparisons influence your mood or decisions. Decide what matters to you before reacting.'
    );
  }

  if (p.expression < 70) {
    rec.push(
      'Reflect on what you want your online presence to communicate and choose what feels authentic and appropriate.'
    );
  }

  rec.push(
    'Use unique passwords and multi-factor authentication on important accounts.'
  );

  $('recommendationList').innerHTML =
    rec.map(item => `<li>${item}</li>`).join('');

  // Display results
  $('assessment').classList.add('hidden');
  $('results').classList.remove('hidden');
  $('results').scrollTop = 0;
}

// Navigation and button event listeners
['navStart', 'heroStart', 'bottomStart'].forEach(id => {
  $(id).addEventListener('click', openAssessment);
});

$('closeAssessment').addEventListener('click', closePanels);
$('closeResults').addEventListener('click', closePanels);
$('nextBtn').addEventListener('click', next);
$('backBtn').addEventListener('click', back);
$('restartBtn').addEventListener('click', openAssessment);

$('printBtn').addEventListener('click', () => {
  window.print();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closePanels();
  }
});
