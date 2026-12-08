function createEventComponent(eventData) {
  // Create the main li element
  const eventLi = document.createElement('li');
  eventLi.classList.add('events');

  // Create the anchor tag for the event image
  const imgLink = document.createElement('a');
  imgLink.href = eventData.link;
  imgLink.target = '_blank';
  const eventImg = document.createElement('img');
  eventImg.classList.add('events-banners');
  eventImg.src = eventData.imageUrl;
  eventImg.alt = '';
  imgLink.appendChild(eventImg);
  eventLi.appendChild(imgLink);

  // Create the div for event details
  const eventDetailsDiv = document.createElement('div');
  eventDetailsDiv.style.flex = 'auto';
  eventDetailsDiv.classList.add('eventsContent');


  // Create the h1 element for event name
  const eventNameLink = document.createElement('a');
  eventNameLink.href = eventData.link;
eventNameLink.classList.add('eventTitle');;

  eventNameLink.target = '_blank';
  eventNameLink.textContent = eventData.name;
  const eventName = document.createElement('h1');
  eventName.style.flex = '100';
  eventName.classList.add('event-head');
  eventName.appendChild(eventNameLink);
  const lineBreak = document.createElement('br');
eventName.appendChild(lineBreak)

  // Check if rankImg should be visible
  if (eventData.rankImg) {
      const rankImg = document.createElement('img');
      rankImg.classList.add('pm-rank');
      rankImg.src = "https://github.com/pkzstar/plus-side/blob/main/images/pmrank.png?raw=true";
      rankImg.alt = '';
      eventDetailsDiv.appendChild(rankImg); // Append the rankImg to the eventName (div) element
  }

// Append the event location to the h1 element
const locationLabel = document.createElement('b');
locationLabel.classList.add('event-date');
locationLabel.style.display = 'inline-flex';
eventName.appendChild(locationLabel);
const location = document.createElement('b');
location.classList.add('event-date');
location.style.display = 'inline-flex';
location.textContent = eventData.location;
eventName.appendChild(location);


  const eventDate = document.createElement('p');
  eventDate.classList.add('event-date');
  eventDate.style.display = 'block';
  eventDate.textContent = eventData.date;
  eventName.appendChild(eventDate);
  eventDetailsDiv.appendChild(eventName);


  // Create paragraphs for event description
  const eventDescription = document.createElement('p');
  eventDescription.classList.add('events-text');
  eventDescription.textContent = eventData.description;
  eventDetailsDiv.appendChild(eventDescription);

  // Create the start.gg link
  const startGgLink = document.createElement('a');
  startGgLink.classList.add('startgg');
  startGgLink.classList.add('start-gg-home');
  startGgLink.href = eventData.link;
  startGgLink.target = '_blank';
  startGgLink.textContent = 'Start.gg';
  eventDetailsDiv.appendChild(startGgLink);

    // Create the streams link
    const streamLink = document.createElement('a');
    streamLink.classList.add('stream');
    streamLink.classList.add('start-gg-home');
    if (eventData.stream) {
      streamLink.href = eventData.stream;
      streamLink.target = '_blank';
      eventDetailsDiv.appendChild(streamLink);
      streamLink.textContent = 'Stream';
  
    } else {
      // If eventData.stream is empty, do something else or just skip appending streamLink
    }


  // Create the trailer link
  const trailerLink = document.createElement('a');
  trailerLink.classList.add('trailer');
  trailerLink.classList.add('start-gg-home');
  if (eventData.trailer) {
    trailerLink.href = eventData.trailer;
    trailerLink.target = '_blank';
    eventDetailsDiv.appendChild(trailerLink);
    trailerLink.textContent = 'Trailer';

  } else {
    // If eventData.trailer is empty, do something else or just skip appending trailerLink
  }


  // Append the event details div to the main li element
  eventLi.appendChild(eventDetailsDiv);

  return eventLi;
}

// Sample event data (replace this with actual event data)
const eventsData = [

      {
        name: "Game 5: A Pittsburgh Project Plus and Rivals 2 Arcadian - $100 Pot Bonus!",
        date: "12/13/26",
        location: "Pittsburgh, Pennsylvania, USA",
        description: "⋆⋆✩ WE GOT A GAME FIVE IN PITTSBURGH!!! ✩⋆⋆ Game 5 is PEN's (Pittsburgh, Northeast Ohio, Erie, and surrounding areas) big end-of-year regional arcadian meant to celebrate the communities that have been playing their hearts out for years now, with brackets built to encourage as much serious practice and competition as possible along with a raffle giving every attendee a chance to win a commemorative poster board signed by everyone that shows up!",
        imageUrl: "https://images.start.gg/images/tournament/965259/image-bf2a30afacb161c83e0beb0c096e0ee6-optimized.png",
        link: "https://www.start.gg/tournament/game-5-a-pittsburgh-project-plus-and-rivals-2-arcadian-100-pot-bonus/details",
        rankImg: false, 
        trailer: "",
        stream: "https://www.twitch.tv/pghprojectm"
      },
      {
        name: "Final Warning: Holiday Episode",
        date: "12/19/26",
        location: "South Portland, Maine, USA",
        description: "Welcome to our holiday celebration tournament!",
        imageUrl: "https://images.start.gg/images/tournament/973509/image-c6296b4de73079431723752ded8a3301-optimized.png",
        link: "https://www.start.gg/tournament/final-warning-holiday-episode/details",
        rankImg: false, 
        trailer: "",
        stream: ""
      },
      {
        name: "Condo of Blood 8: 8litzmas",
        date: "1/2/27",
        location: "Mississauga, Ontario, Canada",
        description: "Condo of Blood is an Ontario Project Plus and Rivals of Aether 2 regional hosted directly beside the Port Credit GO station. This accessible recurring tournament series will feature top Ontario talent and is designed fully around our shared love of these platform fighters.",
        imageUrl: "https://images.start.gg/images/tournament/979827/image-c9813ea022e0704c26913d56a7461a45-optimized.png",
        link: "https://www.start.gg/tournament/condo-of-blood-8-8litzmas/details",
        rankImg: false, 
        trailer: "",
        stream: ""
      },
      {
        name: "Enchanted: On Ice",
        date: "1/23/27",
        location: "Herriman, Utah, USA",
        description: "Join us for an Enchanted day of Smash, this time, on ice! The world may have frozen over after the holidays, but the heat of battle still remains at Enchanted Events Center for our second tournament!",
        imageUrl: "https://images.start.gg/images/tournament/975193/image-249130fdea9fefe48f2815d670b5d809-optimized.jpg",
        link: "https://www.start.gg/tournament/enchanted-on-ice/details",
        rankImg: false, 
        trailer: "",
        stream: ""
      },
      {
        name: "CHERRYBOMB 2",
        date: "1/30/27",
        location: "Austin, Texas, USA",
        description: "An Austin regional tournament featuring RR Melee Singles, Melee Doubles, RR P+ Singles, and a Melee Redemption bracket, and 64 Remix Singles.",
        imageUrl: "https://images.start.gg/images/tournament/950263/image-5f1916705bd8eb6bc5050f202e6887c7-optimized.jpg",
        link: "https://www.start.gg/tournament/cherrybomb-2/details",
        rankImg: false, 
        trailer: "",
        stream: ""
      },
      {
        name: "The Big Dipper",
        date: "1/30/27",
        location: "Pomona, California, USA",
        description: "Located in the legendary hall where EVO 2003 and 2004, Super Smash Sundays, The Bigger Balc and The Even Bigger Balc, were all held!!!! ",
        imageUrl: "https://images.start.gg/images/tournament/968289/image-decb9a98b6711666646713cba66ce4ff-optimized.png",
        link: "https://www.start.gg/tournament/the-big-dipper/details",
        rankImg: false, 
        trailer: "",
        stream: ""
      },
      {
        name: "Docked and Loaded 5",
        date: "2/19/27 - 2/21/27",
        location: "Auckland CBD, Auckland 1010, New Zealand",
        description: "The long awaited fivequel. Expect some of New Zealand's hypest Smash Bros. Ultimate, Melee and Rivals plays at DOCKED & LOADED 5!",
        imageUrl: "https://images.start.gg/images/tournament/956310/image-6a5de550efb9e960c156685f43fe760c-optimized.png",
        link: "https://www.start.gg/tournament/docked-and-loaded-5/details",
        rankImg: false, 
        trailer: "",
        stream: "https://twitch.tv/nzsmash"
      },
      {
        name: "Perfect Pivot 3",
        date: "4/17/27 - 4/18/27",
        location: "Winnipeg, Manitoba, Canada",
        description: "Manitoba's mainstay major event is back and better than it's ever been. Featuring Super Smash Bros. Ultimate, Melee, Remix, HDR, Project+, Smash 4 and MYSTERY BRACKET, players of all skill levels are welcome to come and play! Face off against Manitoba's biggest and best, or come hangout and try some new games. Entry into a bracket varies depending on the game, with a couple free-entry brackets to fill the time. ",
        imageUrl: "https://images.start.gg/images/tournament/957629/image-b09c7c0a7ec253c6c361e31ca343ce0d-optimized.png",
        link: "https://www.start.gg/tournament/perfect-pivot-3/details",
        rankImg: false, 
        trailer: "https://www.youtube.com/watch?v=mK7qYtVvKwU",
        stream: ""
      },
    ];


    /* game 5 + Unc Frozen's template
    
      {
        name: "Game 5 In The D #8",
        date: "3/22/25",
        location: "Detroit, MI, USA",
        description: "We welcome all valiant competitors to our local P+ scene's return-to-form! Featuring a professional stream, custom tournament badges, your favorite players, and much, much more, this will be an event you won't want to miss!",
        imageUrl: "https://www.bing.com/th?pid=Sgg&qlt=100&u=https%3A%2F%2Fimages.start.gg%2Fimages%2Ftournament%2F753458%2Fimage-682f23c7c6853c9f14a932032d05ead0-optimized.jpg&ehk=A8Q7W63tKoq8g098URhncVeF0MzGbkVlA7hknPHAYZ0%3D&w=280&h=280&r=0",
        link: "https://www.start.gg/tournament/game-5-in-the-d-8-yuko-s-bday-edition/details",
        rankImg: false, 
        trailer: "",
        stream: ""
      }, */ 
    /* {
        name: "Unc Frozen's Icebox 7",
        date: "8/23/25",
        location: "Plano, TX, USA",
        description: "Welcome to the seventh entry in the Icebox tournament series, presented by your friendly neighborhood Unc Frozen!",
        imageUrl: "https://images.start.gg/images/tournament/812447/image-9223a0a2f72e5eaef276653f179af67f.jpg",
        link: "https://www.start.gg/tournament/unc-frozen-s-icebox-7/details",
        rankImg: false, 
        trailer: "",
        stream: "https://twitch.tv/fxgames_gg"
      }, */

// Create a single div element to contain all the lists
const eventsContainer = document.createElement('div');
eventsContainer.classList.add('eventsContainer');

// Create the event components for each pair of events
for (let i = 0; i < eventsData.length; i += 2) {
    // Create a new ul for each pair of events
    const eventList = document.createElement('ul');
    eventList.classList.add('eventsList');

    // Create and append the li elements for each event in the pair
    for (let j = i; j < i + 2 && j < eventsData.length; j++) {
        const eventData = eventsData[j];
        const eventComponent = createEventComponent(eventData);
        // Append the event component directly to the ul
        eventList.appendChild(eventComponent);
    }

// Check if there's only one li element in the ul and it's not on a screen less than 600px wide
const lis = eventList.querySelectorAll('li');
const screenWidthLessThan600 = window.matchMedia("(max-width: 600px)").matches;
if (lis.length === 1 && !screenWidthLessThan600) {
    // Apply max-width: 100% to the single li element
    lis[0].style.marginLeft = '25%';
}



    // Append the ul (with li inside) to the container div
    eventsContainer.appendChild(eventList);
}

// Append the container div to the eventsListDiv
document.addEventListener('DOMContentLoaded', function () {
    const eventsListDiv = document.getElementById('eventsList');
    eventsListDiv.appendChild(eventsContainer);
});
