// Shark Persona — Balanced Assessment Questions (12 items)
// Every shark receives balanced primary & secondary weights across the 12 prompts
// so no species is mathematically over-favored or unreachable.

const QUESTIONS = [
  {
    id: 1,
    tag: "Teamwork",
    prompt: "A group project just got assigned. What's your first move?",
    options: [
      { text: "Map out everyone's strengths and define clear roles before starting.", scores: { hammerhead: 3, thresher: 2 } },
      { text: "Claim the hardest task right away and set the pace for the team.", scores: { great_white: 3, mako: 2 } },
      { text: "Check in with everyone and make sure the group feels connected.", scores: { reef: 3, whale: 2 } },
      { text: "Observe how the dynamic settles before stepping into what's needed.", scores: { nurse: 3, tiger: 1 } }
    ]
  },
  {
    id: 2,
    tag: "Lifestyle",
    prompt: "Your ideal weekend usually involves...",
    options: [
      { text: "Exploring a place, trail, or idea you've never experienced before.", scores: { tiger: 3, mako: 1 } },
      { text: "An unhurried day at your own pace with zero rigid schedule.", scores: { nurse: 3, whale: 2 } },
      { text: "Bringing close friends together for good food and conversation.", scores: { reef: 3, whale: 2 } },
      { text: "Refining a personal craft or project until every detail feels right.", scores: { thresher: 3, hammerhead: 1 } }
    ]
  },
  {
    id: 3,
    tag: "Conflict",
    prompt: "When you disagree with someone on something important, you...",
    options: [
      { text: "Lay out the evidence calmly so the reasoning speaks for itself.", scores: { hammerhead: 3, thresher: 2 } },
      { text: "Address it directly and decisively, then move forward.", scores: { great_white: 3, mako: 2 } },
      { text: "Bridge the gap and look for common ground everyone can accept.", scores: { reef: 3, whale: 2 } },
      { text: "Step back and let things cool off unless it truly requires a stand.", scores: { nurse: 3, whale: 1 } }
    ]
  },
  {
    id: 4,
    tag: "Risk",
    prompt: "What's your honest relationship with risk?",
    options: [
      { text: "Measure every variable first — once the odds make sense, commit fully.", scores: { hammerhead: 2, thresher: 2, great_white: 1 } },
      { text: "I thrive on calculated leaps when the upside is worth moving fast.", scores: { mako: 3, great_white: 1 } },
      { text: "Consistency wins long-term; unnecessary gambles rarely pay off.", scores: { nurse: 3, whale: 1 } },
      { text: "Uncertainty is just unexplored territory — I'd rather find out firsthand.", scores: { tiger: 3, mako: 1 } }
    ]
  },
  {
    id: 5,
    tag: "Presence",
    prompt: "People who know you well would most likely describe you as...",
    options: [
      { text: "Composed and commanding — things feel steadier when you're in charge.", scores: { great_white: 3, whale: 1 } },
      { text: "The person who makes any room feel warmer and more connected.", scores: { reef: 3, whale: 2 } },
      { text: "Restlessly curious and willing to chase unexpected paths.", scores: { tiger: 3, mako: 1 } },
      { text: "Focused on mastery — you never ship work you aren't proud of.", scores: { thresher: 3, hammerhead: 1 } }
    ]
  },
  {
    id: 6,
    tag: "Problem Solving",
    prompt: "When facing a complex problem with no obvious answer, you...",
    options: [
      { text: "Dissect it from every angle until you see the hidden pattern.", scores: { hammerhead: 3, thresher: 1 } },
      { text: "Test a bold hypothesis quickly and adapt from real feedback.", scores: { mako: 3, tiger: 2 } },
      { text: "Talk it through with others — collective insight beats solo guessing.", scores: { reef: 3, whale: 1 } },
      { text: "Sit with it patiently until the clearest solution rises to the surface.", scores: { nurse: 3, thresher: 2 } }
    ]
  },
  {
    id: 7,
    tag: "Social Energy",
    prompt: "Walk into a room full of strangers. What happens next?",
    options: [
      { text: "You quietly scan the room and learn how everything fits before engaging.", scores: { hammerhead: 2, nurse: 2, thresher: 1 } },
      { text: "You naturally pull into a circle and keep conversations flowing.", scores: { reef: 3, mako: 1 } },
      { text: "You drift toward whoever looks most interesting or unexpected.", scores: { tiger: 3, whale: 1 } },
      { text: "You stay grounded and composed — people tend to gravitate to you.", scores: { great_white: 3, whale: 2 } }
    ]
  },
  {
    id: 8,
    tag: "Friction",
    prompt: "Which habit in other people wears on your patience fastest?",
    options: [
      { text: "Rushing forward with sloppy work or zero forethought.", scores: { thresher: 3, hammerhead: 2 } },
      { text: "Endless hesitation when it's clearly time to act.", scores: { mako: 3, great_white: 2 } },
      { text: "Indifference or forgetting how decisions affect the people involved.", scores: { whale: 3, reef: 2 } },
      { text: "Rigid habits and refusing to try a better or newer approach.", scores: { tiger: 3, mako: 1 } }
    ]
  },
  {
    id: 9,
    tag: "Philosophy",
    prompt: "Which guiding principle feels closest to how you actually live?",
    options: [
      { text: "Precision beats volume — one sharp move is enough.", scores: { thresher: 3, hammerhead: 2 } },
      { text: "Momentum creates its own luck.", scores: { mako: 3, tiger: 1 } },
      { text: "Leave people feeling stronger than when you met them.", scores: { whale: 3, reef: 2 } },
      { text: "Quiet endurance outlasts loud intensity.", scores: { nurse: 3, great_white: 1 } }
    ]
  },
  {
    id: 10,
    tag: "Support",
    prompt: "A close friend hits a rough patch. Your instinct is to...",
    options: [
      { text: "Help them map out clear, realistic options step by step.", scores: { hammerhead: 3, thresher: 1 } },
      { text: "Show up immediately and take action to lighten their load.", scores: { great_white: 3, mako: 2 } },
      { text: "Just be present with them — calm, steady, and unhurried.", scores: { whale: 3, nurse: 2 } },
      { text: "Bring the wider circle together so they don't feel alone.", scores: { reef: 3, whale: 1 } }
    ]
  },
  {
    id: 11,
    tag: "Environment",
    prompt: "Your workspace or desk usually looks...",
    options: [
      { text: "Structured around a deliberate system that keeps your focus sharp.", scores: { thresher: 3, hammerhead: 1 } },
      { text: "Energetic and slightly chaotic — proof that you're building things.", scores: { tiger: 3, mako: 2 } },
      { text: "Warm and inviting, comfortable enough for someone else to pull up a chair.", scores: { reef: 2, whale: 3 } },
      { text: "Stripped down to essentials — calm, uncluttered, zero noise.", scores: { nurse: 3, great_white: 2 } }
    ]
  },
  {
    id: 12,
    tag: "Ambition",
    prompt: "What does a genuinely successful year look like to you?",
    options: [
      { text: "Making tough, principled calls that hold up under pressure.", scores: { great_white: 3, hammerhead: 2 } },
      { text: "Moving faster, pushing further, and setting a new personal benchmark.", scores: { mako: 3, tiger: 2 } },
      { text: "Growing alongside the people around you so everyone rises.", scores: { whale: 3, reef: 2 } },
      { text: "Mastering something deeply enough that the effort becomes invisible.", scores: { thresher: 3, nurse: 2 } }
    ]
  }
];

if (typeof module !== "undefined") {
  module.exports = { QUESTIONS };
}
