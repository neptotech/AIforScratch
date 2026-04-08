// Magick: Day of Week Calculator
// This project asks for your date of birth and tells you what day of the week you were born using math

looks.say("Welcome to Magick!");
control.wait(1);

// Ask for month
sensing.ask("What month were you born? (1-12)");
let month = sensing.answer();

// Ask for day
sensing.ask("What day were you born? (1-31)");
let day = sensing.answer();

// Ask for year
sensing.ask("What year were you born? (YYYY)");
let year = sensing.answer();

// Validate inputs
if (month < 1 || month > 12) {
    looks.say("Invalid month!");
    control.wait(2);
}

if (day < 1 || day > 31) {
    looks.say("Invalid day!");
    control.wait(2);
}

// Zeller's Congruence Algorithm (without built-in functions)
// Calculate what day of the week the date was

// Adjust month and year for algorithm (Jan and Feb count as months 13 and 14 of previous year)
let m = month;
let y = year;

if (month < 3) {
    m = month + 12;
    y = year - 1;
}

// Century and year of century
let k = math.mod(y,100);      // Year of century
let j = y / 100;      // Century (simplified division)

// Perform integer division for century
let j_int = 0;
let temp = y;
while (temp >= 100) {
    temp = temp - 100;
    j_int = j_int + 1;
}

// Zeller's formula: h = (day + floor(13*(month+1)/5) + k + floor(k/4) + floor(j/4) - 2*j) mod 7
// We'll compute each part separately

// h = day
let h = day;

// Add floor(13*(month+1)/5)
let numerator = 13 * (m + 1);
let division = 0;
while (numerator >= 5) {
    numerator = numerator - 5;
    division = division + 1;
}
h = h + division;

// Add k (year of century)
h = h + k;

// Add floor(k/4)
let k_div_4 = 0;
let k_temp = k;
while (k_temp >= 4) {
    k_temp = k_temp - 4;
    k_div_4 = k_div_4 + 1;
}
h = h + k_div_4;

// Add floor(j/4)
let j_div_4 = 0;
let j_temp = j_int;
while (j_temp >= 4) {
    j_temp = j_temp - 4;
    j_div_4 = j_div_4 + 1;
}
h = h + j_div_4;

// Subtract 2*j
h = h - (2 * j_int);

// Get modulo 7
let day_number = h;
while (day_number < 0) {
    day_number = day_number + 7;
}
while (day_number >= 7) {
    day_number = day_number - 7;
}

// Convert to day name (0=Saturday, 1=Sunday, 2=Monday, ... in Zeller's)
let day_name = "";

if (day_number == 0) {
    day_name = "Saturday";
}

if (day_number == 1) {
    day_name = "Sunday";
}

if (day_number == 2) {
    day_name = "Monday";
}

if (day_number == 3) {
    day_name = "Tuesday";
}

if (day_number == 4) {
    day_name = "Wednesday";
}

if (day_number == 5) {
    day_name = "Thursday";
}

if (day_number == 6) {
    day_name = "Friday";
}

// Display result
let result = operation.join("You were born on a ", day_name, "!");
looks.say(result);
control.wait(4);

looks.say("How magical!");
