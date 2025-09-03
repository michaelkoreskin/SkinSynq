import { LearnCard, CyclePhase } from "../types";

export const educationalContent: LearnCard[] = [
  // General Cycle Education
  {
    id: "cycle-basics",
    title: "Understanding Your Menstrual Cycle",
    summary: "Learn the four phases of your cycle and how they affect your skin",
    content: `Your menstrual cycle is divided into four distinct phases, each lasting different lengths of time and affecting your skin in unique ways.

**The Four Phases:**

1. **Menstrual Phase (Days 1-5)** - Reboot
   - Hormone levels are at their lowest
   - Skin may be more sensitive and prone to dryness
   - Focus on gentle, hydrating products

2. **Follicular Phase (Days 6-13)** - Reset  
   - Estrogen begins to rise
   - Skin becomes more resilient and can handle active ingredients
   - Perfect time for treatments and exfoliation

3. **Ovulatory Phase (Days 14-16)** - Radiance
   - Estrogen peaks, giving you that natural glow
   - Skin looks its best with improved texture and brightness
   - Maintain your routine and protect your skin

4. **Luteal Phase (Days 17-28)** - Rescue
   - Progesterone rises, potentially increasing oil production
   - May experience breakouts or sensitivity
   - Focus on oil control and gentle care

Understanding these phases helps you adapt your skincare routine to work with your body's natural rhythms rather than against them.`,
    category: "cycle",
    isFavorite: false,
  },
  
  // Hormones and Skin
  {
    id: "hormones-skin-connection",
    title: "How Hormones Affect Your Skin",
    summary: "The science behind hormonal changes and skin health",
    content: `Your skin is deeply connected to your hormonal fluctuations throughout your menstrual cycle. Understanding this connection can help you make better skincare choices.

**Key Hormones and Their Effects:**

**Estrogen:**
- Increases collagen production
- Improves skin thickness and elasticity
- Enhances skin barrier function
- Promotes hydration and plumpness
- Peaks during ovulation, giving you that "glow"

**Progesterone:**
- Increases sebum (oil) production
- Can cause skin to become more sensitive
- May lead to breakouts, especially around the jawline
- Dominates the luteal phase

**Testosterone:**
- Present in small amounts in people who menstruate
- Stimulates oil glands
- Can contribute to acne when levels fluctuate

**Cortisol (Stress Hormone):**
- Can worsen skin conditions
- Disrupts the skin barrier
- May trigger inflammation

**Tips for Hormonal Skin Care:**
- Track your skin changes alongside your cycle
- Adjust your routine based on your current phase
- Be patient - hormonal skin changes are normal
- Consider gentle, consistent care over harsh treatments`,
    category: "hormones",
    isFavorite: false,
  },

  // Phase-Specific Content
  {
    id: "menstrual-phase-care",
    title: "Menstrual Phase Skincare: Reboot",
    summary: "Gentle care for sensitive skin during menstruation",
    content: `During your menstrual phase (days 1-5), your hormone levels are at their lowest. This can make your skin more sensitive and prone to dryness and irritation.

**What's Happening:**
- Estrogen and progesterone are at their lowest
- Skin barrier function may be compromised
- Increased sensitivity and potential for irritation
- Reduced natural oil production

**Skincare Focus:**
- **Gentle cleansing** - Use cream or oil-based cleansers
- **Hydration** - Layer hydrating serums and moisturizers
- **Barrier repair** - Look for ceramides and niacinamide
- **Sun protection** - Your skin may be more sensitive to UV

**Ingredients to Embrace:**
- Hyaluronic acid for hydration
- Ceramides for barrier repair
- Niacinamide for gentle improvement
- Gentle oils like squalane

**Ingredients to Avoid:**
- Strong actives like retinoids or high-concentration acids
- Harsh physical scrubs
- Alcohol-based products
- New products (save testing for later in your cycle)

**Pro Tips:**
- Use a humidifier to add moisture to your environment
- Drink plenty of water
- Get adequate sleep to support skin repair
- Consider a gentle face mask for extra hydration`,
    category: "skincare",
    phase: "menstrual",
    isFavorite: false,
  },

  {
    id: "follicular-phase-care",
    title: "Follicular Phase Skincare: Reset",
    summary: "Time to introduce active ingredients and treatments",
    content: `The follicular phase (days 6-13) is when your skin becomes more resilient as estrogen begins to rise. This is the perfect time to introduce active ingredients and treatments.

**What's Happening:**
- Estrogen levels are rising
- Skin becomes thicker and more resilient
- Improved collagen production
- Better tolerance for active ingredients

**Skincare Focus:**
- **Active ingredients** - Introduce retinoids, AHAs, BHAs
- **Exfoliation** - Both chemical and gentle physical
- **Treatments** - Face masks, serums, targeted treatments
- **Prevention** - Address concerns before they worsen

**Ingredients to Embrace:**
- Retinoids for cell turnover and anti-aging
- AHAs (glycolic, lactic acid) for surface exfoliation
- BHAs (salicylic acid) for pore cleansing
- Vitamin C for antioxidant protection
- Peptides for collagen support

**Treatment Ideas:**
- Weekly exfoliating treatments
- Hydrating or brightening masks
- Professional treatments (if desired)
- New product introductions

**Pro Tips:**
- Start slowly with new actives
- Always use sunscreen when using exfoliating ingredients
- This is the best time to address specific skin concerns
- Your skin can handle more, but don't overdo it`,
    category: "skincare",
    phase: "follicular",
    isFavorite: false,
  },

  {
    id: "ovulatory-phase-care",
    title: "Ovulatory Phase Skincare: Radiance",
    summary: "Maintain your glow and protect your skin at its peak",
    content: `During ovulation (days 14-16), your estrogen peaks, giving you that natural glow. Your skin looks its best, so focus on maintaining and protecting this radiance.

**What's Happening:**
- Estrogen is at its peak
- Maximum collagen production
- Skin appears plump, smooth, and radiant
- Natural "glow" from improved circulation
- Skin barrier is strongest

**Skincare Focus:**
- **Maintenance** - Keep your routine consistent
- **Protection** - Shield your skin from environmental damage
- **Hydration** - Maintain moisture levels
- **Antioxidants** - Protect against free radical damage

**Ingredients to Embrace:**
- Vitamin C for antioxidant protection
- Hyaluronic acid to maintain hydration
- Broad-spectrum SPF for UV protection
- Gentle, effective cleansers
- Light, hydrating moisturizers

**What to Avoid:**
- Over-treating your skin
- Harsh or unnecessary products
- Skipping sunscreen (your glow needs protection!)

**Pro Tips:**
- This is a great time for photos - your skin looks amazing!
- Don't change your routine drastically
- Focus on protection rather than correction
- Enjoy your natural radiance
- Consider lighter formulations since your skin is at its best`,
    category: "skincare",
    phase: "ovulatory",
    isFavorite: false,
  },

  {
    id: "luteal-phase-care",
    title: "Luteal Phase Skincare: Rescue",
    summary: "Managing increased oil production and potential breakouts",
    content: `The luteal phase (days 17-28) can be challenging as progesterone rises, potentially increasing oil production and sensitivity. This is when you might experience breakouts.

**What's Happening:**
- Progesterone levels rise
- Increased sebum production
- Potential for clogged pores and breakouts
- Skin may become more sensitive
- Water retention can affect skin texture

**Skincare Focus:**
- **Oil control** - Manage excess sebum without over-drying
- **Gentle exfoliation** - Keep pores clear
- **Spot treatment** - Address breakouts as they appear
- **Soothing care** - Calm potential irritation

**Ingredients to Embrace:**
- Salicylic acid for gentle pore clearing
- Niacinamide for oil control and pore appearance
- Clay masks for oil absorption
- Gentle, non-comedogenic moisturizers
- Spot treatments with benzoyl peroxide or tea tree oil

**Ingredients to Use Carefully:**
- Strong actives (your skin may be more sensitive)
- Heavy, occlusive products
- New products (sensitivity may be higher)

**Pro Tips:**
- Don't over-cleanse or over-treat breakouts
- Use blotting papers instead of washing your face multiple times
- Be gentle - aggressive treatment can worsen inflammation
- Consider a lighter moisturizer if you're oilier than usual
- This phase will pass - be patient with your skin`,
    category: "skincare",
    phase: "luteal",
    isFavorite: false,
  },

  // Wellness Content
  {
    id: "stress-skin-connection",
    title: "Stress and Your Skin",
    summary: "How stress affects your skin and cycle",
    content: `Stress doesn't just affect your mood - it has a direct impact on your skin and menstrual cycle. Understanding this connection can help you manage both better.

**How Stress Affects Your Skin:**
- Increases cortisol production
- Disrupts the skin barrier
- Triggers inflammation
- Can worsen acne, eczema, and other conditions
- Slows healing and repair processes

**How Stress Affects Your Cycle:**
- Can delay or skip ovulation
- May cause irregular periods
- Can worsen PMS symptoms
- Affects hormone balance

**Stress Management for Better Skin:**
- **Regular sleep** - Aim for 7-9 hours nightly
- **Exercise** - Helps regulate hormones and reduce stress
- **Meditation** - Even 5-10 minutes daily can help
- **Deep breathing** - Quick stress relief technique
- **Time in nature** - Proven to reduce cortisol levels

**Skincare During Stressful Times:**
- Stick to a simple, gentle routine
- Avoid trying new products
- Focus on barrier repair and hydration
- Don't pick at your skin
- Consider calming ingredients like chamomile or centella asiatica

**When to Seek Help:**
- If stress is significantly impacting your life
- If skin conditions worsen dramatically
- If your cycle becomes very irregular
- If you're struggling to cope

Remember: Taking care of your mental health is part of taking care of your skin.`,
    category: "wellness",
    isFavorite: false,
  },

  // Ingredient Education
  {
    id: "ingredient-guide-actives",
    title: "Active Ingredients Guide",
    summary: "Understanding retinoids, acids, and when to use them",
    content: `Active ingredients can transform your skin, but timing and proper use are crucial. Here's your guide to the most effective actives and how to use them with your cycle.

**Retinoids (Retinol, Tretinoin):**
- **What they do:** Increase cell turnover, reduce fine lines, improve texture
- **Best cycle phase:** Follicular (when skin is most resilient)
- **How to use:** Start slowly, use at night, always wear SPF
- **Avoid during:** Menstrual phase if you're sensitive

**AHAs (Glycolic, Lactic Acid):**
- **What they do:** Exfoliate surface skin, improve brightness and texture
- **Best cycle phase:** Follicular and early luteal
- **How to use:** Start with lower concentrations, use 2-3x per week
- **Avoid during:** Menstrual phase, with other strong actives

**BHAs (Salicylic Acid):**
- **What they do:** Penetrate pores, reduce blackheads and breakouts
- **Best cycle phase:** Luteal (when oil production increases)
- **How to use:** Can be used daily if tolerated
- **Great for:** Oily, acne-prone skin

**Vitamin C:**
- **What it does:** Antioxidant protection, brightening, collagen support
- **Best cycle phase:** Any, especially ovulatory for protection
- **How to use:** Morning application, store properly
- **Tip:** Use L-ascorbic acid or stable derivatives

**Niacinamide:**
- **What it does:** Reduces oil production, minimizes pore appearance, calms skin
- **Best cycle phase:** Any, especially luteal
- **How to use:** Can be used morning and night
- **Great for:** All skin types, very gentle

**Layering Rules:**
1. Thinnest to thickest consistency
2. Wait between applications
3. Don't mix certain actives (vitamin C + retinoids)
4. Always use SPF during the day

**Cycle-Synced Active Use:**
- **Menstrual:** Gentle or no actives
- **Follicular:** Introduce new actives, use stronger treatments
- **Ovulatory:** Maintain routine, focus on antioxidants
- **Luteal:** BHAs for oil control, gentle actives only`,
    category: "skincare",
    isFavorite: false,
  },
];

export function getContentByPhase(phase: CyclePhase): LearnCard[] {
  return educationalContent.filter(card => card.phase === phase || !card.phase);
}

export function getContentByCategory(category: LearnCard["category"]): LearnCard[] {
  return educationalContent.filter(card => card.category === category);
}

export function getFavoriteContent(): LearnCard[] {
  return educationalContent.filter(card => card.isFavorite);
}