/** Shared marketing content: the promises, each tied to a public source. */

import { accredited } from "./program";

export const PROMISES = [
  {
    stat: "Total",
    statNote: "The FTC's junk fees rule (2025) makes the all-in lodging price the number that must stand out",
    title: "One price, every fee in it",
    was: "Booking sites add resort fees and “taxes and fees” on the last screen.",
    now: "Your quote is all-in: room, taxes, property fees and transfers, with every line shown.",
    src: "NerdWallet on the FTC rule",
    href: "https://www.nerdwallet.com/travel/news/junk-fees-rule-hotels-event-sites",
  },
  {
    stat: "5 of 10",
    statNote: "“Only X rooms left” claims on Booking.com that Which? found inaccurate in spot checks",
    title: "No fake urgency",
    was: "Countdown timers and “1 room left” banners push you to book before you’ve decided.",
    now: "No timers, no scarcity banners. If a room is genuinely tight, your advisor tells you.",
    src: "Which?",
    href: "https://www.which.co.uk/news/2019/09/booking-com-still-misleading-holidaymakers-with-1-room-left-claims/",
  },
  {
    stat: "3",
    statNote: "parties in a typical online booking: you, the site and the hotel, sometimes plus a wholesaler",
    title: "One person owns your trip",
    was: "When something breaks, the site blames the hotel and the hotel says you aren’t their customer.",
    now: "Your reservation is in your name at the hotel, and one advisor answers for all of it.",
    src: "Elliott Report",
    href: "https://www.elliott.org/advocacy/weather-excuse-doesnt-add-up-for-this-booking-com-customer/",
  },
  {
    stat: "74%",
    statNote: "of affluent travelers are tired of itineraries that feel designed by an algorithm",
    title: "Plans that fit the map",
    was: "Itineraries that stack a long drive on top of a long-haul arrival.",
    now: "AI drafts the days in seconds; a person checks them against real drive times and opening hours.",
    src: "Preferred Hotels & Resorts / Harris Poll",
    href: "https://www.ttgmedia.com/luxury/high-net-worth-travellers-top-frustrations-when-booking-accommodations-revealed-53363",
  },
  {
    stat: "1 in 3",
    statNote: "online travelers in a Frommer’s study never got a reply to an emailed question",
    title: "A reply within a business day",
    was: "Contact forms that go nowhere and chatbots that loop.",
    now: "Every request gets a human reply within one business day, with real availability.",
    src: "Frommer’s / eDigitalResearch",
    href: "https://www.travolution.com/news/major-survey-identifies-consumer-woes-with-travel-websites/",
  },
  {
    stat: "$0",
    statNote: "booking fee. Hotels pay us a commission; your rate stays the same or lower",
    title: "Perks without the gatekeeping",
    was: "Advisor networks hide prices and perks until you’ve been assigned someone.",
    now: "Destinations, seasons and perks are public. Ask for a quote whenever you’re ready.",
    src: "One Mile at a Time",
    href: "https://onemileatatime.com/?p=171130",
  },
];

/*
 * The amenity answers below are written twice. Which pair ships is
 * decided by whether LUXE actually holds a preferred-partner
 * affiliation — see lib/program.ts. An FAQ is where a traveler goes
 * to check a claim before they commit, so it is the last place to
 * describe something the booking cannot deliver.
 */
const PERK_FAQ = accredited()
  ? [
      {
        q: "Does it cost more to book through LUXE?",
        a: "No. You pay the hotel's public rate. Hotels pay us a commission from their side, the way they pay booking sites, so there's no booking fee for you.",
      },
      {
        q: "What perks do I get?",
        a: "At partner hotels: daily breakfast for two, a property credit (usually $100), an upgrade on arrival when available, and early check-in and late checkout when available. The exact package depends on the hotel, and your quote lists it.",
      },
      {
        q: "Can you beat Expedia's price?",
        a: "No, and neither can anyone else: hotels hold the public rate the same everywhere, so matching it is the honest answer. What we add is the amenity package, worth several hundred dollars on a five-night stay, and a person who handles the changes.",
      },
    ]
  : [
      {
        q: "Does it cost more to book through LUXE?",
        a: "No. You pay the hotel's public rate, never a marked-up one, and there's no booking fee. Hotels pay us a commission from their side, the way they pay booking sites.",
      },
      {
        q: "What perks do I get?",
        a: "Right now, none that we can promise, and we'd rather say so. Hotel amenity packages come from preferred-partner programs an advisor has to be affiliated with, and LUXE is working on that affiliation. Until it's in place what you get is the stay chosen and checked, and a person who answers. This page changes the day that changes.",
      },
      {
        q: "Can you beat Expedia's price?",
        a: "No, and be wary of anyone who says they can. Hotels hold the same public rate across every site, so the nightly number is the nightly number. Where we expect to be worth it is the choosing — which stay is actually worth the money for where you're going — and a person who picks up when a flight moves.",
      },
    ];
export const FAQ = [
  ...PERK_FAQ,
  {
    q: "How fast will I hear back?",
    a: "Within one business day, with live availability and an all-in price. Nothing is booked or charged until you approve the quote.",
  },
  {
    q: "Is the AI making my bookings?",
    a: "No. AI helps you explore and drafts ideas. A person checks availability, confirms entry rules and books everything.",
  },
  {
    q: "Where do the photos come from?",
    a: "Real photographs from Unsplash photographers, credited on each destination page. No AI-generated images of places or rooms.",
  },
];
