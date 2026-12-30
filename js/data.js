/* =========================================================
   Happy New Year 2027 — Category-Wise Questions & Wish Engine
   Categories: friend, family, partner, crush
   ========================================================= */

window.NY2027_DATA = {
  categories: {
    friend: {
      id: 'friend',
      label: 'Friend / Best Friend',
      shortLabel: 'Bestie Mode',
      emoji: '🥳',
      tagline: 'Inside jokes, chaos, loyalty & unforgettable vibes',
      theme: 'friend'
    },
    family: {
      id: 'family',
      label: 'Family (Parents / Siblings)',
      shortLabel: 'Family Love',
      emoji: '🏡',
      tagline: 'Gratitude, warmth, shared laughter & cozy blessings',
      theme: 'family'
    },
    partner: {
      id: 'partner',
      label: 'Girlfriend / Boyfriend',
      shortLabel: 'Partner Love',
      emoji: '💑',
      tagline: 'Romance, favorite moments, dreams & endless us',
      theme: 'partner'
    },
    crush: {
      id: 'crush',
      label: 'Crush',
      shortLabel: 'Secret Spark',
      emoji: '💘',
      tagline: 'Butterflies, cute hints, smiles & midnight magic',
      theme: 'crush'
    }
  },

  /* Page 4 (Q1): vibe.html */
  q1: {
    friend: {
      title: 'First up: how would you describe our 2026 together?',
      subtitle: 'Pick the memory vibe that sums up our year best!',
      options: [
        { key: 'chaos', emoji: '🤪', title: 'Pure Hilarious Chaos', desc: 'Random plans, nonstop memes, and laughing until our ribs hurt.' },
        { key: 'support', emoji: '🫶', title: 'Ride-or-Die Support', desc: 'Showing up whenever life got messy and cheering each other on.' },
        { key: 'adventure', emoji: '🚀', title: 'Spontaneous Adventures', desc: 'Late-night cravings, unexpected hangouts, and iconic stories.' },
        { key: 'glowup', emoji: '✨', title: 'Main Character Glow-Up', desc: 'Leveling up together and conquering 2026 one win at a time.' }
      ]
    },
    family: {
      title: 'Looking back at 2026, what warmed your heart most?',
      subtitle: 'Choose the family moment that meant the most to you.',
      options: [
        { key: 'dinners', emoji: '🍲', title: 'Meals & Kitchen Talks', desc: 'Sharing food, tea, and stories around the table together.' },
        { key: 'care', emoji: '💛', title: 'Unconditional Care', desc: 'Knowing someone always has your back no matter what happens.' },
        { key: 'celebrations', emoji: '🎉', title: 'Festivals & Milestones', desc: 'Dressing up, taking photos, and making sweet family memories.' },
        { key: 'peace', emoji: '🌿', title: 'Quiet Comfort at Home', desc: 'The safe, cozy feeling of just being together under one roof.' }
      ]
    },
    partner: {
      title: 'What was your favorite chapter of our 2026 love story?',
      subtitle: 'Pick the vibe that still makes your heart smile.',
      options: [
        { key: 'dates', emoji: '🌙', title: 'Dreamy Dates & Walks', desc: 'Golden-hour talks, coffee runs, and losing track of time.' },
        { key: 'cuddles', emoji: '🧸', title: 'Cozy Nights In', desc: 'Movie marathons, warm hugs, and peaceful comfort together.' },
        { key: 'teamwork', emoji: '🤝', title: 'Growing as a Team', desc: 'Supporting each other’s dreams and handling every high and low.' },
        { key: 'sparks', emoji: '🔥', title: 'Butterflies & Surprises', desc: 'Little texts, sweet gestures, and falling in love all over again.' }
      ]
    },
    crush: {
      title: 'Be honest… what was your favorite 2026 moment with me?',
      subtitle: 'No pressure—just pick the vibe that made you smile!',
      options: [
        { key: 'talks', emoji: '💬', title: 'Our Late / Random Chats', desc: 'When a quick message turned into smiling at the screen.' },
        { key: 'eye', emoji: '👀', title: 'Catching Each Other’s Vibe', desc: 'Those little moments of eye contact and effortless smiles.' },
        { key: 'laughs', emoji: '😊', title: 'Laughing at Silly Jokes', desc: 'Even the weirdest jokes somehow felt fun together.' },
        { key: 'mystery', emoji: '🦋', title: 'The Undeniable Spark', desc: 'Just a quiet feeling that 2027 might be extra interesting…' }
      ]
    }
  },

  /* Page 5 (Q2): feeling.html — Routes to spark-path.html OR heart-path.html! */
  q2: {
    friend: {
      reactions: {
        chaos: { emoji: '😂', text: 'Iconic! Half of our 2026 could be a comedy special.' },
        support: { emoji: '🥹', text: 'Real friends are rare—and you’re top-tier.' },
        adventure: { emoji: '🌟', text: 'Every random plan with you turns legendary.' },
        glowup: { emoji: '👑', text: '2026 watched us level up and 2027 isn’t even ready!' }
      },
      title: 'What kind of energy should we bring into 2027?',
      subtitle: 'Your answer picks your next secret page!',
      options: [
        { key: 'party', track: 'spark', emoji: '🎆', title: 'Big Energy & Wild Trips', desc: 'More road trips, loud laughs, and fearless plans.', nextPage: 'spark-path.html', tag: 'Opens Fun Track' },
        { key: 'hustle', track: 'spark', emoji: '⚡', title: 'Dream Chasing & Wins', desc: 'Hyping each other up to crush huge goals in 2027.', nextPage: 'spark-path.html', tag: 'Opens Fun Track' },
        { key: 'chill', track: 'heart', emoji: '☕', title: 'Slow Sundays & Deep Talks', desc: 'Peaceful coffee catch-ups and zero stress.', nextPage: 'heart-path.html', tag: 'Opens Heart Track' },
        { key: 'loyalty', track: 'heart', emoji: '🫂', title: 'Always Staying Close', desc: 'No matter how busy life gets, we stay in each other’s corner.', nextPage: 'heart-path.html', tag: 'Opens Heart Track' }
      ]
    },
    family: {
      reactions: {
        dinners: { emoji: '🍽️', text: 'Nothing beats good food mixed with family laughter!' },
        care: { emoji: '❤️', text: 'That steady love is the greatest gift of every year.' },
        celebrations: { emoji: '✨', text: 'Every celebration shines brighter because we’re together.' },
        peace: { emoji: '🕊️', text: 'Home isn’t a place—it’s the warmth we create.' }
      },
      title: 'What do you wish most for our family in 2027?',
      subtitle: 'Your choice opens the next tailored page!',
      options: [
        { key: 'trips', track: 'spark', emoji: '✈️', title: 'Fun Trips & New Adventures', desc: 'Traveling together, exploring new places, and taking tons of pics.', nextPage: 'spark-path.html', tag: 'Opens Joy Track' },
        { key: 'prosperity', track: 'spark', emoji: '🌈', title: 'Big Milestones & Success', desc: 'Celebrating promotions, graduations, and proud moments!', nextPage: 'spark-path.html', tag: 'Opens Joy Track' },
        { key: 'health', track: 'heart', emoji: '💚', title: 'Health, Peace & Serenity', desc: 'Calm mornings, strong health, and worry-free days.', nextPage: 'heart-path.html', tag: 'Opens Heart Track' },
        { key: 'togetherness', track: 'heart', emoji: '🕯️', title: 'More Time Together', desc: 'Slowing down to enjoy every hug, call, and Sunday evening.', nextPage: 'heart-path.html', tag: 'Opens Heart Track' }
      ]
    },
    partner: {
      reactions: {
        dates: { emoji: '🌹', text: 'Every date with you feels like my favorite movie scene.' },
        cuddles: { emoji: '🥰', text: 'Honestly, doing nothing with you is my favorite thing.' },
        teamwork: { emoji: '💫', text: 'Us against the world—and we make a pretty unbeatable team.' },
        sparks: { emoji: '💖', text: 'You still give me butterflies every single time.' }
      },
      title: 'How do you want our 2027 love vibe to feel?',
      subtitle: 'Pick your mood—the next page changes based on your answer!',
      options: [
        { key: 'thrill', track: 'spark', emoji: '🎡', title: 'Adventures & New Firsts', desc: 'Bucket-list trips, spontaneous dates, and playful chaos.', nextPage: 'spark-path.html', tag: 'Opens Spark Track' },
        { key: 'power', track: 'spark', emoji: '🥂', title: 'Power-Couple Glow-Up', desc: 'Cheering loud as we both smash our 2027 goals!', nextPage: 'spark-path.html', tag: 'Opens Spark Track' },
        { key: 'soft', track: 'heart', emoji: '🌸', title: 'Soft, Cozy & Deeply Connected', desc: 'Long hugs, quiet mornings, and safe love.', nextPage: 'heart-path.html', tag: 'Opens Heart Track' },
        { key: 'forever', track: 'heart', emoji: '💍', title: 'Growing Closer Every Day', desc: 'Deeper trust, sweeter memories, and choosing each other.', nextPage: 'heart-path.html', tag: 'Opens Heart Track' }
      ]
    },
    crush: {
      reactions: {
        talks: { emoji: '🤭', text: 'Confession: those chats made my whole day better too!' },
        eye: { emoji: '✨', text: 'Okay, so it wasn’t just me noticing that vibe!' },
        laughs: { emoji: '😄', text: 'Making you laugh might secretly be my favorite talent.' },
        mystery: { emoji: '💫', text: '2026 was just the trailer—wait till you see 2027!' }
      },
      title: 'If 2027 brings us closer, what kind of moment would you pick first?',
      subtitle: 'Choose wisely—the next page follows your answer!',
      options: [
        { key: 'playful', track: 'spark', emoji: '🎮', title: 'Playful Banter & Fun Hangout', desc: 'Arcade, bowling, street food, or teasing each other nonstop.', nextPage: 'spark-path.html', tag: 'Opens Spark Track' },
        { key: 'bold', track: 'spark', emoji: '🎢', title: 'A Bold Spontaneous Plan', desc: 'No overthinking—just saying “let’s go” to something exciting!', nextPage: 'spark-path.html', tag: 'Opens Spark Track' },
        { key: 'coffee', track: 'heart', emoji: '☕', title: 'A Cozy Coffee / Dessert Date', desc: 'Just the two of us talking for hours without checking the clock.', nextPage: 'heart-path.html', tag: 'Opens Sweet Track' },
        { key: 'stargaze', track: 'heart', emoji: '🌌', title: 'A Sweet Midnight Confession', desc: 'Sharing how we really feel under the 2027 fireworks.', nextPage: 'heart-path.html', tag: 'Opens Sweet Track' }
      ]
    }
  },

  /* Page 6A: spark-path.html (Shown when user chose a spark/fun/adventure answer on Q2) */
  q3Spark: {
    friend: {
      title: 'Spark Track Unlocked! What’s our first 2027 chaos mission?',
      subtitle: 'Since you chose big energy, pick our opening move:',
      options: [
        { key: 'roadtrip', emoji: '🚗', title: 'Unplanned Road Trip', desc: 'Loud playlist, questionable snacks, 10/10 memories.' },
        { key: 'foodie', emoji: '🍕', title: 'Midnight Food Crawl', desc: 'Trying every dessert & street-food spot in town.' },
        { key: 'glow', emoji: '📸', title: 'Iconic Photo Dump Era', desc: 'Dressing up and capturing our best moments all year.' },
        { key: 'challenge', emoji: '🏆', title: 'A 2027 Accountability Pact', desc: 'We both hit a major goal and celebrate HUGE.' }
      ]
    },
    family: {
      title: 'Joy Track Unlocked! What joyful memory should we plan first in 2027?',
      subtitle: 'Let’s kick off the year with something everyone will smile about:',
      options: [
        { key: 'picnic', emoji: '🧺', title: 'A Big Family Outing', desc: 'Nature, games, photos, and zero work emails allowed.' },
        { key: 'feast', emoji: '🎂', title: 'Cook-Off & Feast Night', desc: 'Everyone makes their signature dish and laughs together.' },
        { key: 'vacation', emoji: '🏖️', title: 'A Dream Family Getaway', desc: 'Packing bags and making unforgettable new stories.' },
        { key: 'milestone', emoji: '🎊', title: 'Cheering Every Win', desc: 'Throwing mini-parties for every small and big achievement.' }
      ]
    },
    partner: {
      title: 'Spark Track Unlocked! Pick our first 2027 adventure date:',
      subtitle: 'Energy is high—where are we going first?',
      options: [
        { key: 'sunset', emoji: '🌅', title: 'Sunset Drive & Music', desc: 'Windows down, favorite songs, and your hand in mine.' },
        { key: 'city', emoji: '🎡', title: 'Fair / Night Market Fun', desc: 'Winning silly prizes, sharing cotton candy, acting like kids.' },
        { key: 'trip', emoji: '🧳', title: 'Weekend Escape for Two', desc: 'Somewhere new with zero alarms and maximum memories.' },
        { key: 'cook', emoji: '🍝', title: 'Chaotic Cooking Date', desc: 'Making a fancy meal together and laughing if we burn dessert.' }
      ]
    },
    crush: {
      title: 'Spark Track Unlocked! Pick our playful 2027 plot twist:',
      subtitle: 'Since you picked the bold & fun route…',
      options: [
        { key: 'arcade', emoji: '🕹️', title: 'Friendly Competition', desc: 'Loser buys ice cream (spoiler: we both win).' },
        { key: 'playlist', emoji: '🎧', title: 'Sharing Secret Playlists', desc: 'Trading songs that remind us of each other.' },
        { key: 'meme', emoji: '📲', title: 'Daily “Saw This & Thought of You”', desc: 'Zero dry texts, only top-tier banter.' },
        { key: 'dare', emoji: '🎯', title: 'Saying Yes to Hangout #1', desc: 'Actually turning “we should hang out” into a real date!' }
      ]
    }
  },

  /* Page 6B: heart-path.html (Shown when user chose a heart/cozy/deep answer on Q2) */
  q3Heart: {
    friend: {
      title: 'Heart Track Unlocked! What makes our friendship truly priceless?',
      subtitle: 'Taking a sweet moment before the fireworks:',
      options: [
        { key: 'realness', emoji: '💎', title: 'Zero Fake Vibes', desc: 'We can be 100% weird, honest, and unfiltered together.' },
        { key: 'listening', emoji: '🎧', title: 'Always Listening', desc: 'Safe space for 2 AM vents, advice, and silent support.' },
        { key: 'memories', emoji: '📖', title: 'Shared History', desc: 'Nobody else understands half our inside jokes.' },
        { key: 'loyalty2', emoji: '🛡️', title: 'Quiet Loyalty', desc: 'Knowing we defend and uplift each other even from afar.' }
      ]
    },
    family: {
      title: 'Heart Track Unlocked! Which family blessing matters most right now?',
      subtitle: 'A quiet, grateful moment for the ones we love:',
      options: [
        { key: 'gratitude', emoji: '🙏', title: 'Deep Gratitude', desc: 'Thankful for every sacrifice, smile, and gentle reminder.' },
        { key: 'comfort', emoji: '🫖', title: 'Warmth & Kindness', desc: 'More patience, softer words, and bigger hugs in 2027.' },
        { key: 'strength', emoji: '🌳', title: 'Unbreakable Roots', desc: 'Standing strong together through every season.' },
        { key: 'blessing', emoji: '🕊️', title: 'Peace of Mind', desc: 'Wishing calm nights and bright, healthy mornings.' }
      ]
    },
    partner: {
      title: 'Heart Track Unlocked! What’s the sweetest part of being “us”?',
      subtitle: 'Tell me what your heart feels most:',
      options: [
        { key: 'safe', emoji: '🏡', title: 'Feeling Completely Safe', desc: 'With you, my heart can finally exhale and be itself.' },
        { key: 'eyes', emoji: '✨', title: 'How You Look at Me', desc: 'That warm look that says “I’m right here with you.”' },
        { key: 'little', emoji: '💌', title: 'All the Little Things', desc: 'Good-morning texts, forehead kisses, and remembering small details.' },
        { key: 'future', emoji: '🌠', title: 'Dreaming About Tomorrow', desc: 'Knowing the best chapters of our story are still ahead.' }
      ]
    },
    crush: {
      title: 'Sweet Track Unlocked! What’s one thing you secretly like about this vibe?',
      subtitle: 'Don’t worry, this is a safe New Year wish zone:',
      options: [
        { key: 'smile', emoji: '😊', title: 'Instant Mood Boost', desc: 'Even a two-word notification makes me smile.' },
        { key: 'comfort2', emoji: '🌸', title: 'How Easy It Feels', desc: 'No awkwardness—just warm, effortless conversation.' },
        { key: 'attention', emoji: '🌷', title: 'Feeling Noticed', desc: 'Remembering small things I mentioned days ago.' },
        { key: 'hope', emoji: '✨', title: 'What Could Happen Next', desc: 'That sweet curiosity about where 2027 could take us.' }
      ]
    }
  },

  /* Page 7 (Q4): compliment.html */
  q4: {
    friend: {
      title: 'Pick the superpower YOU brought into 2026!',
      subtitle: 'Every iconic bestie has a signature trait:',
      options: [
        { key: 'humor', emoji: '🎭', title: 'Unmatched Comedy', desc: 'Turning even terrible days into laugh-out-loud stories.' },
        { key: 'heart', emoji: '💛', title: 'Golden Heart', desc: 'Always caring deeply and checking in when it matters.' },
        { key: 'advice', emoji: '🧠', title: '10/10 Pep Talks', desc: 'Giving reality checks wrapped in pure love.' },
        { key: 'vibe', emoji: '🌈', title: 'Main-Character Energy', desc: 'Making every room brighter the moment you walk in.' }
      ]
    },
    family: {
      title: 'What’s the #1 superpower of our family?',
      subtitle: 'Choose the card that fits us best:',
      options: [
        { key: 'love', emoji: '❤️', title: 'Endless Care', desc: 'Showing love in big ways and quiet everyday gestures.' },
        { key: 'resilience', emoji: '💪', title: 'Unstoppable Strength', desc: 'Facing every challenge together and coming out stronger.' },
        { key: 'laughter', emoji: '😂', title: 'Homegrown Humor', desc: 'Teasing each other lovingly and laughing together.' },
        { key: 'support', emoji: '🌟', title: 'Biggest Cheerleaders', desc: 'Always believing in each other’s dreams.' }
      ]
    },
    partner: {
      title: 'What is your favorite thing about the way we love?',
      subtitle: 'Pick the sparkle that defines us:',
      options: [
        { key: 'laugh', emoji: '😆', title: 'Being Best Friends Too', desc: 'Laughing like besties while loving like soulmates.' },
        { key: 'patience', emoji: '🫶', title: 'Gentle Understanding', desc: 'Listening, forgiving, and growing kinder together.' },
        { key: 'chemistry', emoji: '🔥', title: 'Effortless Chemistry', desc: 'One look across the room says everything.' },
        { key: 'devotion', emoji: '💖', title: 'Always Choosing Us', desc: 'No matter how busy life gets, we protect our bond.' }
      ]
    },
    crush: {
      title: 'If I could send you one honest New Year compliment, which one wins?',
      subtitle: 'Pick the card that feels just right:',
      options: [
        { key: 'smile2', emoji: '🌟', title: 'Your Smile Is Unfairly Cute', desc: 'Seriously, it brightens the whole atmosphere.' },
        { key: 'aura', emoji: '🦋', title: 'Your Vibe Is Magnetic', desc: 'You make ordinary moments feel weirdly special.' },
        { key: 'smart', emoji: '✨', title: 'Your Mind & Humor', desc: 'Talking to you is genuinely the best part of the day.' },
        { key: 'all', emoji: '💘', title: 'Honestly, All of the Above', desc: 'Why pick one when everything about you stands out?' }
      ]
    }
  },

  /* Page 8 (Q5): memory-jar.html (4 Glowing Lantern Orbs) */
  q5: {
    friend: {
      title: 'Choose a glowing 2027 Lantern for our friendship!',
      subtitle: 'Each lantern carries a hidden New Year fortune:',
      lanterns: [
        { key: 'gold', emoji: '🌟', title: 'Lantern of Wins', blessing: 'May 2027 shower you with career wins, fat bank balances, and zero fake friends!' },
        { key: 'cyan', emoji: '🌊', title: 'Lantern of Travel', blessing: 'May our group chat actually book the trip this year—and make memories for life!' },
        { key: 'pink', emoji: '🎈', title: 'Lantern of Joy', blessing: 'May your 2027 be packed with inside jokes, belly laughs, and main-character moments!' },
        { key: 'mint', emoji: '🍀', title: 'Lantern of Luck', blessing: 'May every green light, lucky break, and good surprise find you first in 2027!' }
      ]
    },
    family: {
      title: 'Light a 2027 Blessing Lantern for our home!',
      subtitle: 'Tap the glowing lantern you want to release into the midnight sky:',
      lanterns: [
        { key: 'gold', emoji: '☀️', title: 'Lantern of Health', blessing: 'May 2027 bless every member of our family with vibrant health, energy, and peaceful sleep.' },
        { key: 'amber', emoji: '🏡', title: 'Lantern of Harmony', blessing: 'May our home always overflow with warmth, patience, laughter, and open arms.' },
        { key: 'emerald', emoji: '🌿', title: 'Lantern of Abundance', blessing: 'May every hard-working hand in our family see abundant rewards and proud milestones.' },
        { key: 'rose', emoji: '💛', title: 'Lantern of Togetherness', blessing: 'May no distance ever dim our closeness—and may we gather happily often in 2027.' }
      ]
    },
    partner: {
      title: 'Release a glowing 2027 Lantern for our love!',
      subtitle: 'Pick one lantern to illuminate our year ahead:',
      lanterns: [
        { key: 'rose', emoji: '🌹', title: 'Lantern of Romance', blessing: 'May 2027 bring us a thousand sweet dates, soft kisses, and starry midnight moments.' },
        { key: 'gold', emoji: '✨', title: 'Lantern of Forever', blessing: 'May every month of 2027 make us fall deeper, laugh louder, and grow stronger together.' },
        { key: 'violet', emoji: '🌌', title: 'Lantern of Dreams', blessing: 'May every dream we whispered about in 2026 start coming true side by side.' },
        { key: 'coral', emoji: '🔥', title: 'Lantern of Passion', blessing: 'May the spark between us never fade—only shine brighter all year long.' }
      ]
    },
    crush: {
      title: 'Pick a glowing 2027 Lantern—let’s see what fate whispers!',
      subtitle: 'Tap any lantern to unlock a secret 2027 fortune:',
      lanterns: [
        { key: 'pink', emoji: '💘', title: 'Lantern of Hints', blessing: 'Fortune says: someone sending you this link thinks you’re kinda amazing.' },
        { key: 'mint', emoji: '🦋', title: 'Lantern of First Dates', blessing: 'Fortune says: a really cute coffee or dinner together is waiting in early 2027!' },
        { key: 'gold', emoji: '✨', title: 'Lantern of Smiles', blessing: 'Fortune says: your phone is going to light up with sweet messages all year long.' },
        { key: 'violet', emoji: '🌙', title: 'Lantern of Magic', blessing: 'Fortune says: 2027 might turn a secret crush into your favorite story!' }
      ]
    }
  },

  /* Page 9 (Q6): wish-style.html */
  q6: {
    friend: {
      title: 'How should your final Happy New Year 2027 wish sound?',
      subtitle: 'Pick the tone for your custom finale card:',
      options: [
        { key: 'funny', emoji: '😜', title: 'Hilarious & Unfiltered', desc: 'A little roast, lots of hype, and iconic bestie energy.' },
        { key: 'heartfelt', emoji: '🥹', title: 'Warm & Appreciative', desc: 'Genuine gratitude for having you in my life.' },
        { key: 'hype', emoji: '🔥', title: 'Pure Motivational Hype', desc: 'Ready to conquer 2027 like absolute legends.' },
        { key: 'poetic', emoji: '✨', title: 'Aesthetic & Dreamy', desc: 'Golden sparkles, calm vibes, and sweet blessings.' }
      ]
    },
    family: {
      title: 'Choose the style for your 2027 Family Blessing:',
      subtitle: 'How should the final wish be written?',
      options: [
        { key: 'heartfelt', emoji: '💝', title: 'Deeply Heartfelt', desc: 'Full of love, respect, and thankfulness.' },
        { key: 'joyful', emoji: '🥳', title: 'Cheerful & Festive', desc: 'Bright, upbeat, and celebration-ready!' },
        { key: 'poetic', emoji: '🕊️', title: 'Gentle & Peaceful', desc: 'Soft blessings for calm and comfort all year.' },
        { key: 'proud', emoji: '🌟', title: 'Encouraging & Uplifting', desc: 'Cheering for every dream in 2027.' }
      ]
    },
    partner: {
      title: 'Pick the tone for your personalized 2027 Love Letter:',
      subtitle: 'Set the mood for your grand finale:',
      options: [
        { key: 'romantic', emoji: '💘', title: 'Deeply Romantic', desc: 'Sweet, dreamy, and straight from the heart.' },
        { key: 'playful', emoji: '😘', title: 'Cute & Playful', desc: 'Flirty smiles, inside warmth, and sweet teasing.' },
        { key: 'poetic', emoji: '🌙', title: 'Starry & Poetic', desc: 'Like midnight fireworks painted in words.' },
        { key: 'promise', emoji: '💍', title: 'Devoted & Forever-Coded', desc: 'Focused on our future and choosing each other.' }
      ]
    },
    crush: {
      title: 'How bold should your final 2027 wish be?',
      subtitle: 'Pick the courage level for the big reveal:',
      options: [
        { key: 'subtle', emoji: '🌷', title: 'Sweet & Subtle', desc: 'Warm, charming, and leaves a soft smile.' },
        { key: 'flirty', emoji: '😉', title: 'Playfully Flirty', desc: 'Cute hints with a wink of 2027 magic.' },
        { key: 'honest', emoji: '💓', title: 'Brave & Honest', desc: 'No hiding—just saying how special you are!' },
        { key: 'dreamy', emoji: '✨', title: 'Magical & Mysterious', desc: 'A wish that makes you wonder what happens next.' }
      ]
    }
  },

  /* Page 10 (Q7): resolution.html */
  q7: {
    friend: {
      title: 'Last promise before the countdown: pick our 2027 pact!',
      subtitle: 'Stamp one friendship promise into 2027:',
      options: [
        { key: 'hangout', emoji: '🧋', title: 'No More “Let’s Catch Up Soon”', desc: 'We actually set the date and show up!' },
        { key: 'support2', emoji: '📣', title: 'Celebrate Every Win Loudly', desc: 'Big or small, we cheer like maniacs for each other.' },
        { key: 'trip2', emoji: '✈️', title: 'Make One Crazy Memory', desc: 'A trip, concert, or adventure we talk about for years.' },
        { key: 'selfcare', emoji: '🌞', title: 'Protect Our Peace & Joy', desc: 'Good vibes only—leaving 2026 stress behind!' }
      ]
    },
    family: {
      title: 'Pick one family promise to carry into 2027:',
      subtitle: 'Almost at the fireworks!',
      options: [
        { key: 'calls', emoji: '📞', title: 'Never Too Busy to Check In', desc: 'More calls, voice notes, and warm check-ins.' },
        { key: 'photos', emoji: '📷', title: 'Capture More Family Moments', desc: 'Take the photo, frame the smile, keep the memory.' },
        { key: 'health2', emoji: '🥗', title: 'Care for Health & Joy', desc: 'Look after ourselves and each other every week.' },
        { key: 'gather', emoji: '🍽️', title: 'More Shared Celebrations', desc: 'Turn ordinary weekends into mini celebrations.' }
      ]
    },
    partner: {
      title: 'Seal one romantic promise for our 2027:',
      subtitle: 'Just one step away from your fireworks finale!',
      options: [
        { key: 'dates2', emoji: '🕯️', title: 'Never Stop Dating Each Other', desc: 'Keep surprising, dressing up, and flirting all year.' },
        { key: 'listen2', emoji: '🫶', title: 'Always Talk & Never Sleep Mad', desc: 'Patience, hugs, and choosing understanding first.' },
        { key: 'travel2', emoji: '🗺️', title: 'Collect New Places Together', desc: 'At least one unforgettable getaway in 2027!' },
        { key: 'grow2', emoji: '🌱', title: 'Be Each Other’s Safe Harbor', desc: 'Through every high and low, my hand stays in yours.' }
      ]
    },
    crush: {
      title: 'Pick a cute 2027 New Year wish for the two of us:',
      subtitle: 'Final pick before the midnight spark!',
      options: [
        { key: 'coffee2', emoji: '☕', title: 'One Real Hangout Soon', desc: 'Trading screens for real-life smiles in 2027.' },
        { key: 'texts2', emoji: '💬', title: 'More Midnight Conversations', desc: 'Sharing songs, stories, and random thoughts.' },
        { key: 'chance', emoji: '🎯', title: 'Giving This Spark a Chance', desc: 'Letting 2027 surprise us both in the best way.' },
        { key: 'smile3', emoji: '🌸', title: 'Keeping Each Other Smiling', desc: 'Starting the year with pure good energy.' }
      ]
    }
  },

  /* Page 11 (Q8): countdown.html */
  q8: {
    friend: 'Ready to ignite the 2027 Bestie Fireworks?',
    family: 'Ready to open our 2027 Family Blessing?',
    partner: 'Ready to light up our 2027 Love Sky?',
    crush: 'Ready to unlock your 2027 Secret Spark?'
  },

  /* Bonus Fortune Wheel items per category (5 classic + DailyBachat + DailyEarn99) */
  wheelPrizes: {
    friend: [
      '✈️ Spontaneous Trip Approved!',
      '💸 Unexpected Good Fortune!',
      '🎉 365 Days of Belly Laughs!',
      '🍕 Free Treat From Your Bestie!',
      '🏆 Big 2027 Goal Crushed!',
      '__DAILYBACHAT__',
      '__DAILYEARN99__'
    ],
    family: [
      '🌿 Glowing Health All Year!',
      '🏡 Extra Warm Family Gatherings!',
      '🌈 Proud Milestone Ahead!',
      '💛 Endless Peace & Comfort!',
      '✈️ Joyful Family Getaway!',
      '__DAILYBACHAT__',
      '__DAILYEARN99__'
    ],
    partner: [
      '🌹 Surprise Date Night Coming!',
      '🌙 Starry Midnight Walk!',
      '✈️ Dream Couple Getaway!',
      '💌 Extra Sweet Love Letters!',
      '🧸 Unlimited Cozy Hugs!',
      '__DAILYBACHAT__',
      '__DAILYEARN99__'
    ],
    crush: [
      '☕ Coffee Date Energy Activated!',
      '💘 Secret Admirer Vibes = 100%!',
      '🦋 Butterflies Incoming!',
      '💬 Cute Late-Night Chat Soon!',
      '😉 Bold New Year Confession!',
      '__DAILYBACHAT__',
      '__DAILYEARN99__'
    ]
  }
};
