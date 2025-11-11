-- Update existing bookings table to add seats column
-- Run this if you already have the bookings table created

ALTER TABLE bookings 
ADD COLUMN IF NOT EXISTS seats TEXT AFTER total_price;

