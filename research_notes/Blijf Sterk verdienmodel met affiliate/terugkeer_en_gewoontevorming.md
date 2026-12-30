# Return visits and habit formation for 55+ home exercise through a digital product (state of knowledge December 2026)

Reading notes for the report writer:
- Evidence labels used below: **[STRONG]** = RCT, meta-analysis or large dataset; **[MEDIUM]** = single trial, pilot RCT, cohort, official statistics from a secondary summary; **[WEAK]** = vendor or company claim, press report, third-party tracker, anecdote.
- Many figures were taken from search-result summaries of the source, not from the full text. Where I could open the full text this is stated ("full text read"). Treat everything else as "abstract/snippet level, verify before quoting in public".
- International evidence is labelled INT; Dutch NL; Flemish VL.

---

## 1. Real-world retention benchmarks (day 1, 7, 30, 3 months); are older users more or less loyal?

### Takeaway
Open, free health and fitness apps keep roughly 20-27% of new users on day 1, 7-10% on day 7 and 3-5% on day 30; no public benchmark splits this by age. The limited age evidence points the same way each time: older users who start are slightly more persistent than younger ones, but the gain is small compared with the effect of a human referral or a human contact, and a visible share of older users never get past the first step.

### Cited Findings
- [WEAK, INT, vendor blog citing AppsFlyer 2025] Health and fitness apps: median day-1 retention 25% (strong performers 35-45%), day-7 10% (strong 15-22%), day-30 5% (strong 8-12%); fitness has the largest seasonal swing (January spike). The source table was garbled, so numbers are approximate — [UXCam](https://uxcam.com/blog/mobile-app-retention-benchmarks/)
- [WEAK, INT] Health and fitness roughly 20-27% on day 1, about 7% on day 7, about 3% on day 30 (citing Sendbird) — [Lovable guide](https://lovable.dev/guides/what-is-a-good-retention-rate-for-an-app)
- [WEAK, INT] Day-1 retention 27% for health and fitness apps — [Adjust](https://www.adjust.com/blog/what-makes-a-good-retention-rate/)
- [WEAK, INT] Day-30 retention for health and fitness 3.9% on iOS and 3.4% on Android (timeframe labels unclear) — [Braze](https://www.braze.com/resources/articles/mobile-app-retention)
- [WEAK, INT, 2023 data] 3% retention by day 30; "activation" falls from 26% on day 1 to 10% by day 28 — [Business of Apps](https://www.businessofapps.com/?p=98298)
- [STRONG, INT] Eight remote digital health studies, 109,914 US participants, 2014-2019: median retention per study ranged 2-26 days, median across studies 5.5 days. Factors linked to longer retention: referral by a clinician +40 days, payment +22 days (one study), having the condition of interest +7 days, older age +4 days — [Pratap et al. 2020, npj Digital Medicine](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7026051/)
- [STRONG, INT] Meta-analysis of app-based interventions for chronic disease (17 studies): pooled dropout 43% (95% CI 29-57); observational studies 49%, RCTs 40%; heterogeneity very high (I2 > 99%). The preprint version reported 47% — [Meyerowitz-Katz et al. 2020, JMIR](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7556375/)
- [MEDIUM, INT] A JMIR mHealth paper states attrition in digital health interventions is typically 50-80%; people already meeting activity guidelines at baseline dropped out less — [JMIR mHealth 2022](https://mhealth.jmir.org/2022/1/e30583)
- [STRONG, INT, full text read] Safe Step (Sweden), a fully self-managed, unsupervised strength and balance app, RCT with 1,628 people aged 70+ (mean 75.8): 13% of the exercise group never downloaded or activated the app; 20% formally withdrew (control 8%). Among questionnaire responders, share exercising 3 or more days a week was 52.6% at 3 months, 42.6% at 6, 35.3% at 9 and 40.4% at 12 months; share reaching the full prescribed 90 minutes a week was only 12.7%, 13.4%, 8.6% and 9.1%; median minutes a week fell from 45 to 30. The app had videos performed by older adults, a calendar, reminders and feedback from a virtual physiotherapist — [Pettersson et al. 2025, JMIR](https://pmc.ncbi.nlm.nih.gov/articles/PMC11997535/)
- [STRONG, INT] StandingTall (Australia), home balance app, 511 community-living older people (mean age 75.3), 52 weeks, prescribed 2-3 hours a week: eight adherence trajectories from "overachievers" to "early attrition"; adherence fell most steeply in the first 10-15 weeks — [BGS abstract](https://www.bgs.org.uk/trajectories-and-predictors-of-adherence-to-the-standingtall-digital-exercise-program), [poster](https://www.bgs.org.uk/sites/default/files/poster_59431_4108%20Delbaere.pdf). A commentary on the abstract puts average adherence at 56% of the prescribed dose over 52 weeks — [BGS comment](https://www.bgs.org.uk/comment/2657)
- [MEDIUM, INT, vendor-authored] Lark Health digital coaching: users 65+ showed higher engagement than users 35-64 (for example a median of 514 vs 428 coaching conversations); the authors had expected the opposite — [Frontiers in Digital Health 2021](https://www.frontiersin.org/journals/digital-health/articles/10.3389/fdgth.2021.642818/epub), [Frontiers in Digital Health 2022](https://dx.doi.org/10.3389/fdgth.2022.886783)
- [WEAK-MEDIUM, INT, vendor-authored, full text read] Mighty Health (US wellness app for 50+, coach plus daily tasks): 65% (91 of 140) still active at 16-17 weeks, but the sample only included people who had already completed at least two tasks a week in month one; "active" meant at least one task a month; no difference between ages 50-64 and 65-80 (p = 0.36) — [Geriatrics 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8162324)
- [WEAK, INT] FIDO barometer 2024: the share who gave up accessing an online service because of a forgotten password in the past month was 56% overall, 66% under 35 and 34% among over-55s — older users give up less often, not more — [FIDO Alliance](https://fidoalliance.org/research-findings-consumer-trends-and-attitudes-towards-authentication-methods/)

### Inferences
- Realistic planning numbers for a free, open web product (no app-store icon, no default push): of 100 first-time visitors expect about 20-25 back the next day at best, 7-10 in week one and 3-5 a month later if nothing pulls them back. A website is likely below the app median, because the app benchmarks already include a home-screen icon and push permission. This is an extrapolation from app data, not a measured web figure.
- For people who actually start a programme and have a reminder channel, trial data suggest a ceiling of roughly 40-50% still exercising on 3 or more days a week at 3 months and about 35-40% at 12 months, in a recruited, motivated 70+ sample. In an open setting without recruitment, expect less. "Doing the full prescribed dose" is rare (about 10%); "doing something most weeks" is the realistic success measure.
- Older users are not less loyal. Three independent sources (Pratap, Lark, FIDO) point to equal or somewhat higher persistence after the start. The weak spot for older users is the very first step (install, account, first session), not staying.
- A human referral is worth ten times the age effect (+40 vs +4 days in Pratap). Being sent by a trainer, physiotherapist, GP practice nurse or family member is probably the strongest single "retention feature" available.

### Gaps
- No public benchmark report (Adjust, AppsFlyer, Sensor Tower, RevenueCat, Business of Apps) was found that splits day-1/7/30 retention by age group. RevenueCat and Sensor Tower figures were not retrieved.
- No 3-month retention benchmark for health and fitness apps from an industry source was found; day 90 is rarely published.
- No retention benchmarks exist for websites (as opposed to apps) for this audience.
- The StandingTall full paper was not retrieved (site returned 403); trajectory percentages per group are missing.

---

## 2. Evidence on specific mechanisms in older adults

### Takeaway
The mechanisms with the best evidence in older adults are (a) tying a tiny exercise to an existing daily moment, (b) regular prompts through a channel people already use, (c) a real person or a group that expects you, and (d) short sessions. Classic "quantified self" techniques (goal setting, self-monitoring, performance feedback, comparison with others) work less well in people over 60 than in younger adults, and streaks cut both ways. No effect lasts once the prompts stop.

### Cited Findings

**Habit formation and routine anchoring**
- [MEDIUM, INT] Lally et al.: 96 volunteers (mean age 27) repeated one new behaviour daily, tied to a daily cue; time to maximum automaticity averaged 66 days, with a range of 18 to a predicted 254 days. Missing a single day did not harm habit formation; frequent misses did. No evidence that young and old form habits differently, but the sample was young — [UCL news](https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit), [Gardner, UCL blog](https://blogs.ucl.ac.uk/bsh/2012/06/29/busting-the-21-days-habit-formation-myth/)
- [STRONG, INT] Systematic review and meta-analysis of health habit formation: median 59-66 days and means of 106-154 days across four studies, individual range 4-335 days; morning practices and self-chosen habits were stronger; evidence base small — [Singh et al. 2024, Healthcare](https://pmc.ncbi.nlm.nih.gov/articles/PMC11641623/)
- [STRONG, INT, older adults] LiFE trial (Sydney, age 70+, prior fallers): balance and strength movements embedded in everyday activities, with daily situations as prompts; 31% fewer falls than control (IRR 0.69, 95% CI 0.48-0.99), while the structured exercise programme did not differ significantly from control (0.81, 0.56-1.17) — [Clemson et al. 2012, BMJ](https://pmc.ncbi.nlm.nih.gov/articles/PMC3413733)
- [MEDIUM, INT, qualitative, older adults] Among Safe Step users who kept exercising for a year, three stages were found: acting against threats to one's identity, coordinating strategies to establish a routine, and forming habits through cues and evaluation — [Eur Rev Aging Phys Act 2023](https://link.springer.com/10.1186/s11556-023-00322-7)
- [STRONG, INT, counter-evidence, adults of all ages] Field experiment with 2,508 gym members: paying people only for visits inside a self-chosen fixed two-hour daily window produced fewer visits than paying for visits at any time (flexible: +0.19 visits a week), and the fixed-window group dropped more after the incentive ended. The authors conclude that rigid time routines formed weaker habits — [Beshears et al. 2021, Management Science](https://pubsonline.informs.org/doi/fpi/10.1287/mnsc.2020.3706), [HBS summary](https://www.library.hbs.edu/working-knowledge/unexpected-exercise-advice-for-the-super-busy-ditch-the-rigid-routine)

**Reminders and prompts by channel**
- [STRONG, INT, all ages] Megastudy with 61,293 gym members and 54 four-week digital programmes: 45% of the programmes raised weekly visits significantly, by 9-27%; the best one concerned returning after a missed workout (+27%); telling people that exercise is becoming more popular gave +24% — [Milkman et al. 2021, Nature](https://www.hks.harvard.edu/publications/megastudies-improve-impact-applied-behavioural-science), [Penn Today](https://penntoday.upenn.edu/news/wharton-study-best-ways-boost-workout-habits)
- [STRONG, INT] Systematic review of prompts (email, SMS, phone) to bring people back to digital interventions, 14 studies, 8,774 participants: prompts raised engagement versus none (RR 1.27, 95% CI 1.01-1.60), judged tentative because of heterogeneity. One small study suggested prompts that announce new content, and prompts sent soon after the start, work best — [Alkhaldi et al. 2016, JMIR](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4723726/)
- [MEDIUM, INT, age 50+] Malaysian RCT: 24 weeks of SMS reminders improved exercise frequency; the effect was not maintained after the messages stopped — [JMIR 2016](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4722227/)
- [STRONG, INT] Meta-analysis of text-message interventions for physical activity: effect on measured activity d = 0.31, not statistically significant (95% CI -0.01 to 0.63, five studies) — [PMC6956854](https://pmc.ncbi.nlm.nih.gov/articles/PMC6956854)
- [STRONG, INT, midlife and older adults] Randomised equivalence trial: automated SMS advice produced 12-month walking gains comparable to advice by a human over the phone — [JAMA-network trial 2025](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12411977/)
- [STRONG, NL, age 50+] Active Plus (Dutch tailored advice for over-fifties, sent three times in four months): more people took part in the printed version (19%) than in the web version (12%), dropout was higher on the web, and after 12 months the printed version had stronger effects than the web version. Low intention to be active predicted dropout in both — [Peels et al. 2012, JMIR](https://www.jmir.org/2012/6/e179/), [Peels et al. 2013, IJBNPA](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3766084/)

**Self-monitoring, goals, streaks**
- [STRONG, INT, age 60+] Systematic review of 24 studies: interventions raised self-efficacy (d = 0.37) and activity (d = 0.14); but setting behavioural goals, prompting self-monitoring, planning for relapse, giving normative information and giving performance feedback were associated with lower self-efficacy and lower activity. Conclusion: self-regulation techniques that work for younger adults may not work for older adults — [French et al. 2014, Annals of Behavioral Medicine](https://openaccess.city.ac.uk/id/eprint/4248/)
- [MEDIUM, INT, not age-specific] Seven studies on streaks: an intact logged streak raises later engagement, a visibly broken streak lowers it, independent of real past behaviour; the damage is larger when people blame themselves and smaller when the streak can be "repaired". In one study 66% did another strength exercise with an intact streak versus 58% after a broken one. The researcher advises apps not to highlight broken streaks — [Silverman and Barasch, J Consumer Research 2023](https://udspace.udel.edu/items/42ce576b-8e1f-429a-8541-e29e48dbcfbb), [University of Delaware](https://udel.edu/udaily/2024/march/power-of-streaks-motivation-jackie-silverman), [Psychology Today](https://www.psychologytoday.com/us/blog/ulterior-motives/202306/how-broken-streaks-sap-motivation)

**Session length**
- [MEDIUM, INT, pilots] "Exercise snacking" in older adults: a 4-week pilot RCT of home resistance snacks once to three times a day was feasible when delivered remotely; a 12-week study of 5-minute twice-daily strength and tai-chi snacks in pre-frail adults was "feasible and well adhered to"; a memory-clinic study reported 85% of 56 possible sessions completed; a 2026 pilot used sessions of about 9 minutes. All are small pilots — [Fyfe et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC10403822), [Dundee study, J Frailty Aging 2024](https://link.springer.com/article/10.14283/jfa.2024.32), [28-day pilot](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12879047/)
- [STRONG, INT, contrast] Safe Step asked for 30 minutes three times a week; only about 9-13% reached that dose, median actually done was 30-45 minutes a week — [Pettersson et al. 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11997535/)

**Live group, peers, coach, family**
- [MEDIUM, INT, small, during COVID] A live 12-week Zoom programme three times a week with an instructor had fewer dropouts and larger health gains than a pre-recorded self-guided programme; a follow-up comparing mostly-live with mostly-recorded schedules found similar adherence (above 85%) but better physical results with more live sessions — [Aging Clin Exp Res 2022](https://doi.org/doi:10.1007/s40520-022-02329-z), [PMC9838396](https://pmc.ncbi.nlm.nih.gov/articles/PMC9838396)
- [MEDIUM, INT] In a 31-person RCT of an 8-week live online programme, participants attended 97% of classes — [PMC10735847](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10735847/)
- [STRONG, INT, all ages] Field experiment with 774 gym members: a reward paid only when you came with a friend led to about 35% more visits than the same reward paid individually; the less active partner gained most; yet more than 80% said they would rather not have to coordinate with a friend — [Gershon, Cryder and Milkman 2025, Management Science](https://pubsonline.informs.org/doi/fpi/10.1287/mnsc.2022.01401), [Berkeley Haas](https://newsroom.haas.berkeley.edu/research/friends-with-health-benefits-how-the-buddy-system-pays-off-when-pursuing-goals/)
- [MEDIUM, INT, age 50+] A review of digital activity interventions found that those with interpersonal elements (coaching, peer contact, group support) achieved stronger and longer engagement than self-directed digital ones; older age, lower education and less social support went with lower engagement. Source is a scoping review or preprint surfaced in search; exact attribution not verified — [Staying engaged, scoping review](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12604158/)
- [VL] When older Flemish people need digital help they mainly turn to family — [gray.be summary of imec.digimeter 2024](https://gray.be/news/oudere-volwassenen-en-digitale-trends-7-opvallende-inzichten-uit-de-imec-digimeter-2024)

### Inferences
- Anchor to an existing event ("after your morning coffee"), not to a clock time. Lally and LiFE support event-based cues; Beshears shows that rigid clock-time routines backfire. A fixed daily broadcast can still work because the broadcast itself is the cue, and because a catch-up option keeps it flexible.
- Plan for about two to three months before the behaviour runs on its own, and tell users that missing a day does not matter (Lally). This is also the honest counter to streak pressure.
- Because effects stop when prompts stop (Malaysian RCT), the reminder is not an onboarding feature; it is the product. The reminder channel must be permanent, cheap and tolerable for years.
- For 55+, show simple, forgiving progress ("3 times this week", a calendar with ticks) rather than goals, scores, rankings or a streak counter that can break. French 2014 and the streak studies both warn against performance pressure in this group. If a streak is used at all, count weeks rather than days and allow repair.
- Short wins: 5-10 minutes done daily beats 30 minutes prescribed three times a week that almost nobody completes.
- A buddy or family member works through accountability, but most people dislike having to coordinate. A light version (one named person who gets a weekly note, only if the user switches it on) captures part of the effect without the coordination cost. This is an inference; no trial of that exact design in older adults was found.
- Print still beats web for Dutch over-fifties on participation and 12-month effect (Active Plus). A printed week calendar or fridge poster next to the digital product is cheap and evidence-backed.

### Gaps
- No trial comparing email vs SMS vs WhatsApp vs web push head-to-head in older adults was found. Several WhatsApp-delivered exercise trials for 60+ are registered (including a Radio-Taiso-via-WhatsApp habit trial, NCT07497529) but had no published results at the time of search — [ClinicalTrials.gov](https://clinicaltrials.gov/study/NCT07497529)
- No controlled evidence on streaks specifically in older adults.
- No trial was found on family involvement (for example a child receiving a weekly signal) and exercise adherence of the parent.
- No controlled evidence on an AI coach checking in with older adults for exercise; the nearest evidence is automated SMS equal to human phone advice (2025 trial) and the vendor-authored Lark data.
- No trial directly comparing "follow along in real time with a presenter" with "watch separate clips" was found. The live-vs-recorded studies are the nearest proxy.
- The megastudy effects were measured during the four-week programmes. From background knowledge (not re-verified here) the effects largely faded afterwards; check the Nature paper before citing persistence.
- BCT taxonomy and COM-B were not searched as frameworks in their own right; the findings above map to them (prompts/cues, habit formation, social support, restructuring the environment under BCT; mainly "opportunity" and "automatic motivation" under COM-B) but that mapping is mine.

---

## 3. Format evidence: daily broadcast, YouTube follow-along, daily email, WhatsApp, audio

### Takeaway
The formats with the largest proven older audiences are the simplest ones: a fixed, short, daily, follow-along session with a familiar presenter, free, on a device people already use (TV, radio, YouTube on TV). Their loyalty is observed at population scale but has not been tested in trials against on-demand clip libraries.

### Cited Findings
- [NL] Nederland in Beweging (Omroep MAX, NPO 1): about 15 minutes per episode, every weekday morning; more than 3,100 episodes by its 20th anniversary in February 2020; presenter Olga Commandeur stopped after 23 years and about 4,500 broadcasts; current listing names Barbara de Loor and Duco Bauwens — [MAX Vandaag, 20 years](https://www.maxvandaag.nl/sessies/themas/media-cultuur/jubileum-20-jaar-nederland-in-beweging/), [MAX Vandaag archive](https://www.maxvandaag.nl/programmas/tv/nederland-in-beweging/archief/?p_page=13), [tvgids.nl](https://www.tvgids.nl/informatief/nederland-in-beweging-2026/lineair/214306882)
- [MEDIUM, NL, full text read] Stichting KijkOnderzoek figures reported on 2 April 2020: about 265,000 viewers each morning during the first lockdown, against 132,000 in the same period a year earlier — [Shownieuws](https://www.shownieuws.nl/entertainment/nieuws/artikelen/veel-meer-kijkers-nederland-in-beweging-door-coronacrisis)
- [WEAK-MEDIUM, NL, snippet only, column labels unclear] KijkOnderzoek daily listings for a 10:13 slot in March 2026 show about 98,000 average viewers with a 17.1% market share on 30 March and about 37,000 with 8.6% on 23 March — [Kijkonderzoek daily listing](https://kijkonderzoek.nl/component/kijkcijfers/file,dp-0-1-0-p)
- [MEDIUM, NL, old] A 2001 TNO evaluation of the programme reported that viewers rated it 7.4 on average — [TNO](https://publications.tno.nl/publication/34619275/RbcLqx/PG-2001-061.pdf)
- [INT, Japan] Radio Taiso: short calisthenics broadcast daily at 6.30 am on public radio and TV since 1928, free, recognised by nearly 97% of the population; a news report cites more than 20 million people taking part at least weekly (survey not named, unverified); a cohort of over 11,000 older people linked regular practice to 18% lower dementia risk; an RCT in frail older adults found gains in some physical tests and exercise self-efficacy but no difference in mental quality of life — [World Economic Forum](https://www.weforum.org/stories/2025/10/japan-exercise-health-community-resilience), [RCT, J Epidemiol 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11405370)
- [WEAK, INT, third-party trackers] Senior follow-along YouTube channels: Fabulous50s over 2 million subscribers (2.3M per one listing); Grow Young Fitness (chair and balance exercises) about 930K; SeniorShape Fitness about 523K; Yes2Next about 387K subscribers and 42.9M total views (January 2025) — [Fabulous50s press release](https://www.barchart.com/story/news/33697694/fabulous50s-founder-schellea-fowler-announces-doctor-and-physio-approved-workouts-for-women-over-50), [Feedspot](https://videos.feedspot.com/senior_youtube_channels/), [vidIQ](https://vidiq.com/youtube-stats/channel/UC6HvC1sJJKWL-zVJgBub7Vw)
- [MEDIUM, INT, US] Nielsen, February 2025: YouTube took 11.6% of all TV viewing; viewers 65+ watched 96% more YouTube on TV sets than a year earlier and made up 15.4% of YouTube's TV audience — [Tubefilter](https://www.tubefilter.com/2025/03/25/nielsen-the-gauge-tv-viewing-report-youtube/)
- [MEDIUM, NL] The TV set's share of total YouTube viewing time in the Netherlands rose from 28% to 35% between January 2024 and December 2025, with the strongest growth among men aged 55-64 (Digital i data, via press) — [Bright](https://www.bright.nl/nieuws/2096912/youtube-neemt-je-tv-over-en-verslaat-netflix-waar-het-telt.html)
- [MEDIUM, NL] Screenforce TV in de Mediamix 2025: smart TV is used most by 50-64-year-olds; NPO Start mainly serves viewers 65+ — [Screenforce summary](https://screenforce.nl/wp-content/uploads/2025/10/Screenforce-samenvatting-TIDM-2025-DEF-1.pdf)
- [STRONG, INT] Prompts that announce new content bring people back better than generic ones (one small study within the review) — [Alkhaldi et al. 2016](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4723726/)

### Inferences
- Simplest working format, in order of evidence and simplicity:
  1. **One "today's session" page**: a single 7-15 minute follow-along video with a familiar presenter and spoken instruction, changed daily (or a weekly rotation), playable without logging in, with yesterday's session one tap away. This copies the Nederland in Beweging and Radio Taiso pattern.
  2. **One daily or three-times-weekly message with exactly one link** to that page, through the channel the user picks (email first, WhatsApp where feasible). The message is the cue; "new session today" is the content that Alkhaldi suggests works best.
  3. **A printed week calendar or poster** to tick off and to act as a visible cue in the home.
  4. **Optional weekly live session** with a real trainer for those who want a group; it adds accountability and fits a referral model.
- The session should be designed to be watched on a TV (casting or YouTube on TV) as well as on a tablet: large figure, spoken cues, no need to touch the screen during the session. Older YouTube viewing is moving to the TV set fast.
- A daily slot in a broadcast holds roughly 100,000-265,000 Dutch viewers without any login, reminder or tracking. The habit is carried by the fixed time, the presenter and zero friction. An on-demand website has to recreate the cue by other means (the message).

### Gaps
- No official current average audience and no loyalty or repeat-viewing figure (how many viewers watch 4-5 days a week) for Nederland in Beweging was found; NPO stopped next-day publication of ratings in 2023 per a parliamentary answer ([officielebekendmakingen.nl](https://zoek.officielebekendmakingen.nl/ah-tk-20232024-80.pdf)). The 2026 KijkOnderzoek figures above need checking against the source; the 10:13 slot may be a repeat rather than the main broadcast.
- No reliable public data on which video lengths and titles perform best on senior workout channels; channel pages were not readable with the tools used. Subscriber counts come from trackers and differ per source.
- No evidence was found on daily-email-with-one-link products for older exercisers, on WhatsApp Channels or Communities for 55+, or on podcast or audio-guided exercise routines for older adults (apart from Radio Taiso).
- Joe Wicks' seniors workouts, Sworkit seniors and SilverSneakers GO: no usage or engagement figures found.

---

## 4. Products for older adults: what grew, what failed, and why

### Takeaway
Independent engagement data on commercial 55+ exercise products are almost absent; nearly everything is company-reported. The pattern across those that grew is a paying third party plus human or live elements (insurer-funded Bold, small live classes at Vivo, coach at Mighty Health), or a simple free follow-along library on YouTube. Fully self-serve apps show the same steep drop-off as elsewhere.

### Cited Findings
- [MEDIUM, INT] Bold (agebold), 12-week on-demand fall prevention programme with instructor-led classes, feasibility study: 65 enrolled (mean age 72.6); 83% took at least one class; 61.5% answered at least one follow-up at 3 or 6 months, 30.8% answered both, 38.5% were lost. Among responders, weekly activity minutes rose 182% (self-reported); fall-rate change among 6-month responders was not significant (IRR 0.72, 95% CI 0.42-1.23) — [JMIR Formative Research 2021](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8738986/)
- [WEAK, INT, company claims] Bold says members average more than 4 exercise or education "encounters" a week and 18 "healthy actions" a month; it sells to Medicare Advantage plans, noting that 95% of plans offer a fitness benefit while fewer than 1 in 10 adults over 65 are gym members — [agebold.com](https://agebold.com/health-plans), [Bold blog](https://www.agebold.com/blog/traditional-fitness-is-falling-short-for-medicare-advantage)
- [WEAK, INT, company claim] Vivo (live, small-group online strength classes for older adults) reports 98% monthly retention and credits the live format; a 22-person feasibility study found 95% satisfied and 86% intending to continue — [Built In](https://builtin.com/atlanta/vivo-raises-1m-seed-funding-hiring-112421), [PMC11690269](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11690269/)
- [WEAK-MEDIUM, INT, vendor-authored] Mighty Health (50+, coach, daily tasks, large fonts, high contrast, large tap targets): 65% of already-engaged users still active at 16-17 weeks; day-30 NPS 40 — [Geriatrics 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8162324)
- [NL] Ommetje (Hersenstichting walking app): Hersenstichting documents cite more than 1.5 million downloads (cumulative, date unclear) and 70,000 new downloads in the latest annual public report; the app works as a points competition and the user must start each walk manually — [Hersenstichting corporate flyer](https://www.hersenstichting.nl/app/uploads/2023/09/20221128_Hersenstichting_CorporateFlyer-web.pdf), [Publieksverslag](https://www.hersenstichting.nl/app/uploads/2026/06/2026_HS_Publieksverslag_07.pdf), [Androidworld](https://androidworld.nl/apps/app-van-de-week-gamify-wandelingen-met-ommetje/)
- [INT] Rosita Longevity (Spain, founded 2020): raised a pre-seed of about EUR 450k and later a EUR 2.4 million round, launched in the US in 2022, offered more than 10 daily live sessions and 600+ hours of content; a December 2023 article still describes it as active. No report of a shutdown was found — [TechCrunch 2022](https://techcrunch.com/2022/02/08/spains-rosita-longevity-an-app-that-helps-seniors-be-more-active-is-headed-to-florida), [The Objective, Dec 2023](https://theobjective.com/economia/2023-12-01/rosita-longevity-startup-achaques-edad/), [Product Hunt](https://www.producthunt.com/newsletter/9897-the-app-for-grandma)
- [WEAK, INT] GenWise, an Indian lifestyle app for senior citizens, wound down most operations and laid off most staff amid losses — [People Matters](https://www.peoplematters.in/amp/news/business/kunal-shah-backed-genwise-shuts-down-operations-amid-mounting-losses-47688)
- [STRONG, INT] Safe Step, a well-built free unsupervised app with reminders and a virtual physio: 13% never activated, 20% withdrew, about 10% reached the dose, no significant effect on fall rate (IRR 0.92, 95% CI 0.76-1.11) — [Pettersson et al. 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11997535/)

### Inferences
- The assignment's premise that Rosita Longevity failed could not be confirmed. Do not present it as a documented failure without a source. The best-documented "failure" of the self-serve model is Safe Step: good content and reminders, weak return.
- Products that report high retention all have someone expecting the user at a set time (Vivo live class, Bold instructor, Mighty Health coach). This matches the trial evidence in section 2.
- Ommetje shows that a free Dutch health app can reach very large download numbers through a trusted charity brand, a single simple action and social play; but downloads are not active use and no evaluation was found.

### Gaps
- No independent retention or active-user figures for Bold, SilverSneakers GO, Mighty Health, Vivo, Sworkit, Ommetje, Yes2Next, Grow Young Fitness, Fabulous50s or Joe Wicks' senior content.
- Current status of Rosita Longevity after 2023 is unknown.
- Founder interviews were not read in full; the Mighty Health founder podcast and the "Senior Fitness with Meredith" lessons-learned articles exist but were not analysed ([lifeaudio.com](https://www.lifeaudio.com/senior-fitness-with-meredith/what-weve-learned-from-reaching-100000-subscribers-on-youtube)).

---

## 5. Friction: login, passwords, home screen, text size, accessibility, autoplay

### Takeaway
Older users can use the web but are slower, make more errors and lose most at steps that rely on memory, which is exactly what a password login is. The evidence supports removing the login from the path to "today's session" and designing for large text, large targets and forgiving errors. Direct evidence on magic links, passkeys or "add to home screen" for older adults is missing.

### Cited Findings
- [MEDIUM, INT] Nielsen Norman Group testing (31 seniors, 29 sites, control group of 20 aged 21-55): users 65+ were 43% slower; sites remain substantially harder for seniors — [NN/g](https://www.nngroup.com/articles/usability-seniors-improvements/)
- [MEDIUM, INT, secondary summary of the same NN/g study] Task success 55.3% for seniors vs 74.5% for younger users; by ability, seniors vs younger: vision 82% vs 95%, dexterity 73% vs 95%, memory 49% vs 63% — [Econsultancy](https://econsultancy.com/six-design-tips-for-making-your-website-senior-friendly/)
- [MEDIUM, INT] NN/g flags small font sizes and small tap targets as a core problem and publishes 87 design guidelines (paid report); its 2018-19 round (18 older adults, 12 websites, 6 apps) notes rising digital literacy — [NN/g report page](https://www.nngroup.com/reports/senior-citizens-on-the-web/)
- [MEDIUM, INT] Health-app login study with younger and older adults: PIN, pattern and graphical password succeeded at least 98% of the time; fingerprint was slowest (27 s), had 1.46 errors per attempt and succeeded 85% of the time; older participants took 2-3 seconds longer without rating usability lower — [Grindrod et al. 2018, PLOS ONE](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5754080/)
- [MEDIUM, INT] Older people use more elaborate strategies to create and remember passwords than younger people; password-manager adoption is lowest among older adults — [Merdenyan and Petrie 2025](https://scitepress.org/PublishedPapers/2025/132998), [arXiv 2025, Irish older adults](https://arxiv.org/html/2502.11650v1)
- [WEAK, INT, industry survey] 56% of consumers gave up accessing a service in the past month because of a forgotten password (34% among over-55s); 42-48% abandoned a purchase for that reason — [FIDO Alliance 2024](https://fidoalliance.org/research-findings-consumer-trends-and-attitudes-towards-authentication-methods/), [FIDO 2025](https://fidoalliance.org/wp-content/uploads/2025/04/World-Password-Day-2025-Final.pdf)
- [STRONG, INT] In Safe Step, 13% of the 70+ exercise group never downloaded or activated the app; the authors point to low comfort with digital technology and say some older adults need more support to start — [Pettersson et al. 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11997535/)
- [STRONG, INT] StandingTall: long-term adherence was predicted mainly by executive function (Trail Making Test B) and balance ability, not by age or health status — [BGS poster](https://www.bgs.org.uk/sites/default/files/poster_59431_4108%20Delbaere.pdf)
- [VL] 62% of Flemish people aged 75+ feel that society forces digital technology on them; 67% of 65+ believe they can learn digital skills — [gray.be on imec.digimeter 2024](https://gray.be/news/oudere-volwassenen-en-digitale-trends-7-opvallende-inzichten-uit-de-imec-digimeter-2024)

### Inferences
- Memory is the weakest link for seniors (49% success on memory-dependent tasks). Every step that asks the user to remember something (password, where the video was, which exercise came next) costs return visits. Design rule: the link in the message opens today's session directly; identity comes from the link, not from a typed password.
- Executive function predicting adherence (StandingTall) means choice and navigation are themselves barriers. One session, one button, no menu decisions before the session starts.
- Autoplay of the next exercise with spoken instruction removes the need to touch the screen mid-session, which helps both dexterity limits and TV viewing. No direct study was found; this follows from the dexterity and memory findings and from the broadcast format.
- A one-time login per device that stays signed in for months, or a signed personal link, is the practical equivalent of "no login". Passwords should be a fallback, not the door.
- About one in eight motivated 70+ volunteers never gets through setup even in a trial. Offering a no-setup path (a plain link, a printed QR code, a family member who sets it up once) is likely worth more than any in-product feature.

### Gaps
- No study was found that measures abandonment or return rates for magic-link, passkey or one-tap login versus password in older adults.
- No evidence was found on "add to home screen" or installed web apps among older users.
- No controlled evidence on autoplay with voice instruction, captions for hearing loss or specific font sizes for exercise video products; NN/g's detailed guidelines are behind a paywall.

---

## 6. Channel usage facts for NL and Flanders 55+/65+

### Takeaway
In the Netherlands nearly all 55-75-year-olds are online daily and use messaging; the drop comes after 75. WhatsApp is the largest daily channel nationally. In Flanders, WhatsApp and Facebook are the two social channels older people use daily, and smartphone ownership among 75+ has passed the landline. Age-specific figures for YouTube, email and device used for video were not found.

### Cited Findings
- [STRONG, NL, CBS 2025, full text read] Daily internet use: 98.4% of 55-65, 94.3% of 65-75, 72.6% of 75+ (2012: 68.2%, 51.8%, 15.7%) — [CBS, ICT-gebruik personen](https://www.cbs.nl/nl-nl/longread/rapportages/2026/digitalisering-en-kenniseconomie-2025/4-ict-gebruik-personen)
- [STRONG, NL, CBS 2025] Sending text messages (chat apps): 96.5% of 55-65, 93.1% of 65-75, 70.2% of 75+. Internet calling: 82.7%, 72.6%, 52.3% — [CBS](https://www.cbs.nl/nl-nl/longread/rapportages/2026/digitalisering-en-kenniseconomie-2025/4-ict-gebruik-personen)
- [STRONG, NL, CBS 2025] Use of social networks: 74.3% of 55-65, 59.0% of 65-75, 31.1% of 75+. All ages 12+: 95.5% use a smartphone and 94.1% use email (no age split on the page) — [CBS](https://www.cbs.nl/nl-nl/longread/rapportages/2026/digitalisering-en-kenniseconomie-2025/4-ict-gebruik-personen)
- [MEDIUM, NL, Newcom 2026, n = 6,685, January 2026] 14.6 million Dutch people aged 15+ use social media, on average 4.5 platforms and about 2 hours a day; WhatsApp is the largest daily channel with 12.1 million daily users — [Newcom](https://www.newcom.nl/nationale-sociale-media-onderzoek-2026/)
- [WEAK, NL, secondary] Newcom 2025: people 65+ spend 86 minutes a day on social media, 3 minutes more than a year earlier — [Mondo Marketing](https://www.mondomarketing.nl/het-nationale-social-media-onderzoek-2025/)
- [MEDIUM, VL, imec.digimeter 2025, n = 3,001] 67% of Flemish people use WhatsApp daily; smartphone use 95% overall — [V-ICT-OR](https://v-ict-or.be/nieuws/2026/03/10/digitale-trends-in-vlaanderen-wat-zijn-de-resultaten-en-opvallendste-veranderingen-volgens-de-imec-digimeter-2025), [Radiovisie](https://radiovisie.eu/imec-digimeter-2025-radio-houdt-stand-maar-vergrijzing-zet-door/)
- [MEDIUM, VL, imec.digimeter 2024 via secondary source] 65+: about half use social media daily, mainly WhatsApp (49%) and Facebook (40%); 83% of 65+ own a smartphone; among 75+, 74% own a smartphone (72% a landline) and 73% watch live TV daily; 65+ follow news on smartphone (48%), computer (39%) and tablet (25%) — [gray.be](https://gray.be/news/oudere-volwassenen-en-digitale-trends-7-opvallende-inzichten-uit-de-imec-digimeter-2024), [Vlaamse Ouderenraad](https://www.vlaamse-ouderenraad.be/onderzoek/cultuur-en-levenslang-leren/nieuwe-digimeter-waarschuwt-voor-toenemende-digitale-kloof)
- [MEDIUM, VL] Daily radio listening: 74% of 55-64 and 79% of 65-74 — [Radiovisie on imec.digimeter 2025](https://radiovisie.eu/imec-digimeter-2025-radio-houdt-stand-maar-vergrijzing-zet-door/)
- [MEDIUM, NL] Smart TV is used most by 50-64-year-olds; TV's share of YouTube viewing time in NL rose to 35% by December 2025 — [Screenforce](https://screenforce.nl/wp-content/uploads/2025/10/Screenforce-samenvatting-TIDM-2025-DEF-1.pdf), [Bright](https://www.bright.nl/nieuws/2096912/youtube-neemt-je-tv-over-en-verslaat-netflix-waar-het-telt.html)

### Inferences
- For 55-75 in the Netherlands, a chat-app message reaches more than nine in ten; email reach is probably similar but was not found by age. Above 75 roughly three in ten are not reachable by chat app, so print, TV and a family member remain necessary for that group.
- Flemish 65+ daily WhatsApp use (about half) is lower than Dutch messaging use for the same ages, so email and Facebook matter relatively more in Flanders. The two statistics are defined differently (daily use vs any use), so the comparison is indicative only.
- Linear TV and radio are still daily habits for 65+ in both regions, which fits a fixed daily session format and viewing on the TV set.

### Gaps
- Newcom platform-by-age tables (65-79, 80+) for WhatsApp, Facebook and YouTube could not be read: the free 2025 report PDF did not yield text and the 2026 page has no age split. The detailed report is paid.
- No NL or VL figure by age for email use, for YouTube use, or for the device used for online video (smartphone vs tablet vs smart TV, casting). CBS gives no age split for smartphone or email on the page read.
- imec.digimeter 2025 age-specific tables were not retrieved; the 65+ figures above are from the 2024 edition through a secondary source.

---

## 7. Early signals that predict long-term adherence (first two weeks)

### Takeaway
There is no validated first-week metric for older adults' home exercise. What exists says: about half of all dropout in digital interventions is a "first week only" pattern, the steepest loss in a 52-week older-adult programme falls in weeks 1-15, and early usage frequency is the most consistently useful predictor across digital health. Baseline traits predict poorly.

### Cited Findings
- [STRONG, INT] Across four digital interventions, a cluster of users who logged in during the first week and then barely returned covered about half of all participants and was highly predictive of outcomes — [JMIR 2023](https://jmir.org/2023/1/e43629/PDF)
- [STRONG, INT, older adults] StandingTall: steepest decline in the first 10-15 weeks, described as the critical window for support; baseline predictors (executive function, balance) classified people poorly, which the authors read as long-term adherence being multifactorial — [BGS abstract](https://www.bgs.org.uk/trajectories-and-predictors-of-adherence-to-the-standingtall-digital-exercise-program), [poster](https://www.bgs.org.uk/sites/default/files/poster_59431_4108%20Delbaere.pdf)
- [MEDIUM, INT, age 65+, vendor-authored] In fully digital prevention programmes, early engagement predicted later clinical outcomes; the authors cite earlier weight-loss work showing early engagers keep doing better long term — [Frontiers in Digital Health 2022](https://dx.doi.org/10.3389/fdgth.2022.886783)
- [MEDIUM, INT] Wearable study: compliance in the first month correlated with later dropout and long-term compliance — [arXiv 2018](https://arxiv.org/pdf/1804.04256)
- [MEDIUM, INT] Web-based activity studies commonly define non-usage attrition as a lapse of two weeks without use — [PMC6498305](https://pmc.ncbi.nlm.nih.gov/articles/PMC6498305)
- [STRONG, INT] Low intention to be active at the start predicted dropout in both print and web versions of the Dutch Active Plus programme for over-fifties — [Peels et al. 2012](https://www.jmir.org/2012/6/e179/)
- [STRONG, INT] A 2026 study of 389,481 fitness-app users examined early training behaviour (frequency, duration, exercise mix) against time to dropout, defining adherence as at least one workout a week with up to six missed weeks allowed. Findings were not retrieved — [Frontiers in Sports and Active Living 2026](https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2026.1855668/full)
- [STRONG, INT] Prompts sent soon after a user starts were more effective than later ones (one small study in the review) — [Alkhaldi et al. 2016](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4723726/)

### Inferences
- Practical leading indicators to track (my proposal, to be validated on own data): (1) a second session within 7 days of the first; (2) number of distinct days with a completed session in the first 14 days (a threshold of 3 or more is a reasonable starting hypothesis); (3) whether the user switched on a reminder channel in the first session; (4) days since last session, with 14 days as the conventional "lapsed" line.
- "At least one session a week, with missed weeks forgiven" is a defensible definition of an active member; it matches the 2026 large-cohort definition and the reality that the full dose is rare.
- Since baseline traits predict badly, do not segment on age or health at intake; watch behaviour in weeks 1-2 and act on the first missed week. The megastudy's best performer was aimed at exactly that moment (returning after a miss).
- Intention at sign-up matters: one question at the start ("when will you do your first session?") both measures intention and creates a plan.

### Gaps
- No study was found that tests a first-week or first-two-week session count against 3- or 12-month adherence in older adults doing home exercise.
- The findings of the 389,481-user cohort were not read; it may contain the best available threshold.
- Industry rules of thumb ("X sessions in week one") were not found in a citable source.

---

## 8. Ethical and legal limits: nudging older adults without pressure

### Takeaway
Dutch and EU consumer law allow persuasion but not deception or pressure that distorts a free choice; the ACM's guideline explicitly covers techniques for stimulating more and more active use. A new EU Digital Fairness Act proposal (November 2026) would add a blacklist of dark patterns and rules on addictive design. The behavioural evidence points the same way as the law: for older adults, pressure-type mechanics work worse anyway.

### Cited Findings
- [NL, regulator] The ACM's "Leidraad Bescherming online consument" (in force since 2020, updated; PDF version 2024) sets the norm for online deception, on the question of where persuasion turns into deception. The update added rules on advertising, influencers and on stimulating more and more active use of online services — [ACM press release](https://www.acm.nl/nl/publicaties/acm-geeft-update-spelregels-tegen-online-misleiding), [ACM guideline PDF 2024](https://www.acm.nl/system/files/documents/leidraad-bescherming-online-consument-2024.pdf), [ACM topic page](https://www.acm.nl/nl/meer-en-actiever-gebruik-stimuleren)
- [NL, regulator, snippet level] The guideline says strict rules apply to dark patterns (hidden ways of misleading), that misleading design pushing consumers into choices against their interest is not allowed, and gives as an example that cancelling should be as easy as signing up. Related ACM enforcement topics include countdown timers, fake discounts, hidden subscriptions and practices aimed at children in games — [ACM guideline, English](https://www.acm.nl/en/guidelines-protection-online-consumer)
- [EU, secondary legal commentary] Dark patterns are partially addressed by Article 25 of the Digital Services Act, with gaps for services that are not online platforms — [Goodwin](https://www.goodwinlaw.com/en/insights/publications/2025/11/alerts-practices-antc-from-dark-patterns-to-fair-play)
- [EU, secondary commentary, proposal stage] The Commission published a Digital Fairness Act proposal on 11 November 2026 covering dark patterns, addictive design and personalisation that exploits vulnerabilities; it would replace the Unfair Commercial Practices Directive with a regulation, ban interfaces that distort consumer behaviour, blacklist ten dark patterns as unfair in all circumstances, and set requirements for features that may encourage excessive use or spending — [European Parliament Legislative Train](https://www.europarl.europa.eu/legislative-train/package-consumer-package/file-digital-fairness-act), [Osborne Clarke](https://www.osborneclarke.com/insights/proposed-eu-digital-fairness-act-targets-addictive-design-dark-patterns-and-unfair)
- [EU, advocacy view] EDRi criticises the proposal for relying on opt-outs for addictive features and for narrowing protection for vulnerable consumers — [EDRi](https://edri.org/our-work/the-eu-promises-digital-fairness-but-still-wants-users-to-do-the-work/)
- [STRONG, INT, age 60+] Normative comparison, performance feedback, goal setting and self-monitoring were associated with lower self-efficacy and activity in older adults — [French et al. 2014](https://openaccess.city.ac.uk/id/eprint/4248/)
- [MEDIUM, INT] A displayed broken streak lowers motivation, especially when people blame themselves — [Silverman and Barasch 2023](https://udspace.udel.edu/items/42ce576b-8e1f-429a-8541-e29e48dbcfbb)
- [VL] 62% of Flemish 75+ feel digital technology is forced on them — [gray.be on imec.digimeter 2024](https://gray.be/news/oudere-volwassenen-en-digitale-trends-7-opvallende-inzichten-uit-de-imec-digimeter-2024)

### Inferences
- A workable line between a fair nudge and a dark pattern for this product: a nudge is fair when the user chose it, can see what it is, can stop it in one step, and it serves the user's own stated goal. It becomes manipulative when it uses guilt, fear, false urgency or loss ("you will lose your streak", "your coach is disappointed"), hides the off switch, makes stopping harder than starting, or exploits a known vulnerability such as loneliness or worry about falling.
- Concrete rules that follow: reminders only after opt-in and with a visible "stop" in every message; frequency chosen by the user; no countdowns, no fake scarcity; no guilt wording after a missed day ("welcome back" rather than "you missed 3 days"); no medical fear appeals; a signal to family only when the older person switches it on, and with the content shown to them first.
- A free service is not outside consumer law by default; the unfair commercial practices rules look at commercial practices aimed at consumers, and a platform earning from partners and sponsors is commercial. This is my reading from background knowledge, not from a fetched source; have the lawyer confirm.
- From background knowledge (not fetched): the Unfair Commercial Practices Directive protects groups that are particularly vulnerable because of age or credulity by judging a practice from the viewpoint of the average member of that group, and DSA Article 25 forbids platform interfaces that deceive, manipulate or materially impair free and informed decisions. Both should be checked against the legal texts before use.
- Ethics and effectiveness align here: the pressure mechanics that regulators target (streak loss, social ranking, urgency) are the same ones that the evidence says work poorly or backfire in older adults.

### Gaps
- The ACM guideline's chapter on stimulating more active use was not read in full (the landing page has only a summary); its specific statements on notifications, streaks, autoplay and vulnerable consumers still need to be read in the 2024 PDF.
- The Digital Fairness Act text (reported as COM(2026) 1100) and DSA Article 25 were not read directly; the proposal is not law and may change.
- No source was found that treats older adults specifically as a vulnerable group in Dutch enforcement practice on engagement design.
- No Belgian (FOD Economie) guidance on dark patterns was searched.
