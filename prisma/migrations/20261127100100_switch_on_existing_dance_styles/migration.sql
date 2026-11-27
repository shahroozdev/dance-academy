-- Switches on the two Studio Admin programs the website already shows (Bharatanatyam, Bollywood),
-- with the website's current wording. Their photo stays the current Training photo (Website
-- Settings) until one is chosen in Dance Styles. Only fills a program not yet described, so
-- running it again changes nothing.
UPDATE "DanceProgram"
SET "websiteVisible" = true,
    "websiteSortOrder" = 0,
    "websiteSummary" = 'A strong foundation in technique, rhythm, coordination, expression, and storytelling, built through structured training in the classical art form.',
    "websiteDescription" = 'Our Bharatanatyam training focuses on building a strong foundation in technique, rhythm, coordination, expression, and storytelling. Students progress through structured training while developing an understanding and appreciation of the classical art form.'
WHERE "name" = 'Bharatanatyam' AND "websiteSummary" IS NULL AND "websiteDescription" IS NULL;

UPDATE "DanceProgram"
SET "websiteVisible" = true,
    "websiteSortOrder" = 1,
    "websiteSummary" = 'The energy of Indian cinema with contemporary, folk, and fusion styles, focused on musicality, performance quality, and confidence.',
    "websiteDescription" = 'Our Bollywood and Cinematic Dance program combines the energy of Indian cinema with elements of contemporary, folk, fusion, and popular dance styles. Classes focus on rhythm, coordination, musicality, expressions, performance quality, and confidence.'
WHERE "name" = 'Bollywood' AND "websiteSummary" IS NULL AND "websiteDescription" IS NULL;

-- Every other program keeps its website switch off and is listed after these two.
UPDATE "DanceProgram"
SET "websiteSortOrder" = 2
WHERE "name" NOT IN ('Bharatanatyam', 'Bollywood') AND "websiteSortOrder" = 0;
