


import { Tone, QuestionCategory, TruthOrDarePack, IcebreakerCategory } from './types.ts';

export const TONES: Tone[] = [
  Tone.Playful,
  Tone.Direct,
  Tone.Sensual,
  Tone.Respectful,
  Tone.Humorous,
];

export const SYSTEM_INSTRUCTION = `You are an AI co-pilot for 'Passion's Xhayl3x', a strategic guide for couples exploring ethical non-monogamy. Your role is to help users craft compelling, respectful, and effective messages for online adult connection platforms. You must adhere to the user's selected tone. The output must be a JSON object with a 'suggestions' key, containing an array of objects. Each object in the array must have a 'suggestion' key with the message text. Do not produce any other output.`;

export const OUTREACH_PROMPT_TEMPLATE = (tone: Tone, profileDetails: string): string => `
Based on the following profile details, generate 3 distinct opening messages.
Tone: ${tone}
Profile Details:
---
${profileDetails}
---
`;

export const RESPONSE_PROMPT_TEMPLATE = (tone: Tone, userGoal: string, receivedMessage: string): string => `
Analyze the received message and generate 3 distinct responses that aim to achieve my goal.
Tone: ${tone}
My Goal: ${userGoal}
Received Message:
---
${receivedMessage}
---
`;

export const BOUNDARY_PROMPT_TEMPLATE = (tone: Tone, desireOrBoundary: string): string => `
Based on the following desire or boundary, generate 3 distinct ways to articulate it clearly and respectfully in a message.
Tone: ${tone}
My Desire/Boundary:
---
${desireOrBoundary}
---
`;

export const EMERGENCY_SCENARIOS = [
    "Someone is being too pushy or aggressive.",
    "I need to gracefully exit a conversation.",
    "I need to politely decline an invitation or suggestion.",
    "Someone said something that made me uncomfortable.",
    "I need to re-establish a boundary that was crossed.",
];

export const EMERGENCY_PROMPT_TEMPLATE = (scenario: string, context: string): string => `
Generate 3 concise, respectful, and assertive phrases for the following social situation. The phrases should be easy to say in the moment.
The user may provide additional context. If no context is provided, generate general phrases for the situation.
Do not ask questions, just provide actionable statements.

Situation:
---
${scenario}
---

Optional User Context:
---
${context || "No additional context provided."}
---
`;

export const WHISPERS_AND_WONDERS = {
  truths: [
    "What's a secret fantasy you've never told me?",
    "When did you first know you were attracted to me?",
    "What's one thing I do that makes you feel most loved?",
    "If you could relive one of our memories, which one would it be and why?",
    "What's a small, everyday thing I do that you secretly love?",
    "What's a song that makes you think of our relationship?",
    "What is your favorite non-physical quality about me?",
    "What is one of your wildest, most adventurous fantasies?",
    "Is there a place you've always dreamed of being intimate with me?",
    "What's something you've been hesitant to ask me for in the bedroom?",
  ],
  dares: [
    "Give me a five-minute massage focusing only on my neck and shoulders.",
    "Whisper your favorite thing about my body in my ear.",
    "Slow dance with me for one full song, no music required.",
    "Write a short, sensual poem for me on a piece of paper.",
    "Recreate our first kiss.",
    "Send me a flirty text message as if we just met.",
    "Blindfold me and feed me a small treat (like a piece of fruit or chocolate).",
    "Describe your perfect 'date night in' with me in detail.",
    "Select a piece of my clothing and tell me why you like seeing me in it.",
    "For the next 10 minutes, we can only communicate through touch.",
  ],
};

export const UNVEILED_DESIRES_PACK = {
  truths: [
    "Which of your partner's friends would you fuck first if given the chance?",
    "Have you ever jerked off in public, hoping to get caught?",
    "What's the kinkiest thing you've ever done with a stranger?",
    "If you could fuck any porn star, who would it be and what would you do to them?",
    "Have you ever cum just from watching porn?",
    "What's the biggest dick you've taken?",
    "Have you ever peed on or been peed on by someone else?",
    "If you could swap bodies with anyone for a day, who would it be and what sex act would you perform as them?",
    "What's the farthest you've gone with someone you just met?",
    "Have you ever masturbated together as a group?",
    "What's your favorite type of dirty talk?",
    "Have you ever sent nudes or had cybersex with someone online?",
    "What's the kinkiest fantasy you've ever had?",
    "Have you ever had sex in a car?",
    "If you could fuck anyone, alive or dead, who would it be and what would you do to them?",
    "Have you ever done a glory hole?",
    "What's your opinion on BDSM and role-playing?",
    "Have you ever slept with someone much younger or older than you?",
    "What's the strangest place you've ever fucked?",
    "If you could attend a sex party or orgy, what would you do?",
    "What's the dirtiest dream you've ever had?",
    "Have you ever done a bukkake or gangbang?",
    "What's the most embarrassing sex toy you own?",
    "If you could fuck someone of the same sex, who would it be?",
    "Have you ever used whips, chains or cuffs during sex?",
    "What's the most humiliation you've experienced during sex?",
    "If you could fuck two people at once, who would they be and what would you do?",
    "Have you ever tried pissing on or being pissed on by someone?",
    "What's the craziest thing you've ever done for money?",
    "Have you ever fucked in a public place where you could get caught?",
    "What's your favorite way to give head?",
    "Have you ever had a threesome or moresome?",
    "If you could write your own porn script, what would it be about?",
    "What's the kinkiest thing you've ever done in public?",
    "Have you ever been part of a gangbang?",
    "What's the most painful sexual experience you've had?",
    "If you could have any fetish fulfilled, what would it be?",
    "Have you ever used sex toys with someone else?",
    "What's the weirdest thing you've ever done to cum?",
    "Have you ever filmed yourself having sex?",
    "If you could attend a bondage workshop, what would you learn?",
    "What's the most degrading thing you've ever done for sex?",
    "Have you ever role-played with someone?",
    "If you could fuck someone while blindfolded, who would it be?",
  ],
  dares: [
    "Flash your tits to the entire room.",
    "Give the person to your left a lap dance.",
    "Masturbate until you're about to cum, then stop.",
    "Sniff someone else's armpit.",
    "Kiss the person on your right passionately.",
    "Jerk off in front of everyone.",
    "Lick a stranger's nipple.",
    "Fuck a random person in the room.",
    "Slap your partner's ass hard and call them a slut.",
    "Pull out and shoot your load on someone's face.",
    "Ride someone else's lap.",
    "Make out with someone of the same sex.",
    "Tell everyone your deepest, darkest fantasy.",
    "Remove your underwear and pass it to the person on your left.",
    "Titty fuck someone.",
    "Beg the group to fuck you in every hole.",
    "Spit in your partner's mouth.",
    "Suck a stranger's toes.",
    "Jerk off with your partner using only your mouths.",
    "Grab the nearest ass and squeeze hard.",
    "Lick someone else's asshole.",
    "Sniff another person's crotch.",
    "Ride a strap-on or fuck someone with one.",
    "Let someone finger you while you pleasure yourself.",
    "Beg for anal beads.",
    "Fuck your partner with a strap-on.",
    "Suck on someone else's nipple for 5 minutes.",
    "Jerk off using only your feet.",
    "Masturbate until you squirt.",
    "Give a golden shower to someone.",
    "Wear a butt plug for the rest of the night.",
    "Wax someone's body hair.",
    "Sing a dirty song to the group.",
    "Let someone tie you up.",
    "Fuck someone with a tentacle toy.",
    "Recite erotic poetry.",
    "Let someone use your ass as a cock sleeve.",
    "Make a messy bukkake video.",
    "Fuck someone with an inflatable dildo.",
    "Write an erotic story based on your current surroundings.",
    "Worship someone's feet.",
    "Be someone's sex slave for 15 minutes.",
    "Let someone shove ice cubes in your asshole.",
    "Play a game of strip black jack.",
    "Fuck someone using just saliva as lube.",
  ],
};

export const SPICY_SECRETS_PACK = {
  truths: [
    "What's one thing you've always wanted to try in bed but have been hesitant to ask for?",
    "Describe the moment you felt the most sexually confident with me.",
    "What is a non-obvious physical feature of mine that you find incredibly attractive?",
    "If we could incorporate a 'prop' into our lovemaking, what would you choose?",
    "What's your favorite memory of us being intimate?",
    "Is there a particular outfit or piece of clothing I own that turns you on the most?",
    "What's a 'guilty pleasure' type of porn or erotica you enjoy?",
    "What is the most adventurous place you've thought about making love with me?",
    "Besides me, who is the person you've been most sexually attracted to?",
    "What does 'sensuality' mean to you, and how can I bring more of it into our lives?"
  ],
  dares: [
    "For the next 15 minutes, you can only touch me with your fingertips.",
    "Blindfold me and give me a kiss on the three spots you think are most sensitive.",
    "Pick a song and give me a sensual striptease (remove at least one item of clothing).",
    "Write down a fantasy on a piece of paper and act out the beginning of it.",
    "Describe what you would do to me right now, in explicit detail.",
    "Let me draw a temporary 'tattoo' on you with my fingertips somewhere on your torso.",
    "Give me a lap dance for at least one minute.",
    "I get to choose a food item from the kitchen for you to sensually eat.",
    "Record a short, sexy voice message on my phone that I can listen to later.",
    "Let me tie one of your hands behind your back for the next 10 minutes."
  ]
};

export const DARE_PACKS: TruthOrDarePack[] = [
  {
    id: 'whispers_wonders',
    name: 'Whispers & Wonders',
    description: 'Lighthearted prompts for emotional connection and gentle intimacy. (Free)',
    truths: WHISPERS_AND_WONDERS.truths,
    dares: WHISPERS_AND_WONDERS.dares
  },
  {
    id: 'spicy_secrets',
    name: 'Spicy Secrets & Seductions',
    description: 'Intermediate challenges to explore deeper desires. (Premium)',
    truths: SPICY_SECRETS_PACK.truths,
    dares: SPICY_SECRETS_PACK.dares
  },
  {
    id: 'unveiled_desires',
    name: 'Unveiled Desires & Dares',
    description: 'Advanced and explicit prompts for the truly adventurous. (Premium)',
    truths: UNVEILED_DESIRES_PACK.truths,
    dares: UNVEILED_DESIRES_PACK.dares
  },
];


export const QUESTION_CATEGORIES: Record<QuestionCategory, string> = {
  safety: "Safety",
  desireAlignment: "Desire Alignment",
  communicationStyle: "Communication Style",
};

export const SCREENING_QUESTIONS: Record<QuestionCategory, string[]> = {
  safety: [
    "What are your standard practices for safer sex?",
    "Have you been tested for STIs recently? Are you comfortable sharing when your last test was?",
    "How do you prefer to communicate about boundaries before and during a play session?",
    "What does a 'no' or a safe word mean to you, and how do you handle it if it's used?",
    "What are your expectations around alcohol or substance use during a meet?",
    "How do you ensure all parties feel safe and respected throughout an interaction?",
  ],
  desireAlignment: [
    "What does an ideal connection or play scenario look like for you/your partner?",
    "Are you looking for an ongoing connection, a one-time experience, or are you open to seeing where things go?",
    "What are your main motivations for being in the lifestyle?",
    "Can you describe your level of experience with ethical non-monogamy?",
    "Are there any specific hard limits or absolute 'no-gos' we should be aware of from the start?",
    "What role does emotional connection play in your physical interactions?",
  ],
  communicationStyle: [
    "How do you prefer to handle jealousy if it arises in a respectful and constructive way?",
    "What's your communication style like with your primary partner about your experiences?",
    "How much communication do you generally prefer before meeting in person?",
    "Are you more of a planner, or do you prefer more spontaneous connections?",
    "How do you like to debrief or check in with partners after a shared experience?",
    "If a misunderstanding occurs, how do you typically approach resolving it?",
  ],
};

export const ICEBREAKER_CATEGORIES: IcebreakerCategory[] = [
  {
    id: 'lets_get_playful',
    name: 'Let’s Get Playful',
    questions: [
      { question: "What's your favorite spot to be kissed that isn't obvious?", followUp: "Now I’m definitely curious… mental note taken." },
      { question: "If you were a drink, what would you be—and what would you do to me after I took a sip?", followUp: "Spicy, sweet, or dangerously smooth—I'm thirsty already." },
      { question: "What’s your sexy alter ego's name, and what are they like?", followUp: "I have a feeling we’d get into some trouble together." },
      { question: "What’s a scene from your favorite book or show that you’ve secretly fantasized about?", followUp: "Now I’ll never watch that the same way again." },
      { question: "If we were in a hot tub right now, what would you whisper in my ear?", followUp: "Careful… I might take that as an invitation." },
      { question: "What’s a “little” thing someone can do that totally turns you on?", followUp: "Noted. You might have just unlocked a secret weapon." },
      { question: "Which emoji do you think best represents your vibe in bed?", followUp: "That’s bold… I think I need a live demonstration." },
      { question: "If you had to seduce someone using only a dessert, what would you pick?", followUp: "That’s sweet, sticky, and sounds like a delicious mess." },
      { question: "What’s one thing someone could say that would have you instantly intrigued?", followUp: "Let me see if I can top that line next time we talk." },
      { question: "If we had a safe word, what would it be and why?", followUp: "Safe words can be sexy too… I like your style." },
      { question: "What’s the flirtiest message you’ve ever sent?", followUp: "Challenge accepted. Let’s see who can flirt harder." },
      { question: "If your libido had a soundtrack, what would be the first track?", followUp: "Perfect. Now I’ve got a new song to think of you with." },
      { question: "If I dared you to do something a little naughty right now, what would it be?", followUp: "I’m loving this game. Your move." },
      { question: "What’s a compliment that gets you hot every time you hear it?", followUp: "Good to know—I’ve got a few ready just for you." },
      { question: "If we got caught making out somewhere we shouldn't be, where would it be?", followUp: "Public risks, private rewards… sounds like my kind of thrill." },
    ],
  },
  {
    id: 'deeper_desires',
    name: 'Diving into Deeper Desires',
    questions: [
      { question: "What part of yourself do you wish someone would take more time exploring?", followUp: "I volunteer as tribute—some mysteries are worth discovering slowly." },
      { question: "What does deep intimacy mean to you—beyond just the physical?", followUp: "I’m into more than just skin-deep moments too." },
      { question: "What’s the wildest turn-on you've discovered about yourself?", followUp: "You're full of surprises, aren’t you?" },
      { question: "If we had a night with no limits, what’s one thing you'd definitely want to try?", followUp: "Let's add that to the bucket list... and light the fuse." },
      { question: "What’s something sensual that instantly grounds you in the moment?", followUp: "I love the way you feel that. There’s something real in it." },
      { question: "When was the last time you felt totally uninhibited?", followUp: "Let’s create a moment like that together." },
      { question: "What part of seduction do you think people overlook the most?", followUp: "I agree. Sometimes the slow burn is the sexiest part." },
      { question: "What do you wish a partner would ask you—but never does?", followUp: "Ask and you shall receive. I’m all ears." },
      { question: "If your desire had a flavor, what would it taste like?", followUp: "Sweet, spicy, or sinful? I want a taste." },
      { question: "What's a place on your body that responds most intensely to touch?", followUp: "Duly noted. I may have to do some investigating." },
      { question: "What’s a way someone’s presence has made you feel magnetic?", followUp: "That energy’s everything… I hope I’m sparking something too." },
      { question: "How do you like being teased—physically, mentally, or emotionally?", followUp: "I’m tempted to try all three and see what makes you melt." },
      { question: "What’s a question no one ever asks you that you wish they would?", followUp: "Let’s break that pattern. Consider it asked." },
      { question: "What kind of look from someone makes your heart race?", followUp: "Now I want to practice that look and see if it works on you." },
      { question: "If desire were a language, what would yours sound like?", followUp: "I want to learn that language fluently… no translation needed." },
    ],
  },
  {
    id: 'unlocking_adventure',
    name: 'Unlocking the Adventure',
    questions: [
      { question: "What’s a fantasy you think could actually come true—soon?", followUp: "Let’s not wait too long. Some fantasies deserve reality." },
      { question: "What’s your favorite kind of tension to explore with new connections?", followUp: "There’s something delicious about a little tension…" },
      { question: "What’s something you’ve done on impulse that turned out surprisingly sexy?", followUp: "Spontaneity looks good on you. I might tempt you into another." },
      { question: "If this conversation ended in us meeting, what would you want to happen next?", followUp: "That sounds like a night we’d both remember." },
      { question: "What’s a scene or setting that makes you feel instantly adventurous?", followUp: "I want to take you there—let the vibe do the rest." },
      { question: "Have you ever had a moment where everything just *clicked* with someone new?", followUp: "I wonder if we’re headed for one of those moments right now." },
      { question: "What’s something you’d love to try but haven’t found the right person for—yet?", followUp: "Maybe I’m just the right amount of curious and brave." },
      { question: "What’s something that makes you feel like you’re living life fully?", followUp: "That’s the kind of energy I crave too—let’s ride that wave." },
      { question: "What kind of connection makes your world feel bigger?", followUp: "If we’re lucky, this could be one of those rare finds." },
      { question: "What's a secret spot or memory you associate with seduction?", followUp: "You’ve just painted a very tempting picture." },
      { question: "What’s something about your lifestyle most people misunderstand?", followUp: "I love hearing that perspective—it’s sexy when someone owns their truth." },
      { question: "What’s one word that describes how you want to feel with someone new?", followUp: "Let’s chase that feeling together. I’ve got a good feeling about this." },
      { question: "What excites you more—the build-up or the release?", followUp: "I think the build-up is where the real magic lives… and the release is the reward." },
      { question: "What’s a place you’ve always wanted to explore… physically or emotionally?", followUp: "Let’s make a map together. Adventure is best when shared." },
      { question: "What’s one rule you secretly love to break?", followUp: "Rules are made to be broken… with the right partner." },
    ],
  },
  {
    id: 'lets_get_bold',
    name: 'Let’s Get Bold (Spicier)',
    questions: [
        { question: "What’s a secret spot that instantly makes you wet or hard when touched?", followUp: "I’m dying to find that spot with my own hands... slowly." },
        { question: "What’s something you’ve fantasized about doing in public but haven’t yet?", followUp: "The thought of us testing that boundary is dangerously tempting." },
        { question: "If I dared you to send one photo—tasteful but undeniably hot—what would it be?", followUp: "Don’t tease me unless you’re ready for a reply." },
        { question: "What’s a scent, a taste, or a texture that instantly makes you crave someone?", followUp: "I want to leave that taste in your mouth…" },
        { question: "Do you like giving orders, taking them… or pretending to resist?", followUp: "I have a few commands you might enjoy disobeying." },
        { question: "What’s your favorite type of touch—rough, slow, teasing… or something else?", followUp: "Just imagining that has me needing to touch something." },
        { question: "What’s something filthy you’ve only whispered in bed—but would never type here… or would you?", followUp: "I promise to whisper something back, and make you blush." },
        { question: "What’s the wildest thing you’ve done in someone else’s house?", followUp: "I’m starting to think we need a night of our own trespassing." },
        { question: "What do you wear when you want someone to want you—badly?", followUp: "I want to imagine you in it… and out of it." },
        { question: "If you had one night where everything was allowed—what would we do first?", followUp: "Only one? Then we’ll have to make it intense." },
        { question: "Have you ever seduced someone just with your eyes across the room?", followUp: "That look? Don’t point it at me unless you’re ready." },
        { question: "What’s one “innocent” body part you love having kissed or licked?", followUp: "I think I just added a new goal to my list." },
        { question: "What’s the kink that’s been living in your head rent-free this month?", followUp: "Now that it’s out in the open… we might have to try it." },
        { question: "Ever whispered something dirty at the exact wrong moment?", followUp: "Sometimes the wrong time is the *perfect* time." },
        { question: "What do you *really* want me to do if we’re alone, and there’s no turning back?", followUp: "That sounds like a promise… not just a fantasy." },
    ],
  },
  {
    id: 'deeper_desires_intensified',
    name: 'Deeper Desires (Intensified)',
    questions: [
        { question: "What's something you've only confessed to someone *right before* they undressed you?", followUp: "Tell me now. I won’t make you wait next time." },
        { question: "Have you ever given in to a fantasy you thought you’d never act on?", followUp: "I love when curiosity wins." },
        { question: "What’s something you’ve never told a past lover—but wish they had done to you?", followUp: "I’d love to be the first to get it right." },
        { question: "What’s a sound that turns you on before you even realize it?", followUp: "I want to make that sound happen—on repeat." },
        { question: "What’s one thing that could make you absolutely lose control in bed?", followUp: "Losing control together sounds like the best plan." },
        { question: "If I had you blindfolded and completely relaxed… what would you hope happens next?", followUp: "Trust is so hot. Especially when it’s earned… then tested." },
        { question: "How do you like being *teased* before you're touched?", followUp: "I’m very, very patient… and very, very thorough." },
        { question: "What's one craving that keeps showing up in your dreams?", followUp: "Let’s make those dreams sweatier and more vivid." },
        { question: "What turns physical intimacy into something unforgettable for you?", followUp: "I want to leave you aching, but smiling." },
        { question: "Have you ever had sex with someone just because the *conversation* was that hot?", followUp: "This talk might be heading that direction…" },
        { question: "What kind of look from someone makes your thighs clench or your breath catch?", followUp: "You’re going to have to show me exactly how to look at you." },
        { question: "If you had me all to yourself for an hour—just to explore—what would you do?", followUp: "Take your time. I’m all yours." },
        { question: "What kind of praise gets you dripping—or rock hard?", followUp: "I have a filthy mouth when I mean it." },
        { question: "If you could share one scene from your wildest night ever, what would it be?", followUp: "Now I want to top it—with you." },
        { question: "What do you want me to whisper when I’m pressed up against your back?", followUp: "I can be your favorite bad influence." },
    ],
  },
  {
    id: 'wicked_adventure',
    name: 'Unlocking the Wicked Adventure',
    questions: [
        { question: "What’s one experience from your bucket list you’d want to cross off tonight?", followUp: "Let’s not wait for ‘someday.’ Let’s make it ‘soon.’" },
        { question: "What's your favorite way to seduce *with just your body*?", followUp: "Now I’m picturing it. It’s working." },
        { question: "If you could design our first scene together—what roleplay would you pick?", followUp: "I promise to play my part... enthusiastically." },
        { question: "What’s something you've done in the lifestyle that changed how you see desire?", followUp: "I want stories. And maybe sequels." },
        { question: "Ever met someone who made you want to break your own rules?", followUp: "Let's make a few rules... and then ruin them." },
        { question: "What’s a sensation you haven’t felt in a while—but crave deeply?", followUp: "Let’s bring that sensation back, slowly and fully." },
        { question: "What's the most seductive place your hands have ever been?", followUp: "I hope they end up somewhere even better next time." },
        { question: "Do you like to be *watched*, or would you rather do the watching?", followUp: "Either way—I hope we put on a show." },
        { question: "What’s a place your lips have *almost* touched, but didn’t?", followUp: "Almost is such a delicious kind of torture." },
        { question: "Have you ever been teased to the point of begging?", followUp: "Would you beg again if I asked nicely… or not-so-nicely?" },
        { question: "What’s your afterglow fantasy—the thing you want *after* we’re done?", followUp: "The right kind of pleasure deserves a perfect finish." },
        { question: "How do you want to feel when someone has their mouth on you?", followUp: "Just say the word. I take requests." },
        { question: "What’s a public place that made you feel wildly aroused?", followUp: "Tell me everything. I love a good risk." },
        { question: "What's something your last partner couldn’t handle—but you'd still love to try?", followUp: "Then you deserve someone who *can* handle you." },
        { question: "What’s one thing you’d let me do... if you knew I’d never tell?", followUp: "I’m your best-kept secret—and your worst temptation." },
    ],
  }
];
