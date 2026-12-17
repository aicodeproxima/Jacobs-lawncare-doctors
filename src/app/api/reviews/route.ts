import { NextResponse } from 'next/server';

export const revalidate = 86400; // Re-fetch from Google once every 24 hours

// All real Google reviews for Jacobs Lawncare Doctors (Newport News, VA)
const FALLBACK_REVIEWS = [
  { author: "Brittney King",      avatar: null, rating: 5, text: "I'm so glad I called! Great pricing, and hard work! My front yard looks amazing! Thank you so much! I will definitely continue using this company.", timeAgo: "7 months ago" },
  { author: "Teague \"Tee\" Ryan", avatar: null, rating: 5, text: "Was able to schedule on short notice. Very professional...did a great job. Reasonable pricing.", timeAgo: "2 months ago" },
  { author: "Wanda Ambrose",       avatar: null, rating: 5, text: "They did a great job on our bushes! Highly recommend.", timeAgo: "9 months ago" },
  { author: "T Davenport",         avatar: null, rating: 5, text: "Jacobs did an excellent job on my lawn. I'm a first time customer and my grass looks perfect and clean cut. I definitely would recommend Tahjay Jacobs and crew to cut your grass because they do great works.", timeAgo: "a year ago" },
  { author: "Logan Stovall",       avatar: null, rating: 5, text: "Jacobs Lawncare Doctors are amazing! Great service and communication. I highly recommend for lawn and landscaping services.", timeAgo: "7 months ago" },
  { author: "Lorene Williams",     avatar: null, rating: 5, text: "Anyone looking for any Lawn Care services, I highly recommend Jacobs LawnCare Doctors. I am a first time customer and was pleased with the services. Tahjay reported at the time scheduled and did a very good job. Took his time and didn't rush. Prices are reasonable as well.", timeAgo: "8 months ago" },
  { author: "Jessiah Davis",       avatar: null, rating: 5, text: "The service I received from Jacobs lawn care doctors was superb. The process was smooth, I was given an amazing quote for my lawn that was reasonable and in no way broke my pockets. He was very timely and professional. I will be a recurring customer moving forward.", timeAgo: "11 months ago" },
  { author: "Jahkaii Gray",        avatar: null, rating: 5, text: "Jacobs lawn care Doctors is doing amazing things. They stop at nothing to make sure the quality of work is top notch and affordable.", timeAgo: "11 months ago" },
  { author: "Jay Gray",            avatar: null, rating: 5, text: "This company Jacobs Lawncare Doctors is very professional and organized. They really take the time to do quality work and really care for their customers. Give them an overall rating 10 out of 10.", timeAgo: "a year ago" },
  { author: "Leroy Jenkins",       avatar: null, rating: 5, text: "Called Jacobs Lawncare Doctors because of all the positive reviews and pictures on Next Door. Best decision ever. Tahjay did an awesome job. I will be using his services again and I highly recommend this company.", timeAgo: "a year ago" },
  { author: "Aaron Fuhrman",       avatar: null, rating: 5, text: "Jacobs Lawncare Doctors performed what I consider to be \"above and beyond\" when it came to the appearance of my lawn. I was thrilled with their level of detailed and professional work. I couldn't be happier. Very satisfied.", timeAgo: "a year ago" },
  { author: "Bob Berg",            avatar: null, rating: 5, text: "For the second consecutive year, we had the pleasure of having Jacobs Lawncare Doctors take care of our final leaf pickup. Ours was not an easy job due to the number of shrubs. Tahjay is highly professional, quoted a reasonable price and did excellent work. We highly recommend him.", timeAgo: "2 years ago" },
  { author: "Kristen Spriggs",     avatar: null, rating: 5, text: "Jacobs lawn care has been servicing our yard for 2 years now. Very professional, polite, and responsible. Price of services are very reasonable. We plan to continue to use this company for years to come.", timeAgo: "2 years ago" },
  { author: "Debra Dailey",        avatar: null, rating: 5, text: "I have been using Jacobs Lawncare for about 2 years. I am very pleased with his service. He is a very hard worker and he keeps my yard looking great year round. I highly recommend him for any yardwork.", timeAgo: "2 years ago" },
  { author: "Mary Wilson",         avatar: null, rating: 5, text: "Very professional and great at communicating. Does amazing work and is always punctual. We've been very satisfied with his work and will continue to go to him for our lawn care needs!", timeAgo: "a year ago" },
  { author: "Syncere Bullin",      avatar: null, rating: 5, text: "Wow, talk about a man who knows how to cut grass. My grass looks perfect and clean and it's the simple fact that he works by himself! 10/10 would recommend Tahjay Jacobs to cut your grass because you will not regret it.", timeAgo: "a year ago" },
  { author: "Robynne Reese",       avatar: null, rating: 5, text: "Tahjay did a great job trimming our 7' hedge, mowing our yard and mulching our leaves. I would highly recommend him for your yard projects.", timeAgo: "a year ago" },
  { author: "Kairie Jacobs",       avatar: null, rating: 5, text: "Jacobs LawnCare Doctors did a phenomenal job on our property. Our front and backyard had gotten totally out of control over the last two years and Tahjay transformed it in just a couple of days. He was extremely efficient, conscientious and went above and beyond our expectations. He also stayed true to their estimate — a rarity these days. We were very pleased and will highly recommend Jacobs Lawncare Doctors!!!", timeAgo: "10 months ago" },
  { author: "Siah",                avatar: null, rating: 5, text: "The professionalism was profound and extremely helpful when sharing knowledge about lawn care. My grass has not looked better since I started using Jacobs lawncare. Please if your grass is jacked up don't waste no time they will get you right.", timeAgo: "a year ago" },
  { author: "Nadine Coleman",      avatar: null, rating: 5, text: "We have been using Jacobs Lawncare Doctors for over 2 years now and they have always did a good job and we have never had to complain! Tahjay is very courteous and knowledgeable about the Lawncare business. I would recommend them to family and friends!", timeAgo: "2 years ago" },
  { author: "Don Spiers",          avatar: null, rating: 5, text: "Been with the lawn care service for over a year, and have been very pleased with Tahjay's service. He is always on time, professional, and does a great job!", timeAgo: "2 years ago" },
  { author: "David Scott",         avatar: null, rating: 5, text: "Tahjay and his team did an amazing job on our lawn! Our lawnmower broke and they came and made our curb appeal better than before! Prices were really good as well! If you want your landscaping done right, you cannot go wrong!", timeAgo: "a year ago" },
  { author: "Anne Pashow",         avatar: null, rating: 5, text: "Jacobs Lawn Service was the best choice! His work is excellent. Tahjay texted me with such professionalism, and customer service was his top priority! Call him you will not be disappointed.", timeAgo: "a year ago" },
  { author: "NC Simms",            avatar: null, rating: 5, text: "Mr. Jacobs does a great job on our lawn. He is fast, reliable and very polite. I would highly recommend his services.", timeAgo: "2 years ago" },
  { author: "Lovetta 379",         avatar: null, rating: 5, text: "Tahjay is one of the best landscapers in town! He's affordable, reasonable, and respectable. He has a great work ethic, is punctual, and takes pride in his work. I highly recommend his services!", timeAgo: "2 years ago" },
  { author: "Barri Lynn",          avatar: null, rating: 5, text: "Jacobs Lawncare has taken care of us for years. Very professional, and takes great pride in their work. Always look forward to seeing them. Highly recommend them.", timeAgo: "2 years ago" },
  { author: "Samantha Johnstone",  avatar: null, rating: 5, text: "Tahjay came out exactly when he said he would and mulched the leaves in my front yard at a fair price. He was friendly and very knowledgeable. I will be using his services in the future.", timeAgo: "2 years ago" },
  { author: "Tarek Eisa",          avatar: null, rating: 5, text: "Very hardworking! The lawn always looks great once they are finished and they are a pleasure to work with. They are very nice and honest people.", timeAgo: "2 years ago" },
  { author: "Hunter Hooker",       avatar: null, rating: 5, text: "I love their work. They always put extra care into making my yard beautiful. I would recommend them to everyone I know!", timeAgo: "a year ago" },
  { author: "Jason Saunders",      avatar: null, rating: 5, text: "They did a great job on one of the hottest days of the year. They stayed until the yard work was performed the way he said he would. They also kept me updated the day before. I will definitely use them from now on.", timeAgo: "a year ago" },
  { author: "Cassandra Chabwera",  avatar: null, rating: 5, text: "Have been pleased with each and every encounter. My yard is looking better each year and appreciative of your service. Thank you.", timeAgo: "a year ago" },
  { author: "Sharon Smith",        avatar: null, rating: 5, text: "I've used this company and I've been very satisfied with the quality work and service. Call them today for your lawn care, you will be happy you did.", timeAgo: "2 years ago" },
  { author: "Noah Stfleur",        avatar: null, rating: 5, text: "Amazing work on my lawn, would recommend them to anyone who wants their lawn done at a reasonable price.", timeAgo: "a year ago" },
  { author: "Linda Boettcher",     avatar: null, rating: 5, text: "Awesome lawn care service. Yard looks great, price was reasonable. Very happy with the service.", timeAgo: "a year ago" },
  { author: "Syncere Bullin",      avatar: null, rating: 5, text: "Most hardworking person I ever met! Very professional and clean cut person!", timeAgo: "11 months ago" },
  { author: "Tee White",           avatar: null, rating: 5, text: "I am so pleased with this company. I have been with them since June this year and have not been disappointed at all. Tahjay is so courteous and fair. Very respectful young man. I strongly recommend.", timeAgo: "2 years ago" },
  { author: "Darian Johnson",      avatar: null, rating: 5, text: "Best lawn care service in the 757. Takes pride in his work, very respectful. Highly recommend.", timeAgo: "2 years ago" },
  { author: "Willie Morgan",       avatar: null, rating: 5, text: "They did a great job and are highly recommended.", timeAgo: "8 months ago" },
  { author: "Adali Lopez",         avatar: null, rating: 5, text: "Very professional, educated, and friendly. Love how my yard looks. He came to my house at the right time. Thank you very much.", timeAgo: "2 years ago" },
  { author: "Monte Correll",       avatar: null, rating: 5, text: "Good job!", timeAgo: "4 months ago" },
  { author: "E Bowen",             avatar: null, rating: 5, text: "Awesome service! I recommend everyone that needs to upgrade their lawn to call these guys!!!!", timeAgo: "a year ago" },
  { author: "Tatyana Parker",      avatar: null, rating: 5, text: "Thank you for the beautiful landscaping done on my yard. I'm very pleased with the work that was done and the reasonable prices.", timeAgo: "2 years ago" },
  { author: "Richel Davis",        avatar: null, rating: 5, text: "Tahjay is awesome, he does really good work. Best affordable service in Newport News.", timeAgo: "2 years ago" },
  { author: "Keith Jackson",       avatar: null, rating: 5, text: "A man of God. He is very professional and a hard worker. I was very pleased with his services. If you need a reputable company get in contact with him.", timeAgo: "2 years ago" },
  { author: "Mary Nolan",          avatar: null, rating: 5, text: "The best care at the best price! Willing to do anything needed, fast service, very professional. Would highly recommend!", timeAgo: "2 years ago" },
  { author: "Kathy Rice",          avatar: null, rating: 5, text: "I always get great results from Jacobs Lawncare Doctor and with reasonable prices.", timeAgo: "2 years ago" },
  { author: "LJ Lindo",            avatar: null, rating: 5, text: "Great service and gets the job done, good prices and flexible with availability!!", timeAgo: "a year ago" },
  { author: "Christopher Hammond", avatar: null, rating: 5, text: "Absolutely awesome work!! Highly recommend to everyone.", timeAgo: "a year ago" },
  { author: "James Bennett",       avatar: null, rating: 5, text: "Does great yard looks wonderful getting more work done tomorrow.", timeAgo: "a year ago" },
  { author: "Chanell Horne",       avatar: null, rating: 5, text: "Cost Effective, Very professional and Punctual! Highly recommend.", timeAgo: "2 years ago" },
  { author: "Leleja Jacobs",       avatar: null, rating: 5, text: "The best lawn care services in the Hampton Roads!", timeAgo: "2 years ago" },
  { author: "Matthew Stocking",    avatar: null, rating: 5, text: "Great work the lawn looks amazing!", timeAgo: "a year ago" },
  { author: "Vickie Carlson",      avatar: null, rating: 5, text: "He did a beautiful job. Very reasonable.", timeAgo: "7 months ago" },
  { author: "Kurt Pohlig",         avatar: null, rating: 5, text: "Fantastic, fair pricing, and fast.", timeAgo: "a year ago" },
  { author: "Tomas Cruz",          avatar: null, rating: 5, text: "Great job and in and out fast!", timeAgo: "a year ago" },
  { author: "Virginia Wiggins",    avatar: null, rating: 5, text: "Outstanding results, job well done.", timeAgo: "a year ago" },
  { author: "Celia Mosolf",        avatar: null, rating: 5, text: "Excellent service, prompt and polite.", timeAgo: "a year ago" },
  { author: "Cheryl Palmer",       avatar: null, rating: 5, text: "They are very reliable.", timeAgo: "2 years ago" },
  { author: "Ryan H",              avatar: null, rating: 5, text: "This landscaping company does their work passionately and efficiently. I recommend them for anyone who wants quality work done on time.", timeAgo: "a week ago" },
  { author: "Isaiah Smith",        avatar: null, rating: 5, text: "Did a great job in a timely fashion with great customer service.", timeAgo: "a week ago" },
];

export async function GET() {
  const apiKey  = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  // If API credentials are not configured, return fallback reviews
  if (!apiKey || !placeId) {
    return NextResponse.json({
      rating: 5.0,
      totalReviews: 61,
      reviews: FALLBACK_REVIEWS,
      source: 'fallback',
    });
  }

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${placeId}`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'reviews,rating,userRatingCount',
        },
        next: { revalidate: 86400 },
      }
    );

    if (!res.ok) {
      const err = await res.text();
      console.error('Places API error:', err);
      return NextResponse.json({
        rating: 5.0,
        totalReviews: 61,
        reviews: FALLBACK_REVIEWS,
        source: 'fallback',
      });
    }

    const data = await res.json();

    const reviews = (data.reviews ?? [])
      .filter((r: GoogleReview) => r.rating >= 4)
      .map((r: GoogleReview) => ({
        author:  r.authorAttribution?.displayName ?? 'Google Reviewer',
        avatar:  r.authorAttribution?.photoUri    ?? null,
        rating:  r.rating,
        text:    r.text?.text ?? '',
        timeAgo: r.relativePublishTimeDescription ?? '',
      }));

    return NextResponse.json({
      rating:       data.rating          ?? 5.0,
      totalReviews: data.userRatingCount ?? 64,
      reviews,
      source: 'google',
    });
  } catch (err) {
    console.error('Reviews fetch error:', err);
    return NextResponse.json({
      rating: 5.0,
      totalReviews: 61,
      reviews: FALLBACK_REVIEWS,
      source: 'fallback',
    });
  }
}

interface GoogleReview {
  rating: number;
  text?: { text: string; languageCode: string };
  authorAttribution?: { displayName: string; uri: string; photoUri: string };
  relativePublishTimeDescription?: string;
}
