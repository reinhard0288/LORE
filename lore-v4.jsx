import { useState, useEffect, useRef } from "react";

// ── DESIGN TOKENS ─────────────────────────────────────────────────────────────
const C = {
  bg:"#080808", surface:"#0F0F0F", card:"#111111",
  border:"#1C1C1C", borderHi:"#2A2A2A",
  gold:"#C9A84C", goldDim:"#C9A84C15", goldMid:"#C9A84C45",
  text:"#F5F2EC", muted:"#555", dim:"#222",
  red:"#C0392B", redDim:"#C0392B18",
  green:"#27AE60", greenDim:"#27AE6018",
};

const CAT = {
  gym:       { color:"#E85D4A", dim:"#E85D4A18", label:"Gym",       icon:"💪" },
  street:    { color:"#4A90D9", dim:"#4A90D918", label:"Street",    icon:"🏙️" },
  aesthetic: { color:"#9B7FD4", dim:"#9B7FD418", label:"Aesthetic", icon:"🖤" },
  selfie:    { color:"#C9A84C", dim:"#C9A84C18", label:"Selfie",    icon:"📱" },
  formal:    { color:"#4CAF82", dim:"#4CAF8218", label:"Formal",    icon:"🕐" },
  outdoor:   { color:"#4AB8C1", dim:"#4AB8C118", label:"Outdoor",   icon:"🌿" },
};

// ── SILHOUETTE ILLUSTRATIONS ──────────────────────────────────────────────────
// Proper filled silhouettes — way better than stick figures
const SIL = {
  bicep:(c="white")=>(
    <svg viewBox="0 0 100 180" fill="none">
      <ellipse cx="50" cy="18" rx="12" ry="13" fill={c}/>
      <path d="M38 30 Q50 38 62 30 L65 90 Q58 95 50 95 Q42 95 35 90 Z" fill={c}/>
      {/* Arms up */}
      <path d="M38 42 L18 62 L12 46 L8 38 Q14 30 20 35 L28 50 L38 42Z" fill={c}/>
      <path d="M62 42 L82 62 L88 46 L92 38 Q86 30 80 35 L72 50 L62 42Z" fill={c}/>
      {/* Legs */}
      <path d="M42 90 L36 140 L32 175 L44 175 L48 140 L50 115Z" fill={c}/>
      <path d="M58 90 L64 140 L68 175 L56 175 L52 140 L50 115Z" fill={c}/>
    </svg>
  ),
  lean:(c="white")=>(
    <svg viewBox="0 0 100 180" fill="none">
      {/* Wall */}
      <rect x="82" y="0" width="4" height="180" fill={c} opacity="0.15" rx="2"/>
      <ellipse cx="62" cy="18" rx="11" ry="12" fill={c}/>
      <path d="M52 28 Q62 36 72 28 L78 50 Q80 70 78 88 Q70 93 62 93 Q54 93 48 88 L44 50 Z" fill={c}/>
      {/* Lean shoulder */}
      <path d="M72 32 L82 44" stroke={c} strokeWidth="8" strokeLinecap="round"/>
      {/* Arms */}
      <path d="M52 45 L34 58 L30 74" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M72 45 L80 55" stroke={c} strokeWidth="7" strokeLinecap="round"/>
      {/* Legs crossed */}
      <path d="M56 90 L50 138 L46 172 L38 172 L42 138 L48 90Z" fill={c}/>
      <path d="M66 90 L68 138 L66 172 L58 172 L56 138 L52 90Z" fill={c}/>
    </svg>
  ),
  portrait:(c="white")=>(
    <svg viewBox="0 0 100 180" fill="none">
      <ellipse cx="54" cy="18" rx="11" ry="12" fill={c}/>
      {/* Body at 3/4 angle */}
      <path d="M44 28 Q54 36 66 30 L70 85 Q62 92 54 92 Q46 92 40 87 Z" fill={c}/>
      {/* Arms */}
      <path d="M44 42 L26 58 L22 76" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M66 36 L78 50 L82 66" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M48 88 L42 138 L38 172 L50 172 L53 138 L54 110Z" fill={c}/>
      <path d="M60 88 L66 136 L70 172 L58 172 L55 136 L54 110Z" fill={c}/>
    </svg>
  ),
  walk:(c="white")=>(
    <svg viewBox="0 0 100 180" fill="none">
      <ellipse cx="50" cy="18" rx="11" ry="12" fill={c}/>
      <path d="M40 28 Q50 36 60 28 L63 88 Q56 93 50 93 Q44 93 38 88 Z" fill={c}/>
      {/* Walking arms opposite */}
      <path d="M40 42 L22 60 L18 78" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M60 42 L76 54 L82 68" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Walking legs */}
      <path d="M46 90 L34 138 L28 172 L40 172 L48 140 L50 110Z" fill={c}/>
      <path d="M54 90 L64 130 L72 158 L60 162 L53 132 L50 110Z" fill={c}/>
    </svg>
  ),
  seated:(c="white")=>(
    <svg viewBox="0 0 100 180" fill="none">
      {/* Bench */}
      <rect x="15" y="105" width="70" height="6" rx="3" fill={c} opacity="0.2"/>
      <ellipse cx="50" cy="32" rx="11" ry="12" fill={c}/>
      {/* Torso leaning forward */}
      <path d="M40 42 Q50 50 60 42 L63 98 Q56 105 50 105 Q44 105 38 100 Z" fill={c}/>
      {/* Arms on knees */}
      <path d="M40 55 L26 82 L30 104" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M60 55 L74 80 L70 104" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Seated legs */}
      <path d="M44 102 L32 108 L28 155 L40 155 L44 115Z" fill={c}/>
      <path d="M56 102 L68 108 L72 155 L60 155 L56 115Z" fill={c}/>
    </svg>
  ),
  crossed:(c="white")=>(
    <svg viewBox="0 0 100 180" fill="none">
      <ellipse cx="50" cy="18" rx="11" ry="12" fill={c}/>
      <path d="M40 28 Q50 36 60 28 L62 90 Q55 95 50 95 Q45 95 38 90 Z" fill={c}/>
      {/* Crossed arms */}
      <path d="M40 48 L28 58 L52 72 L40 48Z" fill={c}/>
      <path d="M60 48 L72 58 L48 72 L60 48Z" fill={c}/>
      <path d="M44 90 L38 140 L34 172 L46 172 L50 142 L50 112Z" fill={c}/>
      <path d="M56 90 L62 140 L66 172 L54 172 L50 142 L50 112Z" fill={c}/>
    </svg>
  ),
  selfie:(c="white")=>(
    <svg viewBox="0 0 100 180" fill="none">
      <ellipse cx="48" cy="26" rx="11" ry="12" fill={c}/>
      <path d="M38 36 Q48 44 58 36 L60 95 Q53 100 48 100 Q43 100 37 95 Z" fill={c}/>
      {/* Arm up with phone */}
      <path d="M58 48 L74 36 L80 18" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="74" y="6" width="14" height="20" rx="3" fill={c}/>
      <path d="M38 48 L26 62 L22 80" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M44 96 L38 145 L34 175 L46 175 L50 147 L50 118Z" fill={c}/>
      <path d="M54 96 L60 143 L64 175 L52 175 L50 147 L50 118Z" fill={c}/>
    </svg>
  ),
  jacket:(c="white")=>(
    <svg viewBox="0 0 100 180" fill="none">
      <ellipse cx="48" cy="18" rx="11" ry="12" fill={c}/>
      <path d="M38 28 Q48 36 60 30 L62 88 Q55 93 48 93 Q41 93 36 88 Z" fill={c}/>
      {/* Arm raised holding jacket */}
      <path d="M60 38 L74 28 L80 14" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Jacket draping */}
      <path d="M80 14 L90 42 M80 14 L72 42" stroke={c} strokeWidth="4" strokeLinecap="round" opacity="0.5" strokeDasharray="4 3"/>
      <path d="M38 42 L24 56 L20 74" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M42 90 L36 140 L32 172 L44 172 L48 142 L48 112Z" fill={c}/>
      <path d="M56 90 L62 138 L66 172 L54 172 L50 142 L48 112Z" fill={c}/>
    </svg>
  ),
  overhead:(c="white")=>(
    <svg viewBox="0 0 180 100" fill="none">
      <ellipse cx="90" cy="16" rx="12" ry="11" fill={c}/>
      <path d="M78 26 Q90 34 102 26 L104 72 Q97 76 90 76 Q83 76 76 72 Z" fill={c}/>
      <path d="M102 38 L132 28 L152 20" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M78 42 L52 54 L34 64" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M84 72 L70 95" stroke={c} strokeWidth="8" strokeLinecap="round"/>
      <path d="M96 72 L110 95" stroke={c} strokeWidth="8" strokeLinecap="round"/>
    </svg>
  ),
  goldenstand:(c="white",goldC="#C9A84C")=>(
    <svg viewBox="0 0 100 180" fill="none">
      <circle cx="82" cy="32" r="10" fill={goldC} opacity="0.3"/>
      {[0,45,90,135,180,225,270,315].map(a=>{
        const r2=a*Math.PI/180;
        return <line key={a} x1={82+10*Math.cos(r2)} y1={32+10*Math.sin(r2)} x2={82+16*Math.cos(r2)} y2={32+16*Math.sin(r2)} stroke={goldC} strokeWidth="1.5" opacity="0.5" strokeLinecap="round"/>;
      })}
      <ellipse cx="44" cy="18" rx="11" ry="12" fill={c}/>
      <path d="M34 28 Q44 36 54 28 L56 88 Q49 93 44 93 Q39 93 33 88 Z" fill={c}/>
      <path d="M34 42 L18 56 L14 74" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M54 40 L66 52 L70 68" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M38 90 L30 140 L26 172 L38 172 L43 142 L44 112Z" fill={c}/>
      <path d="M50 90 L58 138 L62 172 L50 172 L45 142 L44 112Z" fill={c}/>
    </svg>
  ),
};

// ── LIGHTING SETUPS ───────────────────────────────────────────────────────────
const LIGHTING = {
  "side-window":    { label:"Side Window",   time:"Any time",             icon:"🪟", direction:270, color:"#87CEEB", desc:"Stand parallel to window. One side lit, one in shadow — instant depth." },
  "golden-hour":    { label:"Golden Hour",   time:"30 min before sunset", icon:"🌅", direction:110, color:"#F5A623", desc:"Warm low sun behind or beside you. Skin looks incredible. Non-negotiable." },
  "overcast":       { label:"Overcast Sky",  time:"Cloudy day",           icon:"☁️", direction:0,   color:"#B0C4DE", desc:"Clouds = giant softbox. Even, flattering, zero harsh shadows." },
  "blue-hour":      { label:"Blue Hour",     time:"20 min after sunset",  icon:"🌆", direction:0,   color:"#4169E1", desc:"Deep blue sky, city lights pop. Only window is 15–20 minutes." },
  "gym-overhead":   { label:"Gym Overhead",  time:"Any time",             icon:"💡", direction:0,   color:"#FFD700", desc:"Face toward the light source. Never turn your back to it." },
  "morning-window": { label:"Morning Light", time:"7–9 AM",               icon:"🌤️", direction:270, color:"#FFF8DC", desc:"Soft directional sun. Clean, natural, and easy to work with." },
  "single-lamp":    { label:"Single Lamp",   time:"Night / indoors",      icon:"🕯️", direction:90,  color:"#FF8C00", desc:"One lamp at face height off to one side. Moody and editorial." },
  "shade":          { label:"Open Shade",    time:"Midday",               icon:"🌳", direction:0,   color:"#98FB98", desc:"Stand in shade facing open sky. Bright but even — best midday option." },
};

// ── POSE DATA ─────────────────────────────────────────────────────────────────
const POSES = [
  { id:1, cat:"gym", name:"Front Double Bicep", vibe:"Peak power", illus:"bicep", featured:true, featuredBg:"linear-gradient(135deg,#1a0a0a,#2d1010)",
    shootTip:"Shoulders DOWN. Flex hard. Lock eyes.",
    steps:["Feet shoulder-width, slight knee bend","Both arms up, elbows bent 90°","Flex hard — fists tight, wrists forward","Chest up, lean very slightly forward","Jaw set, burn into the lens"],
    avoid:"Shoulders up = zero width. Pack them down every time.",
    pro:"15 reps right before. Blood makes veins pop.",
    angle:"Chest height or slight low angle.", lightKey:"gym-overhead", diff:1,
    bodyTips:{ lean:"Wear a fitted tank — shows arm separation clearly", athletic:"This is your best pose. Own it completely", bigger:"Shoot slightly lower angle — emphasizes width over size" },
    before:"Shoulders shrugged, arms straight, looking at the phone",
    after:"Shoulders packed down, arms bent 90°, intense eye contact",
    fixes:["Shrugged shoulders = no width. Push them DOWN","Straight arms = no flex shape. Bend 90° hard","Soft fists = weak energy. Squeeze them tight","Leaning back = smaller look. Lean 5° forward"] },
  { id:2, cat:"gym", name:"Side Chest", vibe:"Shape & depth", illus:"bicep", featured:false,
    shootTip:"Press arm in. Exhale. Twist toward lens.",
    steps:["Turn 90° sideways, near shoulder toward lens","Raise near arm, flex chest hard","Press arm into your side to pop the pec","Twist torso slightly toward camera","Eyes back at lens over your shoulder"],
    avoid:"Full sideways = flat chest. You need that slight twist.",
    pro:"Full exhale first — V-taper sharpens instantly.",
    angle:"Slightly below shoulder height.", lightKey:"side-window", diff:2,
    bodyTips:{ lean:"Works great — shows muscle separation", athletic:"Best pose for chest definition", bigger:"The twist makes your chest look rounder and fuller" },
    before:"Standing fully sideways, no chest activation",
    after:"Twisted 3/4, arm pressed in, pec visibly flexed",
    fixes:["Full profile = flat. Add the twist","No pec activation = nothing to see. Press arm in","Looking forward = dead eyes. Look over shoulder","Feet too close = unstable base. Shoulder-width"] },
  { id:3, cat:"gym", name:"Casual Gym Lean", vibe:"Effortless strength", illus:"lean", featured:true, featuredBg:"linear-gradient(135deg,#0a0a1a,#101028)",
    shootTip:"One shoulder. Ankles crossed. Stay relaxed.",
    steps:["Lean one shoulder on wall or rack","Cross ankles loosely in front","One hand in waistband or pocket, other hanging","Let the pump show naturally — don't over-flex","Look just off-camera or direct — both fire"],
    avoid:"Over-tensing kills it. Relaxed muscle reads bigger than a forced flex.",
    pro:"Shoot immediately post-workout. The pump is the prop.",
    angle:"Slight low angle from mid-chest.", lightKey:"side-window", diff:1,
    bodyTips:{ lean:"This angle makes you look taller and leaner", athletic:"Arms casually relaxed shows natural size", bigger:"Lean harder into the wall — creates a more dynamic silhouette" },
    before:"Flat back against wall, both hands stiff at sides",
    after:"One shoulder lean, ankles crossed, one hand in waistband",
    fixes:["Back flat on wall = stiff. Shoulder only at 30°","Both hands in pockets = closed off. One out","Over-flexing = tryhard look. Stay loose","Midday harsh light = bad. Find a window"] },
  { id:4, cat:"gym", name:"Mid-Lift Action", vibe:"In the zone", illus:"lean", featured:false,
    shootTip:"Look at the weight. Shoot burst. Real reps only.",
    steps:["Set up mid-rep at cable, barbell, or dumbbell","Body fully tensed as if actually lifting","Profile or 3/4 angle to show the movement","Look at the weight — NOT the lens","Shoot burst during actual reps"],
    avoid:"Eye contact at camera during a lift = posed and weak.",
    pro:"Shoot bursts during real sets. Best frames = real effort.",
    angle:"Side-on at waist height.", lightKey:"gym-overhead", diff:1,
    bodyTips:{ lean:"Profile angle shows your build well here", athletic:"The tension in your body is the whole shot", bigger:"3/4 angle is better than pure side for you" },
    before:"Looking at camera, relaxed body, not actually lifting",
    after:"Eyes on weight, body braced, caught mid-rep",
    fixes:["Camera eye contact = breaks reality. Look at weight","Relaxed body = no tension. Actually brace","Wrong angle = misses movement. Go side-on","Staged weight = obvious. Use real weight"] },
  { id:5, cat:"gym", name:"Shirtless Abs", vibe:"Definition close-up", illus:"selfie", featured:false,
    shootTip:"Exhale fully. Slight crunch. Angle up from below.",
    steps:["Hold phone at mid-torso, lens angled up","Exhale fully and brace core hard","Slight crunch — pull ribs toward hips","Relax your face — strain reads as struggle","Adjust light with your free hand"],
    avoid:"Never shoot after eating. Morning or fasted cardio only.",
    pro:"30 crunches right before. Blood flow = visible definition.",
    angle:"Below chest looking up.", lightKey:"morning-window", diff:2,
    bodyTips:{ lean:"Morning light from a side window is perfect", athletic:"Exhale + slight crunch is everything here", bigger:"Lower angle + exhale does more than you think" },
    before:"Camera at eye level, relaxed core, bright bathroom light",
    after:"Camera below chest angled up, fully exhaled, side window light",
    fixes:["Camera too high = no definition angle. Shoot up","After eating = bloated look. Always go fasted","Tense face = trying too hard. Relax completely","Front light = flat. Side window only"] },
  { id:6, cat:"street", name:"Power Walk", vibe:"On a mission", illus:"walk", featured:true, featuredBg:"linear-gradient(135deg,#080d1a,#0f1a2e)",
    shootTip:"Natural pace. Eyes above the lens. Let it swing.",
    steps:["Walk toward camera at your actual pace","Look slightly above the lens — not at it","Shoulders back, arms swinging naturally","Let jacket open and move with you","Shoot burst — pick the mid-stride frame"],
    avoid:"Slowing down or glancing at the camera breaks everything.",
    pro:"Walk PAST the camera too. Frames after passing are gold.",
    angle:"Hip height, angled up — you look taller.", lightKey:"golden-hour", diff:1,
    bodyTips:{ lean:"This angle makes you look long and lean — use it", athletic:"Natural movement shows your physique without trying", bigger:"Walking toward camera is the most flattering moving angle" },
    before:"Slow walking, staring at camera, stiff arms",
    after:"Natural stride, eyes above lens, jacket moving freely",
    fixes:["Slow walk = obvious staging. Keep your actual pace","Eyes at lens mid-walk = breaks candid. Look above it","Stiff arms = robotic. Let them swing naturally","Buttoned jacket = no movement. Leave it open"] },
  { id:7, cat:"street", name:"Corner Lean", vibe:"Relaxed authority", illus:"lean", featured:false,
    shootTip:"30° angle. One shoulder. Look down the street.",
    steps:["Find a corner, post, or doorframe","Lean one shoulder at ~30° — not your whole back","Wall-side foot flat, far foot crossed in front","One hand in pocket, other hanging","Look down the street — not at the camera"],
    avoid:"Facing straight into the wall kills the angle. Always 30–45°.",
    pro:"Brick, concrete, murals — texture adds instant character.",
    angle:"Chest height, framing mid-thigh up.", lightKey:"shade", diff:1,
    bodyTips:{ lean:"Works perfectly — the lean line emphasizes your frame", athletic:"Crossed ankles + one hand in pocket looks naturally cool", bigger:"This angle is very flattering — slightly to the side shows shape well" },
    before:"Back flat against wall, both hands in pockets, looking at camera",
    after:"One shoulder at 30°, ankles crossed, eyes down the street",
    fixes:["Flat back = stiff. Shoulder only at 30°","Both hands in pockets = closed off. One out","Camera eye contact = not candid. Look away","Plain wall = boring. Find texture"] },
  { id:8, cat:"street", name:"Steps Sit", vibe:"Grounded confidence", illus:"seated", featured:false,
    shootTip:"Lean forward. Elbows on knees. Breathe.",
    steps:["Sit slightly off-center on steps or a low wall","Lean forward — elbows on knees, hands loose","Knees natural width apart","Direct eye contact or slightly off","Back of hand on knee as a natural prop"],
    avoid:"Straight back reads tense. Lean forward — always.",
    pro:"Weathered stone or concrete steps = instant character.",
    angle:"Camera at step level or just above.", lightKey:"shade", diff:1,
    bodyTips:{ lean:"Slight lean shows the line of your torso really well", athletic:"Elbows on knees shows forearms and arms naturally", bigger:"Leaning forward creates a strong, grounded look" },
    before:"Sitting upright, legs together, hands in lap, camera above",
    after:"Leaning forward, elbows on knees, camera at step level",
    fixes:["Upright posture = stiff and formal. Lean forward 15°","Legs together = closed off. Open to natural width","Hands in lap = awkward. Elbows on knees","Camera above you = weak angle. Get it to step level"] },
  { id:9, cat:"street", name:"Jacket Adjustment", vibe:"Sharp & intentional", illus:"jacket", featured:false,
    shootTip:"One clean gesture. Shoot mid-adjustment.",
    steps:["Stand square or 3/4 to camera","Reach up and adjust collar, lapel, or cuff","Chin slightly down, eyes toward lens or off","Let the gesture look purposeful — one motion","Shoot the exact moment of adjustment"],
    avoid:"Holding the pose kills it. Shoot mid-natural-adjustment.",
    pro:"Works best with structure — bomber, suit jacket, overcoat.",
    angle:"Mid-torso, straight or 3/4.", lightKey:"golden-hour", diff:1,
    bodyTips:{ lean:"Any structured jacket elongates your frame here", athletic:"Even a fitted bomber works — structure is the key", bigger:"This works great with a well-fitted overcoat" },
    before:"Standing stiffly holding jacket collar for too long",
    after:"Mid-adjustment of lapel, natural expression, 3/4 to camera",
    fixes:["Holding too long = staged. One clean motion only","Wrong outerwear = kills the look. Wear structure","Camera too far = loses the gesture detail","Dead expression = no energy. Find something to think about"] },
  { id:10, cat:"aesthetic", name:"3/4 Portrait", vibe:"Editorial sharp", illus:"portrait", featured:true, featuredBg:"linear-gradient(135deg,#0d0a1a,#1a1028)",
    shootTip:"Body 45° away. Head back. Jaw forward and down.",
    steps:["Turn body 45° away from camera","Rotate head back to face the lens","Drop your near shoulder — tension kills this","Jaw pushed slightly forward and down","Eyes direct into lens — neutral to slight smirk"],
    avoid:"Straight-on is the flattest, worst angle for men. Always 3/4.",
    pro:"Memorize this one. Works everywhere. Every time.",
    angle:"Camera at chin height. Never above eye level.", lightKey:"side-window", diff:1,
    bodyTips:{ lean:"3/4 makes your shoulders look broader", athletic:"This is universally your strongest angle", bigger:"This angle slims and sharpens everything — always use it" },
    before:"Standing straight on to camera, chin up, flat light",
    after:"Body 45° turned, head rotated back, jaw forward, side light",
    fixes:["Straight-on = flattest angle possible. Turn your body","Chin up = double chin exposure. Forward AND down","Tensed near shoulder = stiff. Drop it","Full smile = kills the edge. Stay neutral to smirk"] },
  { id:11, cat:"aesthetic", name:"Arms Crossed", vibe:"Composed authority", illus:"crossed", featured:false,
    shootTip:"Grip forearms. Chest up. 3/4 angle.",
    steps:["Feet shoulder-width, weight even","Cross arms — grip forearms not biceps","Shoulders back and down, chest slightly out","Turn 3/4 to camera","Jaw forward, slight downward gaze"],
    avoid:"Crossed arms + slouch = defensive. Upright = powerful.",
    pro:"Grip forearms not biceps — shows more muscle through the cross.",
    angle:"Mid-chest height, looking slightly up.", lightKey:"side-window", diff:1,
    bodyTips:{ lean:"Fitted sleeves show your arm lines clearly here", athletic:"Forearm grip shows size and definition", bigger:"This pose reads very strong for broader builds" },
    before:"Arms loosely crossed, slouching, straight-on to camera",
    after:"Tight forearm grip, chest out, 3/4 turn, jaw defined",
    fixes:["Gripping biceps = less visual. Grip forearms","Slouching = defensive. Chest up, shoulders back","Straight-on = no dimension. Always 3/4","Chin up = weak jaw. Push it forward"] },
  { id:12, cat:"aesthetic", name:"Hand on Face", vibe:"Thoughtful intensity", illus:"portrait", featured:false,
    shootTip:"Two fingers. Light touch. Eyes calm and present.",
    steps:["Two fingers against jaw or cheekbone — not whole palm","Elbow on surface or resting on forearm","Turn 3/4, head slightly tilted","Look at camera or slightly past it","Expression: calm, minimal, present"],
    avoid:"Pressing your whole palm into your face distorts features.",
    pro:"Single dark light source from one side makes this cinematic.",
    angle:"Just above eye level, looking slightly down.", lightKey:"single-lamp", diff:1,
    bodyTips:{ lean:"The elegance of this pose suits lean builds perfectly", athletic:"Keep the hand very light — you don't need to add more", bigger:"The thoughtful expression reads well across all builds" },
    before:"Full hand pressed into face, camera below, bright room light",
    after:"Two fingers lightly on jaw, single side lamp, eyes present",
    fixes:["Whole palm = distorted features. Two fingers only","Pressing hard = face squished. Barely touch it","Camera below = looking down at you. Raise it","Bright even light = boring. Use one dark side lamp"] },
  { id:13, cat:"aesthetic", name:"Silhouette", vibe:"Cinematic mood", illus:"goldenstand", featured:false,
    shootTip:"Strong body shape. Light source directly behind you.",
    steps:["Stand in front of window, sunset, or backlit surface","Light source directly behind you","Strong body shape — arms crossed, hands in pockets","Profile or face directly toward the light","Let camera expose for background — you go dark"],
    avoid:"Plain white wall wastes this. You need colored light behind you.",
    pro:"Sunset through venetian blinds = dramatic stripe shadows across your body.",
    angle:"Chest height, straight on or slightly below.", lightKey:"golden-hour", diff:2,
    bodyTips:{ lean:"Any strong pose works — lean builds have great silhouette lines", athletic:"Arms crossed or hands in pockets creates the best shape", bigger:"This is one of the most flattering poses for all body types" },
    before:"Light source to the side, soft shadow, standing casually",
    after:"Light directly behind, strong crossed-arms shape, fully dark",
    fixes:["Light to the side = not a silhouette. Must be behind you","Weak body shape = boring outline. Make a strong pose","Plain background = no color. Find window or sunset","Moving = blurred edges. Hold completely still"] },
  { id:14, cat:"aesthetic", name:"Overhead Floor Shot", vibe:"Unexpected editorial", illus:"overhead", featured:false,
    shootTip:"Floor is 80% of this shot. Choose it carefully.",
    steps:["Lie on back on an interesting surface","One arm above head, other on stomach","Bend one knee, other leg straight","Photographer shoots directly above — top-down only","Look up into lens, expression relaxed"],
    avoid:"Boring floor kills the whole shot. The surface matters more than the pose.",
    pro:"Marble, dark wood, concrete, grass — all hit differently.",
    angle:"Top-down only. That IS the concept.", lightKey:"overcast", diff:2,
    bodyTips:{ lean:"Long limbs look great in this overhead format", athletic:"The body shape reads well from this angle", bigger:"This angle is actually very flattering — try it" },
    before:"Lying stiffly with both legs straight, plain carpet, tense face",
    after:"One knee bent, interesting surface, relaxed expression, true overhead",
    fixes:["Plain floor = wasted shot. Choose the surface first","Both legs straight = rigid. Bend one knee","Tense face = uncomfortable. Breathe and relax","Camera not directly above = distorted. True top-down only"] },
  { id:15, cat:"selfie", name:"Classic High Angle", vibe:"Clean & reliable", illus:"selfie", featured:true, featuredBg:"linear-gradient(135deg,#1a150a,#2a2010)",
    shootTip:"20° above. Chin DOWN and forward. Face the window.",
    steps:["Hold phone 20–30° above eye level","Angle slightly left or right — never dead center","Chin forward AND down — never up","Shoulders visible — pull them back first","Stand facing a window for even face light"],
    avoid:"Camera too high = giant forehead, tiny jaw. 20° max.",
    pro:"Shadow under your jaw defines it. Light above, shadow below chin.",
    angle:"Camera 20–30° above, 15° off center.", lightKey:"morning-window", diff:1,
    bodyTips:{ lean:"This angle shows your jawline and neck well", athletic:"Pulled-back shoulders show your frame through the shot", bigger:"This is one of the most flattering selfie angles for any build" },
    before:"Camera held high, chin tilted up, overhead bathroom light",
    after:"Camera at 20°, chin forward+down, facing window",
    fixes:["Camera too high = distorted. 20–30° only","Chin tilted up = nostrils visible. Push chin DOWN","Dead center = boring. Tilt 15° off center","Overhead light = flat. Always face a window"] },
  { id:16, cat:"selfie", name:"Mirror Full Body", vibe:"Outfit check → fire", illus:"selfie", featured:false,
    shootTip:"Chest height. Weight on one side. Eyes on your reflection.",
    steps:["Stand 4–6 feet from a full-length mirror","Phone at chest height, pointed slightly down","Slight weight shift to one side — not military stance","Free hand in pocket or hanging naturally","Look at your own eyes in the mirror — not the screen"],
    avoid:"Phone covering your face. Tilt it to one side.",
    pro:"Dim room + one side lamp = editorial. Bright bathroom = mugshot.",
    angle:"Phone at chest. Your eyes at top third of frame.", lightKey:"single-lamp", diff:1,
    bodyTips:{ lean:"This angle shows your full proportions and fit", athletic:"Your physique shows well — choose fitted clothes", bigger:"A well-fitted outfit at this angle looks really strong" },
    before:"Phone centered on face, equal weight on both feet, bright light behind",
    after:"Phone at chest offset, weight shifted, side lamp, eyes on mirror",
    fixes:["Phone covers face = useless. Tilt or offset it","Equal weight = military stiff. Shift to one side","Eyes on screen = wrong direction. Look at mirror","Bright back light = silhouette. Light your face, not your back"] },
  { id:17, cat:"selfie", name:"Low Angle Power", vibe:"Dominant & sharp", illus:"selfie", featured:false,
    shootTip:"Chin down. Eyes down into lens. Side light only.",
    steps:["Hold phone at chin or chest level","Look DOWN into the lens — don't tilt head up","Chin still pushed forward","Slight smirk or neutral — never a full smile here","Background neutral or intentional"],
    avoid:"Too low = only nostrils. Chin height is the floor.",
    pro:"This angle naturally sharpens jawlines and defines the neck.",
    angle:"Phone at chin-to-chest, tilted slightly up.", lightKey:"side-window", diff:1,
    bodyTips:{ lean:"Low angle gives you a stronger, more powerful look", athletic:"Your jaw and neck look very defined at this angle", bigger:"This is your best selfie angle — always use it" },
    before:"Camera at chin, head tilted down to look at phone, front light",
    after:"Camera at chin, head neutral, eyes looking DOWN at lens, side light",
    fixes:["Camera too low = nostrils. Start at chin height","Tilting head down = double chin. Head neutral, eyes down","Full smile = wrong energy. Neutral or slight smirk","Front light = flat jaw. Side light every time"] },
  { id:18, cat:"formal", name:"Executive Stand", vibe:"Boardroom presence", illus:"portrait", featured:true, featuredBg:"linear-gradient(135deg,#080d0a,#0f1a12)",
    shootTip:"3/4 angle. Jaw forward. Suit fitted.",
    steps:["Feet shoulder-width, weight even","Jacket buttoned, shoulders set perfectly","Hands clasped at belt OR one in pocket","Turn 3/4 to camera — never straight on","Jaw forward, chin parallel to ground"],
    avoid:"Jacket bunching at shoulders kills the silhouette. Must be tailored.",
    pro:"A fitted suit shot correctly looks like a magazine cover. Fit is 90%.",
    angle:"Mid-chest height. Never above.", lightKey:"side-window", diff:1,
    bodyTips:{ lean:"A well-fitted suit makes lean builds look incredibly sharp", athletic:"Single-button jacket shows your V-shape perfectly", bigger:"Double-breasted or structured suits are your friend here" },
    before:"Straight on to camera, jacket too big, hands awkward at sides",
    after:"3/4 angle, fitted jacket, hands clasped at belt, jaw defined",
    fixes:["Straight-on = no shape. 3/4 always for suits","Jacket too big = cheap look. Non-negotiable fit","Hands dead at sides = uncertain. Clasp at belt","Chin tilted up = weaker authority. Keep it parallel"] },
  { id:19, cat:"formal", name:"Jacket Over Shoulder", vibe:"After the meeting", illus:"jacket", featured:false,
    shootTip:"Two fingers. Let it drape. Weight on one leg.",
    steps:["Hook jacket on two fingers over one shoulder","Turn 3/4, free hand in trouser pocket","Roll shirt sleeves one or two turns","Weight shifted to one leg — not rigid","Eyes at camera or slightly into distance"],
    avoid:"Jacket draped awkwardly breaks it. Let it fall clean off two fingers.",
    pro:"Loosened tie + this pose = the iconic done-with-business shot.",
    angle:"Full or 3/4 length. Mid-chest height.", lightKey:"golden-hour", diff:1,
    bodyTips:{ lean:"Rolled sleeves show forearms which works great", athletic:"Natural relaxed stance shows your build through the shirt", bigger:"A well-fitted shirt + jacket combo reads very sharp here" },
    before:"Jacket draped over whole arm, equal weight on both feet, stiff",
    after:"Jacket on two fingers, weight shifted, sleeves rolled, relaxed",
    fixes:["Jacket on whole arm = messy. Two fingers, drape clean","Equal weight = stiff. Shift to one leg","Sleeves down = too formal for this pose. Roll once","Jacket too big = ruins the whole thing. Tailored only"] },
  { id:20, cat:"outdoor", name:"Golden Hour Stand", vibe:"Cinematic warmth", illus:"goldenstand", featured:true, featuredBg:"linear-gradient(135deg,#1a1000,#2a1e00)",
    shootTip:"Sun behind you at 45°. Look into the distance. Those 20 minutes.",
    steps:["Sun at your back, 45° behind you","Open field, rooftop, or elevated spot","Arms relaxed — one hand in pocket","Look into the distance — not at camera","Silhouette OR expose for face with rim glow"],
    avoid:"Sun directly in your face = squinting + blown exposure.",
    pro:"The 20 minutes before sunset. Set a reminder. Non-negotiable.",
    angle:"Hip height against the sky = cinematic.", lightKey:"golden-hour", diff:1,
    bodyTips:{ lean:"Long limbs look incredible against a glowing sky", athletic:"The rim light outlines your build perfectly", bigger:"Silhouette mode is the most flattering option for all builds" },
    before:"Facing the sun, squinting, shot at eye level, midday",
    after:"Sun behind at 45°, rim glow visible, looking into distance, low angle",
    fixes:["Sun in face = squinting. Must be behind you","Looking at camera = breaks the cinematic feel","Camera at eye level = flat. Get it low to show sky","Missing the window = no magic light. Plan for 20 min before sunset"] },
  { id:21, cat:"outdoor", name:"Nature Lean", vibe:"Grounded, natural", illus:"lean", featured:false,
    shootTip:"One shoulder. Neutrals. Look into the distance.",
    steps:["Find a large tree, rock face, or natural element","One shoulder lean, ankles crossed","Hands in pockets or one touching the surface","Look down or into the distance","Give the environment room — don't center too tight"],
    avoid:"Bright or loud clothes fight the background. Neutrals always win.",
    pro:"Position under tree canopy — dappled light is a natural spotlight.",
    angle:"Chest height, tilted slightly up.", lightKey:"overcast", diff:1,
    bodyTips:{ lean:"Neutral earth tones complement your frame in nature", athletic:"The lean shows your natural relaxed build perfectly", bigger:"Overcast light is genuinely flattering — use it" },
    before:"Centered tight in frame, bright clothing, midday harsh sun",
    after:"Off-center, neutral outfit, overcast light, looking into distance",
    fixes:["Bright clothes = fights nature. Earth tones only","Too centered = no environment. Back up 3 steps","Midday sun = harsh shadows. Wait for overcast or shade","Looking at camera = breaks the natural mood"] },
  { id:22, cat:"outdoor", name:"Rooftop Overlook", vibe:"King of the city", illus:"goldenstand", featured:false,
    shootTip:"Back to camera OR 3/4. City behind you. Blue hour.",
    steps:["Stand at railing or ledge, city skyline behind you","Back to camera + skyline OR 3/4 with city over shoulder","Arms on railing or hanging naturally","No forced expression — let the context carry it","Give the skyline breathing room in frame"],
    avoid:"Cropping out the skyline defeats the whole purpose.",
    pro:"Blue hour — 15–20 min after sunset. City lights pop. Plan for it.",
    angle:"Wide. Camera slightly below you against the sky.", lightKey:"blue-hour", diff:1,
    bodyTips:{ lean:"Back-to-camera shows your natural posture and build", athletic:"3/4 angle with city behind shows your profile strongly", bigger:"The wide shot with sky is very flattering for all builds" },
    before:"Too zoomed in, skyline cropped, midday flat sky, forced pose",
    after:"Wide shot, skyline breathing room, blue hour, natural stance",
    fixes:["Too tight = no city visible. Step back or go wider","Forced pose = out of place. Stay completely natural","Wrong time = flat grey sky. Blue hour only","Centered = static. Use rule of thirds — stand off to one side"] },
];

// ── PROGRESS SYSTEM ───────────────────────────────────────────────────────────
// Tracked in memory for the session
function useProgress() {
  const [practiced, setPracticed] = useState(new Set());
  const practice = (id) => setPracticed(prev => new Set([...prev, id]));
  return { practiced, practice, count: practiced.size };
}

// ── LIGHTING DIAL ─────────────────────────────────────────────────────────────
function LightDial({ lightKey }) {
  const s = LIGHTING[lightKey]; if (!s) return null;
  const rad = s.direction * Math.PI / 180;
  const cx=60,cy=60,r=38,lx=cx+r*Math.sin(rad),ly=cy-r*Math.cos(rad);
  return (
    <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:16, padding:18, display:"flex", gap:16, alignItems:"center" }}>
      <svg width="120" height="120" viewBox="0 0 120 120" style={{ flexShrink:0 }}>
        <circle cx="60" cy="60" r="38" fill="#161616" stroke={C.border} strokeWidth="1.5"/>
        {["N","E","S","W"].map((d,i)=>{
          const a=i*90*Math.PI/180;
          return <text key={d} x={60+48*Math.sin(a)} y={64-48*Math.cos(a)} textAnchor="middle" fill={C.muted} fontSize="8" fontFamily="DM Sans">{d}</text>;
        })}
        {/* person */}
        <circle cx="60" cy="50" r="7" fill={C.dim} stroke={C.borderHi} strokeWidth="1.5"/>
        <line x1="60" y1="57" x2="60" y2="76" stroke={C.borderHi} strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="60" y1="63" x2="52" y2="70" stroke={C.borderHi} strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="60" y1="63" x2="68" y2="70" stroke={C.borderHi} strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="60" y1="76" x2="54" y2="86" stroke={C.borderHi} strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="60" y1="76" x2="66" y2="86" stroke={C.borderHi} strokeWidth="1.5" strokeLinecap="round"/>
        {/* light */}
        <circle cx={lx} cy={ly} r="14" fill={s.color} opacity="0.15"/>
        <circle cx={lx} cy={ly} r="8" fill={s.color} opacity="0.9"/>
        <line x1={lx} y1={ly} x2="60" y2="54" stroke={s.color} strokeWidth="1.5" strokeDasharray="3 2" opacity="0.7"/>
      </svg>
      <div style={{ flex:1 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:5 }}>
          <span style={{ fontSize:18 }}>{s.icon}</span>
          <span style={{ fontFamily:"'Playfair Display',serif", fontSize:14, color:C.text, fontWeight:600 }}>{s.label}</span>
        </div>
        <div style={{ fontSize:10, color:C.gold, fontWeight:600, letterSpacing:".07em", marginBottom:7 }}>⏰ {s.time.toUpperCase()}</div>
        <div style={{ fontSize:12, color:"#A8A49C", lineHeight:1.6 }}>{s.desc}</div>
      </div>
    </div>
  );
}

// ── COUNTDOWN TIMER ───────────────────────────────────────────────────────────
function Timer({ onClose }) {
  const [sel,setSel]=useState(10),[secs,setSecs]=useState(10),[running,setRunning]=useState(false),[done,setDone]=useState(false);
  const ref=useRef(null);
  const start=(s)=>{ setSecs(s);setRunning(true);setDone(false);let c=s;ref.current=setInterval(()=>{ c--;setSecs(c);if(c<=0){clearInterval(ref.current);setRunning(false);setDone(true);}},1000);};
  useEffect(()=>()=>clearInterval(ref.current),[]);
  const reset=()=>{clearInterval(ref.current);setRunning(false);setDone(false);setSecs(sel);};
  const r=78,circ=2*Math.PI*r,prog=done?1:running?1-secs/sel:0;
  return (
    <div style={{ position:"fixed",inset:0,zIndex:200,background:"rgba(0,0,0,0.98)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center" }}>
      <button onClick={onClose} style={{ position:"absolute",top:24,right:24,background:"none",border:`1px solid ${C.border}`,borderRadius:"50%",width:40,height:40,color:C.muted,fontSize:18,cursor:"pointer" }}>✕</button>
      <div style={{ fontFamily:"'Playfair Display',serif",fontSize:11,letterSpacing:".3em",color:C.gold,marginBottom:40,textTransform:"uppercase" }}>Pose Timer</div>
      <div style={{ position:"relative",width:196,height:196,marginBottom:40 }}>
        <svg width="196" height="196" style={{ transform:"rotate(-90deg)" }}>
          <circle cx="98" cy="98" r={r} fill="none" stroke={C.dim} strokeWidth="3"/>
          <circle cx="98" cy="98" r={r} fill="none" stroke={C.gold} strokeWidth="3" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ*(1-prog)} style={{ transition:running?"stroke-dashoffset 1s linear":"none" }}/>
        </svg>
        <div style={{ position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center" }}>
          {done?<><div style={{ fontSize:50 }}>📸</div><div style={{ fontSize:12,color:C.gold,marginTop:6,letterSpacing:".12em" }}>SHOOT NOW</div></>
          :<div style={{ fontFamily:"'Playfair Display',serif",fontSize:70,fontWeight:700,color:secs<=3&&running?C.gold:C.text,lineHeight:1,transition:"color .3s" }}>{secs}</div>}
        </div>
      </div>
      {!running&&!done&&<div style={{ display:"flex",gap:10,marginBottom:30 }}>{[3,5,10].map(s=><button key={s} onClick={()=>{setSel(s);setSecs(s);}} style={{ width:54,height:54,borderRadius:"50%",background:sel===s?C.gold:C.card,border:`1px solid ${sel===s?C.gold:C.border}`,color:sel===s?C.bg:C.muted,fontSize:16,fontWeight:700,cursor:"pointer",fontFamily:"'Playfair Display',serif",transition:"all .15s" }}>{s}s</button>)}</div>}
      <div style={{ display:"flex",gap:10 }}>
        {!running&&!done&&<button onClick={()=>start(sel)} style={{ background:C.gold,border:"none",borderRadius:14,color:C.bg,padding:"14px 44px",fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:16,cursor:"pointer" }}>Start</button>}
        {(running||done)&&<button onClick={reset} style={{ background:"none",border:`1px solid ${C.border}`,borderRadius:14,color:C.muted,padding:"14px 30px",fontSize:14,cursor:"pointer",fontFamily:"'Playfair Display',serif" }}>Reset</button>}
        {done&&<button onClick={()=>start(sel)} style={{ background:C.gold,border:"none",borderRadius:14,color:C.bg,padding:"14px 30px",fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:14,cursor:"pointer" }}>Again</button>}
      </div>
    </div>
  );
}

// ── SHOOT MODE (full screen distraction-free) ─────────────────────────────────
function ShootMode({ pose, onClose, onTimer, bodyType }) {
  const cat = CAT[pose.cat];
  const bodyTip = pose.bodyTips?.[bodyType];
  return (
    <div style={{ position:"fixed",inset:0,zIndex:150,background:C.bg,display:"flex",flexDirection:"column" }}>
      {/* Top */}
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"20px 20px 0" }}>
        <button onClick={onClose} style={{ background:"none",border:`1px solid ${C.border}`,borderRadius:"50%",width:38,height:38,color:C.muted,fontSize:18,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}>✕</button>
        <div style={{ fontFamily:"'Playfair Display',serif",fontSize:11,letterSpacing:".2em",color:C.muted,textTransform:"uppercase" }}>Shoot Mode</div>
        <button onClick={onTimer} style={{ background:C.gold,border:"none",borderRadius:20,padding:"8px 16px",color:C.bg,fontSize:12,fontWeight:700,cursor:"pointer" }}>⏱ Timer</button>
      </div>

      {/* Big silhouette */}
      <div style={{ flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"0 40px",gap:0 }}>
        <div style={{ width:160,height:240,marginBottom:0,filter:`drop-shadow(0 0 40px ${cat.color}40)` }}>
          {SIL[pose.illus]?.(cat.color) || SIL.portrait(cat.color)}
        </div>
      </div>

      {/* Bottom panel */}
      <div style={{ padding:"0 24px 40px" }}>
        <div style={{ fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:700,color:C.text,marginBottom:4,textAlign:"center" }}>{pose.name}</div>

        {/* THE one tip */}
        <div style={{ background:`linear-gradient(135deg,${cat.dim},transparent)`,border:`1px solid ${cat.color}30`,borderLeft:`3px solid ${cat.color}`,borderRadius:"0 14px 14px 0",padding:"14px 18px",marginBottom:12,textAlign:"left" }}>
          <div style={{ fontSize:9,fontWeight:700,color:cat.color,letterSpacing:".12em",marginBottom:5 }}>⚡ KEY TIP</div>
          <div style={{ fontSize:15,color:C.text,fontWeight:600,lineHeight:1.5 }}>{pose.shootTip}</div>
        </div>

        {/* Body type tip */}
        {bodyTip && (
          <div style={{ background:C.goldDim,border:`1px solid ${C.goldMid}`,borderRadius:12,padding:"11px 16px",textAlign:"left" }}>
            <div style={{ fontSize:9,fontWeight:700,color:C.gold,letterSpacing:".1em",marginBottom:4 }}>
              {bodyType==="lean"?"📏 FOR LEAN BUILDS":bodyType==="athletic"?"💪 FOR ATHLETIC BUILDS":"🏋️ FOR BIGGER BUILDS"}
            </div>
            <div style={{ fontSize:13,color:"#C8C0A8",lineHeight:1.5 }}>{bodyTip}</div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── BEFORE / AFTER ────────────────────────────────────────────────────────────
function BeforeAfter({ pose }) {
  const [side, setSide] = useState("after");
  const cat = CAT[pose.cat];
  return (
    <div style={{ background:C.card,border:`1px solid ${C.border}`,borderRadius:16,overflow:"hidden" }}>
      <div style={{ display:"flex" }}>
        {["before","after"].map(s=>(
          <button key={s} onClick={()=>setSide(s)} style={{ flex:1,padding:"11px 0",background:side===s?(s==="after"?cat.color:C.red):"transparent",border:"none",color:side===s?"#fff":C.muted,fontSize:11,fontWeight:700,cursor:"pointer",letterSpacing:".1em",textTransform:"uppercase",transition:"all .2s" }}>
            {s==="before"?"✕ Wrong":"✓ Right"}
          </button>
        ))}
      </div>
      <div style={{ padding:"20px",minHeight:100 }}>
        <div style={{ fontSize:14,color:side==="after"?"#B4C8B8":"#C8B4B4",lineHeight:1.65,fontStyle:"italic" }}>
          "{side==="before"?pose.before:pose.after}"
        </div>
      </div>
    </div>
  );
}

// ── DETAIL SCREEN ─────────────────────────────────────────────────────────────
function Detail({ pose, onBack, saved, onToggleSave, bodyType, onPracticed, practiced }) {
  const [tab,setTab]=useState("guide");
  const [shootMode,setShootMode]=useState(false);
  const [showTimer,setShowTimer]=useState(false);
  const cat=CAT[pose.cat];

  const handleShoot=()=>{ setShootMode(true); onPracticed(pose.id); };

  return (
    <>
      <div style={{ minHeight:"100vh",background:C.bg,color:C.text,display:"flex",flexDirection:"column" }}>
        {/* Hero */}
        <div style={{ background:`radial-gradient(ellipse 80% 90% at 50% 30%,${cat.dim},transparent)`,borderBottom:`1px solid ${C.border}` }}>
          <div style={{ padding:"16px 20px 0",display:"flex",justifyContent:"space-between",alignItems:"center" }}>
            <button onClick={onBack} style={{ background:C.surface,border:`1px solid ${C.border}`,borderRadius:"50%",width:38,height:38,color:C.text,fontSize:20,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}>‹</button>
            <div style={{ fontSize:10,fontWeight:600,color:cat.color,letterSpacing:".12em",background:cat.dim,padding:"4px 12px",borderRadius:20 }}>{cat.label.toUpperCase()}</div>
            <button onClick={onToggleSave} style={{ background:saved?`${C.gold}18`:C.surface,border:`1px solid ${saved?C.gold:C.border}`,borderRadius:12,padding:"8px 14px",color:saved?C.gold:C.muted,fontSize:18,cursor:"pointer",transition:"all .2s" }}>
              {saved?"♥":"♡"}
            </button>
          </div>

          {/* Silhouette illustration */}
          <div style={{ display:"flex",justifyContent:"center",padding:"16px 0 8px",height:160 }}>
            <div style={{ width:pose.illus==="overhead"?200:100,filter:`drop-shadow(0 0 20px ${cat.color}30)` }}>
              {SIL[pose.illus]?.(cat.color)||SIL.portrait(cat.color)}
            </div>
          </div>

          <div style={{ padding:"0 24px 16px",textAlign:"center" }}>
            <div style={{ fontFamily:"'Playfair Display',serif",fontSize:26,fontWeight:700,color:C.text,marginBottom:3 }}>{pose.name}</div>
            <div style={{ fontSize:12,color:C.muted,fontStyle:"italic",marginBottom:16 }}>{pose.vibe}</div>
            {/* Shoot mode CTA */}
            <button onClick={handleShoot} style={{ background:cat.color,border:"none",borderRadius:14,color:"#fff",padding:"13px 32px",fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:15,cursor:"pointer",width:"100%",letterSpacing:".04em",boxShadow:`0 4px 24px ${cat.color}40` }}>
              ▶ Enter Shoot Mode
            </button>
            {practiced && <div style={{ fontSize:10,color:C.green,marginTop:8,letterSpacing:".08em" }}>✓ PRACTICED</div>}
          </div>

          <div style={{ height:1,background:`linear-gradient(90deg,transparent,${C.gold}40,transparent)` }}/>
          <div style={{ display:"flex",background:C.surface }}>
            {[["guide","Guide"],["fixes","Fixes"],["light","Light"]].map(([id,label])=>(
              <button key={id} onClick={()=>setTab(id)} style={{ flex:1,background:"none",border:"none",padding:"12px 0",fontSize:11,fontWeight:600,cursor:"pointer",letterSpacing:".08em",color:tab===id?C.gold:C.muted,borderBottom:tab===id?`2px solid ${C.gold}`:`2px solid transparent`,transition:"all .15s",textTransform:"uppercase",fontFamily:"'Playfair Display',serif" }}>{label}</button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <div style={{ flex:1,padding:"18px",display:"flex",flexDirection:"column",gap:10,overflowY:"auto" }}>
          {tab==="guide"&&<>
            {/* Body type tip */}
            {pose.bodyTips?.[bodyType]&&(
              <div style={{ background:C.goldDim,border:`1px solid ${C.goldMid}`,borderRadius:12,padding:"13px 16px",display:"flex",gap:10,alignItems:"flex-start" }}>
                <span style={{ fontSize:16 }}>{bodyType==="lean"?"📏":bodyType==="athletic"?"💪":"🏋️"}</span>
                <div>
                  <div style={{ fontSize:9,fontWeight:700,color:C.gold,letterSpacing:".1em",marginBottom:4 }}>YOUR BUILD</div>
                  <div style={{ fontSize:13,color:"#C8C0A8",lineHeight:1.55 }}>{pose.bodyTips[bodyType]}</div>
                </div>
              </div>
            )}
            {pose.steps.map((s,i)=>(
              <div key={i} style={{ background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:"14px 16px",display:"flex",gap:14,alignItems:"flex-start" }}>
                <div style={{ fontFamily:"'Playfair Display',serif",fontSize:20,color:C.gold,minWidth:22,lineHeight:1,flexShrink:0 }}>{i+1}</div>
                <span style={{ fontSize:14,color:"#D4D0C8",lineHeight:1.6 }}>{s}</span>
              </div>
            ))}
            <div style={{ background:C.redDim,border:`1px solid ${C.red}28`,borderLeft:`2px solid ${C.red}`,borderRadius:"0 12px 12px 0",padding:"13px 16px" }}>
              <div style={{ fontSize:9,fontWeight:700,color:C.red,letterSpacing:".12em",marginBottom:5 }}>✕  AVOID</div>
              <div style={{ fontSize:13,color:"#C8B4B4",lineHeight:1.6 }}>{pose.avoid}</div>
            </div>
            <div style={{ background:C.greenDim,border:`1px solid ${C.green}28`,borderLeft:`2px solid ${C.green}`,borderRadius:"0 12px 12px 0",padding:"13px 16px" }}>
              <div style={{ fontSize:9,fontWeight:700,color:C.green,letterSpacing:".12em",marginBottom:5 }}>⚡  PRO SECRET</div>
              <div style={{ fontSize:13,color:"#B4C8B8",lineHeight:1.6 }}>{pose.pro}</div>
            </div>
            <BeforeAfter pose={pose}/>
          </>}
          {tab==="fixes"&&(
            <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
              <div style={{ fontSize:11,color:C.muted,marginBottom:4,lineHeight:1.6 }}>Most common mistakes men make with this pose.</div>
              {pose.fixes.map((fix,i)=>{
                const [mistake,...rest]=fix.split("=");const solution=rest.join("=");
                return (
                  <div key={i} style={{ background:C.card,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden" }}>
                    <div style={{ background:C.redDim,borderBottom:`1px solid ${C.red}15`,padding:"10px 16px",display:"flex",alignItems:"center",gap:10 }}>
                      <span style={{ fontSize:11,color:C.red,fontWeight:700 }}>✕</span>
                      <span style={{ fontSize:13,color:"#C8B4B4",fontWeight:500 }}>{mistake.trim()}</span>
                    </div>
                    <div style={{ background:C.greenDim,padding:"10px 16px",display:"flex",alignItems:"center",gap:10 }}>
                      <span style={{ fontSize:11,color:C.green,fontWeight:700 }}>✓</span>
                      <span style={{ fontSize:13,color:"#B4C8B8",fontWeight:500 }}>{solution.trim()}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          {tab==="light"&&<LightDial lightKey={pose.lightKey}/>}
        </div>
      </div>

      {shootMode&&<ShootMode pose={pose} onClose={()=>setShootMode(false)} onTimer={()=>setShowTimer(true)} bodyType={bodyType}/>}
      {showTimer&&<Timer onClose={()=>setShowTimer(false)}/>}
    </>
  );
}

// ── HOME SCREENS ──────────────────────────────────────────────────────────────
const BOTTOM_TABS = [
  { id:"explore", label:"Explore", icon:"✦" },
  { id:"saved",   label:"Saved",   icon:"♥" },
  { id:"profile", label:"Profile", icon:"◎" },
];

function ProgressRing({ count, total=22 }) {
  const r=28,circ=2*Math.PI*r,prog=Math.min(count/total,1);
  return (
    <div style={{ position:"relative",width:72,height:72 }}>
      <svg width="72" height="72" style={{ transform:"rotate(-90deg)" }}>
        <circle cx="36" cy="36" r={r} fill="none" stroke={C.dim} strokeWidth="3"/>
        <circle cx="36" cy="36" r={r} fill="none" stroke={C.gold} strokeWidth="3" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ*(1-prog)} style={{ transition:"stroke-dashoffset .6s ease" }}/>
      </svg>
      <div style={{ position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center" }}>
        <div style={{ fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:C.gold,lineHeight:1 }}>{count}</div>
        <div style={{ fontSize:8,color:C.muted,letterSpacing:".06em" }}>POSES</div>
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("explore");
  const [detail, setDetail] = useState(null);
  const [cat, setCat] = useState("all");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState(new Set());
  const [bodyType, setBodyType] = useState("athletic");
  const [showTimer, setShowTimer] = useState(false);
  const { practiced, practice, count } = useProgress();

  const toggleSave=(id)=>setSaved(prev=>{ const n=new Set(prev);n.has(id)?n.delete(id):n.add(id);return n; });

  const featured = POSES.filter(p=>p.featured);
  const pool = tab==="saved" ? POSES.filter(p=>saved.has(p.id)) : POSES;
  const filtered = pool.filter(p=>
    (cat==="all"||p.cat===cat)&&
    (!search||[p.name,p.vibe].some(s=>s.toLowerCase().includes(search.toLowerCase())))
  );

  if (detail) return (
    <Detail pose={detail} onBack={()=>setDetail(null)}
      saved={saved.has(detail.id)} onToggleSave={()=>toggleSave(detail.id)}
      bodyType={bodyType} onPracticed={practice} practiced={practiced.has(detail.id)}
    />
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        body{background:${C.bg};font-family:'DM Sans',sans-serif;color:${C.text};overflow-x:hidden;}
        ::-webkit-scrollbar{width:2px;}::-webkit-scrollbar-track{background:transparent;}::-webkit-scrollbar-thumb{background:${C.dim};}
        input::placeholder{color:${C.dim};}
      `}</style>
      {showTimer&&<Timer onClose={()=>setShowTimer(false)}/>}

      <div style={{ minHeight:"100vh",background:C.bg,paddingBottom:72 }}>

        {/* ── EXPLORE TAB ── */}
        {tab==="explore"&&<>
          {/* Header */}
          <div style={{ padding:"48px 20px 0",background:`radial-gradient(ellipse 120% 40% at 50% 0%,#C9A84C06,transparent)` }}>
            <div style={{ maxWidth:500,margin:"0 auto" }}>
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:20 }}>
                <div>
                  <div style={{ fontFamily:"'Playfair Display',serif",fontSize:48,fontWeight:800,color:C.text,letterSpacing:"-.02em",lineHeight:1 }}>LORE</div>
                  <div style={{ height:2,background:`linear-gradient(90deg,${C.gold},transparent)`,width:60,marginTop:4 }}/>
                  <div style={{ fontSize:11,color:C.muted,marginTop:5,letterSpacing:".04em" }}>Every legend needs a look.</div>
                </div>
                <button onClick={()=>setShowTimer(true)} style={{ background:C.goldDim,border:`1px solid ${C.goldMid}`,borderRadius:12,padding:"10px 14px",color:C.gold,fontSize:12,fontWeight:600,cursor:"pointer",letterSpacing:".04em" }}>⏱ Timer</button>
              </div>

              {/* Body type selector */}
              <div style={{ marginBottom:20 }}>
                <div style={{ fontSize:9,fontWeight:700,color:C.muted,letterSpacing:".12em",marginBottom:8 }}>YOUR BUILD</div>
                <div style={{ display:"flex",gap:6 }}>
                  {[["lean","📏 Lean"],["athletic","💪 Athletic"],["bigger","🏋️ Bigger"]].map(([id,label])=>(
                    <button key={id} onClick={()=>setBodyType(id)} style={{ flex:1,padding:"9px 0",background:bodyType===id?C.gold:"transparent",border:`1px solid ${bodyType===id?C.gold:C.border}`,borderRadius:10,color:bodyType===id?C.bg:C.muted,fontSize:11,fontWeight:600,cursor:"pointer",transition:"all .2s",letterSpacing:".03em" }}>{label}</button>
                  ))}
                </div>
              </div>

              {/* Search */}
              <div style={{ position:"relative",marginBottom:20 }}>
                <span style={{ position:"absolute",left:14,top:"50%",transform:"translateY(-50%)",color:C.dim,fontSize:15 }}>⌕</span>
                <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search poses..."
                  style={{ width:"100%",background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:"11px 14px 11px 38px",color:C.text,fontSize:14,outline:"none",transition:"border-color .2s" }}
                  onFocus={e=>e.target.style.borderColor=C.gold} onBlur={e=>e.target.style.borderColor=C.border}/>
              </div>
            </div>
          </div>

          <div style={{ maxWidth:500,margin:"0 auto",padding:"0 20px" }}>
            {/* Featured editorial cards */}
            {!search&&cat==="all"&&<>
              <div style={{ fontSize:9,fontWeight:700,color:C.muted,letterSpacing:".14em",marginBottom:12 }}>FEATURED</div>
              <div style={{ display:"flex",gap:12,overflowX:"auto",paddingBottom:4,marginBottom:24 }}>
                {featured.map(p=>{
                  const c=CAT[p.cat];
                  return (
                    <div key={p.id} onClick={()=>setDetail(p)}
                      style={{ minWidth:200,background:p.featuredBg||C.card,border:`1px solid ${c.color}25`,borderRadius:18,padding:"18px",cursor:"pointer",flexShrink:0,position:"relative",overflow:"hidden",transition:"transform .2s" }}
                      onMouseEnter={e=>e.currentTarget.style.transform="scale(1.02)"}
                      onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}
                    >
                      {/* Illustration */}
                      <div style={{ height:100,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:12 }}>
                        <div style={{ width:60,filter:`drop-shadow(0 0 12px ${c.color}50)` }}>
                          {SIL[p.illus]?.(c.color)||SIL.portrait(c.color)}
                        </div>
                      </div>
                      <div style={{ fontSize:9,fontWeight:700,color:c.color,letterSpacing:".1em",marginBottom:5 }}>{c.icon} {c.label.toUpperCase()}</div>
                      <div style={{ fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:C.text,lineHeight:1.2,marginBottom:3 }}>{p.name}</div>
                      <div style={{ fontSize:11,color:C.muted,fontStyle:"italic" }}>{p.vibe}</div>
                      {practiced.has(p.id)&&<div style={{ position:"absolute",top:12,right:12,fontSize:10,color:C.green }}>✓</div>}
                    </div>
                  );
                })}
              </div>
            </>}

            {/* Category pills */}
            <div style={{ display:"flex",gap:6,overflowX:"auto",paddingBottom:4,marginBottom:16 }}>
              {[{id:"all",label:"All",icon:"✦"},...Object.entries(CAT).map(([id,v])=>({id,label:v.label,icon:v.icon}))].map(c=>{
                const active=cat===c.id;
                const color=c.id==="all"?C.gold:CAT[c.id]?.color||C.gold;
                return (
                  <button key={c.id} onClick={()=>setCat(c.id)} style={{ background:active?color:"transparent",border:`1px solid ${active?color:C.border}`,borderRadius:20,padding:"7px 14px",color:active?C.bg:C.muted,fontSize:11,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap",letterSpacing:".04em",display:"flex",alignItems:"center",gap:4,transition:"all .2s",boxShadow:active?`0 0 14px ${color}35`:"none" }}>
                    <span style={{ fontSize:12 }}>{c.icon}</span>{c.label}
                  </button>
                );
              })}
            </div>

            <div style={{ fontSize:10,fontWeight:600,color:C.dim,letterSpacing:".12em",marginBottom:12 }}>{filtered.length} POSES</div>

            {/* Pose list */}
            <div style={{ display:"flex",flexDirection:"column",gap:1 }}>
              {filtered.map(p=>{
                const c=CAT[p.cat];
                return (
                  <div key={p.id} onClick={()=>setDetail(p)}
                    style={{ background:C.card,borderBottom:`1px solid ${C.border}`,padding:"16px",cursor:"pointer",display:"flex",alignItems:"center",gap:14,transition:"background .15s" }}
                    onMouseEnter={e=>e.currentTarget.style.background=C.surface}
                    onMouseLeave={e=>e.currentTarget.style.background=C.card}
                  >
                    <div style={{ width:48,height:48,borderRadius:12,flexShrink:0,background:`radial-gradient(circle,${c.dim},transparent)`,border:`1px solid ${c.color}20`,display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",padding:4 }}>
                      <div style={{ width:"100%",height:"100%",opacity:.9 }}>{SIL[p.illus]?.(c.color)||SIL.portrait(c.color)}</div>
                    </div>
                    <div style={{ flex:1,minWidth:0 }}>
                      <div style={{ fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:700,color:C.text,marginBottom:2,lineHeight:1.2 }}>{p.name}</div>
                      <div style={{ fontSize:11,color:C.muted,fontStyle:"italic" }}>{p.vibe}</div>
                    </div>
                    <div style={{ display:"flex",flexDirection:"column",alignItems:"flex-end",gap:5,flexShrink:0 }}>
                      {practiced.has(p.id)&&<span style={{ fontSize:10,color:C.green }}>✓</span>}
                      {saved.has(p.id)&&<span style={{ fontSize:11,color:C.gold }}>♥</span>}
                      <div style={{ fontSize:8,fontWeight:700,color:c.color,background:c.dim,padding:"2px 7px",borderRadius:8,letterSpacing:".06em" }}>{c.label.toUpperCase()}</div>
                      <div style={{ display:"flex",gap:2 }}>{[1,2,3].map(i=><div key={i} style={{ width:5,height:5,borderRadius:"50%",background:i<=p.diff?c.color:C.dim }}/>)}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {filtered.length===0&&(
              <div style={{ textAlign:"center",padding:"60px 0" }}>
                <div style={{ fontFamily:"'Playfair Display',serif",fontSize:24,color:C.dim,marginBottom:6 }}>No poses found</div>
                <div style={{ fontSize:12,color:C.muted }}>Try a different search or category</div>
              </div>
            )}
          </div>
        </>}

        {/* ── SAVED TAB ── */}
        {tab==="saved"&&(
          <div style={{ maxWidth:500,margin:"0 auto",padding:"48px 20px 0" }}>
            <div style={{ fontFamily:"'Playfair Display',serif",fontSize:32,fontWeight:800,color:C.text,marginBottom:4 }}>Saved</div>
            <div style={{ height:2,background:`linear-gradient(90deg,${C.gold},transparent)`,width:40,marginBottom:20 }}/>
            {saved.size===0?(
              <div style={{ textAlign:"center",padding:"80px 0" }}>
                <div style={{ fontSize:40,marginBottom:12 }}>♡</div>
                <div style={{ fontFamily:"'Playfair Display',serif",fontSize:20,color:C.dim,marginBottom:6 }}>Nothing saved yet</div>
                <div style={{ fontSize:12,color:C.muted }}>Tap ♡ on any pose to save it here</div>
              </div>
            ):(
              <div style={{ display:"flex",flexDirection:"column",gap:1 }}>
                {POSES.filter(p=>saved.has(p.id)).map(p=>{
                  const c=CAT[p.cat];
                  return (
                    <div key={p.id} onClick={()=>setDetail(p)}
                      style={{ background:C.card,borderBottom:`1px solid ${C.border}`,padding:"16px",cursor:"pointer",display:"flex",alignItems:"center",gap:14,transition:"background .15s" }}
                      onMouseEnter={e=>e.currentTarget.style.background=C.surface}
                      onMouseLeave={e=>e.currentTarget.style.background=C.card}
                    >
                      <div style={{ width:48,height:48,borderRadius:12,flexShrink:0,background:`radial-gradient(circle,${c.dim},transparent)`,border:`1px solid ${c.color}20`,display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",padding:4 }}>
                        <div style={{ width:"100%",height:"100%",opacity:.9 }}>{SIL[p.illus]?.(c.color)||SIL.portrait(c.color)}</div>
                      </div>
                      <div style={{ flex:1 }}>
                        <div style={{ fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:700,color:C.text,marginBottom:2 }}>{p.name}</div>
                        <div style={{ fontSize:11,color:C.muted,fontStyle:"italic" }}>{p.vibe}</div>
                      </div>
                      <span style={{ color:C.gold,fontSize:14 }}>♥</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ── PROFILE TAB ── */}
        {tab==="profile"&&(
          <div style={{ maxWidth:500,margin:"0 auto",padding:"48px 20px 0" }}>
            <div style={{ fontFamily:"'Playfair Display',serif",fontSize:32,fontWeight:800,color:C.text,marginBottom:4 }}>Profile</div>
            <div style={{ height:2,background:`linear-gradient(90deg,${C.gold},transparent)`,width:40,marginBottom:28 }}/>

            {/* Progress */}
            <div style={{ background:C.card,border:`1px solid ${C.border}`,borderRadius:18,padding:"24px",marginBottom:16,display:"flex",alignItems:"center",gap:20 }}>
              <ProgressRing count={count}/>
              <div>
                <div style={{ fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,color:C.text,marginBottom:3 }}>
                  {count===0?"Get started":`${count} of 22 practiced`}
                </div>
                <div style={{ fontSize:12,color:C.muted,lineHeight:1.5 }}>
                  {count===0?"Open any pose and enter Shoot Mode to track progress.":count<5?"Good start. Keep going — consistency builds the eye.":count<15?"You're building real range. Keep it up.":"Elite level. You know your angles."}
                </div>
              </div>
            </div>

            {/* Body type */}
            <div style={{ background:C.card,border:`1px solid ${C.border}`,borderRadius:16,padding:"20px",marginBottom:16 }}>
              <div style={{ fontSize:9,fontWeight:700,color:C.muted,letterSpacing:".12em",marginBottom:12 }}>YOUR BUILD</div>
              <div style={{ display:"flex",gap:6 }}>
                {[["lean","📏 Lean"],["athletic","💪 Athletic"],["bigger","🏋️ Bigger"]].map(([id,label])=>(
                  <button key={id} onClick={()=>setBodyType(id)} style={{ flex:1,padding:"10px 0",background:bodyType===id?C.gold:"transparent",border:`1px solid ${bodyType===id?C.gold:C.border}`,borderRadius:10,color:bodyType===id?C.bg:C.muted,fontSize:11,fontWeight:600,cursor:"pointer",transition:"all .2s" }}>{label}</button>
                ))}
              </div>
              <div style={{ fontSize:11,color:C.muted,marginTop:10,lineHeight:1.5 }}>
                Tips inside each pose adapt to your selected build.
              </div>
            </div>

            {/* Stats */}
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:10 }}>
              {[["♥",`${saved.size}`,"Saved poses"],["✓",`${count}`,"Practiced"],["📂","22","Total poses"],["⚡",`${Object.keys(CAT).length}`,"Categories"]].map(([icon,val,label])=>(
                <div key={label} style={{ background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:"18px 16px" }}>
                  <div style={{ fontSize:20,marginBottom:6 }}>{icon}</div>
                  <div style={{ fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:700,color:C.gold,lineHeight:1 }}>{val}</div>
                  <div style={{ fontSize:10,color:C.muted,marginTop:3,letterSpacing:".06em" }}>{label.toUpperCase()}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop:24,textAlign:"center" }}>
              <div style={{ fontFamily:"'Playfair Display',serif",fontSize:10,color:C.dim,letterSpacing:".2em" }}>LORE · EVERY LEGEND NEEDS A LOOK</div>
            </div>
          </div>
        )}
      </div>

      {/* ── BOTTOM NAV ── */}
      <div style={{ position:"fixed",bottom:0,left:0,right:0,background:"rgba(8,8,8,0.97)",backdropFilter:"blur(20px)",borderTop:`1px solid ${C.border}`,display:"flex",zIndex:50 }}>
        {BOTTOM_TABS.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{ flex:1,padding:"14px 0 18px",background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:4,transition:"opacity .15s" }}>
            <span style={{ fontSize:18,color:tab===t.id?C.gold:C.muted,transition:"color .15s" }}>{t.icon}</span>
            <span style={{ fontSize:9,fontWeight:600,letterSpacing:".1em",color:tab===t.id?C.gold:C.muted,textTransform:"uppercase",transition:"color .15s" }}>{t.label}</span>
          </button>
        ))}
      </div>
    </>
  );
}
