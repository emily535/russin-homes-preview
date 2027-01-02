// Local guides for the community and town pages.
//
// Places were confirmed open on Google Maps, and drive times were read from Google
// Maps, in January 2027. `time` is the drive with clear roads. Every link opens live
// directions, so visitors always see the current time. Recheck this file twice a year.

export type Place = {
  name: string;
  address: string;
  placeId: string;
  note: string;
  time: string;
};
export type PlaceGroup = {
  heading: string;
  intro?: string;
  // Starting point for the directions. Defaults to the guide's own origin.
  origin?: string;
  places: readonly Place[];
};
export type CommuteRow = Pick<Place, "name" | "address" | "placeId"> & {
  clear: string;
  morning: string;
};
export type LocalGuideData = {
  name: string;
  story: { heading: string; paragraphs: readonly string[] };
  origin: string;
  originLabel: string;
  placesHeading: string;
  groups: readonly PlaceGroup[];
  commute: { heading: string; intro: string; rows: readonly CommuteRow[]; note?: string };
  schools: {
    heading: string;
    intro: string;
    groups: readonly PlaceGroup[];
    lookup: { label: string; href: string };
  };
};
export type GuideSlug = "hidden-lake" | "youngsville" | "wake-forest" | "raleigh";

const walk = "Short walk";
const drive = (minutes: number) => `About ${minutes} min`;
const place = (
  name: string,
  address: string,
  placeId: string,
  note: string,
  time: string,
): Place => ({ name, address, placeId, note, time });
const commute = (
  name: string,
  address: string,
  placeId: string,
  clear: string,
  morning: string,
): CommuteRow => ({ name, address, placeId, clear, morning });

const WAKE_LOOKUP = {
  label: "Look up a Wake County school assignment by address",
  href: "https://www.wcpss.net/enroll/base-schools",
};
const FRANKLIN_DISTRICT = {
  label: "Franklin County Schools",
  href: "https://www.fcschools.net",
};

const downtownRaleigh = (clear: string, morning: string) =>
  commute(
    "Downtown Raleigh",
    "1 E Edenton St, Raleigh, NC 27601",
    "ChIJ3x1_OmxfrIkRHXLRyCG5lhA",
    clear,
    morning,
  );
const rtp = (clear: string, morning: string) =>
  commute(
    "Research Triangle Park",
    "Frontier RTP, 800 Park Offices Dr, Durham, NC 27713",
    "ChIJAfxBZL3vrIkRYVG0gkU72dI",
    clear,
    morning,
  );
const rdu = (clear: string, morning: string) =>
  commute(
    "RDU Airport",
    "2400 John Brantley Blvd, Morrisville, NC 27560",
    "ChIJz3mOAvrwrIkR7XXzQdKSg-M",
    clear,
    morning,
  );
const downtownWakeForest = (clear: string, morning: string) =>
  commute(
    "Downtown Wake Forest",
    "156 S White St, Wake Forest, NC 27587",
    "ChIJmc_TnC9SrIkRImXZ-lgNe_Y",
    clear,
    morning,
  );

// Places that appear on more than one page.
const joynerPark = (minutes: number) =>
  place(
    "E. Carroll Joyner Park",
    "701 Harris Rd, Wake Forest, NC 27587",
    "ChIJ6VIUizVSrIkRgy3IO74nYQY",
    "117 acres with three miles of paved trail, a pecan grove, restored farm buildings and an outdoor amphitheater.",
    drive(minutes),
  );
const reservoir = (minutes: number) =>
  place(
    "Wake Forest Reservoir trails",
    "Wake Forest Reservoir Soft Trails, Wake Forest, NC 27587",
    "ChIJ9xnVUxxSrIkRU-v90cgEAK8",
    "A natural-surface trail, 1.6 miles each way, beside the water. Paddle and electric boats are welcome.",
    drive(minutes),
  );
const deHart = (minutes: number) =>
  place(
    "De Hart Botanical Gardens",
    "3585 US-401, Louisburg, NC 27549",
    "ChIJDY1XazxLrIkReYCs8BA3rfo",
    "Free woodland trails past a lake and a small waterfall, open sunrise to sunset.",
    drive(minutes),
  );
const luddyPark = (minutes: number) =>
  place(
    "Luddy Park",
    "200 US-1 ALT, Youngsville, NC 27596",
    "ChIJi_c-4JpSrIkRf0X6bzMPl5c",
    "Youngsville's in-town park.",
    drive(minutes),
  );
const oldeLiberty = (minutes: number) =>
  place(
    "Olde Liberty Golf Club",
    "100 Commonwealth Dr, Youngsville, NC 27596",
    "ChIJOQWpRCetrYkR4BeUiqwAG1s",
    "Eighteen holes, open to the public, out NC-96.",
    drive(minutes),
  );
const charrons = (time: string) =>
  place(
    "Charron's Deli & Cafe",
    "120 E Main St, Youngsville, NC 27596",
    "ChIJe9v-8J1SrIkRoAgodSHAp_A",
    "New York style deli on Main Street since 2009.",
    time,
  );
const scoops = (time: string) =>
  place(
    "Scoops on Main",
    "116 E Main St, Youngsville, NC 27596",
    "ChIJqUgu7DhSrIkRjODmaDaZUXQ",
    "Hand-dipped ice cream, two doors from the deli.",
    time,
  );
const barretts = (minutes: number) =>
  place(
    "Barrett's Produce",
    "8 Tarboro Rd, Youngsville, NC 27596",
    "ChIJmbBXVG9NrIkR5yUfCsIpO_U",
    "Local stand for vegetables, fruit and eggs.",
    drive(minutes),
  );
const warehouseBbq = (minutes: number) =>
  place(
    "Warehouse BBQ",
    "1150 US-1 Ste 215, Youngsville, NC 27596",
    "ChIJW7oTP1BfrIkRF9A-ln0Terg",
    "Barbecue on US-1.",
    drive(minutes),
  );
const harrisTeeter = (minutes: number) =>
  place(
    "Harris Teeter",
    "13686 Capital Blvd, Wake Forest, NC 27587",
    "ChIJpQkyMlNSrIkRfcnA91KBt5Y",
    "Full grocery on Capital Boulevard in Wake Forest.",
    drive(minutes),
  );
const wakeMedNorth = (minutes: number) =>
  place(
    "WakeMed North Hospital",
    "10000 Falls of Neuse Rd, Raleigh, NC 27614",
    "ChIJDY3h0W1XrIkR29K2KmnVOY4",
    "Full hospital in North Raleigh.",
    drive(minutes),
  );
const cedarCreekMiddle = (minutes: number) =>
  place(
    "Cedar Creek Middle School",
    "2228 Cedar Creek Rd, Youngsville, NC 27596",
    "ChIJHT9AojdNrIkR202950r4Hhg",
    "Franklin County Schools",
    drive(minutes),
  );
const franklintonHigh = (minutes: number) =>
  place(
    "Franklinton High School",
    "910 Cedar Creek Rd, Franklinton, NC 27525",
    "ChIJt2jKHWayrYkR1qRln76sNUA",
    "Franklin County Schools",
    drive(minutes),
  );
const wakeForestMiddle = (minutes: number) =>
  place(
    "Wake Forest Middle School",
    "1800 S Main St, Wake Forest, NC 27587",
    "ChIJg6dYTbRRrIkRCPwceUyW6CA",
    "Wake County Public Schools",
    drive(minutes),
  );
const wakeForestHigh = (minutes: number) =>
  place(
    "Wake Forest High School",
    "420 W Stadium Ave, Wake Forest, NC 27587",
    "ChIJL79Z2TNSrIkRE67Mi5VPDP8",
    "Wake County Public Schools",
    drive(minutes),
  );

export const localGuides: Record<GuideSlug, LocalGuideData> = {
  "hidden-lake": {
    name: "Hidden Lake",
    story: {
      heading: "What it's like to live in Hidden Lake.",
      paragraphs: [
        "Some mornings here start at the dock. The lake is 75 acres and private, the kayaks are at the community's own boathouse, and the loudest thing on the water is usually your paddle. There is no public ramp and no parking lot to fight for. It is your own neighborhood.",
        "Hidden Lake is a gated neighborhood of custom homes, set among wooded homesites and rolling ground off Cedar Creek Road. Some homesites run as large as six acres, so there are trees between you and the next house. Residents share the clubhouse, the boathouse, the dock and the kayaks.",
        "Learn one intersection and you know your way around. Turn left on Cedar Creek Road and you are in downtown Franklinton in about 9 minutes, with seafood, a steakhouse, tacos and a brewery along Main Street. Turn right and you are in downtown Youngsville in about the same time, for a deli sandwich and an ice cream cone two doors apart.",
        "It is country living, and it helps to know that going in. The nearest full grocery store is about 10 minutes away, and the bigger shopping is in Wake Forest, about 17. So you run your errands on the way home. Then the gate, then the trees, then quiet.",
        "Homes in Hidden Lake are built one at a time by a small group of custom builders. Russin Homes is one of them.",
      ],
    },
    origin: "163 Forest Bridge Rd, Youngsville, NC 27596",
    originLabel: "Hidden Lake",
    placesHeading: "Where you'll go from Hidden Lake.",
    groups: [
      {
        heading: "Eat and drink",
        places: [
          place(
            "Franko's Italian Steakhouse",
            "27 S Main St, Franklinton, NC 27525",
            "ChIJaQyNAP6zrYkRs01OeLp2DwM",
            "Steaks and Italian on Franklinton's Main Street.",
            drive(8),
          ),
          place(
            "Atlantic Prime Coastal Kitchen",
            "20 S Main St, Franklinton, NC 27525",
            "ChIJoZcisfWzrYkRg0sRwswidYs",
            "Seafood, a few doors from the steakhouse.",
            drive(8),
          ),
          place(
            "Owl's Roost Brewery",
            "20 N Main St, Franklinton, NC 27525",
            "ChIJeYL4cCuzrYkRcrwdJSOcLmc",
            "Franklinton's downtown brewery.",
            drive(9),
          ),
          place(
            "Toros Tacos + Tequila",
            "14 N Main St, Franklinton, NC 27525",
            "ChIJB5JcTeuzrYkREsAKj_YcO1E",
            "Tacos, near the brewery.",
            drive(9),
          ),
          place(
            "Curtsy's Café & Burger Bar",
            "2 N Main St, Franklinton, NC 27525",
            "ChIJsSwpHbGzrYkRGMMgxZNUIug",
            "Burgers in the middle of downtown Franklinton.",
            drive(9),
          ),
          place(
            "IRONBOX Breakfast",
            "4085 US-1, Franklinton, NC 27525",
            "ChIJN769HtOxrYkRlLYT4eVXrs0",
            "Breakfast on US-1.",
            drive(12),
          ),
          charrons(drive(9)),
          scoops(drive(9)),
          warehouseBbq(13),
        ],
      },
      {
        heading: "Parks, trails and water",
        places: [
          luddyPark(10),
          deHart(15),
          joynerPark(16),
          oldeLiberty(16),
          reservoir(17),
          place(
            "Beaverdam at Falls Lake",
            "14600 Creedmoor Rd, Wake Forest, NC 27587",
            "ChIJa0Bq6KP_rIkRHRL5vPIw4F4",
            "Mountain bike trails and a swim beach in season.",
            drive(32),
          ),
        ],
      },
      {
        heading: "Everyday errands",
        places: [
          barretts(7),
          place(
            "Food Lion, Franklinton",
            "33801 US-1, Franklinton, NC 27525",
            "ChIJDwmVR3uyrYkRHkmVyt39nJ8",
            "The closest full grocery store.",
            drive(10),
          ),
          harrisTeeter(17),
          place(
            "Maria Parham Franklin",
            "100 Hospital Dr, Louisburg, NC 27549",
            "ChIJa1JQYvi1rYkRh3tfnBHH4ho",
            "Hospital in Louisburg.",
            drive(21),
          ),
          wakeMedNorth(30),
        ],
      },
    ],
    commute: {
      heading: "The commute from Hidden Lake.",
      intro:
        "Wake Forest is an easy run. Raleigh, RTP and the airport are a real drive, and the time of day matters. Here is what Google Maps shows, with clear roads and at rush hour.",
      rows: [
        downtownWakeForest("16 min", "16 to 22 min"),
        downtownRaleigh("46 min", "45 min to 1 hr 40"),
        rdu("44 min", "50 min to 1 hr 10"),
        rtp("54 min", "55 min to 1 hr 20"),
      ],
    },
    schools: {
      heading: "Schools for Hidden Lake.",
      intro:
        "The current listing for 163 Forest Bridge Road shows these three Franklin County schools. The middle school and high school are both on Cedar Creek Road, the same road you take out of the neighborhood. Assignments can change, so confirm yours with the district before you build.",
      groups: [
        {
          heading: "Assigned schools",
          places: [
            place(
              "Franklinton Elementary School",
              "431 Hillsborough St, Franklinton, NC 27525",
              "ChIJ0wJaD2OyrYkRn7YLWIqStdI",
              "Franklin County Schools",
              drive(8),
            ),
            cedarCreekMiddle(6),
            franklintonHigh(4),
          ],
        },
      ],
      lookup: FRANKLIN_DISTRICT,
    },
  },
  youngsville: {
    name: "Youngsville",
    story: {
      heading: "What it's like to live in Youngsville.",
      paragraphs: [
        "Youngsville began as a railroad stop called Pacific. It was renamed for John Young, who gave the land for the depot, and it was incorporated in 1875. The tracks still run through the middle of town, and Main Street still meets them.",
        "You can spend a whole afternoon on one block. Lunch at Charron's, a cone at Scoops two doors down, then something cold at the Yacht Club or North State Brewing. Burnt Barrel, on West Main, brings in food trucks, live music and trivia. It is the kind of downtown where you park once.",
        "The seasons show up here. Barrett's has the produce, Hill Ridge Farms opens for its fall festival about 4 minutes from Main Street, and the back roads still run past open fields.",
        "Then there is where it sits. Downtown Wake Forest is about 8 minutes south, so the bigger grocery stores, the trails and a second downtown are close. You get more land and a slower street, and you are not giving up much to have it.",
      ],
    },
    origin: "120 E Main St, Youngsville, NC 27596",
    originLabel: "downtown Youngsville",
    placesHeading: "Where you'll go in Youngsville.",
    groups: [
      {
        heading: "Eat and drink",
        places: [
          charrons("On Main Street"),
          scoops("On Main Street"),
          place(
            "North State Brewing",
            "133 E Main St Ste 100, Youngsville, NC 27596",
            "ChIJfaF3HZhNrIkR8ZQAxd3FmJY",
            "Veteran-owned nano-brewery and meadery, opened in September 2026.",
            walk,
          ),
          place(
            "Yacht Club Beverage House",
            "118 E Main St, Youngsville, NC 27596",
            "ChIJt5i21cxTrIkRq5Q2f4vzIXU",
            "Beer and wine, between the deli and the ice cream shop.",
            "On Main Street",
          ),
          place(
            "Burnt Barrel",
            "135 W Main St, Youngsville, NC 27596",
            "ChIJJ0qhQ5xSrIkRlwsc31fWImI",
            "Wine and craft beer, with food trucks, live music and trivia.",
            walk,
          ),
          place(
            "Packhouse Coffee",
            "106 NW Railroad St, Youngsville, NC 27596",
            "ChIJF5BMwZ1SrIkRF838txrVSDM",
            "Drive-thru coffee by the tracks since 2017.",
            walk,
          ),
          place(
            "HomeSlice Tavern",
            "111 E Persimmon St Ste 100, Youngsville, NC 27596",
            "ChIJwaOkVhJNrIkRDg7eeMo2L8U",
            "A tavern just off Main Street.",
            drive(1),
          ),
          place(
            "Pickled Onion",
            "771 Tarboro Rd, Youngsville, NC 27596",
            "ChIJfy4EefFNrIkRhXdxLXO5W0c",
            "Local restaurant out Tarboro Road.",
            drive(4),
          ),
          warehouseBbq(5),
          place(
            "grub smokehouse",
            "14101 Capital Blvd, Youngsville, NC 27596",
            "ChIJFVzkANJTrIkRhnwW-W3xxJI",
            "Smoked meats on Capital Boulevard.",
            drive(6),
          ),
        ],
      },
      {
        heading: "Parks, trails and things to do",
        places: [
          luddyPark(2),
          place(
            "Hill Ridge Farms",
            "703 Tarboro Rd, Youngsville, NC 27596",
            "ChIJQyHcARBNrIkRnQnF9uSS9SE",
            "Farm with a fall festival. Open seasonally, so check dates first.",
            drive(4),
          ),
          place(
            "Flaherty Park",
            "1100 N White St, Wake Forest, NC 27587",
            "ChIJN5vU3RRTrIkRJPs1ahhdsdw",
            "Wake Forest town park on the Youngsville side.",
            drive(5),
          ),
          joynerPark(8),
          reservoir(9),
          oldeLiberty(10),
          deHart(13),
        ],
      },
      {
        heading: "Everyday errands",
        places: [
          barretts(2),
          place(
            "Food Lion, Youngsville",
            "1160 US-1, Youngsville, NC 27596",
            "ChIJFQ_N57lSrIkRCZuFGx0mnTg",
            "The in-town grocery store.",
            drive(5),
          ),
          harrisTeeter(9),
        ],
      },
    ],
    commute: {
      heading: "The commute from Youngsville.",
      intro:
        "US-1 does most of the work. It is quick when it is clear and slow when everyone is on it, so the hour you leave matters. From Silverleaf, downtown Raleigh is about 42 minutes with clear roads and 40 minutes to 1 hr 20 on a weekday morning.",
      rows: [
        downtownWakeForest("8 min", "8 to 12 min"),
        downtownRaleigh("38 min", "35 min to 1 hr 25"),
        rdu("36 min", "40 min to 1 hr 20"),
        rtp("40 min", "40 min to 1 hr 30"),
      ],
    },
    schools: {
      heading: "Schools in and around Youngsville.",
      intro:
        "A Youngsville address can fall in more than one school district, so go by the home and not the town name. Hidden Lake listings show Franklin County schools. The Silverleaf listings on Dovefield Lane show Granville County schools. Assignments can change, so confirm yours with the district.",
      groups: [
        {
          heading: "Near downtown Youngsville",
          places: [
            place(
              "Youngsville Elementary School",
              "125 US-1 ALT, Youngsville, NC 27596",
              "ChIJg_IvZptSrIkR9JJ8JA2wbHc",
              "Franklin County Schools",
              drive(3),
            ),
            place(
              "Long Mill Elementary School",
              "1753 Long Mill Rd, Youngsville, NC 27596",
              "ChIJw92018tSrIkRjxE5PegfgjQ",
              "Franklin County Schools",
              drive(7),
            ),
            cedarCreekMiddle(6),
            franklintonHigh(9),
            place(
              "Youngsville Academy",
              "2045 Hicks Rd, Youngsville, NC 27596",
              "ChIJwyvRPJBSrIkRId24YWMAwzQ",
              "Public charter school. Admission is by application.",
              drive(6),
            ),
          ],
        },
        {
          heading: "From Silverleaf",
          intro:
            "Shown on the current Dovefield Lane listings. Ask Granville County Public Schools for the current middle school.",
          origin: "1123 Dovefield Ln, Youngsville, NC 27596",
          places: [
            place(
              "Tar River Elementary School",
              "2642 Philo White Rd, Franklinton, NC 27525",
              "ChIJV1GzU1GprYkRA50oQxqxfk4",
              "Granville County Public Schools",
              drive(13),
            ),
            place(
              "South Granville High School",
              "701 N Crescent Dr, Creedmoor, NC 27522",
              "ChIJq67SwY0ArYkRHOFVi5Q8GGM",
              "Granville County Public Schools",
              drive(17),
            ),
          ],
        },
      ],
      lookup: FRANKLIN_DISTRICT,
    },
  },
  "wake-forest": {
    name: "Wake Forest",
    story: {
      heading: "What it's like to live in Wake Forest.",
      paragraphs: [
        "Yes, this is where the university started. The college opened here in 1834 and moved to Winston-Salem in 1956. The town kept the name, the old campus and the wide, tree-lined end of North Main Street.",
        "Downtown is White Street, which grew up after the train depot moved here in 1874. Coffee, tapas, a brewery and a piano bar are all on the same few blocks. On Saturday mornings the farmers market sets up behind Town Hall, and it runs all year, not only in tomato season.",
        "When you want to be outside, you have choices. Joyner Park has a pecan grove and three miles of paved trail. The reservoir has a dirt path along the water and room for a kayak. At the south end of town you can pick up the Neuse River Greenway just below Falls Lake Dam and ride 27.5 paved miles.",
        "The Thompson Mill Road homesites sit about 10 minutes from downtown, each on about an acre. Close enough to go back out for dinner, far enough out to have a yard that feels like yours.",
      ],
    },
    origin: "156 S White St, Wake Forest, NC 27587",
    originLabel: "downtown Wake Forest",
    placesHeading: "Where you'll go in Wake Forest.",
    groups: [
      {
        heading: "Eat and drink",
        places: [
          place(
            "Wake Forest Coffee Company",
            "156 S White St, Wake Forest, NC 27587",
            "ChIJmc_TnC9SrIkRImXZ-lgNe_Y",
            "Coffee in the middle of White Street.",
            "On White Street",
          ),
          place(
            "Bodega Tapas, Wine, and Rum",
            "110 S White St, Wake Forest, NC 27587",
            "ChIJUZzbE8xTrIkRujxYdJsdZCc",
            "Small plates and wine.",
            walk,
          ),
          place(
            "White Street Brewing",
            "218 S White St, Wake Forest, NC 27587",
            "ChIJV9PicC9SrIkRogzJF0JGris",
            "The downtown taproom.",
            walk,
          ),
          place(
            "Broadsides",
            "223 S White St, Wake Forest, NC 27587",
            "ChIJa3YehSVTrIkRnmrUzOBgns0",
            "Piano bar.",
            walk,
          ),
          place(
            "Sugar Magnolia Cafe",
            "219 S White St, Wake Forest, NC 27587",
            "ChIJmTYIfC9SrIkRb5wnRlQ-HQ4",
            "Cafe across from the brewery.",
            walk,
          ),
          place(
            "Black & White Coffee",
            "314 Brooks St, Wake Forest, NC 27587",
            "ChIJ0esS-CVSrIkRdsVrUl5L44g",
            "Coffee, one street over on Brooks.",
            walk,
          ),
          place(
            "Over the Falls",
            "419 Brooks St, Wake Forest, NC 27587",
            "ChIJE_IGbC9SrIkRl4-mk3WS8rQ",
            "Downtown restaurant by the Renaissance Centre.",
            drive(2),
          ),
          place(
            "Norse Brewing",
            "203 Brooks St, Wake Forest, NC 27587",
            "ChIJY7ODJiJTrIkRaj6t6WbgglY",
            "Downtown brewery, one street over.",
            walk,
          ),
          place(
            "The Border Restaurant",
            "712 N Main St, Wake Forest, NC 27587",
            "ChIJB31AwDhSrIkRf3bMyAlgW64",
            "Diner for breakfast and lunch.",
            drive(3),
          ),
        ],
      },
      {
        heading: "Parks, trails and water",
        places: [
          reservoir(5),
          joynerPark(6),
          place(
            "Mill Bridge Nature Park",
            "425 Nature Park Dr, Wake Forest, NC 27587",
            "ChIJg0o-itBRrIkR3owNzYXf8SM",
            "Town nature park on the south side.",
            drive(12),
          ),
          place(
            "Neuse River Greenway, north end",
            "12101 Old Falls of Neuse Rd, Wake Forest, NC 27587",
            "ChIJiZecQABXrIkRVsz2QsOA12M",
            "27.5 paved miles along the river, starting below Falls Lake Dam. Check for closures before a long ride.",
            drive(12),
          ),
          place(
            "Forest Ridge Park",
            "2100 Old NC 98 Hwy, Wake Forest, NC 27587",
            "ChIJidVAzZdWrIkRuf_5SaukQiQ",
            "City of Raleigh park on the Falls Lake shoreline.",
            drive(17),
          ),
        ],
      },
      {
        heading: "Errands, markets and culture",
        places: [
          place(
            "Wake Forest Farmers Market",
            "235 S Taylor St, Wake Forest, NC 27587",
            "ChIJHczXiy9SrIkRunFFA7YHH_g",
            "Saturday mornings, all year, behind Town Hall.",
            walk,
          ),
          place(
            "Wake Forest Renaissance Centre",
            "405 Brooks St, Wake Forest, NC 27587",
            "ChIJw4RMpChSrIkRIMJ7utCT3Ms",
            "The town's arts center, with shows and exhibits.",
            drive(2),
          ),
          place(
            "Wake Forest Historical Museum",
            "414 N Main St, Wake Forest, NC 27587",
            "ChIJQwLWbDpSrIkRqW_YSpMU7ao",
            "The college years and the town around them. Free.",
            drive(3),
          ),
          place(
            "Lowes Foods",
            "932 Gateway Commons Cir, Wake Forest, NC 27587",
            "ChIJ7yhrCPZRrIkRYL-aTXTAxsA",
            "Grocery at Gateway Commons.",
            drive(7),
          ),
          place(
            "Wegmans",
            "11051 Ligon Mill Rd, Wake Forest, NC 27587",
            "ChIJAfJOSc5RrIkRMFVRmB86dyU",
            "The big grocery run.",
            drive(8),
          ),
          wakeMedNorth(16),
        ],
      },
    ],
    commute: {
      heading: "The commute from Wake Forest.",
      intro:
        "Capital Boulevard is the main way south, and it has a mood. At 7:30 on a weekday a trip can take twice as long as it does with clear roads. Here is what Google Maps shows for both.",
      rows: [
        downtownRaleigh("34 min", "30 min to 1 hr 20"),
        rdu("31 min", "30 min to 1 hr 10"),
        rtp("35 min", "35 min to 1 hr 15"),
      ],
      note: "NCDOT plans to rebuild Capital Boulevard (US-1) as a freeway through this stretch. Its November 2026 update has construction on the first sections scheduled to begin in 2031.",
    },
    schools: {
      heading: "Schools for Thompson Mill Road and Wake Forest.",
      intro:
        "The current listing for 7613 Thompson Mill Road shows the first three Wake County schools below. Wake County assigns schools by address, and assignments can change, so look up your exact address before you build.",
      groups: [
        {
          heading: "From Thompson Mill Road",
          origin: "7613 Thompson Mill Rd, Wake Forest, NC 27587",
          places: [
            place(
              "Forest Pines Elementary School",
              "11455 Forest Pines Dr, Raleigh, NC 27614",
              "ChIJA2V3mT9RrIkRLZDczWmatXs",
              "Wake County Public Schools",
              drive(8),
            ),
            wakeForestMiddle(11),
            wakeForestHigh(9),
          ],
        },
        {
          heading: "Other schools near downtown",
          places: [
            place(
              "Wake Forest Magnet Elementary School",
              "406 S Main St, Wake Forest, NC 27587",
              "ChIJBSBEny5SrIkRBLbJ2lp0pMw",
              "Wake County magnet school.",
              drive(2),
            ),
            place(
              "Franklin Academy",
              "604 S Franklin St, Wake Forest, NC 27587",
              "ChIJ9c5v8CdSrIkRsBMoCSDirB8",
              "Public charter school. Admission is by application.",
              drive(3),
            ),
            place(
              "Heritage High School",
              "1150 Forestville Rd, Wake Forest, NC 27587",
              "ChIJJ7d7N8NTrIkRb4boo6wBnAs",
              "Wake County Public Schools",
              drive(10),
            ),
          ],
        },
      ],
      lookup: WAKE_LOOKUP,
    },
  },
  raleigh: {
    name: "Raleigh",
    story: {
      heading: "What it's like to live in Raleigh.",
      paragraphs: [
        "Raleigh is a capital city that still feels like a big town with good trees. You can have dim sum and a beer on Blount Street, walk past the State Capitol, and be standing in an open field at Dix Park with the skyline in front of you about 7 minutes later.",
        "People here use the outdoors on ordinary days. The city has more than 100 miles of greenway. Umstead State Park has more than 5,000 acres of woods between Raleigh and the airport, and Lake Johnson and Shelley Lake both have loops you can finish before work.",
        "The free things are the good things. The art museum's 164-acre park, the natural sciences museum, and the State Farmers Market, which is open every day of the year. Pullen Park has been open since 1887, and the carousel and the train still run.",
        "Where your lot sits changes the whole picture. An older street near downtown and a wooded lot up north are two very different days. Before you buy, drive to work from the lot at the hour you would really leave. That tells you more than any map.",
      ],
    },
    origin: "1 E Edenton St, Raleigh, NC 27601",
    originLabel: "the State Capitol downtown",
    placesHeading: "Where you'll go in Raleigh.",
    groups: [
      {
        heading: "Eat and drink",
        places: [
          place(
            "Brewery Bhavana",
            "218 S Blount St, Raleigh, NC 27601",
            "ChIJcQXpgHJfrIkROVJBrp1DgEc",
            "Dim sum and house-brewed beer.",
            drive(2),
          ),
          place(
            "Bida Manda",
            "222 S Blount St, Raleigh, NC 27601",
            "ChIJlWbxhnJfrIkRo-BLTzK6XQg",
            "Laotian cooking, next door to Bhavana.",
            drive(2),
          ),
          place(
            "Poole's",
            "428 S McDowell St, Raleigh, NC 27601",
            "ChIJG7DCGnFfrIkRvFlTUG3CZXw",
            "Downtown diner. Order the macaroni au gratin.",
            drive(3),
          ),
          place(
            "Second Empire",
            "330 Hillsborough St, Raleigh, NC 27603",
            "ChIJI5JTm29frIkRPpzgRTTHd0A",
            "White-tablecloth dinner in a restored Victorian house.",
            drive(3),
          ),
          place(
            "Crawford and Son",
            "618 N Person St, Raleigh, NC 27604",
            "ChIJB0Ua-D9frIkRgVxQhp4HurQ",
            "Neighborhood restaurant on Person Street.",
            drive(3),
          ),
          place(
            "321 Coffee",
            "615 Hillsborough St, Raleigh, NC 27603",
            "ChIJJYS4Yi1frIkRztV_23JKTC4",
            "Coffee shop that employs people with intellectual and developmental disabilities.",
            drive(4),
          ),
          place(
            "Stanbury",
            "938 N Blount St, Raleigh, NC 27604",
            "ChIJ87AbtUBfrIkR-i9mC2vw2ro",
            "Dinner spot just north of downtown.",
            drive(5),
          ),
          place(
            "Irregardless",
            "901 W Morgan St, Raleigh, NC 27603",
            "ChIJAzfRkGJfrIkR3loSk72uBfg",
            "A Raleigh name since 1975.",
            drive(6),
          ),
          place(
            "Brodeto",
            "2201 Iron Works Dr Ste 137, Raleigh, NC 27604",
            "ChIJY0AJ3vxfrIkReadn9dEU_C8",
            "Adriatic-style seafood at Iron Works.",
            drive(8),
          ),
        ],
      },
      {
        heading: "Parks, trails and lakes",
        places: [
          place(
            "Dix Park",
            "1030 Richardson Dr, Raleigh, NC 27603",
            "ChIJSVjAN39frIkRW9-Y_fI0q-4",
            "308 acres with skyline views and the 18.5-acre Gipson Play Plaza.",
            drive(7),
          ),
          place(
            "Pullen Park",
            "520 Ashe Ave, Raleigh, NC 27606",
            "ChIJdWMB44X1rIkR8x_gTt_Tobg",
            "Carousel, miniature train and a pond. Opened in 1887.",
            drive(8),
          ),
          place(
            "Lake Johnson",
            "4601 Avent Ferry Rd, Raleigh, NC 27606",
            "ChIJF1nRfeb0rIkRcOIaLLNq5jc",
            "A 150-acre lake with paved and dirt trail, and boats to rent in season.",
            drive(14),
          ),
          place(
            "Shelley Lake",
            "1400 W Millbrook Rd, Raleigh, NC 27612",
            "ChIJR_TOeP9YrIkRqaNmjCsNn5E",
            "A paved loop of about two miles in North Raleigh.",
            drive(17),
          ),
          place(
            "Umstead State Park",
            "8801 Glenwood Ave, Raleigh, NC 27617",
            "ChIJL7C1g7TwrIkRj8ymStBSWYI",
            "34.5 miles of hiking and 13 miles of bike trail.",
            drive(25),
          ),
          place(
            "Durant Nature Preserve",
            "8305 Camp Durant Rd, Raleigh, NC 27614",
            "ChIJpTy5S19XrIkReRU-PDs9a-M",
            "237 acres and two small lakes at a former scout camp.",
            drive(25),
          ),
        ],
      },
      {
        heading: "Markets, museums and shopping",
        places: [
          place(
            "NC Museum of Natural Sciences",
            "11 W Jones St, Raleigh, NC 27601",
            "ChIJo_wdGWxfrIkRPvgSndgXAIk",
            "Free, and a block from the Capitol. Closed Mondays.",
            walk,
          ),
          place(
            "Marbles Kids Museum",
            "201 E Hargett St, Raleigh, NC 27601",
            "ChIJQ-TWbW1frIkRhsxjww62Wow",
            "Hands-on museum downtown.",
            drive(2),
          ),
          place(
            "State Farmers Market",
            "1201 Agriculture St, Raleigh, NC 27603",
            "ChIJxVCmVnn1rIkRsADIqUY_PM4",
            "Produce, plants and breakfast, open every day.",
            drive(9),
          ),
          place(
            "NC Museum of Art",
            "2110 Blue Ridge Rd, Raleigh, NC 27607",
            "ChIJa2hvU9P1rIkRQaI7E_xzG4Q",
            "Free galleries and a 164-acre park with trails and sculpture.",
            drive(13),
          ),
          place(
            "North Hills",
            "4321 Lassiter at North Hills Ave, Raleigh, NC 27609",
            "ChIJHzfRLJdYrIkR5gijRSbW-KA",
            "Shops, restaurants and a Saturday market in season.",
            drive(13),
          ),
          place(
            "Duke Raleigh Hospital",
            "3400 Wake Forest Rd, Raleigh, NC 27609",
            "ChIJsfyN6d1YrIkRypN9yuczoRQ",
            "Full hospital on Wake Forest Road.",
            drive(12),
          ),
        ],
      },
    ],
    commute: {
      heading: "The commute from downtown Raleigh.",
      intro:
        "These times start at the State Capitol. Yours will depend on the lot, so open any of them in Google Maps and change the starting point to the address you are considering.",
      rows: [
        rtp("24 min", "24 to 40 min"),
        rdu("20 min", "18 to 30 min"),
        downtownWakeForest("34 min", "26 min to 1 hr"),
      ],
    },
    schools: {
      heading: "Schools in Raleigh go by the address.",
      intro:
        "Wake County assigns schools by street address, and two lots a few blocks apart can have different schools. Look up the exact address before you buy a lot. Magnet and charter schools take applications.",
      groups: [],
      lookup: WAKE_LOOKUP,
    },
  },
};

export const mapsDirections = (origin: string, to: Pick<Place, "name" | "address" | "placeId">) => {
  const params = new URLSearchParams({
    api: "1",
    origin,
    destination: to.address.startsWith(to.name) ? to.address : `${to.name}, ${to.address}`,
    destination_place_id: to.placeId,
    travelmode: "driving",
  });
  return `https://www.google.com/maps/dir/?${params}`;
};
