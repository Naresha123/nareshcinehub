-- Fix Duplicate Movies in Database
-- Run this script to remove duplicate movie entries

USE movie_booking_db;

-- Method 1: Delete duplicates, keeping only the first occurrence (lowest ID)
DELETE m1 FROM movies m1
INNER JOIN movies m2 
WHERE m1.id > m2.id 
AND m1.title = m2.title;

-- Method 2: If you want to see duplicates first before deleting, run this:
-- SELECT title, COUNT(*) as count 
-- FROM movies 
-- GROUP BY title 
-- HAVING COUNT(*) > 1;

-- After running the delete, verify:
SELECT * FROM movies ORDER BY id;

