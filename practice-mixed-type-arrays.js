// Task 1: Create the Profile
// Creating the user profile array
let userProfile = [
  "John Doe",                     // User name
  30,                             // Age
  true,                           // Subscription status
  "New York, USA",               // User's location
  ["gaming", "photography"]      // User's hobbies
];

// Task 2: Access and Log Profile Details
// Logging the user's name
console.log("User's Name:", userProfile[0]);

// Logging the second hobby
console.log("Second Hobby:", userProfile[4][1]);

// Task 3: Modify the Profile

// Update the user's age
userProfile[1] = 31;

// Add a new hobby to the hobbies array
userProfile[4].push("traveling");

// Task 4: Display the Updated Profile

console.log("Updated Profile:", userProfile);

// Output Sample

User's Name: John Doe
Second Hobby: photography
Updated Profile: [
  'John Doe',
  31,
  true,
  'New York, USA',
  [ 'gaming', 'photography', 'traveling' ]
]


