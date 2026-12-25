/**
 * Search titles and descriptions for existing posts whose CMS values are too long or too short.
 * Used only while the CMS value does not fit; see `resolveSeo` in pageMeta.ts.
 * Titles are written without the brand, which is added once by `brandTitle`.
 */
export type SeoCopy = { title?: string; description?: string };

export const BLOG_SEO: Record<string, SeoCopy> = {
  'australian-student-visa-requirements-2025': { title: 'Australian Student Visa Requirements' },
  'partner-visa-application-timeline-process': { title: 'Partner Visa Timeline and Process' },
  'points-for-pr-in-australia-how-to-increase-your-immigration-score': {
    title: 'Points Required for PR in Australia',
    description:
      'Check your PR eligibility with the latest Australia points calculator and see how many points you need for Australian PR. Bansal Immigration can help.',
  },
  'refugees-moved-to-australia-under-medevac-laws-held-in-melbourne': {
    title: 'Medevac Refugees Held in Melbourne',
    description:
      "Refugees moved from Manus Island to Australia for medical treatment under the former medevac laws have been held in a hotel in Melbourne's inner north.",
  },
  'level-2-visa-support-permit-enrollments-reach-record-levels': {
    title: 'Level 2 Visa Support Permit Enrolments',
    description:
      'Level 2 visa support permit enrolments have reached record levels. EU residents arriving after the Brexit transition come under the new framework.',
  },
  'moving-to-norway-what-you-need-to-do-before-relocating': {
    title: 'Moving to Norway: What to Do First',
    description:
      'Planning a move to Norway? Read what you need to do before relocating, starting with how to arrange lawful residency in the country.',
  },
  'new-visa-rules-urge-explorers-to-help-in-australias-bushfire-recuperation': {
    title: 'Visa Rules and Bushfire Recovery Work',
    description:
      'Britons applying for a longer working holiday visa in Australia can choose to help with bushfire recovery work as part of their application.',
  },
  'south-australia-plans-to-attract-talented-professionals-for-migration': {
    title: 'South Australia Skilled Migration Plans',
    description:
      'South Australia plans to attract talented professionals. Read why the relocation of skilled workers can have a crucial impact on the state.',
  },
  'the-uk-plans-a-stricter-immigration-framework-than-australia': {
    title: 'UK Immigration Plans vs Australia',
    description:
      'The UK plans a stricter immigration framework than Australia. Read how the proposed UK immigration rules compare with the Australian system.',
  },
  'subclass-870-sponsored-parent-temporary-visa-regulations-process': {
    title: 'Subclass 870 Parent Visa Regulations',
    description:
      'Regulations for the Subclass 870 Sponsored Parent (Temporary) visa have been released. Read the criteria to be a parent sponsor and the process.',
  },
  'what-is-the-processing-stay-time-period-of-temporary-work-short-specialist-400-visa': {
    title: 'Subclass 400 Visa Processing and Stay',
  },
  'who-is-considered-an-immediate-family-member-of-an-australian-citizen-or-permanent-resident': {
    title: 'Who Is an Immediate Family Member?',
    description:
      'Find out who counts as an immediate family member of an Australian citizen or permanent resident, and the travel rules that applied to them.',
  },
  'how-to-apply-student-visa-in-australia': {
    title: 'How to Apply for a Student Visa',
    description:
      'Step-by-step guide to applying for a student visa in Australia, prepared by Bansal Immigration for international students planning to study here.',
  },
  'new-south-wales-190-visa-invitation-round-2023-skilled-professionals-invited-for-permanent-residency': {
    title: 'NSW 190 Invitation 2023 Australia',
    description:
      'NSW released its latest 190 visa invitation round results. Engineers, ICT project managers, auditors and nurses were among those invited to apply.',
  },
  'an-overview-of-student-courses-in-australia': {
    title: 'Student Courses in Australia: Overview',
    description:
      'An overview of student courses and institutions in Australia for international students who want to further their studies and career goals.',
  },
  'a-guide-to-changing-course-in-australia-by-bansal-immigration-consultants': {
    title: 'How to Change Course in Australia',
    description:
      'Changing course in Australia can be difficult. This step-by-step guide explains the process and helps you make the right decision for your future.',
  },
  'latest-update-on-nsw-491-visa-australia': {
    title: 'NSW 491 Visa Update: RDA Hunter',
    description:
      'RDA Hunter has reached its allocation and is not receiving new 491 visa applications. Ask Bansal Immigration about other NSW regional options.',
  },
  'important-immigration-updates-from-the-new-australian-budget': {
    title: 'Australian Budget Immigration Updates',
    description:
      'Budget changes for 2023-24: 190,000 migration places with a focus on the Skill stream, higher visa charges and a 48-hour fortnightly student work cap.',
  },
  'news-update-stay-informed-navigating-the-updated-requirements-for-the-temporary-graduate-visa-subclass-485': {
    description:
      'Read the updated requirements for the Temporary Graduate Visa (Subclass 485), including the need for a relevant qualification and a skills assessment.',
  },
  'international-students-in-australia-new-work-restrictions-post-study-opportunities-unveiled': {
    title: 'Post-Study Work Rights: Latest Update',
    description:
      'Latest updates for international students in Australia: new work restrictions and post-study opportunities that offer career prospects and exposure.',
  },
  'a-comprehensive-guide-to-migrating-from-canada-uk-or-europe-to-australia': {
    title: 'Migrate from Canada, UK or Europe',
    description:
      'Thinking about moving to Australia from Canada, the UK or Europe? This guide covers what to plan and consider before you make the move.',
  },
  'new-financial-requirements-for-international-students-in-australia': {
    title: 'International Student Funds Rules 2023',
    description:
      'From 1 October 2023 the financial requirements for international students in Australia changed. Read what the new rules mean for your student visa.',
  },
  'australia-discontinues-pandemic-visa-impact-on-international-scholars-and-temporary-residents': {
    title: 'Pandemic Visa (408) Discontinued',
    description:
      'Australia discontinues the Pandemic Event visa (Subclass 408) from February 2024. Read how this affects international students and temporary workers.',
  },
  'great-news-for-482-visa-holders-simplified-pathways-to-permanent-residency-in-australia': {
    title: '482 Visa Holders: Simpler PR Pathways',
    description:
      'Pathways to permanent residency are simpler for 482 visa holders. Read what has changed and how Bansal Immigration can help with your application.',
  },
  'unlocking-pathways-to-australian-permanent-residency-482-visa-holders-are-now-eligible-for-186-visa-across-all-anzsco-listed-occupations': {
    title: '482 to 186 Visa: TRT Stream Changes',
    description:
      'Amendments to the Temporary Residence Transition stream of the 186 visa from 25 November 2023 open it to 482 holders in all ANZSCO occupations.',
  },
  'what-is-noicc-notice-of-intention-to-consider-cancellation': {
    title: 'What Is NOICC? Visa Cancellation Notice',
    description:
      'A NOICC is a formal letter from the Department of Home Affairs saying it is considering cancelling your visa. Read why it is sent and what it means.',
  },
  'indian-international-students-are-exempt-from-changes-to-the-length-of-post-study-work-visa-subclass-485-after-studying-in-australia': {
    title: '485 Visa: Indian Students Exempt',
    description:
      'Indian international students are exempt from changes to the length of the Post Study Work visa (Subclass 485) after studying in Australia.',
  },
  'navigating-the-genuine-temporary-entrant-requirement-a-comprehensive-guide-for-australian-student-visa-applicants': {
    title: 'Genuine Temporary Entrant Requirement',
    description:
      'Understand the Genuine Temporary Entrant (GTE) requirement for the student visa (subclass 500) and what it asks of people applying to study here.',
  },
  'everything-you-should-understand-about-the-temporary-graduate-visa-in-australia': {
    title: 'Temporary Graduate Visa 485 Explained',
  },
  'new-english-language-requirements-for-485-and-student-visa-from-march-23-2024': {
    title: '485 and Student Visa English Rules 2024',
    description:
      'English language requirements for Student and Temporary Graduate visas changed on 23 March 2024. See the higher minimum scores and validity periods.',
  },
  'temporary-skill-shortage-visa-subclass-482-comprehensive-guide-about-482-visa': {
    title: 'Subclass 482 Visa: Comprehensive Guide',
    description:
      'Updates on the Temporary Skill Shortage visa (Subclass 482) for 2024, with requirements and key details for employers and skilled workers.',
  },
  'ircc-update-canada-stops-spousal-work-permit-for-student-visas-with-exceptions-but-not-if-you-pursue-these-courses': {
    title: 'Canada Spousal Work Permit Changes',
    description:
      'Canada has closed spousal work permit options for student visas, except for select courses. Discover which programs remain unaffected by the change.',
  },
  'understanding-condition-8503-navigating-visa-restrictions-in-australia': {
    title: 'Visa Condition 8503 Explained',
  },
  'unlock-your-career-potential-with-australias-training-visa': {
    title: 'Training Visa 407 for Your Career',
    description:
      'Learn about the Training Visa (Subclass 407): eligibility criteria, the application process and opportunities to build your skills in Australia.',
  },
  'highlights-from-the-australian-federal-budget-2024-25-regarding-immigration': {
    title: 'Federal Budget 2024-25: Immigration',
    description:
      'Read the immigration changes in the Australian Federal Budget 2024-25, including the new Migration Program, visa updates and strategic plans.',
  },
  'vetassess-update-reopening-applications-for-chef-and-fitter-positions': {
    title: 'VETASSESS Reopens for Chef and Fitter',
    description:
      'VETASSESS is accepting applications again for Chef and Fitter (General) from 12 June 2024, with skills assessment under the OSAP and TSS programs.',
  },
  'australia-implements-new-visa-policy-to-end-visa-hopping-effective-july-1-2024': {
    title: 'Visa Hopping Ends from 1 July 2024',
    description:
      "Australia's migration strategy changes from July 2024: new rules for tourist visas, including no onshore applications and stricter visa conditions.",
  },
  'what-are-the-changes-in-australia-immigration-2024-25': {
    title: 'Australia Immigration Changes 2024-25',
    description:
      "Australia's immigration policies are changing for 2024-25. Read the updates for skilled workers, including visa subclass 189 and subclass 190.",
  },
  'how-to-apply-for-queensland-state-nominated-skilled-migration-visa-2024-25-a-complete-guide-for-skilled-workers': {
    title: 'Queensland Skilled Visa 2024-25 Guide',
    description:
      'Migration Queensland has opened its 2024-25 State Nominated Migration Program. Read how skilled workers can apply for Queensland nomination.',
  },
  'what-is-a-462-working-and-holiday-visa-complete-guide': {
    title: 'Work and Holiday Visa 462 Guide',
    description:
      'The Work and Holiday visa (Subclass 462) lets young adults from eligible countries visit Australia for up to 12 months, and work and study.',
  },
  'complete-guide-to-skills-in-demand-visa-in-australia': {
    title: 'Skills in Demand Visa: Complete Guide',
    description:
      'Learn about the Skills in Demand Visa in Australia, including the eligibility criteria, its benefits and how to apply. Start your journey today.',
  },
  'mates-scheme-a-new-opportunity-for-indian-professionals-to-work-in-australia': {
    title: 'MATES Scheme for Indian Professionals',
    description:
      'The MATES scheme lets Indian professionals work in Australia. Learn about eligibility, benefits and opportunities for skilled workers.',
  },
  'coe-now-mandatory-for-onshore-student-visa-applications-from-2025': {
    title: 'CoE Required for Onshore Students 2025',
    description:
      'A Confirmation of Enrolment (CoE) is now mandatory for onshore student visa applications in Australia. Learn why it changed and how it affects you.',
  },
  'how-to-choose-the-right-occupation-for-a-482-visa-in-australia': {
    title: 'Choose an Occupation for a 482 Visa',
    description:
      'Learn how to choose the right occupation for your 482 visa. This step-by-step guide helps you match your job with ANZSCO codes and visa requirements.',
  },
  'australian-student-visa-extension-check-your-expiry-before-march-15-and-apply-on-time-with-bansal-immigration': {
    title: 'Extend Your Student Visa on Time',
  },
  'guide-on-how-to-get-australian-pr-from-your-home-country': {
    title: 'Australian PR from Your Home Country',
    description:
      'Learn how to apply for Australian PR from your home country, including eligibility, visa options and the permanent residency application process.',
  },
  'can-taxi-drivers-get-permanent-residency-in-australia-under-dama': {
    title: 'Can Taxi Drivers Get PR Under DAMA?',
    description:
      'Can taxi drivers get permanent residency in Australia under DAMA? Learn about the requirements, the visa pathways and the PR possibilities.',
  },
  'is-australias-future-growth-at-risk-from-peter-duttons-migration-cut-plan': {
    title: 'Peter Dutton Migration Cut Plan',
  },
  'how-to-apply-for-second-working-holiday-visa-subclass-417-australia-2025-step-by-step-guide': {
    title: 'Second Working Holiday Visa 417 Guide',
    description:
      'Step-by-step 2025 guide to the Second Working Holiday Visa (Subclass 417) in Australia, with eligibility, documents and application tips.',
  },
  'new-immigration-rules-in-australia-after-labors-2025-election-win-by-bansal-immigration': {
    title: 'Immigration Rules After Labor 2025 Win',
    description:
      "Explore what changed in Australia's immigration laws after Labor's 2025 win, why the rules changed and how they affect your visa options.",
  },
  'how-australian-immigration-is-changing-from-july-2025': {
    title: 'Immigration Changes from July 2025',
    description:
      'Australian immigration is changing from July 2025. Read what couples, skilled workers and international students need to know about the changes.',
  },
  'may-be-work-hours-increased-for-students-in-australia-from-july-2026': {
    title: 'Student Work Hours from July 2026',
  },
  'how-the-new-pte-2025-format-affects-your-overall-score': { title: 'PTE 2025 Format Changes and Scoring' },
  'migration-program-planning-levels-australia-2024-25-2025-26': {
    title: 'Migration Planning Levels 2024 to 2026',
  },
  'australia-subclass-189-invitation-round-august-2025': { title: '189 Invitation Round August 2025' },
  'assessment-fee-changes-professional-general-occupation-2025': {
    title: 'VETASSESS Assessment Fee Changes 2025',
  },
  'major-changes-australian-immigration': { title: 'Major Immigration Changes July 2025' },
  'latest-australian-immigration-updates-july-2025': { title: 'Immigration Updates July 2025' },
  'new-skilled-migration-points-test': { title: 'New Skilled Migration Points Test' },
  'skillselect-moves-to-immiaccount': { title: 'SkillSelect Moves to ImmiAccount' },
};

export const STORY_SEO: Record<string, SeoCopy> = {
  'success-story-avtar-singh': {
    title: 'Avtar Singh: Student Visa Reinstated',
    description:
      "Avtar Singh's student visa was cancelled after a gap in enrolment. Read how Bansal Immigration helped him reinstate his visa and continue studying.",
  },
  'sc482-visa-granted-in-just-1-month-from-visitor-to-restaurant-job-to-pr-pathway': {
    title: '482 Visa Granted in Just 1 Month',
  },
  'from-student-to-pr-sharanjeet-kaurs-inspiring-australia-journey-subclass-491-success-story': {
    title: 'Sharanjeet Kaur: 491 Visa Invitation',
    description:
      "Sharanjeet Kaur came to Australia in 2019 for a Master's in Accounting. Read how she received her Subclass 491 visa invitation with our guidance.",
  },
  'from-pr-struggles-to-citizenship-success-sitishjis-inspiring-journey-with-bansal-immigration': {
    title: 'From PR Struggles to Citizenship',
    description:
      'Sitishji was worried about his PR in 2021. Read how he became an Australian citizen and achieved PR for his daughter with Bansal Immigration.',
  },
  'subclass-887-pr-granted-in-just-3-months-real-client-success-with-bansal-immigration': {
    title: 'Subclass 887 PR Granted in 3 Months',
    description:
      'Amandeep felt misled about his eligibility before he came to us. Read how his Subclass 887 Skilled Regional visa was granted in just 3 months.',
  },
  'visa-refusal-overturned-dependent-visa-approved-after-error-fixed': {
    title: 'Dependent Visa Refusal Overturned',
    description:
      "Gurjinder Singh's wife and daughter were refused dependent visas because of a Department error. Read how the refusal was reconsidered and approved.",
  },
  'student-visa-granted-in-1-month': {
    title: 'Student Visa Granted in 1 Month',
    description:
      'Karamjeet Kaur and her husband received their student visas within one month. Read how Bansal Immigration guided their move to study in Australia.',
  },
  '482-to-186-visa-granted-indian-restaurant-owner-gets-pr-in-australia-after-11-years': {
    title: '482 to 186 Visa: PR After 11 Years',
    description:
      'After more than 10 years in Australian hospitality, this client moved from a 482 visa to a 186 permanent visa. Read how the pathway worked.',
  },
  'another-success-story-kulwinder-singhs-sc491-visa-approved': {
    title: 'Kulwinder Singh: 491 Visa Approved',
  },
};
