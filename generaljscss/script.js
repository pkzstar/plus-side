// Function to toggle the dropdown content
function toggleDropdown(event) {
  let dropdownContent = document.getElementById("dropdown-content");
  if (dropdownContent.style.display === "none" || dropdownContent.style.display === "") {
    dropdownContent.style.display = "grid";
    // Add event listener to hide dropdown when clicking outside of it
    document.addEventListener('click', hideDropdownOnClickOutside);
  } else {
    dropdownContent.style.display = "none";
    // Remove event listener when hiding dropdown
    document.removeEventListener('click', hideDropdownOnClickOutside);
  }
  // Stop event propagation
  event.stopPropagation();
}

// Function to hide dropdown when clicking outside of it
function hideDropdownOnClickOutside(event) {
  let dropdown = document.getElementById("dropdown-content");
  let button = document.getElementById("past-events-drop-btn");
  if (!dropdown.contains(event.target) && !button.contains(event.target)) {
    dropdown.style.display = "none";
    document.removeEventListener('click', hideDropdownOnClickOutside);
  }
}

// pm rank spin

document.addEventListener('DOMContentLoaded', () => {
  const images = document.querySelectorAll('.pm-rank');
  // console.log(images); // Check if images are selected correctly
  images.forEach(image => {
    let rotation = 0;
    image.addEventListener('mouseenter', () => {
      console.log("Mouse entered"); // Check if mouseenter event is triggered
      rotation += 360; // Increment rotation by 360 degrees
      image.style.transform = `rotate3d(0, 1, 0, ${rotation}deg)`;

      setTimeout(() => {
        // No need to reset the transform
      }, 500); // Delay to ensure reset happens before reapplying transformation
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const imagesCentered = document.querySelectorAll('.pm-rank-centered');
  // console.log(imagesCentered); // Check if images are selected correctly
  imagesCentered.forEach(imagesCentered => {
    let rotation = 0;
    imagesCentered.addEventListener('mouseenter', () => {
      console.log("Mouse entered"); // Check if mouseenter event is triggered
      rotation += 360; // Increment rotation by 360 degrees
      imagesCentered.style.transform = `rotate3d(0, 1, 0, ${rotation}deg)`;

      setTimeout(() => {
        // No need to reset the transform
      }, 500); // Delay to ensure reset happens before reapplying transformation
    });
  });
});


//box shadow inset

document.addEventListener('DOMContentLoaded', () => {

  const eventElements = document.querySelectorAll('.events');
  
  Array.from(eventElements).forEach(eventElement => {
      eventElement.addEventListener('mouseleave', () => {
          eventElement.classList.remove('events:hover');
          void eventElement.offsetWidth;
          eventElement.classList.add('eventsAfter');
      });
  })});

  document.addEventListener('DOMContentLoaded', () => {

    const articleElements = document.querySelectorAll('.articleStyle');
    
    Array.from(articleElements).forEach(eventElement => {
        articleElement.addEventListener('mouseleave', () => {
            articleElementElement.classList.remove('articleStyle:hover');
            void articleElement.offsetWidth;
            articleElement.classList.add('articleStyleAfter');
        });
    })});


// startgg inset
// document.addEventListener('DOMContentLoaded', () => {

//   const startggElements = document.querySelectorAll('.startgg');
  
//   Array.from(startggElements).forEach(eventElement => {
//       startggElement.addEventListener('mouseleave', () => {
//           startggElementElement.classList.remove('startgg:hover');
//           void startggElement.offsetWidth;
//           startggElement.classList.add('startggAfter');
//       });
//   })});

  // vods inset
document.addEventListener('DOMContentLoaded', () => {

  const vodsElements = document.querySelectorAll('.vodsPast');
  
  Array.from(vodsElements).forEach(vodsElement => {
      vodsElement.addEventListener('mouseleave', () => {
          vodsElementElement.classList.remove('vodsPast:hover');
          void vodsElement.offsetWidth;
          vodsElement.classList.add('vodsPastAfter');
      });
  })});

// article inset
  document.addEventListener('DOMContentLoaded', () => {

    const articleReadElements = document.querySelectorAll('.articleRead');
    
    Array.from(articleReadElements).forEach(articleReadElement => {
        articleReadElement.addEventListener('mouseleave', () => {
            articleReadElementElement.classList.remove('articleRead:hover');
            void articleReadElement.offsetWidth;
            articleReadElement.classList.add('articleReadAfter');
        });
    })});

    //pressure calc

    // let hitLag = JSON.parse(calcDisplayHitLag);
    // let shieldStun = JSON.parse(calcDisplayshieldStun)

    function calcOption() {
      let forms = document.getElementById("PressureForms");
  
      if (forms.children.length === 0) {

          let frameData = document.createElement("a");
          frameData.href = "https://rukaidata.com/P+/";
          frameData.id = "rukai";
          frameData.innerHTML = "Rukai"
          frameData.target = "_blank";
          let rukai = document.createElement("p");
          rukai.classList.add("rukaiSpacing");
          forms.appendChild(rukai);
          rukai.appendChild(frameData);
          let inputHitLag = document.createElement('input');
          inputHitLag.classList.add("inputPressure")
          inputHitLag.placeholder = "Landing lag";
          let inputshieldStun = document.createElement('input');
          inputshieldStun.classList.add("inputPressure")
          inputshieldStun.placeholder = "Shield stun";
          forms.appendChild(inputHitLag);
          forms.appendChild(inputshieldStun);
          let submitPressure = document.createElement('button')
          submitPressure.id = "submitPressure"
          forms.appendChild(submitPressure);
          document.getElementById("submitPressure").innerHTML = "Submit";
          submitPressure.addEventListener("click", function() {

            let hitLag = parseInt(inputHitLag.value);
            let shieldStun = parseInt(inputshieldStun.value);
          let calcResult = shieldStun - hitLag;
          let calcOutPut = document.createElement("p");
          calcOutPut.id = "calcOutPut";
          forms.appendChild(calcOutPut);

          if (calcResult >= 1) {
          document.getElementById("calcOutPut").innerHTML = "+" + calcResult;
          console.log(calcResult);
          } else {
            document.getElementById("calcOutPut").innerHTML = calcResult;
            console.log(calcResult);
          }

      
          let submitDisable = document.getElementById("submitPressure")
          submitDisable.disabled = true;
          })
      } else {
          // Remove existing forms
          while (forms.firstChild) {
              forms.removeChild(forms.firstChild);
          }
      }      
  };
  
//past events
const pastEvents = document.getElementById("pastEvents");

const pastEventsText = document.createElement("p");
pastEventsText.innerHTML = "Past Events";
pastEventsText.classList.add("pastEventsHeader");
pastEvents.appendChild(pastEventsText);

const pastEventsList = document.createElement("div");
pastEventsList.classList.add("pastEventsList");
pastEvents.appendChild(pastEventsList);

[2023, 2024, 2025, 2026,].forEach((year) => {
  const wrapper = document.createElement("p");
  wrapper.classList.add("pastYearWrapper");

  const link = document.createElement("a");
  link.href = `../past-events/${year}.html`;   // still 2023.html, etc.
  link.textContent = String(year).slice(-2);   // displays 23, 24, 25, 26, 27
  link.classList.add("past-year");

  wrapper.appendChild(link);
  pastEventsList.appendChild(wrapper);
});


      
// Get the bulb element
const bulb = document.getElementById("bulb");

// Function to set mode
function setMode(isDark) {
    if (isDark) {
        bulb.src = 'https://raw.githubusercontent.com/pkzstar/plus-side/8492b4fa5d68b55899473283879884976a77f904/images/bulbDark.png';
        updateBackgroundImages('https://raw.githubusercontent.com/pkzstar/plus-side/96e3c064c37da4290e7c24a7c7b6c1cc8ea2c8cb/images/imageLight.png'); // Dark mode image

        const pastEventsHeader = document.getElementsByClassName('pastEventsHeader');
        for (let i = 0; i < pastEventsHeader.length; i++) {
            pastEventsHeader[i].style.color = 'black';
        }

        const patronsLink = document.getElementsByClassName('patrons');
        for (let i = 0; i < patronsLink.length; i++) {
            patronsLink[i].style.color = 'black';
        }

        const bgColor = document.body;
        bgColor.style.backgroundColor = `white`;

        const donorName = document.getElementsByClassName('donorName');
        for (let i = 0; i < donorName.length; i++) {
            donorName[i].style.color = 'black';
        }
        console.log("light mode enabled")

        // Save the dark mode setting
        localStorage.setItem('theme', 'dark');
    } else {
        bulb.src = '../images/bulbLight.png';
        updateBackgroundImages('https://github.com/pkzstar/plus-side/blob/main/images/bg100.png?raw=true'); // Light mode image

        const pastEventsHeader = document.getElementsByClassName('pastEventsHeader');
        for (let i = 0; i < pastEventsHeader.length; i++) {
            pastEventsHeader[i].style.color = 'white';
        }

        const patronsLink = document.getElementsByClassName('patrons');
        for (let i = 0; i < patronsLink.length; i++) {
            patronsLink[i].style.color = 'white';
        }

        const bgColor = document.body;
        bgColor.style.backgroundColor = `black`;
        

        const donorName = document.getElementsByClassName('donorName');
        for (let i = 0; i < donorName.length; i++) {
            donorName[i].style.color = 'white';
        }
console.log("dark mode enabled")


        // Save the light mode setting
        localStorage.setItem('theme', 'light');
    }
}

// Toggle mode when bulb is clicked
bulb.onclick = function() {
    const isDarkMode = bulb.src.includes('bulbDark');
    setMode(!isDarkMode);
}

// Initialize mode based on saved preference or default to dark mode
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    setMode(savedTheme === 'dark');
} else {
    setMode(false); // Default to dark mode if no preference is saved
}

// Update background images for wallpapers
function updateBackgroundImages(imageUrl) {
    const wallPapers = document.getElementsByClassName("wallpaper");
    const wallPapers2 = document.getElementsByClassName("wallpaper2");

    for (let i = 0; i < wallPapers.length; i++) {
        wallPapers[i].style.backgroundImage = `url('${imageUrl}')`;
    }

    for (let i = 0; i < wallPapers2.length; i++) {
        wallPapers2[i].style.backgroundImage = `url('${imageUrl}')`;
    }
}
