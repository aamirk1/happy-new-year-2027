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
      icon: 'users',
      tagline: 'Inside jokes, loyalty & unforgettable vibes',
      theme: 'friend'
    },
    family: {
      id: 'family',
      label: 'Family (Parents / Siblings)',
      shortLabel: 'Family Love',
      icon: 'home',
      tagline: 'Gratitude, warmth, shared laughter & cozy blessings',
      theme: 'family'
    },
    partner: {
      id: 'partner',
      label: 'Girlfriend / Boyfriend',
      shortLabel: 'Partner Love',
      icon: 'heart',
      tagline: 'Romance, favorite moments, dreams & endless us',
      theme: 'partner'
    },
    crush: {
      id: 'crush',
      label: 'Crush',
      shortLabel: 'Secret Spark',
      icon: 'sparkles',
      tagline: 'Butterflies, cute hints, smiles & midnight magic',
      theme: 'crush'
    }
  },

  /* Attachment types senders can include when creating a wish */
  attachmentTypes: {
    memory: {
      id: 'memory',
      icon: 'camera',
      title: 'Memory Card',
      desc: 'Attach a favorite 2026 memory snapshot to show on the question card.'
    },
    question: {
      id: 'question',
      icon: 'message',
      title: 'Custom Question',
      desc: 'Attach your own personal question prompt for them to answer.'
    },
    voucher: {
      id: 'voucher',
      icon: 'gift',
      title: '2027 Treat Voucher',
      desc: 'Attach a promise ticket (Coffee, Road Trip, Movie Night or Dinner).'
    },
    envelope: {
      id: 'envelope',
      icon: 'mail',
      title: 'Sealed Secret Note',
      desc: 'Attach a private message unlocked at the Grand Finale.'
    }
  },

  /* Page 4 (Q1): vibe.html */
  q1: {
    friend: {
      title: 'First up: how would you describe our 2026 together?',
      subtitle: 'Pick the memory vibe that sums up our year best.',
      options: [
        { key: 'chaos', icon: 'smile', badge: 'Memory Card', title: 'Pure Hilarious Chaos', desc: 'Random plans, nonstop memes, and laughing until our ribs hurt.' },
        { key: 'support', icon: 'shield', badge: 'Trust Badge', title: 'Ride-or-Die Support', desc: 'Showing up whenever life got messy and cheering each other on.' },
        { key: 'adventure', icon: 'compass', badge: 'Trip Snap', title: 'Spontaneous Adventures', desc: 'Late-night cravings, unexpected hangouts, and iconic stories.' },
        { key: 'glowup', icon: 'award', badge: 'Milestone', title: 'Main Character Glow-Up', desc: 'Leveling up together and conquering 2026 one win at a time.' }
      ]
    },
    family: {
      title: 'Looking back at 2026, what warmed your heart most?',
      subtitle: 'Choose the family moment that meant the most to you.',
      options: [
        { key: 'dinners', icon: 'coffee', badge: 'Home Table', title: 'Meals & Kitchen Talks', desc: 'Sharing food, tea, and stories around the table together.' },
        { key: 'care', icon: 'heart', badge: 'Warmth', title: 'Unconditional Care', desc: 'Knowing someone always has your back no matter what happens.' },
        { key: 'celebrations', icon: 'star', badge: 'Milestone', title: 'Festivals & Milestones', desc: 'Dressing up, taking photos, and making sweet family memories.' },
        { key: 'peace', icon: 'sun', badge: 'Serenity', title: 'Quiet Comfort at Home', desc: 'The safe, cozy feeling of just being together under one roof.' }
      ]
    },
    partner: {
      title: 'What was your favorite chapter of our 2026 love story?',
      subtitle: 'Pick the vibe that still makes your heart smile.',
      options: [
        { key: 'dates', icon: 'moon', badge: 'Date Note', title: 'Dreamy Dates & Walks', desc: 'Golden-hour talks, coffee runs, and losing track of time.' },
        { key: 'cuddles', icon: 'home', badge: 'Cozy Moment', title: 'Cozy Nights In', desc: 'Movie marathons, warm hugs, and peaceful comfort together.' },
        { key: 'teamwork', icon: 'users', badge: 'Team Us', title: 'Growing as a Team', desc: 'Supporting each other’s dreams and handling every high and low.' },
        { key: 'sparks', icon: 'flame', badge: 'Spark Note', title: 'Butterflies & Surprises', desc: 'Little texts, sweet gestures, and falling in love all over again.' }
      ]
    },
    crush: {
      title: 'Be honest… what was your favorite 2026 moment with me?',
      subtitle: 'No pressure — just pick the vibe that made you smile.',
      options: [
        { key: 'talks', icon: 'message', badge: 'Chat Card', title: 'Our Late / Random Chats', desc: 'When a quick message turned into smiling at the screen.' },
        { key: 'eye', icon: 'sparkles', badge: 'Vibe Check', title: 'Catching Each Other’s Vibe', desc: 'Those little moments of eye contact and effortless smiles.' },
        { key: 'laughs', icon: 'smile', badge: 'Smile Note', title: 'Laughing at Silly Jokes', desc: 'Even the weirdest jokes somehow felt fun together.' },
        { key: 'mystery', icon: 'star', badge: 'Secret Spark', title: 'The Undeniable Spark', desc: 'Just a quiet feeling that 2027 might be extra interesting…' }
      ]
    }
  },

  /* Page 5 (Q2): feeling.html — Routes to spark-path.html OR heart-path.html */
  q2: {
    friend: {
      reactions: {
        chaos: { icon: 'smile', text: 'Iconic! Half of our 2026 could be a comedy special.' },
        support: { icon: 'shield', text: 'Real friends are rare — and you’re top-tier.' },
        adventure: { icon: 'compass', text: 'Every random plan with you turns legendary.' },
        glowup: { icon: 'award', text: '2026 watched us level up and 2027 isn’t even ready!' }
      },
      title: 'What kind of energy should we bring into 2027?',
      subtitle: 'Your answer picks your next secret page.',
      options: [
        { key: 'party', track: 'spark', icon: 'zap', title: 'Big Energy & Wild Trips', desc: 'More road trips, loud laughs, and fearless plans.', nextPage: 'spark-path.html', tag: 'Opens Fun Track' },
        { key: 'hustle', track: 'spark', icon: 'award', title: 'Dream Chasing & Wins', desc: 'Hyping each other up to crush huge goals in 2027.', nextPage: 'spark-path.html', tag: 'Opens Fun Track' },
        { key: 'chill', track: 'heart', icon: 'coffee', title: 'Slow Sundays & Deep Talks', desc: 'Peaceful coffee catch-ups and zero stress.', nextPage: 'heart-path.html', tag: 'Opens Heart Track' },
        { key: 'loyalty', track: 'heart', icon: 'users', title: 'Always Staying Close', desc: 'No matter how busy life gets, we stay in each other’s corner.', nextPage: 'heart-path.html', tag: 'Opens Heart Track' }
      ]
    },
    family: {
      reactions: {
        dinners: { icon: 'coffee', text: 'Nothing beats good food mixed with family laughter!' },
        care: { icon: 'heart', text: 'That steady love is the greatest gift of every year.' },
        celebrations: { icon: 'star', text: 'Every celebration shines brighter because we’re together.' },
        peace: { icon: 'sun', text: 'Home isn’t a place — it’s the warmth we create.' }
      },
      title: 'What do you wish most for our family in 2027?',
      subtitle: 'Your choice opens the next tailored page.',
      options: [
        { key: 'trips', track: 'spark', icon: 'compass', title: 'Fun Trips & New Adventures', desc: 'Traveling together, exploring new places, and taking tons of pics.', nextPage: 'spark-path.html', tag: 'Opens Joy Track' },
        { key: 'prosperity', track: 'spark', icon: 'award', title: 'Big Milestones & Success', desc: 'Celebrating promotions, graduations, and proud moments!', nextPage: 'spark-path.html', tag: 'Opens Joy Track' },
        { key: 'health', track: 'heart', icon: 'sun', title: 'Health, Peace & Serenity', desc: 'Calm mornings, strong health, and worry-free days.', nextPage: 'heart-path.html', tag: 'Opens Heart Track' },
        { key: 'togetherness', track: 'heart', icon: 'home', title: 'More Time Together', desc: 'Slowing down to enjoy every hug, call, and Sunday evening.', nextPage: 'heart-path.html', tag: 'Opens Heart Track' }
      ]
    },
    partner: {
      reactions: {
        dates: { icon: 'moon', text: 'Every date with you feels like my favorite movie scene.' },
        cuddles: { icon: 'home', text: 'Honestly, doing nothing with you is my favorite thing.' },
        teamwork: { icon: 'users', text: 'Us against the world — and we make an unbeatable team.' },
        sparks: { icon: 'flame', text: 'You still give me butterflies every single time.' }
      },
      title: 'How do you want our 2027 love vibe to feel?',
      subtitle: 'Pick your mood — the next page changes based on your answer.',
      options: [
        { key: 'thrill', track: 'spark', icon: 'compass', title: 'Adventures & New Firsts', desc: 'Bucket-list trips, spontaneous dates, and playful chaos.', nextPage: 'spark-path.html', tag: 'Opens Spark Track' },
        { key: 'power', track: 'spark', icon: 'zap', title: 'Power-Couple Glow-Up', desc: 'Cheering loud as we both smash our 2027 goals!', nextPage: 'spark-path.html', tag: 'Opens Spark Track' },
        { key: 'soft', track: 'heart', icon: 'heart', title: 'Soft, Cozy & Deeply Connected', desc: 'Long hugs, quiet mornings, and safe love.', nextPage: 'heart-path.html', tag: 'Opens Heart Track' },
        { key: 'forever', track: 'heart', icon: 'star', title: 'Growing Closer Every Day', desc: 'Deeper trust, sweeter memories, and choosing each other.', nextPage: 'heart-path.html', tag: 'Opens Heart Track' }
      ]
    },
    crush: {
      reactions: {
        talks: { icon: 'message', text: 'Confession: those chats made my whole day better too!' },
        eye: { icon: 'sparkles', text: 'Okay, so it wasn’t just me noticing that vibe!' },
        laughs: { icon: 'smile', text: 'Making you laugh might secretly be my favorite talent.' },
        mystery: { icon: 'star', text: '2026 was just the trailer — wait till you see 2027!' }
      },
      title: 'If 2027 brings us closer, what kind of moment would you pick first?',
      subtitle: 'Choose wisely — the next page follows your answer.',
      options: [
        { key: 'playful', track: 'spark', icon: 'zap', title: 'Playful Banter & Fun Hangout', desc: 'Arcade, bowling, street food, or teasing each other nonstop.', nextPage: 'spark-path.html', tag: 'Opens Spark Track' },
        { key: 'bold', track: 'spark', icon: 'compass', title: 'A Bold Spontaneous Plan', desc: 'No overthinking — just saying “let’s go” to something exciting!', nextPage: 'spark-path.html', tag: 'Opens Spark Track' },
        { key: 'coffee', track: 'heart', icon: 'coffee', title: 'A Cozy Coffee / Dessert Date', desc: 'Just the two of us talking for hours without checking the clock.', nextPage: 'heart-path.html', tag: 'Opens Sweet Track' },
        { key: 'stargaze', track: 'heart', icon: 'moon', title: 'A Sweet Midnight Confession', desc: 'Sharing how we really feel under the 2027 fireworks.', nextPage: 'heart-path.html', tag: 'Opens Sweet Track' }
      ]
    }
  },

  /* Page 6A: spark-path.html */
  q3Spark: {
    friend: {
      title: 'Spark Track Unlocked! What’s our first 2027 mission?',
      subtitle: 'Since you chose big energy, pick our opening move:',
      options: [
        { key: 'roadtrip', icon: 'compass', badge: 'Trip Ticket', title: 'Unplanned Road Trip', desc: 'Loud playlist, questionable snacks, 10/10 memories.' },
        { key: 'foodie', icon: 'coffee', badge: 'Food Pass', title: 'Midnight Food Crawl', desc: 'Trying every dessert & street-food spot in town.' },
        { key: 'glow', icon: 'camera', badge: 'Photo Reel', title: 'Iconic Photo Dump Era', desc: 'Dressing up and capturing our best moments all year.' },
        { key: 'challenge', icon: 'award', badge: 'Goal Pact', title: 'A 2027 Accountability Pact', desc: 'We both hit a major goal and celebrate huge.' }
      ]
    },
    family: {
      title: 'Joy Track Unlocked! What joyful memory should we plan first?',
      subtitle: 'Let’s kick off 2027 with something everyone will smile about:',
      options: [
        { key: 'picnic', icon: 'sun', badge: 'Day Out', title: 'A Big Family Outing', desc: 'Nature, games, photos, and zero work emails allowed.' },
        { key: 'feast', icon: 'gift', badge: 'Feast Night', title: 'Cook-Off & Feast Night', desc: 'Everyone makes their signature dish and laughs together.' },
        { key: 'vacation', icon: 'compass', badge: 'Trip Pass', title: 'A Dream Family Getaway', desc: 'Packing bags and making unforgettable new stories.' },
        { key: 'milestone', icon: 'star', badge: 'Celebration', title: 'Cheering Every Win', desc: 'Throwing mini-parties for every small and big achievement.' }
      ]
    },
    partner: {
      title: 'Spark Track Unlocked! Pick our first 2027 adventure date:',
      subtitle: 'Energy is high — where are we going first?',
      options: [
        { key: 'sunset', icon: 'sun', badge: 'Drive Pass', title: 'Sunset Drive & Music', desc: 'Windows down, favorite songs, and your hand in mine.' },
        { key: 'city', icon: 'sparkles', badge: 'Night Out', title: 'Fair / Night Market Fun', desc: 'Winning silly prizes, sharing cotton candy, acting like kids.' },
        { key: 'trip', icon: 'compass', badge: 'Getaway', title: 'Weekend Escape for Two', desc: 'Somewhere new with zero alarms and maximum memories.' },
        { key: 'cook', icon: 'flame', badge: 'Home Date', title: 'Chaotic Cooking Date', desc: 'Making a fancy meal together and laughing if we burn dessert.' }
      ]
    },
    crush: {
      title: 'Spark Track Unlocked! Pick our playful 2027 plot twist:',
      subtitle: 'Since you picked the bold & fun route:',
      options: [
        { key: 'arcade', icon: 'zap', badge: 'Game On', title: 'Friendly Competition', desc: 'Loser buys ice cream (spoiler: we both win).' },
        { key: 'playlist', icon: 'music', badge: 'Mixtape', title: 'Sharing Secret Playlists', desc: 'Trading songs that remind us of each other.' },
        { key: 'meme', icon: 'message', badge: 'Daily Banter', title: 'Daily “Thought of You” Notes', desc: 'Zero dry texts, only top-tier banter.' },
        { key: 'dare', icon: 'star', badge: 'Date Invite', title: 'Saying Yes to Hangout #1', desc: 'Actually turning “we should hang out” into a real date!' }
      ]
    }
  },

  /* Page 6B: heart-path.html */
  q3Heart: {
    friend: {
      title: 'Heart Track Unlocked! What makes our friendship priceless?',
      subtitle: 'Taking a sweet moment before the fireworks:',
      options: [
        { key: 'realness', icon: 'sparkles', badge: '100% Real', title: 'Zero Fake Vibes', desc: 'We can be completely weird, honest, and unfiltered together.' },
        { key: 'listening', icon: 'music', badge: 'Safe Space', title: 'Always Listening', desc: 'Safe space for 2 AM vents, advice, and silent support.' },
        { key: 'memories', icon: 'camera', badge: 'Storybook', title: 'Shared History', desc: 'Nobody else understands half our inside jokes.' },
        { key: 'loyalty2', icon: 'shield', badge: 'Loyalty', title: 'Quiet Loyalty', desc: 'Knowing we defend and uplift each other even from afar.' }
      ]
    },
    family: {
      title: 'Heart Track Unlocked! Which family blessing matters most?',
      subtitle: 'A quiet, grateful moment for the ones we love:',
      options: [
        { key: 'gratitude', icon: 'heart', badge: 'Gratitude', title: 'Deep Gratitude', desc: 'Thankful for every sacrifice, smile, and gentle reminder.' },
        { key: 'comfort', icon: 'coffee', badge: 'Warmth', title: 'Warmth & Kindness', desc: 'More patience, softer words, and bigger hugs in 2027.' },
        { key: 'strength', icon: 'shield', badge: 'Roots', title: 'Unbreakable Roots', desc: 'Standing strong together through every season.' },
        { key: 'blessing', icon: 'sun', badge: 'Peace', title: 'Peace of Mind', desc: 'Wishing calm nights and bright, healthy mornings.' }
      ]
    },
    partner: {
      title: 'Heart Track Unlocked! What’s the sweetest part of being “us”?',
      subtitle: 'Tell me what your heart feels most:',
      options: [
        { key: 'safe', icon: 'home', badge: 'Safe Haven', title: 'Feeling Completely Safe', desc: 'With you, my heart can finally exhale and be itself.' },
        { key: 'eyes', icon: 'sparkles', badge: 'Soft Gaze', title: 'How You Look at Me', desc: 'That warm look that says “I’m right here with you.”' },
        { key: 'little', icon: 'mail', badge: 'Love Note', title: 'All the Little Things', desc: 'Good-morning texts and remembering small details.' },
        { key: 'future', icon: 'star', badge: 'Tomorrow', title: 'Dreaming About Tomorrow', desc: 'Knowing the best chapters of our story are still ahead.' }
      ]
    },
    crush: {
      title: 'Sweet Track Unlocked! What do you secretly like about this vibe?',
      subtitle: 'Don’t worry, this is a safe New Year wish zone:',
      options: [
        { key: 'smile', icon: 'smile', badge: 'Mood Boost', title: 'Instant Mood Boost', desc: 'Even a two-word notification makes me smile.' },
        { key: 'comfort2', icon: 'sun', badge: 'Easy Flow', title: 'How Easy It Feels', desc: 'No awkwardness — just warm, effortless conversation.' },
        { key: 'attention', icon: 'heart', badge: 'Noticed', title: 'Feeling Noticed', desc: 'Remembering small things I mentioned days ago.' },
        { key: 'hope', icon: 'sparkles', badge: 'Curiosity', title: 'What Could Happen Next', desc: 'That sweet curiosity about where 2027 could take us.' }
      ]
    }
  },

  /* Page 7 (Q4): compliment.html */
  q4: {
    friend: {
      title: 'Pick the superpower YOU brought into 2026!',
      subtitle: 'Every iconic bestie has a signature trait:',
      options: [
        { key: 'humor', icon: 'smile', badge: 'Comedy Gold', title: 'Unmatched Comedy', desc: 'Turning even terrible days into laugh-out-loud stories.' },
        { key: 'heart', icon: 'heart', badge: 'Kindness', title: 'Golden Heart', desc: 'Always caring deeply and checking in when it matters.' },
        { key: 'advice', icon: 'zap', badge: 'Pep Talk', title: '10/10 Pep Talks', desc: 'Giving reality checks wrapped in pure love.' },
        { key: 'vibe', icon: 'sparkles', badge: 'Star Aura', title: 'Main-Character Energy', desc: 'Making every room brighter the moment you walk in.' }
      ]
    },
    family: {
      title: 'What’s the #1 superpower of our family?',
      subtitle: 'Choose the card that fits us best:',
      options: [
        { key: 'love', icon: 'heart', badge: 'Care', title: 'Endless Care', desc: 'Showing love in big ways and quiet everyday gestures.' },
        { key: 'resilience', icon: 'shield', badge: 'Strength', title: 'Unstoppable Strength', desc: 'Facing every challenge together and coming out stronger.' },
        { key: 'laughter', icon: 'smile', badge: 'Humor', title: 'Homegrown Humor', desc: 'Teasing each other lovingly and laughing together.' },
        { key: 'support', icon: 'award', badge: 'Cheerleaders', title: 'Biggest Cheerleaders', desc: 'Always believing in each other’s dreams.' }
      ]
    },
    partner: {
      title: 'What is your favorite thing about the way we love?',
      subtitle: 'Pick the sparkle that defines us:',
      options: [
        { key: 'laugh', icon: 'smile', badge: 'Besties', title: 'Being Best Friends Too', desc: 'Laughing like besties while loving like soulmates.' },
        { key: 'patience', icon: 'users', badge: 'Kindness', title: 'Gentle Understanding', desc: 'Listening, forgiving, and growing kinder together.' },
        { key: 'chemistry', icon: 'flame', badge: 'Chemistry', title: 'Effortless Chemistry', desc: 'One look across the room says everything.' },
        { key: 'devotion', icon: 'heart', badge: 'Devotion', title: 'Always Choosing Us', desc: 'No matter how busy life gets, we protect our bond.' }
      ]
    },
    crush: {
      title: 'If I could send you one honest compliment, which one wins?',
      subtitle: 'Pick the card that feels just right:',
      options: [
        { key: 'smile2', icon: 'sun', badge: 'Smile', title: 'Your Smile Is Unfairly Cute', desc: 'Seriously, it brightens the whole atmosphere.' },
        { key: 'aura', icon: 'sparkles', badge: 'Aura', title: 'Your Vibe Is Magnetic', desc: 'You make ordinary moments feel weirdly special.' },
        { key: 'smart', icon: 'message', badge: 'Mind', title: 'Your Mind & Humor', desc: 'Talking to you is genuinely the best part of the day.' },
        { key: 'all', icon: 'heart', badge: 'All-In', title: 'Honestly, All of the Above', desc: 'Why pick one when everything about you stands out?' }
      ]
    }
  },

  /* Page 8 (Q5): memory-jar.html (4 Glowing Lantern Orbs) */
  q5: {
    friend: {
      title: 'Choose a glowing 2027 Lantern for our friendship!',
      subtitle: 'Each lantern carries a hidden New Year fortune:',
      lanterns: [
        { key: 'gold', icon: 'award', title: 'Lantern of Wins', blessing: 'May 2027 shower you with career wins, fat bank balances, and zero fake friends!' },
        { key: 'cyan', icon: 'compass', title: 'Lantern of Travel', blessing: 'May our group chat actually book the trip this year — and make memories for life!' },
        { key: 'pink', icon: 'smile', title: 'Lantern of Joy', blessing: 'May your 2027 be packed with inside jokes, belly laughs, and main-character moments!' },
        { key: 'mint', icon: 'star', title: 'Lantern of Luck', blessing: 'May every green light, lucky break, and good surprise find you first in 2027!' }
      ]
    },
    family: {
      title: 'Light a 2027 Blessing Lantern for our home!',
      subtitle: 'Tap the glowing lantern you want to release into the midnight sky:',
      lanterns: [
        { key: 'gold', icon: 'sun', title: 'Lantern of Health', blessing: 'May 2027 bless every member of our family with vibrant health, energy, and peaceful sleep.' },
        { key: 'amber', icon: 'home', title: 'Lantern of Harmony', blessing: 'May our home always overflow with warmth, patience, laughter, and open arms.' },
        { key: 'emerald', icon: 'award', title: 'Lantern of Abundance', blessing: 'May every hard-working hand in our family see abundant rewards and proud milestones.' },
        { key: 'rose', icon: 'heart', title: 'Lantern of Togetherness', blessing: 'May no distance ever dim our closeness — and may we gather happily often in 2027.' }
      ]
    },
    partner: {
      title: 'Release a glowing 2027 Lantern for our love!',
      subtitle: 'Pick one lantern to illuminate our year ahead:',
      lanterns: [
        { key: 'rose', icon: 'heart', title: 'Lantern of Romance', blessing: 'May 2027 bring us a thousand sweet dates, soft kisses, and starry midnight moments.' },
        { key: 'gold', icon: 'sparkles', title: 'Lantern of Forever', blessing: 'May every month of 2027 make us fall deeper, laugh louder, and grow stronger together.' },
        { key: 'violet', icon: 'moon', title: 'Lantern of Dreams', blessing: 'May every dream we whispered about in 2026 start coming true side by side.' },
        { key: 'coral', icon: 'flame', title: 'Lantern of Passion', blessing: 'May the spark between us never fade — only shine brighter all year long.' }
      ]
    },
    crush: {
      title: 'Pick a glowing 2027 Lantern — let’s see what fate whispers!',
      subtitle: 'Tap any lantern to unlock a secret 2027 fortune:',
      lanterns: [
        { key: 'pink', icon: 'heart', title: 'Lantern of Hints', blessing: 'Fortune says: someone sending you this link thinks you’re kinda amazing.' },
        { key: 'mint', icon: 'coffee', title: 'Lantern of First Dates', blessing: 'Fortune says: a really cute coffee or dinner together is waiting in early 2027!' },
        { key: 'gold', icon: 'smile', title: 'Lantern of Smiles', blessing: 'Fortune says: your phone is going to light up with sweet messages all year long.' },
        { key: 'violet', icon: 'moon', title: 'Lantern of Magic', blessing: 'Fortune says: 2027 might turn a secret crush into your favorite story!' }
      ]
    }
  },

  /* Page 9 (Q6): wish-style.html */
  q6: {
    friend: {
      title: 'How should your final Happy New Year 2027 wish sound?',
      subtitle: 'Pick the tone for your custom finale card:',
      options: [
        { key: 'funny', icon: 'smile', badge: 'Comedy Style', title: 'Hilarious & Unfiltered', desc: 'A little roast, lots of hype, and iconic bestie energy.' },
        { key: 'heartfelt', icon: 'heart', badge: 'Warm Style', title: 'Warm & Appreciative', desc: 'Genuine gratitude for having you in my life.' },
        { key: 'hype', icon: 'flame', badge: 'Hype Style', title: 'Pure Motivational Hype', desc: 'Ready to conquer 2027 like absolute legends.' },
        { key: 'poetic', icon: 'sparkles', badge: 'Dreamy Style', title: 'Aesthetic & Dreamy', desc: 'Golden sparkles, calm vibes, and sweet blessings.' }
      ]
    },
    family: {
      title: 'Choose the style for your 2027 Family Blessing:',
      subtitle: 'How should the final wish be written?',
      options: [
        { key: 'heartfelt', icon: 'heart', badge: 'Heartfelt', title: 'Deeply Heartfelt', desc: 'Full of love, respect, and thankfulness.' },
        { key: 'joyful', icon: 'star', badge: 'Festive', title: 'Cheerful & Festive', desc: 'Bright, upbeat, and celebration-ready!' },
        { key: 'poetic', icon: 'sun', badge: 'Peaceful', title: 'Gentle & Peaceful', desc: 'Soft blessings for calm and comfort all year.' },
        { key: 'proud', icon: 'award', badge: 'Uplifting', title: 'Encouraging & Uplifting', desc: 'Cheering for every dream in 2027.' }
      ]
    },
    partner: {
      title: 'Pick the tone for your personalized 2027 Love Letter:',
      subtitle: 'Set the mood for your grand finale:',
      options: [
        { key: 'romantic', icon: 'heart', badge: 'Romantic', title: 'Deeply Romantic', desc: 'Sweet, dreamy, and straight from the heart.' },
        { key: 'playful', icon: 'smile', badge: 'Playful', title: 'Cute & Playful', desc: 'Flirty smiles, inside warmth, and sweet teasing.' },
        { key: 'poetic', icon: 'moon', badge: 'Poetic', title: 'Starry & Poetic', desc: 'Like midnight fireworks painted in words.' },
        { key: 'promise', icon: 'shield', badge: 'Forever', title: 'Devoted & Forever-Coded', desc: 'Focused on our future and choosing each other.' }
      ]
    },
    crush: {
      title: 'How bold should your final 2027 wish be?',
      subtitle: 'Pick the courage level for the big reveal:',
      options: [
        { key: 'subtle', icon: 'sun', badge: 'Subtle', title: 'Sweet & Subtle', desc: 'Warm, charming, and leaves a soft smile.' },
        { key: 'flirty', icon: 'sparkles', badge: 'Playful', title: 'Playfully Flirty', desc: 'Cute hints with a wink of 2027 magic.' },
        { key: 'honest', icon: 'heart', badge: 'Honest', title: 'Brave & Honest', desc: 'No hiding — just saying how special you are!' },
        { key: 'dreamy', icon: 'moon', badge: 'Dreamy', title: 'Magical & Mysterious', desc: 'A wish that makes you wonder what happens next.' }
      ]
    }
  },

  /* Page 10 (Q7): resolution.html */
  q7: {
    friend: {
      title: 'Last promise before the countdown: pick our 2027 pact!',
      subtitle: 'Stamp one friendship promise into 2027:',
      options: [
        { key: 'hangout', icon: 'coffee', badge: 'Pact #1', title: 'No More “Let’s Catch Up Soon”', desc: 'We actually set the date and show up!' },
        { key: 'support2', icon: 'award', badge: 'Pact #2', title: 'Celebrate Every Win Loudly', desc: 'Big or small, we cheer like maniacs for each other.' },
        { key: 'trip2', icon: 'compass', badge: 'Pact #3', title: 'Make One Crazy Memory', desc: 'A trip, concert, or adventure we talk about for years.' },
        { key: 'selfcare', icon: 'sun', badge: 'Pact #4', title: 'Protect Our Peace & Joy', desc: 'Good vibes only — leaving 2026 stress behind!' }
      ]
    },
    family: {
      title: 'Pick one family promise to carry into 2027:',
      subtitle: 'Almost at the fireworks!',
      options: [
        { key: 'calls', icon: 'message', badge: 'Promise #1', title: 'Never Too Busy to Check In', desc: 'More calls, voice notes, and warm check-ins.' },
        { key: 'photos', icon: 'camera', badge: 'Promise #2', title: 'Capture More Family Moments', desc: 'Take the photo, frame the smile, keep the memory.' },
        { key: 'health2', icon: 'sun', badge: 'Promise #3', title: 'Care for Health & Joy', desc: 'Look after ourselves and each other every week.' },
        { key: 'gather', icon: 'home', badge: 'Promise #4', title: 'More Shared Celebrations', desc: 'Turn ordinary weekends into mini celebrations.' }
      ]
    },
    partner: {
      title: 'Seal one romantic promise for our 2027:',
      subtitle: 'Just one step away from your fireworks finale!',
      options: [
        { key: 'dates2', icon: 'moon', badge: 'Promise #1', title: 'Never Stop Dating Each Other', desc: 'Keep surprising, dressing up, and flirting all year.' },
        { key: 'listen2', icon: 'heart', badge: 'Promise #2', title: 'Always Talk & Never Sleep Mad', desc: 'Patience, hugs, and choosing understanding first.' },
        { key: 'travel2', icon: 'compass', badge: 'Promise #3', title: 'Collect New Places Together', desc: 'At least one unforgettable getaway in 2027!' },
        { key: 'grow2', icon: 'shield', badge: 'Promise #4', title: 'Be Each Other’s Safe Harbor', desc: 'Through every high and low, my hand stays in yours.' }
      ]
    },
    crush: {
      title: 'Pick a cute 2027 New Year wish for the two of us:',
      subtitle: 'Final pick before the midnight spark!',
      options: [
        { key: 'coffee2', icon: 'coffee', badge: 'Wish #1', title: 'One Real Hangout Soon', desc: 'Trading screens for real-life smiles in 2027.' },
        { key: 'texts2', icon: 'message', badge: 'Wish #2', title: 'More Midnight Conversations', desc: 'Sharing songs, stories, and random thoughts.' },
        { key: 'chance', icon: 'star', badge: 'Wish #3', title: 'Giving This Spark a Chance', desc: 'Letting 2027 surprise us both in the best way.' },
        { key: 'smile3', icon: 'sun', badge: 'Wish #4', title: 'Keeping Each Other Smiling', desc: 'Starting the year with pure good energy.' }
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
      'Spontaneous Trip Approved!',
      'Unexpected Good Fortune!',
      '365 Days of Belly Laughs!',
      'Free Treat From Your Bestie!',
      'Big 2027 Goal Crushed!',
      '__DAILYBACHAT__',
      '__DAILYEARN99__'
    ],
    family: [
      'Glowing Health All Year!',
      'Extra Warm Family Gatherings!',
      'Proud Milestone Ahead!',
      'Endless Peace & Comfort!',
      'Joyful Family Getaway!',
      '__DAILYBACHAT__',
      '__DAILYEARN99__'
    ],
    partner: [
      'Surprise Date Night Coming!',
      'Starry Midnight Walk!',
      'Dream Couple Getaway!',
      'Extra Sweet Love Letters!',
      'Unlimited Cozy Hugs!',
      '__DAILYBACHAT__',
      '__DAILYEARN99__'
    ],
    crush: [
      'Coffee Date Energy Activated!',
      'Secret Admirer Vibes = 100%!',
      'Butterflies Incoming!',
      'Cute Late-Night Chat Soon!',
      'Bold New Year Confession!',
      '__DAILYBACHAT__',
      '__DAILYEARN99__'
    ]
  }
};
