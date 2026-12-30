/* =========================================================
   Happy New Year 2027 — Multi-Language Pack (EN / Hinglish / HI)
   ========================================================= */

window.NY2027_I18N = {
  ui: {
    en: {
      brand: 'New Year 2027',
      sendWishNav: 'Send a Wish',
      sendLinkNav: 'Send Link',
      playJourneyNav: 'Play Journey',
      switchCatNav: 'Switch Category',
      tryAnotherCatNav: 'Try Another Category',
      musicOn: 'Music: ON',
      musicOff: 'Music: OFF',
      langLabel: 'Language:',
      back: '← Back',
      backHome: '← Back Home',

      homeBadge: 'Welcome to Midnight Magic',
      homeTitle: 'Happy New Year 2027! ✨',
      homeDesc: 'An interactive, colorful multi-page celebration! Choose who the wish is for—<strong>Friend</strong>, <strong>Family</strong>, <strong>Partner</strong>, or <strong>Crush</strong>—answer each page’s question, and unlock a custom fireworks finale.',
      homeStartBtn: 'Start the 2027 Wish Journey',
      homeCreateBtn: 'Create Shareable Wish Link',
      homeFooter: 'Tip: Click anywhere for sparkles • Toggle Music ON for festive New Year chimes',
      sharedIntro: (to, from) => `Hey <strong>${to}</strong>! <strong>${from}</strong> sent you a custom <strong>Happy New Year 2027</strong> surprise.`,
      sharedSub: (catBadge) => `Category: <strong>${catBadge}</strong> — Answer the interactive pages ahead to unlock your personal wish.`,
      sharedStartBtn: (shortLabel) => `Open My ${shortLabel} Journey →`,

      createBadge: 'Sender Studio',
      createTitle: 'Create a Personalized 2027 Wish Link',
      createDesc: 'Pick who you’re sending this to, choose an interactive attachment card, and generate a custom link in your chosen language.',
      labelFrom: 'Your Name (Sender)',
      phFrom: 'e.g., Alex',
      labelTo: 'Receiver’s Name',
      phTo: 'e.g., Priya',
      labelCat: 'Who are you sending this wish to?',
      labelAttach: 'Choose Question Attachment Type',
      labelCustomQ: 'Your Custom Question for Them',
      phCustomQ: 'e.g., What is one memory with me you never want to forget?',
      labelVoucher: '2027 Treat / Promise Voucher',
      phVoucher: 'e.g., Free Coffee & Dessert Date on Me',
      labelNote: 'Attachment Message / Secret Note',
      phNote: 'Write a personal memory, inside joke, or sweet New Year 2027 message...',
      generateBtn: 'Generate Shareable Link',
      linkReady: 'Your Personalized 2027 Wish Link Is Ready!',
      copyBtn: 'Copy Shareable Link',
      copiedBtn: 'Link Copied!',
      waBtn: 'Share on WhatsApp',
      previewBtn: 'Preview Their Journey →',
      createFooter: 'Share with friends, family, or someone special — and track your wish celebration!',

      attachLabels: {
        memory: 'Attached Memory Card',
        question: 'Attached Custom Question',
        voucher: 'Attached 2027 Treat Voucher',
        envelope: 'Sealed Secret Note'
      },
      attachDefaults: {
        memory: 'A favorite 2026 memory snapshot is attached to this journey.',
        question: 'What is one moment from 2026 you will always cherish?',
        voucher: 'Redeemable for one surprise treat in 2027!',
        envelope: 'Sealed until the Midnight Fireworks Finale.'
      },
      customAnswerPlaceholder: 'Type your short reply (optional)...',
      customAnswerSaved: 'Reply saved for the finale!',
      sendAnotherInline: 'Want to send one too?',
      sendAnotherInlineBtn: 'Send Another Wish →',
      sendAnotherCardBadge: 'Pass It On',
      sendAnotherCardTitle: 'Send a Personalized 2027 Wish to Someone Else',
      sendAnotherCardDesc: 'Attach a Memory Card, Custom Question, or 2027 Treat Voucher and share a link in seconds.',
      sendAnotherCardBtn: 'Create & Send Another One →',

      catStep: 'Step 1 of 10 • Choose Category',
      catBadgeTitle: 'First Things First',
      catTitle: 'Who is this Happy New Year 2027 wish for?',
      catDesc: 'Pick a category below — every page, color theme, question, and final New Year blessing adapts to match your choice.',
      catFooter: 'Pick a category to unlock your personalized multi-page journey',

      step2Meta: 'Step 2 of 10 • 2026 Vibe',
      step2Footer: 'Select any attachment card to open the next tailored page',
      step3Meta: 'Step 3 of 10 • Branching Mood',
      step3Footer: 'Your answer decides which secret track page opens next',
      step4SparkMeta: 'Step 4 of 10 • Spark Track',
      step4SparkBanner: 'You unlocked the <strong>High-Energy Spark Page</strong> based on your previous answer.',
      step4SparkFooter: 'Spark Track • Big energy for 2027',
      step4HeartMeta: 'Step 4 of 10 • Heart Track',
      step4HeartBanner: 'You unlocked the <strong>Warm & Heartfelt Page</strong> based on your previous answer.',
      step4HeartFooter: 'Heart Track • Sweet moments for 2027',
      step5Meta: 'Step 5 of 10 • Signature Spark',
      step5Footer: 'Halfway to your personalized 2027 celebration',
      step6Meta: 'Step 6 of 10 • Sky Lantern Wish',
      step6Next: 'Release Lantern & Continue →',
      step6Footer: 'Tap any glowing lantern to reveal its hidden 2027 fortune',
      step7Meta: 'Step 7 of 10 • Blessing Style',
      step7Footer: 'Your tone choice shapes the final Happy New Year 2027 card',
      step8Meta: 'Step 8 of 10 • 2027 Promise',
      step8Footer: 'Almost midnight — one interactive step left',
      step9Meta: 'Step 9 of 10 • Midnight Countdown',
      step9Badge: '10… 9… 8…',
      step9Desc: 'All your answers are locked in! Tap the glowing Spark Orb <strong>3 times</strong> to launch the midnight celebration.',
      tapSparkBtn: 'TAP SPARK',
      tapInit: '0 / 3 Sparks Lit',
      tapInitStatus: 'Click the orb above to start the countdown!',
      tap1Label: '3… 2… Keep tapping!',
      tap1Status: 'Spark 1 lit! Tap 2 more times.',
      tap2Label: '1… ALMOST THERE!',
      tap2Status: 'Spark 2 lit! One last tap for 2027 fireworks.',
      tap3Label: '2027 UNLOCKED!',
      tap3Status: 'Launching your personalized Happy New Year 2027 wish…',
      step9Footer: 'Turn Music ON in the top-right corner for the 2027 fanfare',

      step10Meta: 'Step 10 of 10 • Grand Finale Unlocked',
      wishScript: 'Happy New Year',
      wishSubtitle: (catLabel, to) => `Personalized ${catLabel} Edition • For <strong>${to}</strong>`,
      secretNoteTitle: (from) => `Personal Note from ${from}:`,
      bonusBtn: 'Spin 2027 Lucky Fortune →',
      replayBtn: 'Replay Fireworks',
      printBtn: 'Save / Print Card',
      sendBackBtn: 'Send a Wish Back',
      wishFooter: 'Wishing you 365 days of color, courage, and unforgettable joy in 2027!',

      bonusBadge: 'Bonus Page',
      bonusTitle: '2027 Lucky Fortune Wheel',
      bonusDesc: 'Spin the 2027 wheel to claim a lucky reward! Each visitor gets up to 3 spins.',
      spinBtn: 'Spin the 2027 Wheel!',
      spinningBtn: 'Spinning...',
      spinLimitReachedBtn: 'All 3 Spins Used (0 Left)',
      spinsLeftLabel: (rem, max) => `Spins Remaining: ${rem} of ${max}`,
      spinLimitMsg: 'You have used all 3 allowed spins! You can still claim or share your won rewards below.',
      yourRewardsTitle: 'Your Won Rewards',
      spinResultTitle: 'Your 2027 Lucky Spin Result',
      dbRewardBadge: 'JACKPOT • DAILYBACHAT BONUS UNLOCKED',
      dbRewardTitle: (months) => `DailyBachat App — ${months} Months FREE Subscription!`,
      dbRewardSub: (code) => `Coupon Code: <strong>${code}</strong> • Send this coupon to the DailyBachat team & share on your status to claim.`,
      sendTeamWaBtn: 'Send Coupon to DailyBachat Team (7558726131)',
      deRewardBadge: 'BONUS • DAILYEARN99 CASH REWARD',
      deRewardTitle: 'DailyEarn99 App / dailyearn99.in — ₹50 Bonus Amount!',
      deRewardSub: (code) => `Bonus Code: <strong>${code}</strong> • Claim your ₹50 bonus on DailyEarn99 App or <strong>dailyearn99.in</strong>.`,
      claimDeBtn: 'Claim ₹50 on dailyearn99.in',
      shareWaStatusBtn: 'Post on WhatsApp Status',
      shareIgStatusBtn: 'Share / Save for Instagram Status',
      copyStatusBtn: 'Copy Status Text',
      copiedStatusBtn: 'Status Text Copied!',
      statusDownloadedMsg: 'Story card saved! Upload it to your Instagram / WhatsApp Status & paste the copied caption.',
      backToWishBtn: '← Back to My 2027 Wish',
      makeNewWishBtn: 'Create Wish for Someone Else',
      bonusFooter: 'Happy New Year 2027! May your lucky spin come true'
    },

    hinglish: {
      brand: 'New Year 2027',
      sendWishNav: 'Wish Bhejo',
      sendLinkNav: 'Link Bhejo',
      playJourneyNav: 'Journey Khelo',
      switchCatNav: 'Category Badlo',
      tryAnotherCatNav: 'Dusri Category Try Karo',
      musicOn: 'Music: ON',
      musicOff: 'Music: OFF',
      langLabel: 'Bhasha / Language:',
      back: '← Peeche',
      backHome: '← Home Pe Jao',

      homeBadge: 'Midnight Magic Mein Swagat Hai',
      homeTitle: 'Happy New Year 2027! ✨',
      homeDesc: 'Ek colorful aur interactive multi-page celebration! Pehle chuno yeh wish kiske liye hai—<strong>Friend</strong>, <strong>Family</strong>, <strong>Partner</strong>, ya <strong>Crush</strong>—har page ke sawal ka jawab do aur apna custom fireworks finale unlock karo!',
      homeStartBtn: '2027 Wish Journey Shuru Karo',
      homeCreateBtn: 'Shareable Wish Link Banao',
      homeFooter: 'Tip: Kahin bhi click karo sparkles ke liye • Music ON karo festive vibes ke liye',
      sharedIntro: (to, from) => `Hey <strong>${to}</strong>! <strong>${from}</strong> ne tumhare liye ek special <strong>Happy New Year 2027</strong> surprise bheja hai.`,
      sharedSub: (catBadge) => `Category: <strong>${catBadge}</strong> — Aage ke interactive pages ke jawab do aur apni personal wish kholo.`,
      sharedStartBtn: (shortLabel) => `Apni ${shortLabel} Journey Kholo →`,

      createBadge: 'Sender Studio',
      createTitle: 'Apna Personalized 2027 Wish Link Banao',
      createDesc: 'Select karo aap kisko wish bhej rahe ho, ek attractive attachment card chuno, aur apni pasand ki language me link banao.',
      labelFrom: 'Aapka Naam (Sender)',
      phFrom: 'jaise, Aarav',
      labelTo: 'Jisko Bhej Rahe Ho (Receiver)',
      phTo: 'jaise, Priya',
      labelCat: 'Yeh New Year wish kiske liye hai?',
      labelAttach: 'Question Attachment Type Chuno',
      labelCustomQ: 'Unke Liye Aapka Custom Sawal',
      phCustomQ: 'jaise, Humari 2026 ki kaunsi yaad tum kabhi nahi bhoologe?',
      labelVoucher: '2027 Treat / Promise Voucher',
      phVoucher: 'jaise, Meri Taraf Se Free Coffee & Dessert Treat',
      labelNote: 'Attachment Message / Secret Note',
      phNote: 'Koi pyari yaad, inside joke, ya New Year 2027 ka special message likho...',
      generateBtn: 'Shareable Link Banao',
      linkReady: 'Aapka Personalized 2027 Wish Link Ready Hai!',
      copyBtn: 'Link Copy Karo',
      copiedBtn: 'Link Copy Ho Gaya!',
      waBtn: 'WhatsApp Pe Share Karo',
      previewBtn: 'Preview Dekho →',
      createFooter: 'Apne doston, family ya khaas logon ke saath share karein!',

      attachLabels: {
        memory: 'Attached Memory Card',
        question: 'Attached Custom Question',
        voucher: 'Attached 2027 Treat Voucher',
        envelope: 'Sealed Secret Note'
      },
      attachDefaults: {
        memory: '2026 ki ek pyari yaad is journey ke saath judi hai.',
        question: '2026 ka kaunsa pal aapko humesha yaad rahega?',
        voucher: '2027 me ek surprise treat ke liye valid!',
        envelope: 'Midnight Fireworks Finale tak sealed hai.'
      },
      customAnswerPlaceholder: 'Apna chhota jawab likho (optional)...',
      customAnswerSaved: 'Jawab finale ke liye save ho gaya!',
      sendAnotherInline: 'Aap bhi kisi ko bhejna chahte ho?',
      sendAnotherInlineBtn: 'Ek Aur Wish Bhejo →',
      sendAnotherCardBadge: 'Pass It On',
      sendAnotherCardTitle: 'Kisi Aur Ke Liye Bhi 2027 Wish Banao',
      sendAnotherCardDesc: 'Memory Card, Custom Question ya Treat Voucher attach karo aur turant shareable link bhejo.',
      sendAnotherCardBtn: 'Create & Send Another One →',

      catStep: 'Step 1 of 10 • Category Chuno',
      catBadgeTitle: 'Sabse Pehle',
      catTitle: 'Yeh Happy New Year 2027 wish kiske liye hai?',
      catDesc: 'Niche se ek category chuno — har page, color theme, sawal aur final blessing aapki choice ke hisaab se badal jayega.',
      catFooter: 'Apni multi-page journey unlock karne ke liye category chuno',

      step2Meta: 'Step 2 of 10 • 2026 Vibe',
      step2Footer: 'Agla tailored page kholne ke liye koi bhi attachment card chuno',
      step3Meta: 'Step 3 of 10 • Mood & Track',
      step3Footer: 'Aapka jawab decide karega agla secret page kaunsa khulega',
      step4SparkMeta: 'Step 4 of 10 • Spark Track',
      step4SparkBanner: 'Aapke pichle jawab se <strong>High-Energy Spark Page</strong> unlock hua hai.',
      step4SparkFooter: 'Spark Track • 2027 ke liye full energy',
      step4HeartMeta: 'Step 4 of 10 • Heart Track',
      step4HeartBanner: 'Aapke pichle jawab se <strong>Dil Se Heartfelt Page</strong> unlock hua hai.',
      step4HeartFooter: 'Heart Track • 2027 ke liye pyare pal',
      step5Meta: 'Step 5 of 10 • Khaas Baat',
      step5Footer: 'Aapki personalized 2027 wish bas aadhi door hai',
      step6Meta: 'Step 6 of 10 • Sky Lantern Wish',
      step6Next: 'Lantern Udaao & Aage Badho →',
      step6Footer: 'Apna hidden 2027 fortune dekhne ke liye kisi bhi lantern pe tap karo',
      step7Meta: 'Step 7 of 10 • Wish Ka Andaaz',
      step7Footer: 'Aapka tone choice final Happy New Year 2027 card banayega',
      step8Meta: 'Step 8 of 10 • 2027 Vaada',
      step8Footer: 'Bas midnight hone wala hai — ek aakhri interactive step bacha hai',
      step9Meta: 'Step 9 of 10 • Midnight Countdown',
      step9Badge: '10… 9… 8…',
      step9Desc: 'Saare jawab lock ho gaye! Midnight fireworks launch karne ke liye glowing Spark Orb ko <strong>3 baar tap</strong> karo.',
      tapSparkBtn: 'SPARK TAP KARO',
      tapInit: '0 / 3 Sparks Jale',
      tapInitStatus: 'Countdown shuru karne ke liye upar orb pe click karo!',
      tap1Label: '3… 2… Tap karte raho!',
      tap1Status: 'Pehla spark jal gaya! 2 baar aur tap karo.',
      tap2Label: '1… BAS PAHUNCH GAYE!',
      tap2Status: 'Doosra spark! 2027 fireworks ke liye ek aakhri tap.',
      tap3Label: '2027 UNLOCK HO GAYA!',
      tap3Status: 'Aapki personalized Happy New Year 2027 wish khul rahi hai…',
      step9Footer: '2027 fanfare sunne ke liye upar Music ON kar lo',

      step10Meta: 'Step 10 of 10 • Grand Finale Khul Gaya',
      wishScript: 'Happy New Year',
      wishSubtitle: (catLabel, to) => `Personalized ${catLabel} Edition • <strong>${to}</strong> ke liye`,
      secretNoteTitle: (from) => `${from} ka Personal Note:`,
      bonusBtn: '2027 Lucky Wheel Ghumao →',
      replayBtn: 'Fireworks Phir Dekho',
      printBtn: 'Card Save / Print Karo',
      sendBackBtn: 'Wapas Wish Bhejo',
      wishFooter: '2027 ke har din aapko khushiyan, success aur mast vibes mile!',

      bonusBadge: 'Bonus Page',
      bonusTitle: '2027 Lucky Fortune Wheel',
      bonusDesc: 'Colorful New Year wheel ghumao aur lucky reward jeeto! Har user ko sirf 3 spins milte hain.',
      spinBtn: '2027 Wheel Ghumao!',
      spinningBtn: 'Ghoom Raha Hai...',
      spinLimitReachedBtn: 'Teeno Spins Khatam (0 Left)',
      spinsLeftLabel: (rem, max) => `Bache Hue Spins: ${rem} / ${max}`,
      spinLimitMsg: 'Aapne apne teeno (3) allowed spins use kar liye hain! Aap niche apne jeete hue rewards abhi bhi claim ya share kar sakte hain.',
      yourRewardsTitle: 'Aapke Jeete Hue Rewards',
      spinResultTitle: 'Aapka 2027 Lucky Spin Result',
      dbRewardBadge: 'JACKPOT • DAILYBACHAT BONUS KHULA',
      dbRewardTitle: (months) => `DailyBachat App — ${months} Mahine FREE Subscription!`,
      dbRewardSub: (code) => `Coupon Code: <strong>${code}</strong> • Claim karne ke liye DailyBachat team ko bhejein aur status pe lagayein.`,
      sendTeamWaBtn: 'DailyBachat Team Ko Bhejo (7558726131)',
      deRewardBadge: 'BONUS • DAILYEARN99 CASH REWARD',
      deRewardTitle: 'DailyEarn99 App / dailyearn99.in — ₹50 Bonus Amount!',
      deRewardSub: (code) => `Bonus Code: <strong>${code}</strong> • DailyEarn99 App ya <strong>dailyearn99.in</strong> par apna ₹50 bonus claim karein.`,
      claimDeBtn: 'dailyearn99.in Par ₹50 Claim Karein',
      shareWaStatusBtn: 'WhatsApp Status Pe Lagao',
      shareIgStatusBtn: 'Instagram Status Card Share / Save Karo',
      copyStatusBtn: 'Status Caption Copy Karo',
      copiedStatusBtn: 'Caption Copy Ho Gaya!',
      statusDownloadedMsg: 'Story card save ho gaya! Ab Instagram / WhatsApp Status pe upload karo aur caption paste karo.',
      backToWishBtn: '← Apni 2027 Wish Pe Wapas Jao',
      makeNewWishBtn: 'Kisi Aur Ke Liye Wish Banao',
      bonusFooter: 'Happy New Year 2027! Aapka lucky spin sach ho'
    },

    hi: {
      brand: 'नया साल 2027',
      sendWishNav: 'विश भेजें',
      sendLinkNav: 'लिंक भेजें',
      playJourneyNav: 'जर्नी खेलें',
      switchCatNav: 'कैटेगरी बदलें',
      tryAnotherCatNav: 'दूसरी कैटेगरी चुनें',
      musicOn: 'संगीत: चालू',
      musicOff: 'संगीत: बंद',
      langLabel: 'भाषा / Language:',
      back: '← पीछे',
      backHome: '← होम पर जाएं',

      homeBadge: 'मिडनाइट मैजिक में स्वागत है',
      homeTitle: 'नया साल 2027 मुबारक हो! ✨',
      homeDesc: 'एक रंगीन और इंटरैक्टिव मल्टी-पेज सेलिब्रेशन! पहले चुनें कि यह शुभकामना किसके लिए है—<strong>दोस्त</strong>, <strong>परिवार</strong>, <strong>पार्टनर</strong>, या <strong>क्रश</strong>—हर पेज के सवाल का जवाब दें और अपना खास आतिशबाज़ी फिनाले खोलें।',
      homeStartBtn: '2027 विश जर्नी शुरू करें',
      homeCreateBtn: 'शेयर करने वाला लिंक बनाएं',
      homeFooter: 'टिप: स्पार्कल्स के लिए कहीं भी क्लिक करें • मधुर संगीत के लिए संगीत चालू करें',
      sharedIntro: (to, from) => `नमस्ते <strong>${to}</strong>! <strong>${from}</strong> ने आपके लिए एक खास <strong>नया साल 2027</strong> सरप्राइज़ भेजा है।`,
      sharedSub: (catBadge) => `कैटेगरी: <strong>${catBadge}</strong> — आगे के सवालों के जवाब दें और अपना व्यक्तिगत संदेश खोलें।`,
      sharedStartBtn: (shortLabel) => `मेरी ${shortLabel} जर्नी खोलें →`,

      createBadge: 'सेंडर स्टूडियो',
      createTitle: 'अपना पर्सनलाइज़्ड 2027 विश लिंक बनाएं',
      createDesc: 'चुनें कि आप यह किसे भेज रहे हैं, एक आकर्षक अटैचमेंट कार्ड चुनें और अपनी चुनी हुई भाषा में खास लिंक तैयार करें।',
      labelFrom: 'आपका नाम (भेजने वाला)',
      phFrom: 'जैसे, आरव',
      labelTo: 'प्राप्तकर्ता का नाम',
      phTo: 'जैसे, प्रिया',
      labelCat: 'आप यह शुभकामना किसे भेज रहे हैं?',
      labelAttach: 'प्रश्न अटैचमेंट प्रकार चुनें',
      labelCustomQ: 'उनके लिए आपका कस्टम सवाल',
      phCustomQ: 'जैसे, 2026 की हमारी कौन-सी याद आप कभी नहीं भूलेंगे?',
      labelVoucher: '2027 ट्रीट / वादा वाउचर',
      phVoucher: 'जैसे, मेरी तरफ से कॉफी और डेज़र्ट ट्रीट',
      labelNote: 'अटैचमेंट संदेश / सीक्रेट नोट',
      phNote: 'कोई प्यारी याद, मज़ेदार बात या नए साल 2027 का खास संदेश लिखें...',
      generateBtn: 'शेयर करने वाला लिंक बनाएं',
      linkReady: 'आपका पर्सनलाइज़्ड 2027 विश लिंक तैयार है!',
      copyBtn: 'लिंक कॉपी करें',
      copiedBtn: 'लिंक कॉपी हो गया!',
      waBtn: 'WhatsApp पर शेयर करें',
      previewBtn: 'जर्नी का प्रीव्यू देखें →',
      createFooter: 'अपने दोस्तों, परिवार और खास लोगों के साथ शेयर करें!',

      attachLabels: {
        memory: 'अटैच्ड मेमोरी कार्ड',
        question: 'अटैच्ड कस्टम प्रश्न',
        voucher: 'अटैच्ड 2027 ट्रीट वाउचर',
        envelope: 'सील्ड सीक्रेट नोट'
      },
      attachDefaults: {
        memory: '2026 की एक खूबसूरत याद इस जर्नी के साथ जुड़ी है।',
        question: '2026 का वह कौन-सा पल है जिसे आप हमेशा संजोकर रखेंगे?',
        voucher: '2027 में एक सरप्राइज़ ट्रीट के लिए मान्य!',
        envelope: 'मिडनाइट आतिशबाज़ी फिनाले तक सुरक्षित।'
      },
      customAnswerPlaceholder: 'अपना छोटा जवाब लिखें (वैकल्पिक)...',
      customAnswerSaved: 'जवाब फिनाले के लिए सेव हो गया!',
      sendAnotherInline: 'क्या आप भी किसी को भेजना चाहते हैं?',
      sendAnotherInlineBtn: 'एक और विश भेजें →',
      sendAnotherCardBadge: 'आगे बढ़ाएं',
      sendAnotherCardTitle: 'किसी और के लिए भी 2027 विश बनाएं',
      sendAnotherCardDesc: 'मेमोरी कार्ड, कस्टम प्रश्न या ट्रीट वाउचर अटैच करें और कुछ सेकंड में लिंक शेयर करें।',
      sendAnotherCardBtn: 'बनाएं और दूसरा भेजें →',

      catStep: 'चरण 1 / 10 • कैटेगरी चुनें',
      catBadgeTitle: 'सबसे पहले',
      catTitle: 'यह नया साल 2027 की शुभकामना किसके लिए है?',
      catDesc: 'नीचे दी गई कैटेगरी चुनें — हर पेज, रंग-थीम, सवाल और अंतिम आशीर्वाद आपकी पसंद के अनुसार बदल जाएगा।',
      catFooter: 'अपनी मल्टी-पेज जर्नी शुरू करने के लिए एक कैटेगरी चुनें',

      step2Meta: 'चरण 2 / 10 • 2026 की यादें',
      step2Footer: 'अगला खास पेज खोलने के लिए किसी भी अटैचमेंट कार्ड पर क्लिक करें',
      step3Meta: 'चरण 3 / 10 • 2027 का मूड',
      step3Footer: 'आपका जवाब तय करेगा कि आगे कौन-सा सीक्रेट पेज खुलेगा',
      step4SparkMeta: 'चरण 4 / 10 • स्पार्क ट्रैक',
      step4SparkBanner: 'आपके पिछले जवाब से <strong>हाई-एनर्जी स्पार्क पेज</strong> खुला है।',
      step4SparkFooter: 'स्पार्क ट्रैक • 2027 के लिए भरपूर ऊर्जा',
      step4HeartMeta: 'चरण 4 / 10 • हार्ट ट्रैक',
      step4HeartBanner: 'आपके पिछले जवाब से <strong>दिल से जुड़ा प्यारा पेज</strong> खुला है।',
      step4HeartFooter: 'हार्ट ट्रैक • 2027 के लिए मीठे पल',
      step5Meta: 'चरण 5 / 10 • खास बात',
      step5Footer: 'आप अपनी 2027 विश के आधे सफर तक पहुँच चुके हैं',
      step6Meta: 'चरण 6 / 10 • स्काई लैंटर्न विश',
      step6Next: 'लैंटर्न उड़ाएं और आगे बढ़ें →',
      step6Footer: 'अपना छुपा हुआ 2027 संदेश देखने के लिए किसी भी चमकते लैंटर्न पर टैप करें',
      step7Meta: 'चरण 7 / 10 • विश का अंदाज़',
      step7Footer: 'आपकी पसंद अंतिम 2027 कार्ड का रूप तय करेगी',
      step8Meta: 'चरण 8 / 10 • 2027 का वादा',
      step8Footer: 'बस एक कदम और — फिर शुरू होगी नए साल की आतिशबाज़ी',
      step9Meta: 'चरण 9 / 10 • मिडनाइट काउंटडाउन',
      step9Badge: '10… 9… 8…',
      step9Desc: 'आपके सभी जवाब सुरक्षित हैं! नए साल का जश्न शुरू करने के लिए चमकते स्पार्क ऑर्ब को <strong>3 बार टैप</strong> करें।',
      tapSparkBtn: 'स्पार्क टैप करें',
      tapInit: '0 / 3 स्पार्क जले',
      tapInitStatus: 'काउंटडाउन शुरू करने के लिए ऊपर ऑर्ब पर क्लिक करें!',
      tap1Label: '3… 2… टैप करते रहें!',
      tap1Status: 'पहला स्पार्क जल गया! 2 बार और टैप करें।',
      tap2Label: '1… बस पहुँच गए!',
      tap2Status: 'दूसरा स्पार्क! 2027 आतिशबाज़ी के लिए एक आखिरी टैप।',
      tap3Label: '2027 अनलॉक हो गया!',
      tap3Status: 'आपकी पर्सनलाइज़्ड नया साल 2027 की शुभकामना खुल रही है…',
      step9Footer: 'नए साल की धुन सुनने के लिए ऊपर संगीत चालू करें',

      step10Meta: 'चरण 10 / 10 • ग्रैंड फिनाले अनलॉक',
      wishScript: 'नया साल मुबारक',
      wishSubtitle: (catLabel, to) => `खास ${catLabel} संस्करण • <strong>${to}</strong> के लिए`,
      secretNoteTitle: (from) => `${from} का व्यक्तिगत संदेश:`,
      bonusBtn: '2027 लकी व्हील घुमाएं →',
      replayBtn: 'आतिशबाज़ी फिर देखें',
      printBtn: 'कार्ड सेव / प्रिंट करें',
      sendBackBtn: 'बदले में विश भेजें',
      wishFooter: 'साल 2027 आपके जीवन में रंग, खुशियां और अनगिनत सफलताएं लाए!',

      bonusBadge: 'बोनस पेज',
      bonusTitle: '2027 लकी फॉर्च्यून व्हील',
      bonusDesc: 'रंगीन न्यू ईयर व्हील घुमाएं और लकी इनाम जीतें! हर यूज़र को केवल 3 स्पिन मिलते हैं।',
      spinBtn: '2027 व्हील घुमाएं!',
      spinningBtn: 'घूम रहा है...',
      spinLimitReachedBtn: 'सभी 3 स्पिन पूरे हो गए (0 शेष)',
      spinsLeftLabel: (rem, max) => `बचे हुए स्पिन: ${rem} / ${max}`,
      spinLimitMsg: 'आप अपने सभी 3 अनुमत स्पिन उपयोग कर चुके हैं! आप नीचे अपने जीते हुए रिवॉर्ड अभी भी क्लेम या शेयर कर सकते हैं।',
      yourRewardsTitle: 'आपके जीते हुए रिवॉर्ड्स',
      spinResultTitle: 'आपका 2027 लकी स्पिन परिणाम',
      dbRewardBadge: 'जैकपॉट • DAILYBACHAT बोनस अनलॉक हुआ',
      dbRewardTitle: (months) => `DailyBachat ऐप — ${months} महीने का FREE सब्सक्रिप्शन!`,
      dbRewardSub: (code) => `कूपन कोड: <strong>${code}</strong> • क्लेम करने के लिए DailyBachat टीम को भेजें और स्टेटस पर शेयर करें।`,
      sendTeamWaBtn: 'DailyBachat टीम को भेजें (7558726131)',
      deRewardBadge: 'बोनस • DAILYEARN99 कैश रिवॉर्ड',
      deRewardTitle: 'DailyEarn99 ऐप / dailyearn99.in — ₹50 बोनस राशि!',
      deRewardSub: (code) => `बोनस कोड: <strong>${code}</strong> • DailyEarn99 ऐप या <strong>dailyearn99.in</strong> पर अपना ₹50 बोनस क्लेम करें।`,
      claimDeBtn: 'dailyearn99.in पर ₹50 क्लेम करें',
      shareWaStatusBtn: 'WhatsApp स्टेटस पर शेयर करें',
      shareIgStatusBtn: 'Instagram स्टेटस कार्ड सेव / शेयर करें',
      copyStatusBtn: 'स्टेटस टेक्स्ट कॉपी करें',
      copiedStatusBtn: 'स्टेटस टेक्स्ट कॉपी हो गया!',
      statusDownloadedMsg: 'स्टोरी कार्ड सेव हो गया! इसे Instagram / WhatsApp स्टेटस पर लगाएं और कॉपी किया हुआ कैप्शन पेस्ट करें।',
      backToWishBtn: '← अपनी 2027 विश पर वापस जाएं',
      makeNewWishBtn: 'किसी और के लिए विश बनाएं',
      bonusFooter: 'नया साल 2027 मुबारक हो! आपकी हर कामना पूरी हो'
    }
  },

  content: {
    hinglish: {
      categories: {
        friend: { label: 'Dost / Best Friend', shortLabel: 'Bestie Mode', tagline: 'Inside jokes, masti, dosti aur yaadgar vibes' },
        family: { label: 'Family (Mata-Pita / Bhai-Behen)', shortLabel: 'Family Love', tagline: 'Pyar, aashirwad, saath aur ghar ki khushiyan' },
        partner: { label: 'Girlfriend / Boyfriend (Partner)', shortLabel: 'Partner Love', tagline: 'Romance, pyare pal, sapne aur humesha ka saath' },
        crush: { label: 'Crush', shortLabel: 'Secret Spark', tagline: 'Butterflies, cute ishaare, muskaan aur midnight magic' }
      },
      attachmentTypes: {
        memory: { title: 'Memory Card', desc: '2026 ki ek favorite memory question card ke upar dikhayein.' },
        question: { title: 'Custom Question', desc: 'Receiver ke liye apna ek personal sawal attach karein.' },
        voucher: { title: '2027 Treat Voucher', desc: 'Coffee, Road Trip, Movie Night ya Dinner ka promise ticket attach karein.' },
        envelope: { title: 'Sealed Secret Note', desc: 'Ek private message jo Grand Finale pe khulega.' }
      },
      q1: {
        friend: {
          title: 'Sabse pehle: humara 2026 saath me kaisa raha?',
          subtitle: 'Jo vibe sabse zyada match kare wo chuno.',
          options: [
            { key: 'chaos', badge: 'Memory Card', title: 'Full Masti & Pagalpan', desc: 'Random plans, memes aur has-has ke pet dard!' },
            { key: 'support', badge: 'Trust Badge', title: 'Har Waqt Saath Khade', desc: 'Jab bhi zaroorat padi, ek dusre ka haath pakda.' },
            { key: 'adventure', badge: 'Trip Snap', title: 'Achanak Wale Adventures', desc: 'Late-night cravings, ghumna aur mast kahaniyan.' },
            { key: 'glowup', badge: 'Milestone', title: 'Main Character Glow-Up', desc: 'Saath me grow kiya aur 2026 me kamaal kar diya.' }
          ]
        },
        family: {
          title: '2026 me ghar ki kaunsi baat dil ko sabse zyada chhoo gayi?',
          subtitle: 'Apni sabse pyari family memory chuno.',
          options: [
            { key: 'dinners', badge: 'Home Table', title: 'Saath Khana & Chai Pe Baatein', desc: 'Table pe baith ke sabke saath hasi-mazaak aur baatein.' },
            { key: 'care', badge: 'Warmth', title: 'Bina Shart Wala Pyar', desc: 'Pata hai ki chahe kuch bhi ho, apna parivaar saath hai.' },
            { key: 'celebrations', badge: 'Milestone', title: 'Tyohaar aur Khushiyan', desc: 'Saath sajna, photos lena aur pyari yaadein banana.' },
            { key: 'peace', badge: 'Serenity', title: 'Ghar Ka Sukoon', desc: 'Ek hi chhat ke neeche sabke saath rehne ka sukoon.' }
          ]
        },
        partner: {
          title: '2026 ki humari love story ka favorite chapter kya tha?',
          subtitle: 'Wo pal chuno jo aaj bhi chehre pe smile le aata hai.',
          options: [
            { key: 'dates', badge: 'Date Note', title: 'Pyari Dates & Lambi Walks', desc: 'Coffee runs, shaam ki baatein aur waqt bhool jaana.' },
            { key: 'cuddles', badge: 'Cozy Moment', title: 'Cozy Nights & Aaram', desc: 'Movie marathons, pyare hugs aur sukoon bhara saath.' },
            { key: 'teamwork', badge: 'Team Us', title: 'Ek Best Team Banna', desc: 'Ek dusre ke sapno ko support karna aur saath ladna.' },
            { key: 'sparks', badge: 'Spark Note', title: 'Butterflies & Surprises', desc: 'Chhote texts, pyare gestures aur phir se pyaar hona.' }
          ]
        },
        crush: {
          title: 'Sach batao… 2026 me mere saath kaunsa moment sabse cute tha?',
          subtitle: 'No pressure — bas jo dil ko accha laga wo chuno.',
          options: [
            { key: 'talks', badge: 'Chat Card', title: 'Humari Late / Random Chats', desc: 'Jab ek chhota message phone dekh ke smile le aata tha.' },
            { key: 'eye', badge: 'Vibe Check', title: 'Ek Dusre Ki Vibe Samajhna', desc: 'Wo chhoti-chhoti nazrein aur bina bole muskurana.' },
            { key: 'laughs', badge: 'Smile Note', title: 'Silly Jokes Pe Hasna', desc: 'Sabse bakwas joke bhi saath me mazedaar lagta tha.' },
            { key: 'mystery', badge: 'Secret Spark', title: 'Ek Khaas Connection', desc: 'Dil me ek feeling ki 2027 kuch extra special hoga…' }
          ]
        }
      },
      q2: {
        friend: {
          reactions: {
            chaos: { text: 'Ekdam iconic! Humare 2026 pe toh comedy movie ban sakti hai.' },
            support: { text: 'Sacche dost mushkil se milte hain — aur tum top-tier ho!' },
            adventure: { text: 'Tumhare saath har random plan legendary ban jaata hai.' },
            glowup: { text: '2026 ne dekha humne kya kiya, 2027 toh aur bada hoga!' }
          },
          title: '2027 me hume kaisi energy leke jaani chahiye?',
          subtitle: 'Aapka jawab agla secret page kholega.',
          options: [
            { key: 'party', title: 'Full Energy & Mast Trips', desc: 'Aur road trips, loud hasi aur bindass plans.', tag: 'Fun Track Khulega' },
            { key: 'hustle', title: 'Bade Sapne & Jeet', desc: '2027 me ek dusre ko hype karke goals todna.', tag: 'Fun Track Khulega' },
            { key: 'chill', title: 'Sukoon & Dil Ki Baatein', desc: 'Aaram se coffee meetups aur zero tension.', tag: 'Heart Track Khulega' },
            { key: 'loyalty', title: 'Humesha Kareeb Rehna', desc: 'Chahe jitna bhi busy ho, dosti kabhi kam na ho.', tag: 'Heart Track Khulega' }
          ]
        },
        family: {
          reactions: {
            dinners: { text: 'Ghar ke khane aur hasi se badhkar kuch nahi hota!' },
            care: { text: 'Yahi apnapan har saal ka sabse bada tohfa hai.' },
            celebrations: { text: 'Jab sab saath hote hain toh har din tyohaar lagta hai.' },
            peace: { text: 'Ghar sirf deewaron se nahi, aap sabke pyar se banta hai.' }
          },
          title: '2027 me humari family ke liye sabse badi dua kya hai?',
          subtitle: 'Aapki choice agla tailored page kholegi.',
          options: [
            { key: 'trips', title: 'Mast Trips & Nayi Jagah', desc: 'Saath ghumna, dher saari photos aur nayi yaadein.', tag: 'Joy Track Khulega' },
            { key: 'prosperity', title: 'Badi Tarakki & Safalta', desc: 'Har kisi ki kamyabi aur garv ke pal!', tag: 'Joy Track Khulega' },
            { key: 'health', title: 'Sehat, Shanti & Sukoon', desc: 'Acchi health, khush-haal subah aur tension-free din.', tag: 'Heart Track Khulega' },
            { key: 'togetherness', title: 'Saath Bitaya Waqt', desc: 'Thoda ruk ke har muskaan aur Sunday ka maza lena.', tag: 'Heart Track Khulega' }
          ]
        },
        partner: {
          reactions: {
            dates: { text: 'Tumhare saath har date kisi romantic film jaisi lagti hai.' },
            cuddles: { text: 'Sach kahun toh tumhare saath kuch na karna bhi best lagta hai.' },
            teamwork: { text: 'Hum dono milke duniya ki best team hain.' },
            sparks: { text: 'Aaj bhi tumhe dekh ke wahi butterflies aati hain!' }
          },
          title: '2027 me humara pyaar kaisa feel hona chahiye?',
          subtitle: 'Apna mood chuno — agla page jawab ke hisaab se aayega.',
          options: [
            { key: 'thrill', title: 'Adventures & Naye Firsts', desc: 'Bucket-list trips, sudden dates aur cute masti.', tag: 'Spark Track Khulega' },
            { key: 'power', title: 'Power-Couple Glow-Up', desc: 'Saath me bade goals jeetna aur celebrate karna!', tag: 'Spark Track Khulega' },
            { key: 'soft', title: 'Soft, Cozy & Gehra Pyaar', desc: 'Lambi hugs, sukoon aur safe feeling.', tag: 'Heart Track Khulega' },
            { key: 'forever', title: 'Har Din Aur Kareeb', desc: 'Zyada bharosa, meethi yaadein aur humesha saath.', tag: 'Heart Track Khulega' }
          ]
        },
        crush: {
          reactions: {
            talks: { text: 'Sach bataun: un chats ne mera bhi poora din bana diya tha!' },
            eye: { text: 'Accha, toh sirf maine hi nahi, tumne bhi wo vibe feel ki!' },
            laughs: { text: 'Tumhe hasaana shayad mera hidden talent ban gaya hai.' },
            mystery: { text: '2026 toh sirf trailer tha — 2027 ki picture abhi baaki hai!' }
          },
          title: 'Agar 2027 hume aur kareeb laaye, toh pehla moment kaisa ho?',
          subtitle: 'Soch ke chuno — agla page aapke jawab pe depend karega.',
          options: [
            { key: 'playful', title: 'Masti Bhari Hangout', desc: 'Gaming, street food, ya ek dusre ko non-stop tease karna.', tag: 'Spark Track Khulega' },
            { key: 'bold', title: 'Achanak Ek Exciting Plan', desc: 'Zyada soche bina bas “chalo chalte hain” keh dena!', tag: 'Spark Track Khulega' },
            { key: 'coffee', title: 'Ek Cozy Coffee / Dessert Date', desc: 'Ghanto baatein karna bina ghadi dekhe.', tag: 'Sweet Track Khulega' },
            { key: 'stargaze', title: 'Ek Pyara Midnight Confession', desc: '2027 ke fireworks ke neeche dil ki baat kehna.', tag: 'Sweet Track Khulega' }
          ]
        }
      },
      q3Spark: {
        friend: {
          title: 'Spark Track Khul Gaya! 2027 ka pehla masti mission kya hoga?',
          subtitle: 'High energy chuni hai toh pehla step bhi dhamakedar ho:',
          options: [
            { key: 'roadtrip', badge: 'Trip Ticket', title: 'Unplanned Road Trip', desc: 'Full volume playlist, snacks aur 10/10 yaadein.' },
            { key: 'foodie', badge: 'Food Pass', title: 'Midnight Food Tour', desc: 'Shehar ke har best momo, chai aur dessert spot pe jana.' },
            { key: 'glow', badge: 'Photo Reel', title: 'Iconic Photo Dump Era', desc: 'Mast taiyaar hoke saal bhar photos kheenchwana.' },
            { key: 'challenge', badge: 'Goal Pact', title: '2027 Goal Pact', desc: 'Dono milke ek bada goal achieve karein aur party karein!' }
          ]
        },
        family: {
          title: 'Joy Track Khul Gaya! 2027 ki pehli family khushi kya plan karein?',
          subtitle: 'Saal ki shuruat ek muskaan bhari outing se karein:',
          options: [
            { key: 'picnic', badge: 'Day Out', title: 'Badi Family Outing / Picnic', desc: 'Games, photos, khana aur zero kaam ki tension.' },
            { key: 'feast', badge: 'Feast Night', title: 'Special Dinner & Cook-Off', desc: 'Sab apni favorite dish banaye aur saath enjoy karein.' },
            { key: 'vacation', badge: 'Trip Pass', title: 'Dream Family Trip', desc: 'Bags pack karke nayi jagah ghumne jaana.' },
            { key: 'milestone', badge: 'Celebration', title: 'Har Chhoti Jeet Ka Jashn', desc: 'Har khushi pe ghar me mini party!' }
          ]
        },
        partner: {
          title: 'Spark Track Khul Gaya! 2027 ki pehli adventure date chuno:',
          subtitle: 'Energy high hai — pehle kahan chalein?',
          options: [
            { key: 'sunset', badge: 'Drive Pass', title: 'Sunset Drive & Music', desc: 'Khuli khidki, favorite gaane aur haath me haath.' },
            { key: 'city', badge: 'Night Out', title: 'Mela / Night Market Fun', desc: 'Games khelna, cotton candy khana aur baccho jaise hasna.' },
            { key: 'trip', badge: 'Getaway', title: 'Weekend Escape For Two', desc: 'Koi nayi jagah jahan sirf hum dono hon.' },
            { key: 'cook', badge: 'Home Date', title: 'Cute Cooking Date', desc: 'Saath me khana banana aur masti karna.' }
          ]
        },
        crush: {
          title: 'Spark Track Khul Gaya! 2027 ka playful plot twist chuno:',
          subtitle: 'Kyunki tumne fun & bold route chuna hai…',
          options: [
            { key: 'arcade', badge: 'Game On', title: 'Friendly Competition', desc: 'Jo haare wo ice-cream khilayega (dono jeetenge!).' },
            { key: 'playlist', badge: 'Mixtape', title: 'Secret Playlists Share Karna', desc: 'Aise gaane bhejna jo ek dusre ki yaad dilayein.' },
            { key: 'meme', badge: 'Daily Banter', title: 'Daily “Tum Yaad Aaye” Notes', desc: 'No dry texts, sirf top-class banter.' },
            { key: 'dare', badge: 'Date Invite', title: 'Hangout #1 Ko Haan Kehna', desc: '“Kabhi milte hain” ko sach me real date banana!' }
          ]
        }
      },
      q3Heart: {
        friend: {
          title: 'Heart Track Khul Gaya! Humari dosti sabse anmol kyun hai?',
          subtitle: 'Fireworks se pehle ek dil ki baat:',
          options: [
            { key: 'realness', badge: '100% Real', title: '100% Real & No Filter', desc: 'Ek dusre ke saamne bina soche kuch bhi bol sakte hain.' },
            { key: 'listening', badge: 'Safe Space', title: 'Humesha Sunne Wala Saath', desc: 'Raat ke 2 baje bhi vent aur advice ke liye ready.' },
            { key: 'memories', badge: 'Storybook', title: 'Apni Purani Kahaniyan', desc: 'Humare aadhe jokes toh kisi aur ko samajh hi nahi aate!' },
            { key: 'loyalty2', badge: 'Loyalty', title: 'Bina Jataye Wafadari', desc: 'Door rehke bhi ek dusre ke liye humesha khade rehna.' }
          ]
        },
        family: {
          title: 'Heart Track Khul Gaya! Abhi kaunsa aashirwad sabse zaroori hai?',
          subtitle: 'Apno ke liye dil se ek dua:',
          options: [
            { key: 'gratitude', badge: 'Gratitude', title: 'Dil Se Shukriya', desc: 'Har pyaar, tyag aur samjhaane ke liye aabhar.' },
            { key: 'comfort', badge: 'Warmth', title: 'Meethe Bol & Pyare Hugs', desc: '2027 me aur zyada pyaar, sabr aur apnapan.' },
            { key: 'strength', badge: 'Roots', title: 'Mazboot Rishte', desc: 'Har mausam me ek dusre ka sahara ban kar rehna.' },
            { key: 'blessing', badge: 'Peace', title: 'Dil Ka Sukoon', desc: 'Shaant raatein aur khushiyon bhari subah ki dua.' }
          ]
        },
        partner: {
          title: 'Heart Track Khul Gaya! “Hum” hone ki sabse pyaari baat kya hai?',
          subtitle: 'Batao dil sabse zyada kya mehsoos karta hai:',
          options: [
            { key: 'safe', badge: 'Safe Haven', title: 'Sukoon & Safe Mehsoos Karna', desc: 'Tumhare saath dil ko sabse zyada aaram milta hai.' },
            { key: 'eyes', badge: 'Soft Gaze', title: 'Tumhari Pyaari Nazar', desc: 'Ek nazar jo keh deti hai “main humesha tumhare saath hoon.”' },
            { key: 'little', badge: 'Love Note', title: 'Chhoti-Chhoti Baatein', desc: 'Good-morning texts aur chhoti pasand yaad rakhna.' },
            { key: 'future', badge: 'Tomorrow', title: 'Kal Ke Sapne Dekhna', desc: 'Yeh jaanna ki humari best kahani abhi aani baaki hai.' }
          ]
        },
        crush: {
          title: 'Sweet Track Khul Gaya! Is connection ki kya baat tumhe pasand hai?',
          subtitle: 'Tension mat lo, yeh safe New Year wish zone hai:',
          options: [
            { key: 'smile', badge: 'Mood Boost', title: 'Turant Mood Accha Hona', desc: 'Sirf ek chhota message bhi chehre pe smile la deta hai.' },
            { key: 'comfort2', badge: 'Easy Flow', title: 'Kitna Aasaan Lagta Hai', desc: 'Koi awkwardness nahi — bas natural aur sweet baatein.' },
            { key: 'attention', badge: 'Noticed', title: 'Khaas Mehsoos Hona', desc: 'Purani chhoti baatein bhi yaad rakhna.' },
            { key: 'hope', badge: 'Curiosity', title: 'Aage Kya Hoga Ka Ehsaas', desc: 'Ek pyari si curiosity ki 2027 hume kahan le jayega.' }
          ]
        }
      },
      q4: {
        friend: {
          title: '2026 me TUMHARI sabse badi superpower kya thi?',
          subtitle: 'Har bestie ki ek signature khaasiyat hoti hai:',
          options: [
            { key: 'humor', badge: 'Comedy Gold', title: 'Zabardast Comedy', desc: 'Bure din ko bhi hasi ke thahaakon me badal dena.' },
            { key: 'heart', badge: 'Kindness', title: 'Sone Jaisa Dil', desc: 'Humesha dil se parwah aur haal-chaal puchna.' },
            { key: 'advice', badge: 'Pep Talk', title: '10/10 Advice & Pep Talks', desc: 'Sach bhi bolna aur pyaar se sambhalna bhi.' },
            { key: 'vibe', badge: 'Star Aura', title: 'Dhamakedar Vibe', desc: 'Jahan jao wahan mahol roshan kar dena.' }
          ]
        },
        family: {
          title: 'Humari family ki #1 superpower kya hai?',
          subtitle: 'Jo card sabse sahi lage wo chuno:',
          options: [
            { key: 'love', badge: 'Care', title: 'Beintehaa Parwah', desc: 'Chhoti aur badi har cheez me pyar dikhana.' },
            { key: 'resilience', badge: 'Strength', title: 'Kabhi Na Tootne Wali Himmat', desc: 'Har mushkil ka saath milke saamna karna.' },
            { key: 'laughter', badge: 'Humor', title: 'Ghar Ki Masti & Hasi', desc: 'Pyaar se ek dusre ki taang kheenchana aur hasna.' },
            { key: 'support', badge: 'Cheerleaders', title: 'Sabse Bade Cheerleaders', desc: 'Har sapne me ek dusre ka hausla badhana.' }
          ]
        },
        partner: {
          title: 'Humare pyaar karne ke tareeqe me tumhara favorite kya hai?',
          subtitle: 'Wo sparkle chuno jo humari pehchaan hai:',
          options: [
            { key: 'laugh', badge: 'Besties', title: 'Best Friends Bhi Hona', desc: 'Besties ki tarah hasna aur soulmates ki tarah pyaar.' },
            { key: 'patience', badge: 'Kindness', title: 'Samajhdaari & Sabr', desc: 'Sunna, maaf karna aur saath me behtar banna.' },
            { key: 'chemistry', badge: 'Chemistry', title: 'Zabardast Chemistry', desc: 'Bheer me bhi ek ishaare se sab samajh jaana.' },
            { key: 'devotion', badge: 'Devotion', title: 'Humesha Ek Dusre Ko Chunna', desc: 'Chahe jitni bhi busy life ho, pyaar ko bachaye rakhna.' }
          ]
        },
        crush: {
          title: 'Agar 2027 me ek sachcha compliment doon, toh kaunsa jeetega?',
          subtitle: 'Jo dil ko sahi lage wo card chuno:',
          options: [
            { key: 'smile2', badge: 'Smile', title: 'Tumhari Smile Kamaal Hai', desc: 'Sacchi, aas-paas ka poora mood accha kar deti hai.' },
            { key: 'aura', badge: 'Aura', title: 'Tumhari Vibe Bahut Alag Hai', desc: 'Aam pal bhi tumhare saath khaas lagne lagte hain.' },
            { key: 'smart', badge: 'Mind', title: 'Tumhari Baatein & Humor', desc: 'Tumse baat karna din ka best part hota hai.' },
            { key: 'all', badge: 'All-In', title: 'Sach Kahun Toh Sab Kuch!', desc: 'Ek kya chunein jab har baat hi khaas ho?' }
          ]
        }
      },
      q5: {
        friend: {
          title: 'Humari dosti ke liye ek glowing 2027 Lantern chuno!',
          subtitle: 'Har lantern me ek hidden New Year fortune hai:',
          lanterns: [
            { key: 'gold', title: 'Jeet Ka Lantern', blessing: '2027 me aapko career wins, mast bank balance aur sirf sacche dost milein!' },
            { key: 'cyan', title: 'Travel Ka Lantern', blessing: 'Is saal humara group trip sirf plan na rahe — sach me book ho jaye!' },
            { key: 'pink', title: 'Khushi Ka Lantern', blessing: 'Aapka 2027 inside jokes, thahaakon aur best memories se bhara rahe!' },
            { key: 'mint', title: 'Kismat Ka Lantern', blessing: 'Har green light, lucky chance aur accha surprise sabse pehle aapko mile!' }
          ]
        },
        family: {
          title: 'Humare ghar ke liye ek 2027 Blessing Lantern jalao!',
          subtitle: 'Aasmaan me chhodne ke liye ek lantern chuno:',
          lanterns: [
            { key: 'gold', title: 'Sehat Ka Lantern', blessing: '2027 me ghar ke har sadasya ko acchi sehat, taqat aur sukoon mile.' },
            { key: 'amber', title: 'Apnapan Ka Lantern', blessing: 'Humare ghar me humesha pyar, sabr aur khushiyan chhalkti rahein.' },
            { key: 'emerald', title: 'Barkat Ka Lantern', blessing: 'Har mehnat ka meetha fal mile aur ghar me garv ke pal aayein.' },
            { key: 'rose', title: 'Saath Ka Lantern', blessing: 'Koi bhi doori humara pyaar kam na kare — hum 2027 me khoob milte rahein.' }
          ]
        },
        partner: {
          title: 'Humare pyaar ke liye ek 2027 Lantern aasmaan me chhodo!',
          subtitle: 'Humare aane wale saal ko roshan karne ke liye ek chuno:',
          lanterns: [
            { key: 'rose', title: 'Romance Ka Lantern', blessing: '2027 me hume hazaar pyari dates, meethi baatein aur starry nights milein.' },
            { key: 'gold', title: 'Humesha Ka Lantern', blessing: 'Har mahine humara pyaar aur gehra, mazboot aur khush-haal ho.' },
            { key: 'violet', title: 'Sapno Ka Lantern', blessing: '2026 me jo sapne saath dekhe the, 2027 me wo poore hone shuru hon!' },
            { key: 'coral', title: 'Spark Ka Lantern', blessing: 'Humare beech ka yeh spark kabhi kam na ho — bas aur chamakta rahe.' }
          ]
        },
        crush: {
          title: 'Ek glowing 2027 Lantern chuno — dekhein kismat kya kehti hai!',
          subtitle: 'Secret 2027 fortune dekhne ke liye kisi bhi lantern pe tap karo:',
          lanterns: [
            { key: 'pink', title: 'Ishaaron Ka Lantern', blessing: 'Fortune kehta hai: jisne yeh link bheja hai wo aapko bahut khaas maanta hai!' },
            { key: 'mint', title: 'First Date Ka Lantern', blessing: 'Fortune kehta hai: 2027 ki shuruat me ek cute coffee ya dinner saath hone wala hai!' },
            { key: 'gold', title: 'Muskaan Ka Lantern', blessing: 'Fortune kehta hai: poore saal aapke phone pe pyare messages aate rahenge!' },
            { key: 'violet', title: 'Jaadu Ka Lantern', blessing: 'Fortune kehta hai: 2027 ek secret crush ko aapki favorite story bana sakta hai!' }
          ]
        }
      },
      q6: {
        friend: {
          title: 'Aapki final Happy New Year 2027 wish kis andaaz me likhi jaye?',
          subtitle: 'Apne final card ka tone chuno:',
          options: [
            { key: 'funny', badge: 'Comedy Style', title: 'Masti & Thoda Roast', desc: 'Thoda mazaak, dher saara hype aur bestie swag!' },
            { key: 'heartfelt', badge: 'Warm Style', title: 'Dil Se & Pyara', desc: 'Saccha shukriya aur dil se nikli dosti ki dua.' },
            { key: 'hype', badge: 'Hype Style', title: 'Full Josh & Motivation', desc: '2027 ko legends ki tarah jeetne wali energy.' },
            { key: 'poetic', badge: 'Dreamy Style', title: 'Khoobsurat & Dreamy', desc: 'Sunahri roshni, sukoon aur meethi duayein.' }
          ]
        },
        family: {
          title: '2027 Family Blessing ka andaaz chuno:',
          subtitle: 'Final wish kis style me dikhni chahiye?',
          options: [
            { key: 'heartfelt', badge: 'Heartfelt', title: 'Dil Se Bhara Aabhar', desc: 'Pyaar, sammaan aur dhanyavaad se bhara hua.' },
            { key: 'joyful', badge: 'Festive', title: 'Khushiyon Bhara & Festive', desc: 'Utsaah, muskaan aur celebration ke liye ready!' },
            { key: 'poetic', badge: 'Peaceful', title: 'Shaant & Sukoon Bhara', desc: 'Poore saal shanti aur aaram ke aashirwad.' },
            { key: 'proud', badge: 'Uplifting', title: 'Hausla Badhane Wala', desc: '2027 ke har sapne ke liye shubhkamnayein.' }
          ]
        },
        partner: {
          title: 'Apne 2027 Love Letter ka mood chuno:',
          subtitle: 'Grand finale ke liye vibe set karo:',
          options: [
            { key: 'romantic', badge: 'Romantic', title: 'Behad Romantic', desc: 'Meetha, pyaara aur seedha dil se likha hua.' },
            { key: 'playful', badge: 'Playful', title: 'Cute & Playful', desc: 'Chhed-chhaad, pyaari muskaan aur apnapan.' },
            { key: 'poetic', badge: 'Poetic', title: 'Shayari / Poetic', desc: 'Jaise aasmaan ke fireworks lafzon me utar aaye hon.' },
            { key: 'promise', badge: 'Forever', title: 'Humesha Ke Waade Wala', desc: 'Humare aane wale kal aur saath pe focus.' }
          ]
        },
        crush: {
          title: 'Aapki final 2027 wish kitni bold honi chahiye?',
          subtitle: 'Big reveal ke liye courage level chuno:',
          options: [
            { key: 'subtle', badge: 'Subtle', title: 'Pyari & Subtle', desc: 'Sweet aur charming, jo chehre pe halki smile chhod jaye.' },
            { key: 'flirty', badge: 'Playful', title: 'Thodi Flirty & Cute', desc: 'Pyaare hints aur 2027 magic ke saath!' },
            { key: 'honest', badge: 'Honest', title: 'Himmatwali & Sachchi', desc: 'Koi chhupana nahi — seedha dil ki baat!' },
            { key: 'dreamy', badge: 'Dreamy', title: 'Magical & Mysterious', desc: 'Ek aisi wish jo sochne pe majboor kar de.' }
          ]
        }
      },
      q7: {
        friend: {
          title: 'Countdown se pehle ek aakhri vaada: humara 2027 pact chuno!',
          subtitle: '2027 ke liye ek dosti ka vaada lock karo:',
          options: [
            { key: 'hangout', badge: 'Pact #1', title: 'Ab Sirf “Milte Hain” Nahi Chalega', desc: 'Date fix hogi aur hum sach me milenge!' },
            { key: 'support2', badge: 'Pact #2', title: 'Har Jeet Pe Full Shor', desc: 'Chhoti ho ya badi, har success pe party!' },
            { key: 'trip2', badge: 'Pact #3', title: 'Ek Crazy Yaadgar Trip', desc: 'Trip ya concert jiski baatein saalon tak karein.' },
            { key: 'selfcare', badge: 'Pact #4', title: 'Apna Sukoon & Khushi First', desc: '2026 ki tension chhodo — 2027 me sirf good vibes!' }
          ]
        },
        family: {
          title: '2027 ke liye ek family vaada chuno:',
          subtitle: 'Bas fireworks shuru hone hi wale hain!',
          options: [
            { key: 'calls', badge: 'Promise #1', title: 'Baat Karne Ke Liye Kabhi Busy Nahi', desc: 'Aur zyada calls, voice notes aur haal-chaal.' },
            { key: 'photos', badge: 'Promise #2', title: 'Aur Photos & Yaadein Lena', desc: 'Har khushi ko frame aur dil me sametna.' },
            { key: 'health2', badge: 'Promise #3', title: 'Sehat & Khushi Ka Dhyan', desc: 'Har hafte apna aur ek dusre ka khayal rakhna.' },
            { key: 'gather', badge: 'Promise #4', title: 'Saath Milkar Jashn Manana', desc: 'Aam weekends ko bhi special banana.' }
          ]
        },
        partner: {
          title: 'Humare 2027 ke liye ek romantic vaada seal karo:',
          subtitle: 'Fireworks finale se bas ek kadam door!',
          options: [
            { key: 'dates2', badge: 'Promise #1', title: 'Dating Kabhi Band Na Karna', desc: 'Poore saal surprises aur flirting jaari rakhna.' },
            { key: 'listen2', badge: 'Promise #2', title: 'Baat Karke Sona, Gussa Nahi', desc: 'Sabr, hugs aur pehle ek dusre ko samajhna.' },
            { key: 'travel2', badge: 'Promise #3', title: 'Nayi Jagah Saath Ghumna', desc: '2027 me kam se kam ek yaadgar getaway!' },
            { key: 'grow2', badge: 'Promise #4', title: 'Ek Dusre Ka Sukoon Banna', desc: 'Har mod pe mera haath tumhare haath me rahega.' }
          ]
        },
        crush: {
          title: 'Hum dono ke liye ek cute 2027 New Year wish chuno:',
          subtitle: 'Midnight spark se pehle aakhri pasand!',
          options: [
            { key: 'coffee2', badge: 'Wish #1', title: 'Jaldi Ek Real Mulakat', desc: '2027 me screen se nikal kar saamne muskurana.' },
            { key: 'texts2', badge: 'Wish #2', title: 'Aur Der Raat Ki Baatein', desc: 'Gaane, kahaniyan aur random baatein share karna.' },
            { key: 'chance', badge: 'Wish #3', title: 'Is Spark Ko Ek Mauka Dena', desc: '2027 ko hume sabse pyare andaaz me surprise karne dena.' },
            { key: 'smile3', badge: 'Wish #4', title: 'Ek Dusre Ko Haste Rakhna', desc: 'Naye saal ki shuruat pure good vibes ke saath.' }
          ]
        }
      },
      q8: {
        friend: '2027 Bestie Fireworks jalane ke liye ready ho?',
        family: '2027 Family Blessing kholne ke liye ready ho?',
        partner: '2027 Love Sky roshan karne ke liye ready ho?',
        crush: '2027 Secret Spark unlock karne ke liye ready ho?'
      },
      wheelPrizes: {
        friend: [
          'Achanak Trip Pakki!',
          'Unexpected Paisa & Luck!',
          '365 Din Non-Stop Hasi!',
          'Bestie Ki Taraf Se Free Treat!',
          'Bada 2027 Goal Complete!',
          '__DAILYBACHAT__',
          '__DAILYEARN99__'
        ],
        family: [
          'Poore Saal Acchi Sehat!',
          'Pyare Family Gatherings!',
          'Ghar Me Garv Ka Pal!',
          'Beintehaa Sukoon & Shanti!',
          'Khushiyon Bhari Family Trip!',
          '__DAILYBACHAT__',
          '__DAILYEARN99__'
        ],
        partner: [
          'Surprise Date Night Pakki!',
          'Taaron Bhari Midnight Walk!',
          'Dream Couple Trip!',
          'Dher Saare Love Notes!',
          'Unlimited Cozy Hugs!',
          '__DAILYBACHAT__',
          '__DAILYEARN99__'
        ],
        crush: [
          'Coffee Date Energy On!',
          'Secret Admirer Vibes = 100%!',
          'Butterflies Aane Wali Hain!',
          'Cute Late-Night Chat Jaldi!',
          'Bold New Year Confession!',
          '__DAILYBACHAT__',
          '__DAILYEARN99__'
        ]
      }
    },

    hi: {
      categories: {
        friend: { label: 'दोस्त / बेस्ट फ्रेंड', shortLabel: 'दोस्ती मोड', tagline: 'मस्ती, मज़ाक, साथ और कभी न भूलने वाली यादें' },
        family: { label: 'परिवार (माता-पिता / भाई-बहन)', shortLabel: 'परिवार का प्यार', tagline: 'अपनापन, आशीर्वाद, हंसी और घर की खुशियां' },
        partner: { label: 'गर्लफ्रेंड / बॉयफ्रेंड (पार्टनर)', shortLabel: 'प्यार भरा सफ़र', tagline: 'रोमांस, प्यारे पल, सपने और हमेशा का साथ' },
        crush: { label: 'क्रश (खास पसंद)', shortLabel: 'सीक्रेट स्पार्क', tagline: 'मीठे एहसास, प्यारी मुस्कान और नए साल का जादू' }
      },
      attachmentTypes: {
        memory: { title: 'मेमोरी कार्ड', desc: '2026 की एक खास याद सवाल के कार्ड के साथ दिखाएं।' },
        question: { title: 'कस्टम प्रश्न', desc: 'अपने दोस्त या खास व्यक्ति के लिए अपना खुद का सवाल जोड़ें।' },
        voucher: { title: '2027 ट्रीट वाउचर', desc: 'कॉफी, रोड ट्रिप, मूवी नाइट या डिनर का वादा वाउचर जोड़ें।' },
        envelope: { title: 'सील्ड सीक्रेट नोट', desc: 'एक निजी संदेश जो ग्रैंड फिनाले में खुलेगा।' }
      },
      q1: {
        friend: {
          title: 'सबसे पहले: हमारा 2026 साथ में कैसा रहा?',
          subtitle: 'जो याद सबसे ज़्यादा मेल खाती है, उसे चुनें।',
          options: [
            { key: 'chaos', badge: 'मेमोरी कार्ड', title: 'भरपूर मस्ती और हंसी', desc: 'अचानक बने प्लान, मीम्स और हंसते-हंसते पेट दर्द!' },
            { key: 'support', badge: 'भरोसा', title: 'हर मुश्किल में साथ', desc: 'जब भी ज़रूरत पड़ी, एक-दूसरे का हाथ मज़बूती से थामा।' },
            { key: 'adventure', badge: 'सफर', title: 'यादगार सफर और घूमना', desc: 'देर रात की भूख, अचानक घूमना और अनगिनत किस्से।' },
            { key: 'glowup', badge: 'उपलब्धि', title: 'शानदार ग्रोथ और जीत', desc: 'साथ मिलकर आगे बढ़े और 2026 में कमाल कर दिया।' }
          ]
        },
        family: {
          title: '2026 में परिवार की किस बात ने आपका दिल सबसे ज़्यादा छुआ?',
          subtitle: 'सबसे प्यारी पारिवारिक याद चुनें।',
          options: [
            { key: 'dinners', badge: 'अपनापन', title: 'साथ भोजन और मीठी बातें', desc: 'एक साथ बैठकर खाना, चाय और दिल खोलकर बातें।' },
            { key: 'care', badge: 'स्नेह', title: 'निःस्वार्थ प्यार और परवाह', desc: 'यह भरोसा कि चाहे कुछ भी हो, परिवार हमेशा साथ है।' },
            { key: 'celebrations', badge: 'उत्सव', title: 'त्योहार और खुशियों के पल', desc: 'सजना-संवरना, तस्वीरें लेना और सुंदर यादें बनाना।' },
            { key: 'peace', badge: 'सुकून', title: 'घर का सुकून और शांति', desc: 'एक ही छत के नीचे सबके साथ रहने का सुरक्षित एहसास।' }
          ]
        },
        partner: {
          title: '2026 की हमारी प्रेम कहानी का सबसे प्यारा अध्याय कौन-सा था?',
          subtitle: 'वह पल चुनें जो आज भी चेहरे पर मुस्कान ले आता है।',
          options: [
            { key: 'dates', badge: 'डेट कार्ड', title: 'प्यारी डेट्स और लंबी सैर', desc: 'कॉफी, शाम की बातें और साथ में समय भूल जाना।' },
            { key: 'cuddles', badge: 'सुकून', title: 'सुकून भरी शामें', desc: 'फिल्में देखना, प्यार भरा आलिंगन और शांति।' },
            { key: 'teamwork', badge: 'टीम हम', title: 'एक बेहतरीन टीम बनना', desc: 'एक-दूसरे के सपनों का सहारा बनना और हर उतार-चढ़ाव संभालना।' },
            { key: 'sparks', badge: 'स्पार्क', title: 'सरप्राइज़ और दिल की धड़कन', desc: 'छोटे संदेश, प्यारे तोहफे और बार-बार प्यार में पड़ना।' }
          ]
        },
        crush: {
          title: 'सच बताइए… 2026 में मेरे साथ कौन-सा पल सबसे प्यारा लगा?',
          subtitle: 'बिना किसी झिझक के बस वही चुनें जो दिल को अच्छा लगा।',
          options: [
            { key: 'talks', badge: 'चैट कार्ड', title: 'हमारी देर रात की बातें', desc: 'जब एक छोटा-सा संदेश भी चेहरे पर मुस्कान ले आता था।' },
            { key: 'eye', badge: 'वाइब', title: 'एक-दूसरे को समझना', desc: 'बिना कहे ही नज़रें मिलना और मुस्कुरा देना।' },
            { key: 'laughs', badge: 'मुस्कान', title: 'छोटे-छोटे मज़ाक पर हंसना', desc: 'साधारण बातें भी साथ में बहुत मज़ेदार लगती थीं।' },
            { key: 'mystery', badge: 'सीक्रेट स्पार्क', title: 'एक अनकहा खास जुड़ाव', desc: 'यह प्यारा एहसास कि 2027 कुछ खास लेकर आएगा…' }
          ]
        }
      },
      q2: {
        friend: {
          reactions: {
            chaos: { text: 'कमाल! हमारे 2026 पर तो पूरी कॉमेडी फिल्म बन सकती है!' },
            support: { text: 'सच्चे दोस्त बहुत किस्मत से मिलते हैं — और आप उनमें सबसे खास हैं।' },
            adventure: { text: 'आपके साथ हर अचानक बना प्लान यादगार बन जाता है।' },
            glowup: { text: '2026 तो बस शुरुआत थी — 2027 में हम और ऊंचा उड़ेंगे!' }
          },
          title: '2027 में हमें कैसी ऊर्जा लेकर आगे बढ़ना चाहिए?',
          subtitle: 'आपका जवाब तय करेगा कि आगे कौन-सा पेज खुलेगा।',
          options: [
            { key: 'party', title: 'धमाकेदार ऊर्जा और ट्रिप्स', desc: 'और यात्राएं, खुलकर हंसी और शानदार प्लान।', tag: 'फन ट्रैक खुलेगा' },
            { key: 'hustle', title: 'बड़े सपने और बड़ी जीत', desc: '2027 में एक-दूसरे का हौसला बढ़ाकर लक्ष्य पाना।', tag: 'फन ट्रैक खुलेगा' },
            { key: 'chill', title: 'सुकून और दिल की बातें', desc: 'आराम से मुलाकातें और तनाव से दूर जीवन।', tag: 'हार्ट ट्रैक खुलेगा' },
            { key: 'loyalty', title: 'हमेशा करीब बने रहना', desc: 'चाहे कितनी भी व्यस्तता हो, दोस्ती कभी फीकी न पड़े।', tag: 'हार्ट ट्रैक खुलेगा' }
          ]
        },
        family: {
          reactions: {
            dinners: { text: 'घर के स्वाद और अपनों की हंसी से बढ़कर दुनिया में कुछ नहीं!' },
            care: { text: 'यही अटूट प्यार हर साल का सबसे बड़ा वरदान है।' },
            celebrations: { text: 'जब परिवार साथ हो, तो हर दिन एक उत्सव बन जाता है।' },
            peace: { text: 'घर ईंटों से नहीं, अपनों के स्नेह और शांति से बनता है।' }
          },
          title: '2027 में हमारे परिवार के लिए आपकी सबसे बड़ी कामना क्या है?',
          subtitle: 'आपकी पसंद अगला खास पेज खोलेगी।',
          options: [
            { key: 'trips', title: 'परिवार के साथ सुंदर यात्राएं', desc: 'नई जगहें घूमना, तस्वीरें लेना और खुशियां बांटना।', tag: 'जॉय ट्रैक खुलेगा' },
            { key: 'prosperity', title: 'उन्नति और गर्व के पल', desc: 'हर सदस्य की सफलता और खुशहाली का जश्न!', tag: 'जॉय ट्रैक खुलेगा' },
            { key: 'health', title: 'उत्तम स्वास्थ्य और शांति', desc: 'स्वस्थ शरीर, शांत मन और चिंतामुक्त दिन।', tag: 'हार्ट ट्रैक खुलेगा' },
            { key: 'togetherness', title: 'एक साथ बिताया समय', desc: 'हर शाम और हर रविवार अपनों के साथ मुस्कुराना।', tag: 'हार्ट ट्रैक खुलेगा' }
          ]
        },
        partner: {
          reactions: {
            dates: { text: 'आपके साथ हर मुलाकात किसी खूबसूरत सपने जैसी लगती है।' },
            cuddles: { text: 'सच कहूं तो आपके साथ चुपचाप बैठना भी सबसे प्यारा लगता है।' },
            teamwork: { text: 'हम दोनों साथ मिलकर दुनिया की सबसे मजबूत जोड़ी हैं।' },
            sparks: { text: 'आज भी आपको देखकर दिल उतनी ही तेजी से धड़कता है!' }
          },
          title: 'आप 2027 में हमारे प्यार का एहसास कैसा चाहते हैं?',
          subtitle: 'अपना मूड चुनें — अगला पेज आपके जवाब के अनुसार बदलेगा।',
          options: [
            { key: 'thrill', title: 'रोमांच और नए अनुभव', desc: 'नई यात्राएं, अचानक सरप्राइज़ और प्यारी मस्ती।', tag: 'स्पार्क ट्रैक खुलेगा' },
            { key: 'power', title: 'पावर-कपल सफलता', desc: 'एक-दूसरे के सपनों को पूरा होते देखना और जश्न मनाना!', tag: 'स्पार्क ट्रैक खुलेगा' },
            { key: 'soft', title: 'कोमल, शांत और गहरा प्रेम', desc: 'सुकून भरा साथ, अपनापन और सुरक्षित एहसास।', tag: 'हार्ट ट्रैक खुलेगा' },
            { key: 'forever', title: 'हर दिन और करीब आना', desc: 'अटूट विश्वास, मीठी यादें और हमेशा का साथ।', tag: 'हार्ट ट्रैक खुलेगा' }
          ]
        },
        crush: {
          reactions: {
            talks: { text: 'सच कहूं: उन बातों ने मेरा भी पूरा दिन खुशनुमा बना दिया था!' },
            eye: { text: 'अच्छा, तो यह खास एहसास सिर्फ मुझे ही नहीं हो रहा था!' },
            laughs: { text: 'आपको मुस्कुराते देखना शायद मेरी सबसे पसंदीदा बात है।' },
            mystery: { text: '2026 तो बस झलक थी — 2027 अभी बाकी है!' }
          },
          title: 'अगर 2027 हमें और करीब लाए, तो पहला पल कैसा होना चाहिए?',
          subtitle: 'सोचकर चुनें — अगला पेज आपके जवाब पर निर्भर करेगा।',
          options: [
            { key: 'playful', title: 'मज़ेदार आउटिंग और हंसी', desc: 'गेम्स, स्ट्रीट फूड और ढेर सारी मस्ती भरी बातें।', tag: 'स्पार्क ट्रैक खुलेगा' },
            { key: 'bold', title: 'अचानक बना रोमांचक प्लान', desc: 'ज़्यादा सोचे बिना बस “चलो चलते हैं” कह देना!', tag: 'स्पार्क ट्रैक खुलेगा' },
            { key: 'coffee', title: 'एक प्यारी कॉफी / डेज़र्ट डेट', desc: 'बिना समय देखे घंटों दिल खोलकर बातें करना।', tag: 'स्वीट ट्रैक खुलेगा' },
            { key: 'stargaze', title: 'आतिशबाज़ी के नीचे दिल की बात', desc: 'नए साल की रोशनी में एक प्यारा-सा इज़हार।', tag: 'स्वीट ट्रैक खुलेगा' }
          ]
        }
      },
      q3Spark: {
        friend: {
          title: 'स्पार्क ट्रैक खुल गया! 2027 का पहला मस्ती मिशन क्या होगा?',
          subtitle: 'ऊर्जा भरपूर है — तो शुरुआत भी शानदार होनी चाहिए:',
          options: [
            { key: 'roadtrip', badge: 'ट्रिप टिकट', title: 'अचानक रोड ट्रिप', desc: 'मनपसंद गाने, स्नैक्स और 10/10 यादें।' },
            { key: 'foodie', badge: 'फूड पास', title: 'मिडनाइट फूड टूर', desc: 'शहर की हर बेहतरीन जगह का स्वाद चखना।' },
            { key: 'glow', badge: 'फोटो रील', title: 'यादगार फोटो कलेक्शन', desc: 'खूब तैयार होकर साल भर शानदार तस्वीरें लेना।' },
            { key: 'challenge', badge: 'लक्ष्य वादा', title: '2027 सफलता का वादा', desc: 'दोनों बड़े लक्ष्य हासिल करें और शानदार जश्न मनाएं!' }
          ]
        },
        family: {
          title: 'जॉय ट्रैक खुल गया! 2027 की पहली पारिवारिक खुशी क्या प्लान करें?',
          subtitle: 'साल की शुरुआत सबके चेहरे पर मुस्कान के साथ करें:',
          options: [
            { key: 'picnic', badge: 'डे आउट', title: 'परिवार के साथ पिकनिक', desc: 'प्रकृति, खेल, हंसी और काम से पूरी छुट्टी।' },
            { key: 'feast', badge: 'डिनर नाइट', title: 'स्पेशल डिनर नाइट', desc: 'सब मिलकर पसंदीदा पकवान बनाएं और आनंद लें।' },
            { key: 'vacation', badge: 'ट्रिप पास', title: 'ड्रीम फैमिली वेकेशन', desc: 'बैग पैक करके नई जगह की सैर करना।' },
            { key: 'milestone', badge: 'उत्सव', title: 'हर छोटी खुशी का उत्सव', desc: 'हर उपलब्धि पर घर में छोटा-सा जश्न मनाना।' }
          ]
        },
        partner: {
          title: 'स्पार्क ट्रैक खुल गया! 2027 की पहली एडवेंचर डेट चुनें:',
          subtitle: 'उत्साह चरम पर है — सबसे पहले कहां चलें?',
          options: [
            { key: 'sunset', badge: 'ड्राइव पास', title: 'सनसेट ड्राइव और संगीत', desc: 'ठंडी हवा, मनपसंद गीत और हाथों में हाथ।' },
            { key: 'city', badge: 'नाइट आउट', title: 'मेला / नाइट मार्केट की सैर', desc: 'खेल, मिठाइयां और बचपन जैसी बेफिक्र हंसी।' },
            { key: 'trip', badge: 'गेटअवे', title: 'वीकेंड गेटअवे', desc: 'एक नई जगह जहां सिर्फ हम दोनों का समय हो।' },
            { key: 'cook', badge: 'होम डेट', title: 'प्यारी कुकिंग डेट', desc: 'साथ मिलकर खाना बनाना और ढेर सारी मस्ती।' }
          ]
        },
        crush: {
          title: 'स्पार्क ट्रैक खुल गया! 2027 का मज़ेदार मोड़ चुनें:',
          subtitle: 'क्योंकि आपने रोमांचक रास्ता चुना है:',
          options: [
            { key: 'arcade', badge: 'गेम ऑन', title: 'प्यारी-सी प्रतियोगिता', desc: 'जो हारेगा वह आइसक्रीम खिलाएगा (जीत दोनों की!)।' },
            { key: 'playlist', badge: 'प्लेलिस्ट', title: 'पसंदीदा गाने साझा करना', desc: 'ऐसे गीत भेजना जो एक-दूसरे की याद दिलाएं।' },
            { key: 'meme', badge: 'चैट कार्ड', title: 'रोज़ प्यारे संदेश और मीम्स', desc: 'कभी बोरिंग बातचीत नहीं, सिर्फ मुस्कान!' },
            { key: 'dare', badge: 'डेट इनवाइट', title: 'पहली मुलाकात को हाँ कहना', desc: '“कभी मिलते हैं” को सचमुच हकीकत में बदलना!' }
          ]
        }
      },
      q3Heart: {
        friend: {
          title: 'हार्ट ट्रैक खुल गया! हमारी दोस्ती सबसे अनमोल क्यों है?',
          subtitle: 'आतिशबाज़ी से पहले एक दिल से जुड़ी बात:',
          options: [
            { key: 'realness', badge: '100% सच्चा', title: 'पूरी सच्चाई और अपनापन', desc: 'एक-दूसरे के सामने बिना दिखावे के दिल की बात कह पाना।' },
            { key: 'listening', badge: 'साथ', title: 'हमेशा सुनने और समझने वाला साथ', desc: 'हर समय सलाह और सहारे के लिए मौजूद रहना।' },
            { key: 'memories', badge: 'यादें', title: 'हमारी साझा यादें', desc: 'हमारे आधे मज़ाक तो सिर्फ हम दोनों ही समझ सकते हैं!' },
            { key: 'loyalty2', badge: 'वफ़ादारी', title: 'अटूट विश्वास और वफ़ादारी', desc: 'दूर रहकर भी हमेशा एक-दूसरे के पक्ष में खड़े रहना।' }
          ]
        },
        family: {
          title: 'हार्ट ट्रैक खुल गया! अभी कौन-सा आशीर्वाद सबसे महत्वपूर्ण है?',
          subtitle: 'अपनों के लिए हृदय से एक प्रार्थना:',
          options: [
            { key: 'gratitude', badge: 'आभार', title: 'हृदय से आभार', desc: 'हर स्नेह, त्याग और मार्गदर्शन के लिए धन्यवाद।' },
            { key: 'comfort', badge: 'अपनापन', title: 'मीठे शब्द और अपनापन', desc: '2027 में और अधिक धैर्य, प्रेम और स्नेह।' },
            { key: 'strength', badge: 'एकता', title: 'मज़बूत पारिवारिक जड़ें', desc: 'हर परिस्थिति में एक साथ मजबूती से खड़े रहना।' },
            { key: 'blessing', badge: 'शांति', title: 'मन की शांति', desc: 'सुखद रातें और उजली, स्वस्थ सुबह की कामना।' }
          ]
        },
        partner: {
          title: 'हार्ट ट्रैक खुल गया! हमारे रिश्ते की सबसे खूबसूरत बात क्या है?',
          subtitle: 'बताइए आपका दिल सबसे ज़्यादा क्या महसूस करता है:',
          options: [
            { key: 'safe', badge: 'सुकून', title: 'पूरी तरह सुरक्षित महसूस करना', desc: 'आपके साथ रहकर मन को सच्चा सुकून मिलता है।' },
            { key: 'eyes', badge: 'स्नेह', title: 'आपकी स्नेह भरी नज़र', desc: 'जो बिना कहे कहती है — “मैं हमेशा आपके साथ हूं।”' },
            { key: 'little', badge: 'लव नोट', title: 'छोटी-छोटी प्यारी बातें', desc: 'सुबह के संदेश और छोटी पसंद याद रखना।' },
            { key: 'future', badge: 'भविष्य', title: 'आने वाले कल के सपने', desc: 'यह विश्वास कि हमारी सबसे सुंदर कहानी अभी बाकी है।' }
          ]
        },
        crush: {
          title: 'स्वीट ट्रैक खुल गया! इस जुड़ाव की कौन-सी बात आपको भाती है?',
          subtitle: 'बेफिक्र रहें — यह प्यार भरा न्यू ईयर विश ज़ोन है:',
          options: [
            { key: 'smile', badge: 'मुस्कान', title: 'तुरंत मन खुश हो जाना', desc: 'आपका एक छोटा-सा संदेश भी दिन बना देता है।' },
            { key: 'comfort2', badge: 'सहजता', title: 'बातचीत का सहज होना', desc: 'कोई झिझक नहीं — बस मीठी और सरल बातें।' },
            { key: 'attention', badge: 'खास', title: 'खास महसूस होना', desc: 'मेरी छोटी-छोटी बातें भी याद रखना।' },
            { key: 'hope', badge: 'उम्मीद', title: 'आगे क्या होगा की उत्सुकता', desc: 'यह मीठी उम्मीद कि 2027 हमें कहां ले जाएगा।' }
          ]
        }
      },
      q4: {
        friend: {
          title: '2026 में आपकी सबसे बड़ी सुपरपावर क्या थी?',
          subtitle: 'हर बेहतरीन दोस्त की एक खास पहचान होती है:',
          options: [
            { key: 'humor', badge: 'कॉमेडी', title: 'लाजवाब सेंस ऑफ ह्यूमर', desc: 'मुश्किल दिन को भी हंसी के ठहाकों में बदल देना।' },
            { key: 'heart', badge: 'दिल', title: 'सोने जैसा सच्चा दिल', desc: 'हमेशा दिल से परवाह और खैरियत पूछना।' },
            { key: 'advice', badge: 'सलाह', title: 'सटीक सलाह और हौसला', desc: 'सही राह दिखाना और प्यार से संभालना।' },
            { key: 'vibe', badge: 'ऊर्जा', title: 'चमकती हुई सकारात्मक ऊर्जा', desc: 'जहां भी जाएं, माहौल को खुशनुमा बना देना।' }
          ]
        },
        family: {
          title: 'हमारे परिवार की सबसे बड़ी शक्ति क्या है?',
          subtitle: 'जो कार्ड सबसे सही लगे उसे चुनें:',
          options: [
            { key: 'love', badge: 'स्नेह', title: 'निःस्वार्थ स्नेह', desc: 'छोटे और बड़े हर काम में प्यार झलकना।' },
            { key: 'resilience', badge: 'साहस', title: 'अटूट साहस और एकता', desc: 'हर चुनौती का मिलकर सामना करना और आगे बढ़ना।' },
            { key: 'laughter', badge: 'हंसी', title: 'घर की हंसी-ठिठोली', desc: 'प्यार से छेड़छाड़ और साथ मिलकर खिलखिलाना।' },
            { key: 'support', badge: 'संबल', title: 'सबसे बड़ा संबल', desc: 'हर सपने में एक-दूसरे पर पूरा विश्वास रखना।' }
          ]
        },
        partner: {
          title: 'हमारे प्यार करने के तरीके में आपको सबसे ज़्यादा क्या पसंद है?',
          subtitle: 'वह खास चमक चुनें जो हमें परिभाषित करती है:',
          options: [
            { key: 'laugh', badge: 'दोस्ती', title: 'सबसे अच्छे दोस्त भी होना', desc: 'दोस्तों की तरह हंसना और जीवनसाथी की तरह प्यार करना।' },
            { key: 'patience', badge: 'धैर्य', title: 'समझदारी और धैर्य', desc: 'सुनना, समझना और साथ मिलकर आगे बढ़ना।' },
            { key: 'chemistry', badge: 'तालमेल', title: 'अद्भुत तालमेल', desc: 'भीड़ में भी एक नज़र से दिल की बात समझ लेना।' },
            { key: 'devotion', badge: 'समर्पण', title: 'हमेशा एक-दूसरे को चुनना', desc: 'चाहे समय कैसा भी हो, अपने रिश्ते को संजोए रखना।' }
          ]
        },
        crush: {
          title: 'अगर 2027 में आपको एक सच्ची तारीफ भेजूं, तो कौन-सी जीतेगी?',
          subtitle: 'जो दिल को सबसे प्यारी लगे वह चुनें:',
          options: [
            { key: 'smile2', badge: 'मुस्कान', title: 'आपकी मुस्कान बेहद प्यारी है', desc: 'सच में, यह पूरे माहौल को रोशन कर देती है।' },
            { key: 'aura', badge: 'व्यक्तित्व', title: 'आपका व्यक्तित्व बहुत खास है', desc: 'साधारण पल भी आपके होने से खास बन जाते हैं।' },
            { key: 'smart', badge: 'समझ', title: 'आपकी समझ और बातें', desc: 'आपसे बात करना सच में दिन का सबसे अच्छा हिस्सा है।' },
            { key: 'all', badge: 'सब कुछ', title: 'सच कहूं तो सब कुछ!', desc: 'एक बात क्या चुनें जब हर चीज़ ही लाजवाब हो?' }
          ]
        }
      },
      q5: {
        friend: {
          title: 'हमारी दोस्ती के लिए एक चमकता 2027 स्काई लैंटर्न चुनें!',
          subtitle: 'हर लैंटर्न में नए साल का एक खास आशीर्वाद छुपा है:',
          lanterns: [
            { key: 'gold', title: 'सफलता का लैंटर्न', blessing: '2027 में आपको करियर में बड़ी जीत, समृद्धि और सच्चे साथी मिलें!' },
            { key: 'cyan', title: 'यात्रा का लैंटर्न', blessing: 'इस साल हमारा घूमने का प्लान सिर्फ चैट में न रहे — सच में पूरा हो!' },
            { key: 'pink', title: 'खुशियों का लैंटर्न', blessing: 'आपका 2027 हंसी-मज़ाक, अंदरूनी चुटकुलों और सुंदर यादों से भरा रहे!' },
            { key: 'mint', title: 'सौभाग्य का लैंटर्न', blessing: 'हर सुनहरा मौका और सुखद सरप्राइज़ सबसे पहले आपके पास आए!' }
          ]
        },
        family: {
          title: 'हमारे घर के लिए एक 2027 मंगल लैंटर्न प्रज्वलित करें!',
          subtitle: 'आकाश में भेजने के लिए कोई एक लैंटर्न चुनें:',
          lanterns: [
            { key: 'gold', title: 'स्वास्थ्य का लैंटर्न', blessing: '2027 हमारे परिवार के हर सदस्य को उत्तम स्वास्थ्य और ऊर्जा प्रदान करे।' },
            { key: 'amber', title: 'सद्भाव का लैंटर्न', blessing: 'हमारा घर हमेशा प्रेम, धैर्य, हंसी और खुले दिल से भरा रहे।' },
            { key: 'emerald', title: 'समृद्धि का लैंटर्न', blessing: 'परिवार की हर मेहनत का मीठा फल मिले और गर्व के अवसर आएं।' },
            { key: 'rose', title: 'एकता का लैंटर्न', blessing: 'कोई भी दूरी हमारा स्नेह कम न करे — हम 2027 में खूब मिलते रहें।' }
          ]
        },
        partner: {
          title: 'हमारे प्यार के लिए एक चमकता 2027 लैंटर्न चुनें!',
          subtitle: 'आने वाले साल को रोशन करने के लिए एक लैंटर्न पर टैप करें:',
          lanterns: [
            { key: 'rose', title: 'रोमांस का लैंटर्न', blessing: '2027 हमें अनगिनत प्यारी डेट्स, मीठे पल और तारों भरी शामें दे।' },
            { key: 'gold', title: 'हमेशा का लैंटर्न', blessing: '2027 का हर महीना हमारे प्यार को और गहरा और मजबूत बनाए।' },
            { key: 'violet', title: 'सपनों का लैंटर्न', blessing: '2026 में साथ देखे गए हर सपने की शुरुआत 2027 में सच होने से हो।' },
            { key: 'coral', title: 'चमक का लैंटर्न', blessing: 'हमारे बीच की यह प्यारी चमक कभी कम न हो — हर दिन और निखरे।' }
          ]
        },
        crush: {
          title: 'एक चमकता 2027 लैंटर्न चुनें — देखें किस्मत क्या कहती है!',
          subtitle: 'अपना छुपा हुआ 2027 संदेश जानने के लिए किसी भी लैंटर्न पर टैप करें:',
          lanterns: [
            { key: 'pink', title: 'इशारों का लैंटर्न', blessing: 'संदेश: जिसने आपको यह लिंक भेजा है, वह आपको बेहद खास मानता है!' },
            { key: 'mint', title: 'पहली डेट का लैंटर्न', blessing: 'संदेश: 2027 की शुरुआत में एक प्यारी कॉफी या डिनर आपका इंतज़ार कर रहा है!' },
            { key: 'gold', title: 'मुस्कान का लैंटर्न', blessing: 'संदेश: पूरे साल आपके फोन पर प्यारे और दिल छूने वाले संदेश आते रहेंगे।' },
            { key: 'violet', title: 'जादू का लैंटर्न', blessing: 'संदेश: 2027 एक प्यारी पसंद को आपकी सबसे खूबसूरत कहानी बना सकता है!' }
          ]
        }
      },
      q6: {
        friend: {
          title: 'आपकी अंतिम नया साल 2027 शुभकामना किस अंदाज़ में होनी चाहिए?',
          subtitle: 'अपने फाइनल कार्ड का टोन चुनें:',
          options: [
            { key: 'funny', badge: 'कॉमेडी', title: 'मज़ाकिया और बेबाक', desc: 'थोड़ा मज़ाक, भरपूर उत्साह और बेस्ट फ्रेंड वाला स्वैग।' },
            { key: 'heartfelt', badge: 'स्नेहपूर्ण', title: 'दिल से और स्नेहपूर्ण', desc: 'सच्चा आभार और जीवन भर साथ की कामना।' },
            { key: 'hype', badge: 'जोश', title: 'जोश और प्रेरणा से भरपूर', desc: '2027 को विजेताओं की तरह जीतने की ऊर्जा।' },
            { key: 'poetic', badge: 'काव्यात्मक', title: 'काव्यात्मक और सुंदर', desc: 'सुनहरी चमक, शांति और मीठी दुआएं।' }
          ]
        },
        family: {
          title: '2027 पारिवारिक आशीर्वाद की शैली चुनें:',
          subtitle: 'अंतिम शुभकामना किस रूप में लिखी जाए?',
          options: [
            { key: 'heartfelt', badge: 'प्रेमपूर्ण', title: 'गहरे प्रेम और आभार सहित', desc: 'स्नेह, सम्मान और कृतज्ञता से परिपूर्ण।' },
            { key: 'joyful', badge: 'उत्सवमय', title: 'उल्लासपूर्ण और उत्सवमय', desc: 'उमंग, मुस्कान और जश्न से भरी हुई!' },
            { key: 'poetic', badge: 'सौम्य', title: 'शांत और सौम्य', desc: 'पूरे वर्ष सुख-शांति और सुकून की कामना।' },
            { key: 'proud', badge: 'प्रेरक', title: 'उत्साहवर्धक और प्रेरक', desc: '2027 के हर लक्ष्य के लिए शुभकामनाएं।' }
          ]
        },
        partner: {
          title: 'अपने पर्सनलाइज़्ड 2027 लव लेटर का अंदाज़ चुनें:',
          subtitle: 'ग्रैंड फिनाले के लिए मूड सेट करें:',
          options: [
            { key: 'romantic', badge: 'रोमांटिक', title: 'गहरा रोमांटिक', desc: 'मीठा, स्वप्निल और सीधे दिल से निकला हुआ।' },
            { key: 'playful', badge: 'चुलबुला', title: 'प्यारा और चुलबुला', desc: 'मीठी छेड़छाड़, मुस्कान और अपनापन।' },
            { key: 'poetic', badge: 'शायराना', title: 'शायराना और तारों भरा', desc: 'जैसे आधी रात की आतिशबाज़ी शब्दों में ढल गई हो।' },
            { key: 'promise', badge: 'वादा', title: 'भविष्य के वादों से भरा', desc: 'हमारे आने वाले कल और हमेशा के साथ पर केंद्रित।' }
          ]
        },
        crush: {
          title: 'आपकी अंतिम 2027 शुभकामना कितनी बोल्ड होनी चाहिए?',
          subtitle: 'बड़े सरप्राइज़ के लिए अंदाज़ चुनें:',
          options: [
            { key: 'subtle', badge: 'मधुर', title: 'प्यारा और सभ्य', desc: 'मधुर और आकर्षक, जो चेहरे पर मुस्कान छोड़ जाए।' },
            { key: 'flirty', badge: 'चुलबुला', title: 'थोड़ा चुलबुला', desc: 'प्यारे संकेतों और 2027 के जादू के साथ।' },
            { key: 'honest', badge: 'सच्चा', title: 'सच्चा और बेझिझक', desc: 'बिना छुपाए सीधे बताना कि आप कितने खास हैं!' },
            { key: 'dreamy', badge: 'जादुई', title: 'जादुई और रहस्यमय', desc: 'एक ऐसी विश जो आगे क्या होगा सोचने पर मजबूर कर दे।' }
          ]
        }
      },
      q7: {
        friend: {
          title: 'काउंटडाउन से पहले एक आखिरी वादा: 2027 का पक्का पैक्ट चुनें!',
          subtitle: 'नए साल के लिए एक दोस्ती का संकल्प लें:',
          options: [
            { key: 'hangout', badge: 'वादा #1', title: 'अब सिर्फ “जल्द मिलते हैं” नहीं चलेगा', desc: 'तारीख तय होगी और हम सच में मिलेंगे!' },
            { key: 'support2', badge: 'वादा #2', title: 'हर जीत पर ज़ोरदार जश्न', desc: 'छोटी हो या बड़ी, हर कामयाबी पर तालियां और पार्टी!' },
            { key: 'trip2', badge: 'वादा #3', title: 'एक यादगार सफर या कॉन्सर्ट', desc: 'ऐसा अनुभव जिसकी चर्चा हम सालों तक करें।' },
            { key: 'selfcare', badge: 'वादा #4', title: 'शांति और खुशी सबसे पहले', desc: '2026 का तनाव छोड़कर सिर्फ अच्छी ऊर्जा अपनाना!' }
          ]
        },
        family: {
          title: '2027 के लिए एक पारिवारिक संकल्प चुनें:',
          subtitle: 'बस अब आतिशबाज़ी शुरू होने वाली है!',
          options: [
            { key: 'calls', badge: 'संकल्प #1', title: 'बातचीत के लिए हमेशा समय निकालना', desc: 'और ज़्यादा फोन कॉल, संदेश और हाल-चाल।' },
            { key: 'photos', badge: 'संकल्प #2', title: 'अधिक पारिवारिक यादें संजोना', desc: 'तस्वीरें लेना और हर मुस्कान को यादगार बनाना।' },
            { key: 'health2', badge: 'संकल्प #3', title: 'सेहत और खुशहाली का ध्यान', desc: 'हर सप्ताह अपना और अपनों का ख्याल रखना।' },
            { key: 'gather', badge: 'संकल्प #4', title: 'मिलकर अधिक उत्सव मनाना', desc: 'साधारण सप्ताहांत को भी खास बनाना।' }
          ]
        },
        partner: {
          title: 'हमारे 2027 के लिए एक प्यारा वादा सील करें:',
          subtitle: 'आतिशबाज़ी फिनाले से बस एक कदम दूर!',
          options: [
            { key: 'dates2', badge: 'वादा #1', title: 'एक-दूसरे को डेट करना कभी न छोड़ना', desc: 'पूरे साल सरप्राइज़ और प्यार जताते रहना।' },
            { key: 'listen2', badge: 'वादा #2', title: 'बात सुलझाकर सोना, नाराज़ नहीं', desc: 'धैर्य, अपनापन और पहले एक-दूसरे को समझना।' },
            { key: 'travel2', badge: 'वादा #3', title: 'साथ में नई जगहें देखना', desc: '2027 में कम से कम एक यादगार ट्रिप ज़रूर!' },
            { key: 'grow2', badge: 'वादा #4', title: 'हर परिस्थिति में संबल बनना', desc: 'हर सुख-दुख में मेरा हाथ आपके हाथ में रहेगा।' }
          ]
        },
        crush: {
          title: 'हम दोनों के लिए 2027 की एक प्यारी विश चुनें:',
          subtitle: 'आतिशबाज़ी से पहले आखिरी चुनाव!',
          options: [
            { key: 'coffee2', badge: 'विश #1', title: 'जल्द ही एक असली मुलाकात', desc: '2027 में फोन की स्क्रीन से निकलकर आमने-सामने मुस्कुराना।' },
            { key: 'texts2', badge: 'विश #2', title: 'और देर रात की मीठी बातें', desc: 'गीत, कहानियां और प्यारे विचार साझा करना।' },
            { key: 'chance', badge: 'विश #3', title: 'इस जुड़ाव को एक मौका देना', desc: '2027 को हमें सबसे खूबसूरत अंदाज़ में सरप्राइज़ करने देना।' },
            { key: 'smile3', badge: 'विश #4', title: 'एक-दूसरे को मुस्कुराते रखना', desc: 'नए साल की शुरुआत शुद्ध खुशियों के साथ।' }
          ]
        }
      },
      q8: {
        friend: '2027 दोस्ती की आतिशबाज़ी शुरू करने के लिए तैयार हैं?',
        family: '2027 का पारिवारिक आशीर्वाद खोलने के लिए तैयार हैं?',
        partner: '2027 के प्यार भरे आसमान को रोशन करने के लिए तैयार हैं?',
        crush: '2027 का सीक्रेट स्पार्क अनलॉक करने के लिए तैयार हैं?'
      },
      wheelPrizes: {
        friend: [
          'अचानक शानदार ट्रिप पक्की!',
          'अप्रत्याशित लाभ और सौभाग्य!',
          '365 दिन खुशियां और हंसी!',
          'बेस्ट फ्रेंड की तरफ से फ्री ट्रीट!',
          '2027 का बड़ा लक्ष्य पूरा!',
          '__DAILYBACHAT__',
          '__DAILYEARN99__'
        ],
        family: [
          'पूरे साल उत्तम स्वास्थ्य!',
          'प्यारे पारिवारिक मिलन!',
          'घर में गर्व का सुनहरा पल!',
          'असीम शांति और सुकून!',
          'खुशियों भरी फैमिली ट्रिप!',
          '__DAILYBACHAT__',
          '__DAILYEARN99__'
        ],
        partner: [
          'सरप्राइज़ डेट नाइट पक्की!',
          'तारों भरी रोमांटिक सैर!',
          'ड्रीम कपल वेकेशन!',
          'ढेर सारे प्यारे संदेश!',
          'असीमित स्नेह और अपनापन!',
          '__DAILYBACHAT__',
          '__DAILYEARN99__'
        ],
        crush: [
          'कॉफी डेट के योग प्रबल!',
          'खास आकर्षण 100% सक्रिय!',
          'मीठी धड़कनें आने वाली हैं!',
          'जल्द ही प्यारी रात की चैट!',
          'नए साल का प्यारा इज़हार!',
          '__DAILYBACHAT__',
          '__DAILYEARN99__'
        ]
      }
    }
  }
};
