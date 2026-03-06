export interface Event {
  id: string;
  title: string;
  image: string;
  venue: string;
  date: string;
  time: string;
  price: string;
  priceValue: number;
  category: string;
  location: string;
  city: string;
  featured?: boolean;
  description?: string;
}

export const allEvents: Event[] = [
  // ─── Mumbai ──────────────────────────────────────────────
  { id: '1', title: 'Prateek Kuhad Live in Concert', image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&h=800&fit=crop', venue: 'NSCI Dome, Worli', date: 'Feb 15', time: '7:00 PM', price: '₹1,499', priceValue: 1499, category: 'Concert', location: 'South Mumbai', city: 'Mumbai', featured: true },
  { id: '2', title: 'Stand-Up Comedy Night with Zakir Khan', image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=600&h=800&fit=crop', venue: 'Canvas Laugh Club, Lower Parel', date: 'Feb 18', time: '8:30 PM', price: '₹999', priceValue: 999, category: 'Comedy', location: 'South Mumbai', city: 'Mumbai', featured: true },
  { id: '3', title: 'Broadway Musical Night', image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600&h=800&fit=crop', venue: 'Royal Opera House, Charni Road', date: 'Mar 8', time: '7:00 PM', price: '₹2,999', priceValue: 2999, category: 'Theater', location: 'South Mumbai', city: 'Mumbai' },
  { id: '4', title: 'Sunset Yacht Party', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=800&fit=crop', venue: 'Gateway of India', date: 'Feb 28', time: '4:30 PM', price: '₹4,999', priceValue: 4999, category: 'Experience', location: 'South Mumbai', city: 'Mumbai' },
  { id: '5', title: 'Jazz Under the Stars', image: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=600&h=800&fit=crop', venue: 'Dome, Marine Drive', date: 'Mar 1', time: '8:00 PM', price: '₹1,799', priceValue: 1799, category: 'Concert', location: 'South Mumbai', city: 'Mumbai' },
  { id: '6', title: 'EDM Night ft. DJ Snake', image: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=600&h=800&fit=crop', venue: 'Sunburn Arena, Bandra', date: 'Feb 22', time: '9:00 PM', price: '₹2,499', priceValue: 2499, category: 'Club', location: 'Bandra', city: 'Mumbai', featured: true },
  { id: '7', title: 'Indie Music Showcase', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&h=800&fit=crop', venue: 'antiSOCIAL, Bandra', date: 'Feb 26', time: '8:00 PM', price: '₹799', priceValue: 799, category: 'Concert', location: 'Bandra', city: 'Mumbai' },
  { id: '8', title: 'Rooftop Comedy Night', image: 'https://images.unsplash.com/photo-1527224538127-2104bb71c51b?w=600&h=800&fit=crop', venue: 'The Laugh Factory, Bandra', date: 'Feb 20', time: '9:00 PM', price: '₹499', priceValue: 499, category: 'Comedy', location: 'Bandra', city: 'Mumbai' },
  { id: '9', title: 'Bollywood Retro Night', image: 'https://images.unsplash.com/photo-1504680177321-2e6a879aac86?w=600&h=800&fit=crop', venue: "Toto's Garage, Bandra", date: 'Mar 3', time: '10:00 PM', price: '₹699', priceValue: 699, category: 'Club', location: 'Bandra', city: 'Mumbai' },
  { id: '10', title: 'IPL Final Screening Party', image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600&h=800&fit=crop', venue: 'Social BKC', date: 'Mar 5', time: '7:30 PM', price: '₹599', priceValue: 599, category: 'Sports', location: 'BKC', city: 'Mumbai', featured: true },
  { id: '11', title: 'Arijit Singh - The Soul Tour', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=800&fit=crop', venue: 'Jio World Garden, BKC', date: 'Mar 10', time: '6:30 PM', price: '₹3,999', priceValue: 3999, category: 'Concert', location: 'BKC', city: 'Mumbai' },
  { id: '12', title: 'Wine & Canvas Night', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&h=800&fit=crop', venue: 'Jio World Centre, BKC', date: 'Mar 2', time: '4:00 PM', price: '₹1,499', priceValue: 1499, category: 'Experience', location: 'BKC', city: 'Mumbai' },
  { id: '13', title: 'Tech Comedy Fest', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=600&h=800&fit=crop', venue: 'NMACC, BKC', date: 'Mar 12', time: '7:00 PM', price: '₹1,299', priceValue: 1299, category: 'Comedy', location: 'BKC', city: 'Mumbai' },
  { id: '14', title: 'Techno Underground', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=800&fit=crop', venue: 'Kitty Su, Andheri', date: 'Feb 24', time: '10:00 PM', price: '₹1,999', priceValue: 1999, category: 'Club', location: 'Andheri', city: 'Mumbai' },
  { id: '15', title: 'Rock Revival Festival', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=800&fit=crop', venue: 'Mahalaxmi Race Course', date: 'Mar 15', time: '5:00 PM', price: '₹1,799', priceValue: 1799, category: 'Concert', location: 'Andheri', city: 'Mumbai' },
  { id: '16', title: 'Badminton Championship', image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&h=800&fit=crop', venue: 'CCI Courts, Andheri', date: 'Mar 7', time: '9:00 AM', price: '₹350', priceValue: 350, category: 'Sports', location: 'Andheri', city: 'Mumbai' },
  { id: '17', title: 'Open Mic Poetry Night', image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&h=800&fit=crop', venue: 'Leaping Windows, Andheri', date: 'Feb 25', time: '7:30 PM', price: '₹299', priceValue: 299, category: 'Theater', location: 'Andheri', city: 'Mumbai' },
  { id: '18', title: 'Lakeside Food Festival', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=800&fit=crop', venue: 'Powai Lake Gardens', date: 'Mar 9', time: '11:00 AM', price: '₹499', priceValue: 499, category: 'Experience', location: 'Powai', city: 'Mumbai' },
  { id: '19', title: 'Saturday Night Live Comedy', image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=600&h=800&fit=crop', venue: 'IIT Bombay Auditorium', date: 'Mar 6', time: '8:00 PM', price: '₹399', priceValue: 399, category: 'Comedy', location: 'Powai', city: 'Mumbai' },
  { id: '20', title: 'Acoustic Sundown Sessions', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&h=800&fit=crop', venue: 'Renaissance Hotel, Powai', date: 'Feb 27', time: '6:00 PM', price: '₹899', priceValue: 899, category: 'Concert', location: 'Powai', city: 'Mumbai' },
  { id: '21', title: 'Marathon & Fun Run', image: 'https://images.unsplash.com/photo-1513593771513-7b58b6c4af38?w=600&h=800&fit=crop', venue: 'Palm Beach Road, Navi Mumbai', date: 'Mar 16', time: '6:00 AM', price: '₹500', priceValue: 500, category: 'Sports', location: 'Navi Mumbai', city: 'Mumbai' },
  { id: '22', title: 'Trance Music Festival', image: 'https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?w=600&h=800&fit=crop', venue: 'DY Patil Stadium', date: 'Mar 20', time: '4:00 PM', price: '₹2,999', priceValue: 2999, category: 'Club', location: 'Navi Mumbai', city: 'Mumbai' },
  { id: '23', title: 'Street Food Carnival', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=800&fit=crop', venue: 'Belapur Central Park', date: 'Mar 11', time: '12:00 PM', price: '₹199', priceValue: 199, category: 'Experience', location: 'Navi Mumbai', city: 'Mumbai' },
  { id: '24', title: 'Marathi Natya Festival', image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=600&h=800&fit=crop', venue: 'Vishnudas Bhave Natyagruha', date: 'Mar 14', time: '6:30 PM', price: '₹450', priceValue: 450, category: 'Theater', location: 'Navi Mumbai', city: 'Mumbai' },
  { id: 'm1', title: 'Midnight Sufi Night', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=800&fit=crop', venue: 'Blue Frog, Lower Parel', date: 'Mar 18', time: '10:00 PM', price: '₹1,299', priceValue: 1299, category: 'Concert', location: 'South Mumbai', city: 'Mumbai' },
  { id: 'm2', title: 'Improv Comedy Jam', image: 'https://images.unsplash.com/photo-1527224538127-2104bb71c51b?w=600&h=800&fit=crop', venue: 'The Hive, Bandra', date: 'Mar 22', time: '8:00 PM', price: '₹599', priceValue: 599, category: 'Comedy', location: 'Bandra', city: 'Mumbai' },
  { id: 'm3', title: 'Classical Dance Recital', image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600&h=800&fit=crop', venue: 'Shanmukhananda Hall', date: 'Mar 25', time: '6:00 PM', price: '₹750', priceValue: 750, category: 'Theater', location: 'South Mumbai', city: 'Mumbai' },
  { id: 'm4', title: 'Night Cycling Tour', image: 'https://images.unsplash.com/photo-1513593771513-7b58b6c4af38?w=600&h=800&fit=crop', venue: 'Marine Drive Start Point', date: 'Mar 28', time: '11:00 PM', price: '₹399', priceValue: 399, category: 'Experience', location: 'South Mumbai', city: 'Mumbai' },

  // ─── Delhi ──────────────────────────────────────────────
  { id: '25', title: 'Diljit Dosanjh Live', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=800&fit=crop', venue: 'Jawaharlal Nehru Stadium', date: 'Mar 22', time: '7:00 PM', price: '₹2,999', priceValue: 2999, category: 'Concert', location: 'Central Delhi', city: 'Delhi', featured: true },
  { id: '26', title: 'Comedy Circus with Kapil Sharma', image: 'https://images.unsplash.com/photo-1527224538127-2104bb71c51b?w=600&h=800&fit=crop', venue: 'Siri Fort Auditorium', date: 'Mar 18', time: '8:00 PM', price: '₹1,499', priceValue: 1499, category: 'Comedy', location: 'South Delhi', city: 'Delhi' },
  { id: '27', title: 'Delhi Food Walk', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=800&fit=crop', venue: 'Chandni Chowk', date: 'Mar 10', time: '10:00 AM', price: '₹799', priceValue: 799, category: 'Experience', location: 'Old Delhi', city: 'Delhi' },
  { id: '28', title: 'Underground Techno Party', image: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=600&h=800&fit=crop', venue: 'Privee, Shangri-La', date: 'Mar 15', time: '10:00 PM', price: '₹2,499', priceValue: 2499, category: 'Club', location: 'Connaught Place', city: 'Delhi' },
  { id: '29', title: 'Delhi Half Marathon', image: 'https://images.unsplash.com/photo-1513593771513-7b58b6c4af38?w=600&h=800&fit=crop', venue: 'India Gate', date: 'Mar 25', time: '5:30 AM', price: '₹600', priceValue: 600, category: 'Sports', location: 'Central Delhi', city: 'Delhi' },
  { id: '30', title: 'Shakespeare in the Park', image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600&h=800&fit=crop', venue: 'National School of Drama', date: 'Mar 20', time: '6:30 PM', price: '₹1,200', priceValue: 1200, category: 'Theater', location: 'Central Delhi', city: 'Delhi' },
  { id: 'd1', title: 'Qawwali Night at Nizamuddin', image: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=600&h=800&fit=crop', venue: 'Nizamuddin Dargah', date: 'Mar 12', time: '8:00 PM', price: '₹Free', priceValue: 0, category: 'Concert', location: 'Old Delhi', city: 'Delhi' },
  { id: 'd2', title: 'Delhi Comic Con', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=600&h=800&fit=crop', venue: 'NSIC Grounds, Okhla', date: 'Mar 28', time: '10:00 AM', price: '₹999', priceValue: 999, category: 'Experience', location: 'South Delhi', city: 'Delhi', featured: true },
  { id: 'd3', title: 'Hauz Khas Social Night', image: 'https://images.unsplash.com/photo-1504680177321-2e6a879aac86?w=600&h=800&fit=crop', venue: 'Social, Hauz Khas', date: 'Mar 14', time: '9:00 PM', price: '₹799', priceValue: 799, category: 'Club', location: 'South Delhi', city: 'Delhi' },
  { id: 'd4', title: 'Pottery & Chai Workshop', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&h=800&fit=crop', venue: 'Lodhi Art District', date: 'Mar 16', time: '11:00 AM', price: '₹1,299', priceValue: 1299, category: 'Experience', location: 'Central Delhi', city: 'Delhi' },
  { id: 'd5', title: 'Stand-Up Special: Vir Das', image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=600&h=800&fit=crop', venue: 'Kingdom of Dreams, Gurgaon', date: 'Apr 2', time: '8:00 PM', price: '₹1,999', priceValue: 1999, category: 'Comedy', location: 'Gurgaon', city: 'Delhi' },
  { id: 'd6', title: 'Cricket T20 League Finals', image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600&h=800&fit=crop', venue: 'Arun Jaitley Stadium', date: 'Apr 5', time: '7:30 PM', price: '₹1,500', priceValue: 1500, category: 'Sports', location: 'Central Delhi', city: 'Delhi' },

  // ─── Bangalore ──────────────────────────────────────────
  { id: '31', title: 'Nucleya Bass Drop', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=800&fit=crop', venue: 'Phoenix Marketcity', date: 'Mar 14', time: '9:00 PM', price: '₹1,799', priceValue: 1799, category: 'Club', location: 'Whitefield', city: 'Bangalore', featured: true },
  { id: '32', title: 'Bangalore Open Air', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=800&fit=crop', venue: 'Jayamahal Palace Grounds', date: 'Mar 28', time: '3:00 PM', price: '₹2,499', priceValue: 2499, category: 'Concert', location: 'Central Bangalore', city: 'Bangalore' },
  { id: '33', title: 'Standup with Biswa Kalyan Rath', image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=600&h=800&fit=crop', venue: 'Good Shepherd Auditorium', date: 'Mar 12', time: '8:00 PM', price: '₹999', priceValue: 999, category: 'Comedy', location: 'Indiranagar', city: 'Bangalore' },
  { id: '34', title: 'Craft Beer Festival', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&h=800&fit=crop', venue: 'UB City', date: 'Mar 16', time: '12:00 PM', price: '₹1,499', priceValue: 1499, category: 'Experience', location: 'Central Bangalore', city: 'Bangalore' },
  { id: '35', title: 'BFC Football Cup', image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600&h=800&fit=crop', venue: 'Kanteerava Stadium', date: 'Mar 20', time: '4:00 PM', price: '₹350', priceValue: 350, category: 'Sports', location: 'Central Bangalore', city: 'Bangalore' },
  { id: '36', title: 'Kannada Theater Night', image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=600&h=800&fit=crop', venue: 'Ranga Shankara', date: 'Mar 18', time: '7:00 PM', price: '₹500', priceValue: 500, category: 'Theater', location: 'JP Nagar', city: 'Bangalore' },
  { id: 'b1', title: 'Startup Comedy Roast', image: 'https://images.unsplash.com/photo-1527224538127-2104bb71c51b?w=600&h=800&fit=crop', venue: 'Church Street Social', date: 'Mar 22', time: '8:30 PM', price: '₹699', priceValue: 699, category: 'Comedy', location: 'Central Bangalore', city: 'Bangalore' },
  { id: 'b2', title: 'Silent Disco Party', image: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=600&h=800&fit=crop', venue: 'Cubbon Park (Pop-up)', date: 'Mar 25', time: '7:00 PM', price: '₹899', priceValue: 899, category: 'Club', location: 'Central Bangalore', city: 'Bangalore' },
  { id: 'b3', title: 'Koramangala Food Crawl', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=800&fit=crop', venue: 'Koramangala 5th Block', date: 'Mar 30', time: '11:00 AM', price: '₹599', priceValue: 599, category: 'Experience', location: 'Koramangala', city: 'Bangalore' },
  { id: 'b4', title: 'Live Karaoke Night', image: 'https://images.unsplash.com/photo-1504680177321-2e6a879aac86?w=600&h=800&fit=crop', venue: 'Hard Rock Cafe, Indiranagar', date: 'Apr 1', time: '9:00 PM', price: '₹499', priceValue: 499, category: 'Concert', location: 'Indiranagar', city: 'Bangalore' },
  { id: 'b5', title: 'ISL Match Screening', image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600&h=800&fit=crop', venue: 'Toit Brewpub', date: 'Apr 3', time: '7:00 PM', price: '₹299', priceValue: 299, category: 'Sports', location: 'Indiranagar', city: 'Bangalore' },

  // ─── Hyderabad ──────────────────────────────────────────
  { id: '37', title: 'Sunburn Hyd Edition', image: 'https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?w=600&h=800&fit=crop', venue: 'Hitex Exhibition Centre', date: 'Mar 22', time: '5:00 PM', price: '₹2,999', priceValue: 2999, category: 'Club', location: 'Madhapur', city: 'Hyderabad', featured: true },
  { id: '38', title: 'Ghazal Night with Jagjit Singh Tribute', image: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=600&h=800&fit=crop', venue: 'Shilpakala Vedika', date: 'Mar 15', time: '7:00 PM', price: '₹1,499', priceValue: 1499, category: 'Concert', location: 'Hitech City', city: 'Hyderabad' },
  { id: '39', title: 'Biryani Festival', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=800&fit=crop', venue: "People's Plaza", date: 'Mar 10', time: '11:00 AM', price: '₹399', priceValue: 399, category: 'Experience', location: 'Necklace Road', city: 'Hyderabad' },
  { id: '40', title: 'Telugu Comedy Nights', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=600&h=800&fit=crop', venue: 'Ravindra Bharathi', date: 'Mar 18', time: '8:30 PM', price: '₹699', priceValue: 699, category: 'Comedy', location: 'Central Hyderabad', city: 'Hyderabad' },
  { id: 'h1', title: 'Tollywood Music Night', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=800&fit=crop', venue: 'GMR Arena, Shamshabad', date: 'Mar 28', time: '7:00 PM', price: '₹1,999', priceValue: 1999, category: 'Concert', location: 'Shamshabad', city: 'Hyderabad' },
  { id: 'h2', title: 'Heritage Walk - Old City', image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&h=800&fit=crop', venue: 'Charminar Starting Point', date: 'Mar 20', time: '7:00 AM', price: '₹499', priceValue: 499, category: 'Experience', location: 'Central Hyderabad', city: 'Hyderabad' },
  { id: 'h3', title: 'Badminton Premier League', image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&h=800&fit=crop', venue: 'Gachibowli Indoor Stadium', date: 'Apr 1', time: '3:00 PM', price: '₹750', priceValue: 750, category: 'Sports', location: 'Madhapur', city: 'Hyderabad' },
  { id: 'h4', title: 'Hookah Lounge DJ Night', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=800&fit=crop', venue: 'Over The Moon, Jubilee Hills', date: 'Mar 24', time: '10:00 PM', price: '₹1,499', priceValue: 1499, category: 'Club', location: 'Jubilee Hills', city: 'Hyderabad' },

  // ─── Chennai ──────────────────────────────────────────
  { id: '41', title: 'AR Rahman Unplugged', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=800&fit=crop', venue: 'YMCA Nandanam', date: 'Mar 25', time: '7:00 PM', price: '₹3,499', priceValue: 3499, category: 'Concert', location: 'T Nagar', city: 'Chennai', featured: true },
  { id: '42', title: 'Marina Beach Run', image: 'https://images.unsplash.com/photo-1513593771513-7b58b6c4af38?w=600&h=800&fit=crop', venue: 'Marina Beach', date: 'Mar 16', time: '5:30 AM', price: '₹500', priceValue: 500, category: 'Sports', location: 'Marina', city: 'Chennai' },
  { id: '43', title: 'South Indian Food Fest', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=800&fit=crop', venue: 'Express Avenue Mall', date: 'Mar 12', time: '11:00 AM', price: '₹299', priceValue: 299, category: 'Experience', location: 'Royapettah', city: 'Chennai' },
  { id: '44', title: 'Bharatanatyam Recital', image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600&h=800&fit=crop', venue: 'Music Academy', date: 'Mar 20', time: '6:30 PM', price: '₹800', priceValue: 800, category: 'Theater', location: 'T Nagar', city: 'Chennai' },
  { id: 'c1', title: 'Tamil Stand-up Special', image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=600&h=800&fit=crop', venue: 'Sir Mutha Venkatasubba Rao Hall', date: 'Mar 28', time: '8:00 PM', price: '₹799', priceValue: 799, category: 'Comedy', location: 'T Nagar', city: 'Chennai' },
  { id: 'c2', title: 'EDM Beach Party', image: 'https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?w=600&h=800&fit=crop', venue: 'VGP Golden Beach Resort', date: 'Apr 2', time: '6:00 PM', price: '₹1,799', priceValue: 1799, category: 'Club', location: 'ECR', city: 'Chennai' },
  { id: 'c3', title: 'Carnatic Music Evening', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&h=800&fit=crop', venue: 'Narada Gana Sabha', date: 'Mar 30', time: '6:00 PM', price: '₹600', priceValue: 600, category: 'Concert', location: 'T Nagar', city: 'Chennai' },
  { id: 'c4', title: 'Photography Walk - Mylapore', image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&h=800&fit=crop', venue: 'Kapaleeshwarar Temple', date: 'Apr 5', time: '6:00 AM', price: '₹350', priceValue: 350, category: 'Experience', location: 'Mylapore', city: 'Chennai' },

  // ─── Kolkata ──────────────────────────────────────────
  { id: '45', title: 'Rabindra Sangeet Evening', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&h=800&fit=crop', venue: 'Rabindra Sadan', date: 'Mar 22', time: '6:00 PM', price: '₹600', priceValue: 600, category: 'Concert', location: 'Central Kolkata', city: 'Kolkata' },
  { id: '46', title: 'Comedy Night at Park Street', image: 'https://images.unsplash.com/photo-1527224538127-2104bb71c51b?w=600&h=800&fit=crop', venue: 'Someplace Else, The Park', date: 'Mar 14', time: '9:00 PM', price: '₹799', priceValue: 799, category: 'Comedy', location: 'Park Street', city: 'Kolkata' },
  { id: '47', title: 'Durga Puja Art Walk', image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&h=800&fit=crop', venue: 'College Street', date: 'Mar 18', time: '10:00 AM', price: '₹199', priceValue: 199, category: 'Experience', location: 'North Kolkata', city: 'Kolkata' },
  { id: 'k1', title: 'Bengali Rock Night', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=800&fit=crop', venue: 'Science City Auditorium', date: 'Mar 28', time: '7:00 PM', price: '₹899', priceValue: 899, category: 'Concert', location: 'Salt Lake', city: 'Kolkata', featured: true },
  { id: 'k2', title: 'Kolkata Derby Screening', image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600&h=800&fit=crop', venue: 'Mohun Bagan Ground', date: 'Apr 2', time: '4:00 PM', price: '₹450', priceValue: 450, category: 'Sports', location: 'Central Kolkata', city: 'Kolkata' },
  { id: 'k3', title: 'Street Food Trail - Dacres Lane', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=800&fit=crop', venue: 'Dacres Lane', date: 'Mar 24', time: '5:00 PM', price: '₹299', priceValue: 299, category: 'Experience', location: 'Central Kolkata', city: 'Kolkata' },
  { id: 'k4', title: 'Jatra Theater Performance', image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=600&h=800&fit=crop', venue: 'Star Theatre, Cornwallis St', date: 'Apr 5', time: '6:30 PM', price: '₹350', priceValue: 350, category: 'Theater', location: 'North Kolkata', city: 'Kolkata' },
  { id: 'k5', title: 'House Music Underground', image: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=600&h=800&fit=crop', venue: 'Roxy, Park Street', date: 'Mar 30', time: '10:00 PM', price: '₹1,299', priceValue: 1299, category: 'Club', location: 'Park Street', city: 'Kolkata' },

  // ─── Pune ──────────────────────────────────────────
  { id: '48', title: 'NH7 Weekender Warm-up', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&h=800&fit=crop', venue: 'Amanora Town Centre', date: 'Mar 28', time: '4:00 PM', price: '₹1,999', priceValue: 1999, category: 'Concert', location: 'Hadapsar', city: 'Pune', featured: true },
  { id: '49', title: 'Pune Comedy Circuit', image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=600&h=800&fit=crop', venue: 'Bal Gandharva Rang Mandir', date: 'Mar 15', time: '8:00 PM', price: '₹599', priceValue: 599, category: 'Comedy', location: 'Shivajinagar', city: 'Pune' },
  { id: '50', title: 'Wine Tasting at Sula', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&h=800&fit=crop', venue: 'Sula Vineyards, Nashik Road', date: 'Mar 20', time: '2:00 PM', price: '₹2,499', priceValue: 2499, category: 'Experience', location: 'Outskirts', city: 'Pune' },
  { id: 'p1', title: 'FC Pune City Match', image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600&h=800&fit=crop', venue: 'Balewadi Sports Complex', date: 'Apr 1', time: '7:00 PM', price: '₹500', priceValue: 500, category: 'Sports', location: 'Balewadi', city: 'Pune' },
  { id: 'p2', title: 'Marathi Stand-up Fest', image: 'https://images.unsplash.com/photo-1527224538127-2104bb71c51b?w=600&h=800&fit=crop', venue: 'Tilak Smarak Mandir', date: 'Mar 22', time: '7:30 PM', price: '₹499', priceValue: 499, category: 'Comedy', location: 'Shivajinagar', city: 'Pune' },
  { id: 'p3', title: 'Koregaon Park Flea Market', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=800&fit=crop', venue: 'ABC Farms, KP', date: 'Mar 25', time: '10:00 AM', price: '₹199', priceValue: 199, category: 'Experience', location: 'Koregaon Park', city: 'Pune' },
  { id: 'p4', title: 'Underground Rave Night', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=800&fit=crop', venue: 'Euriska, Mundhwa', date: 'Apr 3', time: '10:00 PM', price: '₹1,499', priceValue: 1499, category: 'Club', location: 'Mundhwa', city: 'Pune' },
  { id: 'p5', title: 'Classical Kathak Evening', image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600&h=800&fit=crop', venue: 'Balgandharva Rangmandir', date: 'Mar 30', time: '6:00 PM', price: '₹400', priceValue: 400, category: 'Theater', location: 'Shivajinagar', city: 'Pune' },

  // ─── Goa ──────────────────────────────────────────
  { id: '51', title: 'Goa Sunburn Festival', image: 'https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?w=600&h=800&fit=crop', venue: 'Vagator Beach', date: 'Mar 30', time: '2:00 PM', price: '₹4,999', priceValue: 4999, category: 'Club', location: 'North Goa', city: 'Goa', featured: true },
  { id: '52', title: 'Beach Yoga & Wellness Retreat', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=800&fit=crop', venue: 'Palolem Beach', date: 'Mar 22', time: '6:00 AM', price: '₹1,299', priceValue: 1299, category: 'Experience', location: 'South Goa', city: 'Goa' },
  { id: '53', title: 'Goa Jazz Festival', image: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=600&h=800&fit=crop', venue: 'Cidade de Goa', date: 'Mar 25', time: '7:00 PM', price: '₹1,999', priceValue: 1999, category: 'Concert', location: 'Panjim', city: 'Goa' },
  { id: 'g1', title: 'Full Moon Party', image: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=600&h=800&fit=crop', venue: 'Curlies, Anjuna', date: 'Apr 5', time: '9:00 PM', price: '₹1,499', priceValue: 1499, category: 'Club', location: 'North Goa', city: 'Goa' },
  { id: 'g2', title: 'Goa Carnival Street Parade', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&h=800&fit=crop', venue: 'Panaji City Centre', date: 'Mar 18', time: '4:00 PM', price: '₹Free', priceValue: 0, category: 'Experience', location: 'Panjim', city: 'Goa' },
  { id: 'g3', title: 'Seafood & Feni Festival', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=800&fit=crop', venue: 'Dona Paula Jetty', date: 'Mar 28', time: '12:00 PM', price: '₹599', priceValue: 599, category: 'Experience', location: 'South Goa', city: 'Goa' },
  { id: 'g4', title: 'Tiatr Theater Show', image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=600&h=800&fit=crop', venue: 'Kala Academy, Panjim', date: 'Apr 2', time: '7:00 PM', price: '₹300', priceValue: 300, category: 'Theater', location: 'Panjim', city: 'Goa' },
  { id: 'g5', title: 'Goa Trail Marathon', image: 'https://images.unsplash.com/photo-1513593771513-7b58b6c4af38?w=600&h=800&fit=crop', venue: 'Dudhsagar Trailhead', date: 'Apr 8', time: '5:00 AM', price: '₹800', priceValue: 800, category: 'Sports', location: 'South Goa', city: 'Goa' },

  // ─── Ahmedabad ──────────────────────────────────────────
  { id: 'a1', title: 'Navratri Garba Night', image: 'https://images.unsplash.com/photo-1504680177321-2e6a879aac86?w=600&h=800&fit=crop', venue: 'GMDC Grounds', date: 'Mar 22', time: '8:00 PM', price: '₹1,200', priceValue: 1200, category: 'Experience', location: 'Central Ahmedabad', city: 'Ahmedabad', featured: true },
  { id: 'a2', title: 'Gujarati Comedy Show', image: 'https://images.unsplash.com/photo-1527224538127-2104bb71c51b?w=600&h=800&fit=crop', venue: 'HL Commerce College Ground', date: 'Mar 18', time: '7:00 PM', price: '₹499', priceValue: 499, category: 'Comedy', location: 'Navrangpura', city: 'Ahmedabad' },
  { id: 'a3', title: 'Kite Flying Festival', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=800&fit=crop', venue: 'Sabarmati Riverfront', date: 'Mar 14', time: '6:00 AM', price: '₹299', priceValue: 299, category: 'Experience', location: 'Riverfront', city: 'Ahmedabad' },
  { id: 'a4', title: 'Raas-Garba Music Concert', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=800&fit=crop', venue: 'Karnavati Club', date: 'Mar 28', time: '8:30 PM', price: '₹1,499', priceValue: 1499, category: 'Concert', location: 'SG Highway', city: 'Ahmedabad' },
  { id: 'a5', title: 'Street Play Festival', image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&h=800&fit=crop', venue: 'Law Garden', date: 'Apr 1', time: '5:00 PM', price: '₹Free', priceValue: 0, category: 'Theater', location: 'Central Ahmedabad', city: 'Ahmedabad' },
  { id: 'a6', title: 'IPL Screening - Giants Fan Zone', image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600&h=800&fit=crop', venue: 'Motera Stadium Fan Zone', date: 'Apr 5', time: '7:30 PM', price: '₹350', priceValue: 350, category: 'Sports', location: 'Motera', city: 'Ahmedabad' },

  // ─── Jaipur ──────────────────────────────────────────
  { id: 'j1', title: 'Rajasthani Folk Music Night', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&h=800&fit=crop', venue: 'Nahargarh Fort', date: 'Mar 20', time: '7:00 PM', price: '₹999', priceValue: 999, category: 'Concert', location: 'Old City', city: 'Jaipur', featured: true },
  { id: 'j2', title: 'Palace Comedy Evening', image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=600&h=800&fit=crop', venue: 'Jai Mahal Palace', date: 'Mar 25', time: '8:00 PM', price: '₹799', priceValue: 799, category: 'Comedy', location: 'Civil Lines', city: 'Jaipur' },
  { id: 'j3', title: 'Heritage Walk & Chai', image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&h=800&fit=crop', venue: 'Hawa Mahal Start', date: 'Mar 15', time: '7:00 AM', price: '₹499', priceValue: 499, category: 'Experience', location: 'Old City', city: 'Jaipur' },
  { id: 'j4', title: 'Desert EDM Festival', image: 'https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?w=600&h=800&fit=crop', venue: 'Marriott Resort, Jaipur', date: 'Apr 2', time: '5:00 PM', price: '₹2,499', priceValue: 2499, category: 'Club', location: 'Kukas', city: 'Jaipur' },
  { id: 'j5', title: 'Polo Match & Brunch', image: 'https://images.unsplash.com/photo-1513593771513-7b58b6c4af38?w=600&h=800&fit=crop', venue: 'Rambagh Polo Ground', date: 'Mar 30', time: '10:00 AM', price: '₹1,500', priceValue: 1500, category: 'Sports', location: 'Civil Lines', city: 'Jaipur' },
  { id: 'j6', title: 'Puppet Show & Folklore', image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=600&h=800&fit=crop', venue: 'Jawahar Kala Kendra', date: 'Apr 5', time: '5:00 PM', price: '₹250', priceValue: 250, category: 'Theater', location: 'Old City', city: 'Jaipur' },
];

export const featuredEvents = allEvents.filter(e => e.featured);

export const eventTypes = ['All', 'Concert', 'Comedy', 'Club', 'Sports', 'Theater', 'Experience'];
export const priceRanges = ['Any', 'Under ₹500', '₹500 - ₹1000', '₹1000 - ₹2000', 'Above ₹2000'];

export function getLocationsForCity(city: string): string[] {
  const locs = [...new Set(allEvents.filter(e => e.city === city).map(e => e.location))];
  return ['All Areas', ...locs];
}

export const locations = ['All Areas', 'South Mumbai', 'Bandra', 'Andheri', 'BKC', 'Powai', 'Navi Mumbai'];

export const categoryMap: Record<string, string> = {
  all: 'All',
  concerts: 'Concert',
  comedy: 'Comedy',
  clubs: 'Club',
  sports: 'Sports',
  theater: 'Theater',
  experiences: 'Experience',
  food: 'Experience',
};

export const sortOptions = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'name-az', label: 'Name: A to Z' },
];

export function filterEvents(
  events: Event[],
  filters: {
    type?: string;
    price?: string;
    location?: string;
    search?: string;
    category?: string;
    city?: string;
    sort?: string;
  }
): Event[] {
  let result = events.filter((event) => {
    if (filters.city && event.city !== filters.city) return false;
    if (filters.category && filters.category !== 'All' && event.category !== filters.category) return false;
    if (filters.type && filters.type !== 'All' && event.category !== filters.type) return false;

    if (filters.price && filters.price !== 'Any') {
      switch (filters.price) {
        case 'Under ₹500': if (event.priceValue >= 500) return false; break;
        case '₹500 - ₹1000': if (event.priceValue < 500 || event.priceValue > 1000) return false; break;
        case '₹1000 - ₹2000': if (event.priceValue < 1000 || event.priceValue > 2000) return false; break;
        case 'Above ₹2000': if (event.priceValue <= 2000) return false; break;
      }
    }

    if (filters.location && filters.location !== 'All Areas' && event.location !== filters.location) return false;

    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (
        !event.title.toLowerCase().includes(q) &&
        !event.venue.toLowerCase().includes(q) &&
        !event.category.toLowerCase().includes(q)
      ) return false;
    }

    return true;
  });

  if (filters.sort) {
    switch (filters.sort) {
      case 'price-low': result.sort((a, b) => a.priceValue - b.priceValue); break;
      case 'price-high': result.sort((a, b) => b.priceValue - a.priceValue); break;
      case 'name-az': result.sort((a, b) => a.title.localeCompare(b.title)); break;
    }
  }

  return result;
}
