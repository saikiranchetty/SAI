# Javascript Coding Question Bank

*Total Questions: 59*
*Generated on: 31/5/2026*

---

### 1. Track Progress in a 3-Track Playlist

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** N/A

**Description:**

Task:An audio player plays three tracks in sequence. Each track has a fixed length (in seconds). At a given moment, you know the total number of seconds that have been played since the playlist started. Write a JavaScript program using variables to determine, for each of the three tracks, how many seconds have been listened to and how many seconds remain.

Input Format:Four space-separated integers: length1 length2 length3 totalPlayed

Output Format:Six space-separated integers: listened1 remaining1 listened2 remaining2 listened3 remaining3

Example 1:Input:
30 20 10 35
Output:
30 0 5 15 0 10
Explanation:
Total played = 35. Track 1: listened 30, remaining 0. 5 seconds leftover go into Track 2: listened 5, remaining 15. No time left for Track 3: listened 0, remaining 10.

Example 2:Input:
50 50 50 120
Output:
50 0 50 0 20 30
Explanation:
Total played = 120. Track 1 and 2 play fully: listened 50 each, remaining 0. 20 seconds into Track 3: listened 20, remaining 30.

Constraint:0 ≤ length1, length2, length3 ≤ 100000 ≤ totalPlayed ≤ length1 + length2 + length3

---

### 2. Tournament Potions Tracker

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** N/A

**Description:**

Task:In the Realm of Auran, the Guild of Alchemists organizes a tournament among N alchemists over R days. Each alchemist starts with a certain number of potions. Every day they either brew new potions (a positive change) or consume spoils (a negative change). If at any point an alchemist’s potion count falls below zero, it resets to zero immediately. Given the initial potion counts and the daily changes for each alchemist, determine their final potion counts after R days.

Input Format:The first line contains two integers N and R, the number of alchemists and the number of days. The second line contains N integers, the initial potion count for each alchemist. This is followed by R lines, each containing N integers representing the daily change in potions for each alchemist on that day.

Output Format:Output a single line with N integers: the final potion count of each alchemist after R days, in order, separated by spaces.

Example 1:Input:
3 3
10 5 7
5 -3 0
-10 10 3
0 0 -8
Output:
5 12 2
Explanation:
Day 1: [15, 2, 7]
Day 2: [5, 12, 10] (15−10, 2+10, 7+3)
Day 3: [5, 12, 2] (no changes for first two, 10−8 for third)

Example 2:Input:
2 2
0 1
-1 -2
5 -3
Output:
5 0
Explanation:
Day 1: [0, 0] (both drop below zero and reset)
Day 2: [5, 0] (0+5, 0−3 resets to 0)

Constraint:1 ≤ N ≤ 1001 ≤ R ≤ 500 ≤ initial potions ≤ 1000-500 ≤ daily change ≤ 500

---

### 3. Swap Two Variables Without an Extra Variable

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** N/A

**Description:**

Task:Given two integers a and b, swap their values without using any extra variable and print the swapped values.

Input Format:A single line containing two space-separated integers, a and b.

Output Format:A single line containing two space-separated integers representing the values of a and b after swapping.

Example 1:Input:
3 5
Output:
5 3
Explanation:
The values of a and b are swapped; a becomes 5 and b becomes 3 without using another variable.

Example 2:Input:
-10 20
Output:
20 -10
Explanation:
Negative and positive values are correctly swapped; a becomes 20 and b becomes -10.

Constraint:-10^9 ≤ a, b ≤ 10^9

---

### 4. Spaceship Thrust Simulation

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** N/A

**Description:**

Task:A spaceship on a 1D course must reach a checkpoint at distance D units from its starting point. It starts at position 0, speed 0, and has F units of fuel. You are given a sequence of N one-second commands ('T' for thrust, 'B' for brake, 'C' for coast). For each command:
- If the command is 'T' and there is at least one unit of fuel, increase the speed by M units and decrease fuel by 1; if no fuel remains, treat 'T' as 'C'.
- If the command is 'B', decrease the speed by B units (not below 0).
- If the command is 'C', decrease the speed by R units (not below 0).
Then move the spaceship forward by its current speed (position += speed). The simulation stops when the position reaches or exceeds D, or after all commands. Determine whether the spaceship reaches the checkpoint. If so, report the time (in seconds) when it first reaches or exceeds D and its remaining fuel. Otherwise, report its final position, speed, and remaining fuel after all commands.

Input Format:The first line contains six space-separated integers: D F M B R N. The second line contains a string of N characters, each 'T', 'B', or 'C'.

Output Format:If the spaceship reaches or exceeds distance D, output "YES T F_rem" where T is the time step when it reaches or exceeds D, and F_rem is remaining fuel. Otherwise, output "NO P S F_rem" where P is final position, S is final speed, and F_rem is remaining fuel.

Example 1:Input:
30 3 5 1 2 6
TTCTTC
Output:
YES 4 0
Explanation:
t1: T→speed=5,fuel=2,pos=5; t2: T→speed=10,fuel=1,pos=15; t3: C→speed=8,pos=23; t4: T→speed=13,fuel=0,pos=36 (>=30, reached).

Example 2:Input:
100 3 5 2 1 6
TTCCCC
Output:
NO 45 6 1
Explanation:
t1: T→speed=5,fuel=2,pos=5; t2: T→speed=10,fuel=1,pos=15; t3: C→speed=9,pos=24; t4: C→speed=8,pos=32; t5: C→speed=7,pos=39; t6: C→speed=6,pos=45 (final).

Constraint:1 ≤ D ≤ 10^60 ≤ F ≤ 10^61 ≤ M, B, R ≤ 1001 ≤ N ≤ 10^5The commands string has length N and contains only 'T', 'B', 'C'.

---

### 5. Weekly Step Counter

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:The FitLife app records how many steps a user takes each day from Monday to Sunday. Write a JavaScript program that declares seven variables—mondaySteps, tuesdaySteps, wednesdaySteps, thursdaySteps, fridaySteps, saturdaySteps, and sundaySteps—to store daily counts read from input. Then, declare a variable totalSteps to sum all seven values and output totalSteps.

Input Format:A single line containing seven non-negative integers separated by spaces, representing steps for Monday through Sunday.

Output Format:A single integer: the total number of steps taken during the week.

Example 1:Input:
10000 12000 9000 15000 11000 8000 7000
Output:
72000
Explanation:
Sum of daily steps: 10000 + 12000 + 9000 + 15000 + 11000 + 8000 + 7000 = 72000.

Example 2:Input:
0 0 0 0 0 0 0
Output:
0
Explanation:
All daily counts are 0, so the total is 0.

Constraint:Each daily step count is between 0 and 100000.Exactly seven integers are provided in the input.

---

### 6. Update Variables with Assignment Operators

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:Given initial integer variables a, b, and c, and update values x, y, z, apply the assignment operations a += x, b -= y, and c *= z. Output the final values of a, b, and c.

Input Format:Six space-separated integers: a b c x y z

Output Format:Three space-separated integers representing the final values of a, b, and c

Example 1:Input:
5 10 3 2 4 5
Output:
7 6 15
Explanation:
a = 5 + 2 = 7, b = 10 - 4 = 6, c = 3 * 5 = 15

Example 2:Input:
-2 0 4 3 5 -1
Output:
1 -5 -4
Explanation:
a = -2 + 3 = 1, b = 0 - 5 = -5, c = 4 * (-1) = -4

Constraint:-1000

---

### 7. Password Strength Validator

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** N/A

**Description:**

Task:At NovaTech, new accounts require a secure password. A password is considered strong if all of the following are true:
- Length between 8 and 20 characters inclusive
- At least one lowercase letter
- At least one uppercase letter
- At least one digit
- At least one special character from !@#$%^&*()
- No whitespace characters
Write a JavaScript program that reads a password string and outputs "Strong" if it satisfies all criteria or "Weak" otherwise.

Input Format:A single line containing the password string to evaluate.

Output Format:Print "Strong" or "Weak" based on the password strength.

Example 1:Input:
A1b!cDeF
Output:
Strong
Explanation:
Length is 8, contains uppercase, lowercase, digit, special character, and no whitespace.

Example 2:Input:
Abc1! def
Output:
Weak
Explanation:
Contains a whitespace character, violating the no-whitespace rule.

Constraint:1 ≤ password.length ≤ 100Password consists of ASCII characters with codes 32 to 126 (printable characters)

---

### 8. Keyword Detection in User Search Queries

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** N/A

**Description:**

Task:You are building a search feature that adjusts filters based on keywords detected in a user's search query. Your system receives a comma-separated list of relevant keywords and the user's query string. Determine which of these keywords appear in the query (case-insensitive match). Return the matched keywords in the order they were listed, separated by commas. If no keywords are found, return "No keywords found".

Input Format:The first line contains a comma-separated list of keywords. The second line contains the user's query string.

Output Format:A single line containing either the matched keywords separated by commas or the string "No keywords found".

Example 1:Input:
sale,discount,offer
Huge DISCOUNT on all items! Don't miss this offer.
Output:
discount,offer
Explanation:
The query contains "DISCOUNT" and "offer" (case-insensitive), in the order they appear in the keyword list.

Example 2:Input:
urgent,help,question
I need immediate assistance.
Output:
No keywords found
Explanation:
None of the keywords "urgent", "help", or "question" appear in the query.

Constraint:1 ≤ number of keywords ≤ 100Each keyword consists of only alphabetic characters and is non-empty1 ≤ length of the query string ≤ 1000Matching is case-insensitive

---

### 9. String Compression Using Character Counts

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** N/A

**Description:**

Task:Given a string s consisting of uppercase and lowercase English letters, compress it by replacing each sequence of consecutive identical characters with the character followed by the number of its occurrences. Return the resulting compressed string.

Input Format:A single line containing the string s.

Output Format:A single string representing the compressed form of s.

Example 1:Input:
aabcccccaaa
Output:
a2b1c5a3
Explanation:
Groups: 'aa' -> a2, 'b' -> b1, 'ccccc' -> c5, 'aaa' -> a3.

Example 2:Input:
abcdef
Output:
a1b1c1d1e1f1
Explanation:
Each character appears once.

Constraint:1 s consists of lowercase and uppercase English letters only.

---

### 10. Username Formatter for Chat App

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:In a chat application, when users send messages, their raw username input may include extra spaces and inconsistent casing. To ensure a clean display, the app must format the username by trimming leading and trailing spaces, converting all characters to lowercase, then capitalizing only the first character. Write a program that reads a raw username and a message, applies this formatting to the username, and outputs the formatted username followed by a colon, a space, and the original message.

Input Format:Two lines. The first line contains the raw username. The second line contains the message content.

Output Format:A single line in the format ": ".

Example 1:Input:
  ALIce  
Hello, world!
Output:
Alice: Hello, world!
Explanation:
After trimming and lowercasing '  ALIce  ' becomes 'alice', then capitalizing the first letter yields 'Alice'.

Example 2:Input:
bob
Hi there
Output:
Bob: Hi there
Explanation:
The username 'bob' is already trimmed and lowercased, capitalizing the first letter yields 'Bob'.

Constraint:Raw username length before trimming: 1 to 100 characters.Formatted username length after trimming: 1 to 30 characters.Message length: 0 to 200 characters.Username consists of alphabetic characters and spaces only.

---

### 11. Sentence Word Counter

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:Imagine a text editor plugin that displays the word count of each sentence once the user finishes typing. Given a single line representing the sentence input, compute how many words it contains. A word is any sequence of non-space characters separated by one or more ASCII space characters (' '). Leading, trailing, or multiple spaces between words should not affect the count.

Input Format:One line containing the sentence typed by the user.

Output Format:A single integer: the number of words in the sentence.

Example 1:Input:
Hello, world!
Output:
2
Explanation:
Two words: "Hello," and "world!".

Example 2:Input:
  JavaScript   is  fun  
Output:
3
Explanation:
Words are "JavaScript", "is", and "fun" after trimming and splitting by spaces.

Constraint:The sentence length is between 0 and 1000 characters.The sentence may include letters, digits, punctuation, and spaces.Only the ASCII space character (' ') separates words.An empty or all-space sentence should result in a count of 0.

---

### 12. Count Vowels and Consonants in a String

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:Given a string S consisting only of English alphabet letters, count the number of vowels and consonants in S and output the two counts.

Input Format:A single line containing the string S.

Output Format:Two integers separated by a space: the number of vowels followed by the number of consonants.

Example 1:Input:
hello
Output:
2 3
Explanation:
Vowels: e, o (2). Consonants: h, l, l (3).

Example 2:Input:
AaEeIiOoUuXYZ
Output:
10 3
Explanation:
Vowels: A, a, E, e, I, i, O, o, U, u (10). Consonants: X, Y, Z (3).

Constraint:S consists of only uppercase and lowercase English letters.1 ≤ length of S ≤ 10^5

---

### 13. Tournament Bonus Score Calculator

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** N/A

**Description:**

Task:In a fantasy tournament, each player’s raw score yields a final result according to these rules:
- If the score is greater than 100, the final score is doubled (raw score * 2).
- If the score is between 0 and 50 inclusive, add 10 bonus points.
- If the score is between 51 and 100 inclusive, add 25 bonus points.
- If the score is negative, the player is disqualified (no final score).
Given a list of players with their raw scores, compute and report each player’s final score or disqualification status.

Input Format:The first line contains an integer n, the number of players. Each of the next n lines contains a player’s name (string without spaces) and an integer raw score, separated by a space.

Output Format:For each player, output a line in the format "Name: Result" where Result is either the final score (integer) or the word Disqualified.

Example 1:Input:
3
Alice 45
Bob 105
Charlie -3
Output:
Alice: 55
Bob: 210
Charlie: Disqualified
Explanation:
Alice’s score 45 is between 0–50, so final = 45 + 10 = 55. Bob’s score 105 > 100, so final = 105 * 2 = 210. Charlie’s score is negative, so Disqualified.

Example 2:Input:
4
Dave 50
Eve 51
Frank 100
Grace 0
Output:
Dave: 60
Eve: 76
Frank: 125
Grace: 10
Explanation:
Dave’s 50 ⇒ +10 = 60. Eve’s 51 ⇒ +25 = 76. Frank’s 100 ⇒ +25 = 125. Grace’s 0 ⇒ +10 = 10.

Constraint:1 Player name contains 1 to 20 English letters without spaces-1000

---

### 14. Assign Grade Based on Marks

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** N/A

**Description:**

Task:Write a JavaScript program that reads a student's marks (an integer between 0 and 100) and prints the corresponding grade based on the following criteria:
- Marks >= 90: A
- Marks >= 75: B
- Marks >= 50: C
- Marks

Input Format:A single integer representing the student's marks.

Output Format:A single string denoting the grade (A, B, C, or Fail).

Example 1:Input:
92
Output:
A
Explanation:
92 is >= 90, so the grade is A.

Example 2:Input:
47
Output:
Fail
Explanation:
47 is

Constraint:0 marks is an integer

---

### 15. Smart Home Emergency Alerts

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** N/A

**Description:**

Task:The central controller of a smart home receives a sensor report as a JSON string containing the following keys:
- temperature (integer)
- smokeLevel (integer)
- waterLeakDetected (boolean)
- gasLeakLevel (integer)
- humidity (integer)
- doorStatus (string, "OPEN" or "CLOSED")
- timeOfDay (integer, 0–23)

Parse the JSON and output exactly one alert string according to these nested conditions:
1. If smokeLevel > 5:
   - If smokeLevel > 10, output "Critical FireAlert"
   - Else, output "FireAlert"
2. Else if gasLeakLevel > 7:
   - If gasLeakLevel > 10, output "Critical GasLeakAlert"
   - Else, output "GasLeakAlert"
3. Else if waterLeakDetected is true and humidity > 70, output "FloodAlert"
4. Else if doorStatus is "OPEN" and (timeOfDay >= 22 or timeOfDay

Input Format:A single line containing a JSON string representing the sensor report.

Output Format:A single line with the chosen alert string.

Example 1:Input:
{"temperature":95,"smokeLevel":12,"waterLeakDetected":false,"gasLeakLevel":3,"humidity":50,"doorStatus":"CLOSED","timeOfDay":9}
Output:
Critical FireAlert
Explanation:
smokeLevel is 12 (>10), so the system issues "Critical FireAlert" under the smoke priority rule.

Example 2:Input:
{"temperature":68,"smokeLevel":0,"waterLeakDetected":false,"gasLeakLevel":0,"humidity":45,"doorStatus":"OPEN","timeOfDay":23}
Output:
DoorLeftOpenAlert
Explanation:
No hazards detected and the door is open at 23 (night hours), so "DoorLeftOpenAlert" is issued.

Constraint:temperature is an integer in [0,150]smokeLevel and gasLeakLevel are integers in [0,20]humidity is an integer in [0,100]waterLeakDetected is a booleandoorStatus is either "OPEN" or "CLOSED"timeOfDay is an integer in [0,23]

---

### 16. Determining Exam Submission Status

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** N/A

**Description:**

Task:RapidAssess evaluates each exam submission using fixed thresholds: passing score is 60, review score is 40, and a maximum of 2 retake attempts is allowed. The evaluation rules are:
1. If the candidate is flagged for cheating (true), the status is Review.
2. Else if the number of previous retake attempts exceeds 2, the status is Fail.
3. Else if the score is at least 60 and time spent does not exceed the allowed exam duration, the status is Pass.
4. Else if the score is at least 60 but time spent exceeds the allowed duration, the status is Review.
5. Else if the score is at least 40, the status is Review.
6. Otherwise, the status is Fail.
Write a program that reads a candidate record and prints the submission status.

Input Format:A single line with five space-separated values: score (integer), time spent in minutes (integer), number of previous retake attempts (integer), cheating flag ("true" or "false"), and allowed exam duration in minutes (integer).

Output Format:A single word: Pass, Review, or Fail.

Example 1:Input:
82 55 1 false 60
Output:
Pass
Explanation:
Score ≥ 60, time spent (55) ≤ duration (60), retakes ≤ 2, not flagged → Pass.

Example 2:Input:
50 45 1 false 60
Output:
Review
Explanation:
Score ≥ 40 but

Constraint:0 ≤ score ≤ 1000 ≤ time spent ≤ 100000 ≤ number of retake attempts ≤ 100cheating flag is either "true" or "false"1 ≤ allowed exam duration ≤ 10000

---

### 17. Access Permission Determination

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** N/A

**Description:**

Task:Write a JavaScript program that determines if a user is granted access based on age, role, and accountStatus. Apply the following rules: If accountStatus is 'banned', deny access. If accountStatus is 'pending', grant access only to 'editor' users aged at least 18. If accountStatus is 'active', 'admin' and 'editor' users must be at least 18, while 'viewer' users must be at least 13. Otherwise, deny access.

Input Format:The first line contains an integer age.
The second line contains a string role ("admin", "editor", or "viewer").
The third line contains a string accountStatus ("active", "pending", or "banned").

Output Format:Print "Access granted" if the user meets the criteria; otherwise, print "Access denied".

Example 1:Input:
20
editor
pending
Output:
Access granted
Explanation:
Editor with pending status and age 20 (≥18) is allowed.

Example 2:Input:
12
viewer
active
Output:
Access denied
Explanation:
Viewer must be at least 13 for active status.

Constraint:0 ≤ age ≤ 120role ∈ {"admin","editor","viewer"}accountStatus ∈ {"active","pending","banned"}

---

### 18. Traffic Signal Controller

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:The city traffic control center monitors a sequence of traffic light colors at different intersections and needs to instruct drivers accordingly. Write a program that reads a list of signal colors and outputs the action for each: “Stop” for red, “Caution” for yellow, “Go” for green, and “Invalid signal” for any other color.

Input Format:The first line contains an integer N, the number of signals. Each of the next N lines contains a single lowercase string representing the signal color.

Output Format:For each input signal, output its corresponding action on a new line.

Example 1:Input:
3
red
green
yellow
Output:
Stop
Go
Caution
Explanation:
red → Stop, green → Go, yellow → Caution

Example 2:Input:
4
blue
green
yellow
purple
Output:
Invalid signal
Go
Caution
Invalid signal
Explanation:
blue and purple are not recognized colors, so they yield “Invalid signal”

Constraint:1 ≤ N ≤ 1000Each signal color is a non-empty lowercase string

---

### 19. Number Classification

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:Given an integer N, use if-else statements to determine if N is positive, negative, or zero, and whether it is even or odd.

Input Format:A single integer N.

Output Format:Print two lines: the first line is "Positive", "Negative", or "Zero" based on the sign of N. The second line is "Even" or "Odd" based on the parity of N.

Example 1:Input:
-3
Output:
Negative
Odd
Explanation:
-3 is negative and odd.

Example 2:Input:
0
Output:
Zero
Even
Explanation:
0 is zero and even.

Constraint:-10^9 N is an integer.

---

### 20. Object Property Updater

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** N/A

**Description:**

Task:Write a JavaScript function that receives an initial object and an array of update instructions. Each instruction is an object with a 'type' field ('add', 'update', 'delete'), a 'key' string, and for 'add'/'update' a 'value'. Apply each instruction in order to the object: 'add' sets the key to the value, 'update' changes the value only if the key exists, and 'delete' removes the key if present. Return the final object after all instructions.

Input Format:The function is invoked with two arguments:
1. initialObj: an object with string keys and string/number/boolean values.
2. instructions: an array of instruction objects.

Output Format:Return the updated object after applying all instructions.

Example 1:Input:
{"initialObj":{"a":1,"b":2},"instructions":[{"type":"add","key":"c","value":3},{"type":"update","key":"a","value":4},{"type":"delete","key":"b"}]}
Output:
{"a":4,"c":3}
Explanation:
Added c:3, updated a to 4, and deleted b.

Example 2:Input:
{"initialObj":{"x":"hello"},"instructions":[{"type":"update","key":"y","value":"test"},{"type":"delete","key":"x"},{"type":"add","key":"z","value":"world"}]}
Output:
{"z":"world"}
Explanation:
Update ignored for non-existent key y, x deleted, and z added.

Constraint:1 0 Keys are non-empty strings of length Values are strings, numbers, or booleansinstruction.type ∈ {'add', 'update', 'delete'}For 'add' and 'update', each instruction contains a 'value' field

---

### 21. Nested Role-Based Permission Checker

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** N/A

**Description:**

Task:In an enterprise web platform, roles control access to various resources. Each role includes its own permissions and can inherit permissions from other roles, forming a nested hierarchy. A role's permissions object maps resource names to arrays of allowed actions. Given the complete set of roles, a list of roles assigned to a user, and a permission query (resource and action), determine whether the user is authorized. Output true if at least one of the user's assigned roles or any role it inherits (directly or indirectly) grants the queried action on the resource; otherwise, output false.

Input Format:A single JSON string provided via standard input with three top-level properties:
- roles: An object where each key is a role name, and each value is an object with:
  • inherits: An array of role names this role inherits from.
  • permissions: An object mapping resource names to arrays of allowed actions.
- userRoles: An array of role names assigned to the user.
- query: An object with two properties:
  • resource: The name of the resource (string).
  • action: The action to check (string).

Output Format:Print true if the user has the queried permission; otherwise, print false.

Example 1:Input:
{
  "roles": {
    "Admin": {
      "inherits": ["Editor"],
      "permissions": {
        "Article": ["delete"]
      }
    },
    "Editor": {
      "inherits": ["Reader"],
      "permissions": {
        "Article": ["write"]
      }
    },
    "Reader": {
      "inherits": [],
      "permissions": {
        "Article": ["read"],
        "UserProfile": ["read"]
      }
    }
  },
  "userRoles": ["Editor"],
  "query": {
    "resource": "Article",
    "action": "read"
  }
}
Output:
true
Explanation:
The Editor role inherits from Reader, which grants read permission on Article.

Example 2:Input:
{
  "roles": {
    "Base": {
      "inherits": [],
      "permissions": {
        "Config": ["read"]
      }
    },
    "Advanced": {
      "inherits": ["Base"],
      "permissions": {
        "Config": ["write"],
        "Settings": ["read"]
      }
    }
  },
  "userRoles": ["Advanced"],
  "query": {
    "resource": "Config",
    "action": "delete"
  }
}
Output:
false
Explanation:
Neither Advanced nor its inherited role Base grants delete on Config.

Constraint:The number of roles (size of roles) will not exceed 1000.Each role’s inherits array will contain at most 10 role names.The inheritance hierarchy depth will not exceed 20 levels.The userRoles array will contain at most 50 role names.Role names, resource names, and action names are non-empty strings of alphanumeric characters and underscores, length up to 30.There is exactly one query object.No cyclic inheritances exist among roles.Each inherited role name is guaranteed to exist in roles.

---

### 22. Organizational Chart Analyzer

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** N/A

**Description:**

Task:A company stores its organizational structure in a nested JavaScript object where each employee has the properties:
- name: string  
- role: string  
- reports: an optional array of subordinate employee objects

Write a program that reads this hierarchy (the root employee) and computes:
1. totalEmployees: the total number of employees in the company.  
2. maxDepth: the maximum chain of command length (root at depth 1).  
3. reportCounts: for each manager who has at least one direct report, the total number of subordinates under them (direct and indirect).

Output all results as a JSON object with keys totalEmployees, maxDepth, and reportCounts.

Input Format:A single line containing a JSON string representing the root employee object.

Output Format:A JSON string of an object with keys:
- totalEmployees: number  
- maxDepth: number  
- reportCounts: object mapping manager names (strings) to their total report counts (numbers)

Example 1:Input:
{"name":"Alice","role":"CEO","reports":[{"name":"Bob","role":"CTO","reports":[{"name":"Charlie","role":"Dev"}]},{"name":"Dana","role":"CFO"}]}
Output:
{"totalEmployees":4,"maxDepth":3,"reportCounts":{"Alice":3,"Bob":1}}
Explanation:
Employees: Alice, Bob, Charlie, Dana → totalEmployees = 4. Longest path Alice→Bob→Charlie has length 3 → maxDepth = 3. Alice’s subordinates: Bob, Dana, Charlie (3). Bob’s only subordinate: Charlie (1). Dana has none, so omitted.

Example 2:Input:
{"name":"John","role":"Founder"}
Output:
{"totalEmployees":1,"maxDepth":1,"reportCounts":{}}
Explanation:
Only John exists, so totalEmployees = 1, maxDepth = 1, and no managers have reports.

Constraint:The hierarchy contains at least 1 and at most 10^5 employees.Employee names and roles are non-empty strings.Each reports array (if present) contains valid employee objects.The hierarchy depth does not exceed 10^4.

---

### 23. Group Products by Category

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:You are building a product catalog for an e-commerce site. Each product is represented as an object with properties: id (number), name (string), price (number), and category (string). Write a function that accepts an array of such product objects and returns an object that groups product names by their category. The product names in each category must be sorted in ascending alphabetical order.

Input Format:A single line containing a JSON array of product objects. Each object has the following properties:
- id: number
- name: string
- price: number
- category: string

Output Format:A JSON object where each key is a category name and its value is an array of product names (strings) sorted alphabetically.

Example 1:Input:
[{"id":101,"name":"Laptop","price":1500,"category":"Electronics"},{"id":102,"name":"Smartphone","price":800,"category":"Electronics"},{"id":103,"name":"Jeans","price":50,"category":"Clothing"}]
Output:
{"Electronics":["Laptop","Smartphone"],"Clothing":["Jeans"]}
Explanation:
There are two products under "Electronics", sorted alphabetically as ["Laptop","Smartphone"], and one under "Clothing".

Example 2:Input:
[{"id":1,"name":"Banana","price":1.2,"category":"Fruit"},{"id":2,"name":"Apple","price":2.0,"category":"Fruit"},{"id":3,"name":"Carrot","price":0.5,"category":"Vegetable"}]
Output:
{"Fruit":["Apple","Banana"],"Vegetable":["Carrot"]}
Explanation:
In the "Fruit" category, names are sorted to ["Apple","Banana"]. "Vegetable" has a single item.

Constraint:1 1 name length between 1 and 50 characters0 category length between 1 and 30 characters

---

### 24. Student Object Property Access

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:Given student details as input, create a JavaScript object with properties name, age, grade, and id, then output the student's name followed by their grade separated by a space.

Input Format:A single line containing four space-separated values in the order: name (string), age (integer), grade (string), id (integer).

Output Format:Print the student's name and grade separated by a space.

Example 1:Input:
Alice 14 B 1001
Output:
Alice B
Explanation:
An object {name: 'Alice', age: 14, grade: 'B', id: 1001} is created; then name and grade are printed.

Example 2:Input:
Bob 17 A 2020
Output:
Bob A
Explanation:
An object {name: 'Bob', age: 17, grade: 'A', id: 2020} is created; then name and grade are printed.

Constraint:name is a non-empty string without spaces.1 grade is a single uppercase letter from A to F.id is a positive integer.

---

### 25. Temperature Data Statistics

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** N/A

**Description:**

Task:A weather station collects daily temperature readings and requires a JavaScript utility to summarize them. Create a class Statistics with the following methods operating on its dataset: mean(), median(), mode(), and range(). After processing the readings, print the four metrics in the order mean, median, modes, and range.

Implement:Define a class Statistics with a constructor that accepts an array of numbers.Implement a method mean() that returns the average of the readings rounded to two decimal places.Implement a method median() that returns the median value rounded to two decimal places.Implement a method mode() that returns an array of the reading(s) that appear most frequently, sorted in ascending order.Implement a method range() that returns the difference between the highest and lowest readings.In the main routine, read the input, instantiate Statistics with the readings, and output the metrics in the specified format.

Input Format:First line: integer N, the number of temperature readings.
Second line: N space-separated integers representing the readings.

Output Format:Four values separated by spaces: mean median mode range. If there are multiple modes, list them comma-separated without spaces.

Example 1:Input:
5
1 2 2 3 4
Output:
2.40 2.00 2 3
Explanation:
Mean=(1+2+2+3+4)/5=2.40; Median=2.00; Mode=2; Range=4-1=3

Example 2:Input:
8
1 2 2 3 3 4 4 5
Output:
3.00 3.00 2,3,4 4
Explanation:
Mean=24/8=3.00; Median=(3+3)/2=3.00; Modes=2, 3, and 4; Range=5-1=4

Constraint:1 -10^6

---

### 26. Sum of Passing Student Scores

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** N/A

**Description:**

Task:Implement a JavaScript function calculatePassingTotal(scores) that takes an array of integer scores and returns the total sum of scores that are greater than or equal to 60. Your solution must utilize the array methods map, filter, and reduce.

Input Format:A single function parameter scores: an array of integers representing student scores.

Output Format:Return an integer representing the sum of passing scores (>= 60).

Example 1:Input:
[85, 42, 77, 90, 55, 68]
Output:
320
Explanation:
Passing scores are 85, 77, 90, and 68. Their total sum is 320.

Example 2:Input:
[50, 40, 30]
Output:
0
Explanation:
No scores meet the passing threshold of 60, so the total is 0.

Constraint:0 0 scores is an array of integers

---

### 27. Campaign Performance Data Pipeline

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** N/A

**Description:**

Task:Implement a data pipeline that processes daily campaign logs. Each log record is a JSON object with properties channel (string), date (YYYY-MM-DD), impressions (integer), clicks (integer), and conversions (integer). Your pipeline must:
1. Filter out any records with zero impressions.
2. Aggregate metrics by channel to compute totalImpressions, totalClicks, and totalConversions.
3. Compute CTR = totalClicks / totalImpressions and CVR = totalConversions / totalClicks, each rounded to four decimal places.
4. Sort the channels by CVR in descending order; if CVR values are equal, sort by CTR in descending order; if still tied, sort by channel name in ascending alphabetical order.
5. Return the top N channels in this sorted order as a JSON array of objects with properties channel, totalImpressions, totalClicks, totalConversions, CTR, and CVR.

Input Format:The first line contains an integer N, the number of top channels to return. The second line contains a JSON array of campaign log objects.

Output Format:A JSON array of objects for the top N channels in the sorted order specified.

Example 1:Input:
3
[{"channel":"Facebook","date":"2021-01-01","impressions":1000,"clicks":100,"conversions":10},{"channel":"Google","date":"2021-01-01","impressions":2000,"clicks":300,"conversions":20},{"channel":"Facebook","date":"2021-01-02","impressions":0,"clicks":0,"conversions":0},{"channel":"Twitter","date":"2021-01-01","impressions":500,"clicks":50,"conversions":5},{"channel":"Google","date":"2021-01-02","impressions":1500,"clicks":200,"conversions":25}]
Output:
[{"channel":"Facebook","totalImpressions":1000,"totalClicks":100,"totalConversions":10,"CTR":0.1000,"CVR":0.1000},{"channel":"Twitter","totalImpressions":500,"totalClicks":50,"totalConversions":5,"CTR":0.1000,"CVR":0.1000},{"channel":"Google","totalImpressions":3500,"totalClicks":500,"totalConversions":45,"CTR":0.1429,"CVR":0.0900}]
Explanation:
Records with zero impressions are removed. Metrics are aggregated by channel. CTR and CVR are computed and rounded to four decimals. Channels are sorted by CVR desc, then CTR desc, then name asc; top 3 are returned.

Example 2:Input:
2
[{"channel":"A","date":"2022-05-01","impressions":300,"clicks":30,"conversions":3},{"channel":"B","date":"2022-05-01","impressions":0,"clicks":0,"conversions":0},{"channel":"A","date":"2022-05-02","impressions":200,"clicks":20,"conversions":4},{"channel":"C","date":"2022-05-01","impressions":500,"clicks":25,"conversions":5},{"channel":"C","date":"2022-05-02","impressions":500,"clicks":100,"conversions":10}]
Output:
[{"channel":"A","totalImpressions":500,"totalClicks":50,"totalConversions":7,"CTR":0.1000,"CVR":0.1400},{"channel":"C","totalImpressions":1000,"totalClicks":125,"totalConversions":15,"CTR":0.1250,"CVR":0.1200}]
Explanation:
Zero-impression records are filtered out. Metrics are aggregated for A and C. CTR and CVR are rounded to four decimals. Channels sorted by CVR desc and top 2 are returned.

Constraint:1 ≤ N ≤ number of unique channels in logs1 ≤ logs.length ≤ 10000dates are valid strings in YYYY-MM-DD format0 ≤ impressions, clicks, conversions ≤ 10^6clicks ≤ impressions and conversions ≤ clicks

---

### 28. Custom Array Map and Filter Methods

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** N/A

**Description:**

Task:Implement Array.prototype.customMap and Array.prototype.customFilter methods that mimic the behavior of the built-in map and filter methods. customMap(callback) should return a new array with callback applied to each element. customFilter(callback) should return a new array containing elements for which callback returns a truthy value. After implementing these methods, your program should read an integer n and then an array of n integers, apply customMap to square each number, apply customFilter to keep only those divisible by 3, and print the resulting array.

Input Format:The first line contains an integer n. The second line contains n space-separated integers.

Output Format:Print the transformed array after applying customMap and customFilter, with elements separated by spaces. If the result is empty, output an empty line.

Example 1:Input:
5
1 2 3 4 5
Output:
9
Explanation:
Squaring each element gives [1, 4, 9, 16, 25]. Filtering those divisible by 3 yields [9].

Example 2:Input:
2
1 2
Output:

Explanation:
Squaring each element gives [1, 4]. No elements are divisible by 3, resulting in an empty array.

Constraint:1 ≤ n ≤ 100000-10^9 ≤ arr[i] ≤ 10^9

---

### 29. Article Title Formatter

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:An author has entered a raw article title into a text editor. The editor should format the title by trimming leading and trailing spaces, replacing sequences of multiple spaces with a single space, converting all letters to lowercase, and then capitalizing the first letter of each word. Given the raw title, produce the formatted title.

Input Format:A single line containing the raw title entered by the author.

Output Format:A single line representing the formatted title.

Example 1:Input:
   the quick    BROWN fox  
Output:
The Quick Brown Fox
Explanation:
Spaces trimmed and collapsed; words title-cased.

Example 2:Input:
javaScript     FUN
Output:
Javascript Fun
Explanation:
Multiple spaces normalized, then title-cased.

Constraint:1 The raw title contains only alphabetic characters and spaces.

---

### 30. Shopping Cart Quantity Manager

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:In an online store checkout system, the shopping cart holds a list of products, each with a name, unit price, and current quantity. During checkout, customers submit a series of adjustments specifying a product name and a new quantity. A new quantity of zero means the product is removed from the cart. Write a program that applies these adjustments to the cart, then outputs the remaining products with their updated quantities (in the original order) and finally the total cost, formatted to two decimal places.

Input Format:The first line contains an integer n, the number of products in the cart. Each of the next n lines contains three values separated by spaces: a product name (string), its unit price (floating-point, two decimals), and its quantity (integer). The next line contains an integer m, the number of adjustments. Each of the following m lines contains a product name and an integer for the new quantity, separated by a space.

Output Format:Output one line per product remaining in the cart, in the order they first appeared: each line should contain the product name and its updated quantity separated by a space. On the final line, output the total cost of the cart formatted with two decimal places.

Example 1:Input:
3
Apple 1.00 2
Banana 0.50 5
Orange 0.75 3
2
Banana 2
Orange 0
Output:
Apple 2
Banana 2
3.00
Explanation:
After applying adjustments, Orange is removed and Banana quantity becomes 2. Total cost = 2×1.00 + 2×0.50 = 3.00.

Example 2:Input:
2
Mouse 25.00 1
Keyboard 45.00 1
2
Mouse 3
Keyboard 0
Output:
Mouse 3
75.00
Explanation:
Keyboard is removed (quantity set to 0). Mouse quantity is updated to 3. Total cost = 3×25.00 = 75.00.

Constraint:1 ≤ n, m ≤ 100Product name contains only letters and no spaces0.01 ≤ price ≤ 1000.000 ≤ quantity, new quantity ≤ 1000All adjustment names are guaranteed to exist in the initial cartPrices are given with at most two decimal places

---

### 31. Filter Even Numbers and Return Their Squares

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:Given an array of integers, implement a function using JavaScript built-in array methods to return a new array containing the squares of the even numbers from the input array. The order of elements in the output should reflect the order of even numbers in the original array.

Input Format:A JSON array of integers.

Output Format:A JSON array of integers representing the squares of even numbers, in the same order as they appear in the input array.

Example 1:Input:
[1, 2, 3, 4, 5, 6]
Output:
[4, 16, 36]
Explanation:
Even numbers are 2, 4, and 6. Their squares are 4, 16, and 36.

Example 2:Input:
[0, -3, -2, 7, 8]
Output:
[0, 4, 64]
Explanation:
Even numbers are 0, -2, and 8. Their squares are 0, 4, and 64.

Constraint:0 -100000

---

### 32. Cumulative Difficulty Tracker

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** N/A

**Description:**

Task:As part of a game engine’s pre-launch routine, you receive a list of base difficulty ratings for each level in a new campaign. Your engine must calculate how the difficulty accumulates over the course of play. Write a program that takes the number of levels and their base difficulty ratings, then outputs the cumulative difficulty after each level.

Input Format:The first line contains an integer n, the number of levels. The second line contains n space-separated integers representing the base difficulty rating of each level in order.

Output Format:Output a single line with n space-separated integers where the iᵗʰ number is the total difficulty from level 1 to level i.

Example 1:Input:
5
2 3 5 1 4
Output:
2 5 10 11 15
Explanation:
After level 1: 2\nAfter level 2: 2+3=5\nAfter level 3: 2+3+5=10\nAfter level 4: 10+1=11\nAfter level 5: 11+4=15

Example 2:Input:
3
10 10 10
Output:
10 20 30
Explanation:
After each level the sum increases by 10, yielding 10, then 20, then 30.

Constraint:1 ≤ n ≤ 1000Each base difficulty rating is an integer between 1 and 100

---

### 33. Warp Event Scheduler

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** N/A

**Description:**

Task:In the Interstellar Warp Simulation engine, cycles run from 1 to C. There are E warp events, each defined by a name and an interval. An event triggers on every cycle that is a multiple of its interval. Generate a schedule of length C where each element lists the comma-separated names of events triggered on that cycle, or "none" if no events occur.

Input Format:First line contains integer C, the number of cycles. Second line contains integer E, the number of events. Each of the next E lines contains an event name (string without spaces) and its interval (integer), separated by a space.

Output Format:Output C lines. The ith line (1-indexed) should contain comma-separated event names in lexicographical order triggered on cycle i, or "none" if no events occur.

Example 1:Input:
7
2
A 3
B 2
Output:
none
B
A
B
none
A,B
none
Explanation:
Event A triggers on cycles 3 and 6; B triggers on cycles 2, 4, and 6.

Example 2:Input:
5
3
X 1
Y 5
Z 6
Output:
X
X
X
X
X,Y
Explanation:
X triggers every cycle; Y triggers on cycle 5; Z's interval exceeds total cycles so it never triggers.

Constraint:1 ≤ C ≤ 100001 ≤ E ≤ 100Event names consist of uppercase letters and digits, length ≤ 101 ≤ interval ≤ 10000

---

### 34. Generate Spiral Matrix

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** N/A

**Description:**

Task:Given a positive integer n, generate and return an n x n two-dimensional array filled with the numbers from 1 to n^2 in clockwise spiral order, starting at the top-left corner.

Implement:Implement a function generateSpiralMatrix(n) that initializes an n x n array.Use nested loops and manage boundaries to fill values from 1 to n^2 in a clockwise spiral.Return the completed two-dimensional array.

Input Format:A single integer n.

Output Format:A two-dimensional array of integers representing the spiral matrix.

Example 1:Input:
3
Output:
[[1,2,3],[8,9,4],[7,6,5]]
Explanation:
For n = 3, numbers 1 through 9 are placed in a clockwise spiral.

Example 2:Input:
4
Output:
[[1,2,3,4],[12,13,14,5],[11,16,15,6],[10,9,8,7]]
Explanation:
For n = 4, numbers 1 through 16 form a clockwise spiral pattern.

Constraint:1

---

### 35. End-of-Day Billing Total

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:A local bookstore clerk enters all daily charges as a single line of space-separated integers. Write a JavaScript program that reads this line, uses a loop to convert each entry into a number, and calculates the total amount due. Print the total as an integer.

Input Format:A single line containing one or more integer charges separated by spaces.

Output Format:A single integer representing the sum of all charges.

Example 1:Input:
100 200 50
Output:
350
Explanation:
Sum of 100, 200 and 50 is 350.

Example 2:Input:
5
Output:
5
Explanation:
Only one charge of 5, so the total is 5.

Constraint:Number of charges ≥ 1Each charge is between 1 and 10000Total sum ≤ 10000000

---

### 36. Sequential Counter Display

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:A warehouse inventory system uses digital tags numbered sequentially to label new shelves. Given two integers representing the starting and ending tag numbers, write a JavaScript program that reads these values and prints all tag numbers from the start up to the end, inclusive. Use a loop construct to generate the sequence.

Input Format:Two space-separated integers on a single line: the starting tag number and the ending tag number.

Output Format:Print the sequence of tag numbers from start to end, inclusive, separated by spaces on a single line.

Example 1:Input:
5 9
Output:
5 6 7 8 9
Explanation:
The program prints all integers from 5 through 9 inclusive.

Example 2:Input:
1 1
Output:
1
Explanation:
The starting and ending numbers are the same, so only 1 is printed.

Constraint:1 ≤ start ≤ end ≤ 1000

---

### 37. Multiplication Table Generator

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:Given a positive integer n, generate its multiplication table from 1 to 10 using a loop. Each line should follow the format "n x i = result".

Input Format:A single integer n.

Output Format:Ten lines, each representing n multiplied by integers from 1 to 10 in the format "n x i = result".

Example 1:Input:
5
Output:
5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
5 x 5 = 25
5 x 6 = 30
5 x 7 = 35
5 x 8 = 40
5 x 9 = 45
5 x 10 = 50
Explanation:
Multiplication table of 5 from 1 to 10.

Example 2:Input:
12
Output:
12 x 1 = 12
12 x 2 = 24
12 x 3 = 36
12 x 4 = 48
12 x 5 = 60
12 x 6 = 72
12 x 7 = 84
12 x 8 = 96
12 x 9 = 108
12 x 10 = 120
Explanation:
Multiplication table of 12 from 1 to 10.

Constraint:1

---

### 38. Dataset Summary Reporter

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** N/A

**Description:**

Task:BrightTech needs a module that processes numeric datasets and generates a summary report. Write a JavaScript program that reads a dataset name on the first line and a list of space-separated integers on the second line. Implement the following functions:

• calculateTotal(data): returns the sum of all numbers in data.
• calculateAverage(data): returns the mean of data, rounded to two decimal places.
• findMinimum(data): returns the smallest number in data.
• findMaximum(data): returns the largest number in data.
• generateReport(name, data): returns a multi-line string in this format:
  Report for :
  Total: 
  Average: 
  Minimum: 
  Maximum: 

Your program should read input, invoke generateReport, and print its return value.

Input Format:The first line contains the dataset name (a single word). The second line contains space-separated integers representing the dataset values.

Output Format:Print the string returned by generateReport exactly as is.

Example 1:Input:
Sales
10 20 30 40 50
Output:
Report for Sales:
Total: 150
Average: 30.00
Minimum: 10
Maximum: 50
Explanation:
Sum of values is 150; the average is 150/5 = 30.00; minimum is 10; maximum is 50.

Example 2:Input:
Temperatures
-5 0 7 12 3
Output:
Report for Temperatures:
Total: 17
Average: 3.40
Minimum: -5
Maximum: 12
Explanation:
Sum is -5+0+7+12+3 = 17; average 17/5 = 3.40; min -5; max 12.

Constraint:1 ≤ number of values ≤ 1000Each integer is between -1000 and 1000Dataset name contains only alphabetic characters and has length between 1 and 50

---

### 39. Transform Array Elements with Callback

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** N/A

**Description:**

Task:Implement a function transformArray(arr, transform) that returns a new array by applying the callback function transform to each element of arr. From standard input read an integer n, an array of n integers, and a string op representing the transformation to apply. Map op to one of the following callbacks:• "double": x → 2*x• "square": x → x*x• "negate": x → -x• "increment": x → x+1Use transformArray with the chosen callback and print the resulting array.

Input Format:The first line contains an integer n. The second line contains n space-separated integers. The third line contains a string op.

Output Format:Print the transformed array as n space-separated integers on a single line.

Example 1:Input:
5
1 2 3 4 5
square
Output:
1 4 9 16 25
Explanation:
Each element is squared: [1^2, 2^2, 3^2, 4^2, 5^2].

Example 2:Input:
4
-2 0 1 5
increment
Output:
-1 1 2 6
Explanation:
Each element is incremented by 1: [-2+1, 0+1, 1+1, 5+1].

Constraint:1 ≤ n ≤ 100000-10^6 ≤ each array element ≤ 10^6op is one of "double", "square", "negate", "increment"

---

### 40. Configurable Workflow Engine

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** N/A

**Description:**

Task:A logistics startup defines workflows in a JSON configuration where each step is either an operation or a decision. Operation steps modify the current numeric value by applying one of the four arithmetic operations and then jump to the next step. Decision steps compare the current value against a threshold and branch to one of two steps. The workflow begins at index 0 of the steps array and stops when a step has no valid next pointer. Implement a function processWorkflow(config) that takes an object with properties “initial” (a number) and “steps” (an array of step definitions) and returns the final numeric value after executing the workflow. It must throw an Error for unknown operation or condition types, invalid step indices, or division by zero.

Implement:Implement function processWorkflow(config) to orchestrate the workflow executionValidate config.initial is a number and config.steps is a valid arrayHandle both 'operation' and 'decision' step types and update the current value accordinglyTraverse steps by following next pointers until terminationThrow an Error for invalid types, out-of-bounds indices, or division by zero

Input Format:A single JSON string is given representing the config object with fields:
- initial: number
- steps: array of step objects

Output Format:A number representing the final value after processing the workflow

Example 1:Input:
{"initial":10,"steps":[{"type":"operation","op":"add","value":5,"next":1},{"type":"operation","op":"multiply","value":2}]}
Output:
30
Explanation:
Start at 10. First step adds 5 → 15, next is index 1. Second step multiplies by 2 → 30, no next pointer → end.

Example 2:Input:
{"initial":4,"steps":[{"type":"operation","op":"add","value":3,"next":1},{"type":"decision","condition":"gt","value":10,"nextTrue":2,"nextFalse":3},{"type":"operation","op":"multiply","value":3},{"type":"operation","op":"subtract","value":2}]}
Output:
5
Explanation:
4+3=7. Decision: 7>10 is false → jump to index 3. At index 3 subtract 2 → 5. No next → end.

Constraint:1 ≤ number of steps ≤ 1000initial and step values are in the range [-1e9, 1e9]For 'operation' steps, op ∈ {'add','subtract','multiply','divide'}For 'decision' steps, condition ∈ {'gt','lt'}next, nextTrue, nextFalse (if present) are integers in [0, steps.length-1]Division by zero must result in an Error

---

### 41. Composable Analytics Pipeline

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** N/A

**Description:**

Task:Your analytics system must process incoming numeric data through a configurable sequence of transformation stages. Each stage is described by an operation and an operand. Supported operations are add, subtract, multiply, and divide. Implement a higher-order function createPipeline(stages) that takes an array of unary functions (each transforming a number) and returns a new function that applies them in order to an input value. Then read the stage descriptions from input, build the corresponding functions (throwing an Error('Division by zero') for a divide 0 instruction), compose them using createPipeline, and apply the pipeline to the initial data. If any stage throws an error, catch it and output Error: ; otherwise, output the final result.

Input Format:The first line contains an integer N, the number of stages. The second line contains the initial numeric value. Each of the next N lines contains two tokens separated by a space: operationName operand (e.g., "add 5").

Output Format:If all stages succeed, output the final numeric result. If any stage throws an error, output
Error: .

Example 1:Input:
4
10
add 5
multiply 3
subtract 2
divide 4
Output:
10.75
Explanation:
Pipeline: (((10 + 5) * 3) - 2) / 4 = 10.75

Example 2:Input:
3
5
add 2
divide 0
multiply 10
Output:
Error: Division by zero
Explanation:
Second stage divides by zero and throws an error.

Constraint:0 Initial value and operands are integers in the range [-1e9, 1e9]Operations are one of 'add', 'subtract', 'multiply', 'divide'Division by zero must throw an Error('Division by zero')

---

### 42. Sequence of Operations with Closures

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** N/A

**Description:**

Task:Write a JavaScript program that implements a closure-based accumulator. The accumulator should keep its value private and support operations 'add', 'subtract', 'multiply', and 'divide' (integer division truncated toward zero). The program reads an initial integer and a list of operations from input, applies them sequentially to the accumulator, and outputs the final value.

Input Format:The first line contains an integer initialValue. The second line contains an integer n, the number of operations. Each of the next n lines contains a string operationName and an integer operand separated by a space.

Output Format:Output a single integer, the final value of the accumulator after all operations.

Example 1:Input:
5
3
add 2
multiply 2
subtract 4
Output:
10
Explanation:
Start with 5. After add 2 → 7. After multiply 2 → 14. After subtract 4 → 10.

Example 2:Input:
8
4
multiply 3
add 5
divide 7
subtract 1
Output:
3
Explanation:
Start with 8. *3 → 24, +5 → 29, /7 → 4 (integer division), -1 → 3.

Constraint:1 ≤ n ≤ 10^5-10^9 ≤ initialValue, operand ≤ 10^9Division by zero will not occurFinal result will fit within the JavaScript Number safe integer range

---

### 43. Time-Based Greeting Generator

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:In the DayGreet messaging system, each user receives a personalized greeting based on the time of day. Write a JavaScript program that defines a function greetUser(name, period) that returns the string "Good {period}, {name}!". The period parameter will be one of "morning", "afternoon", or "evening". Read the user's name and the period from input, call this function, and print the resulting greeting.

Input Format:The first line contains the user's name. The second line contains the time of day: "morning", "afternoon", or "evening".

Output Format:A single line containing the greeting message in the format "Good {period}, {name}!".

Example 1:Input:
Alice
morning
Output:
Good morning, Alice!
Explanation:
Calling greetUser("Alice", "morning") produces "Good morning, Alice!".

Example 2:Input:
Bob
evening
Output:
Good evening, Bob!
Explanation:
Calling greetUser("Bob", "evening") produces "Good evening, Bob!".

Constraint:1 name contains only alphabetic characters (A-Z, a-z)period is one of "morning", "afternoon", "evening"

---

### 44. Simple Arithmetic Operations Function

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:Write a JavaScript function that takes two numbers and an arithmetic operator ('+', '-', '*', '/') and returns the result of applying the operator to the numbers. For division, return the floating-point result.

Input Format:A single line with two integers and an operator separated by spaces:

Output Format:A single number representing the result of the operation

Example 1:Input:
5 + 3
Output:
8
Explanation:
5 plus 3 equals 8.

Example 2:Input:
10 / 4
Output:
2.5
Explanation:
10 divided by 4 equals 2.5.

Constraint:Each number is an integer in the range [-1000000, 1000000]Operator is one of '+', '-', '*', '/'Division by zero will not occur

---

### 45. Form Data Type Classifier

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** N/A

**Description:**

Task:An online survey collects responses as plain text. Before storing and processing the data, each response must be categorized by its JavaScript data type: number, boolean, null, undefined, or string. Write a program that reads the survey responses and outputs the detected data type for each one, using these rules: if a response matches the pattern of an integer or decimal (optional leading '-', whole digits, optional fractional part), classify it as number; if it is exactly 'true' or 'false', classify it as boolean; if it is 'null', classify it as null; if it is 'undefined', classify it as undefined; otherwise, classify it as string.

Input Format:The first line contains an integer n, the number of responses. Each of the next n lines contains one survey response.

Output Format:Output n lines, each containing one of: number, boolean, null, undefined, or string, indicating the data type of the corresponding response.

Example 1:Input:
6
Alice
30
3.14
false
null
hello123

Output:
string
number
number
boolean
null
string

Explanation:
"Alice" contains letters so it's a string; "30" and "3.14" match numeric patterns; "false" is a boolean; "null" is null; "hello123" has letters so it's a string.

Example 2:Input:
5
0
-42
undefined
TRUE
0.001

Output:
number
number
undefined
string
number

Explanation:
"0" and "-42" are numbers; "undefined" is undefined; "TRUE" is uppercase so treated as string; "0.001" is a number.

Constraint:1 Each response string length is between 1 and 100 charactersResponses consist of printable ASCII characters

---

### 46. Flagging Unexpected Data Types in Log Entries

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** N/A

**Description:**

Task:A logging system processes a sequence of entries. Each entry records an event name, the expected data type ("string", "number", or "boolean"), and the recorded value as a single token. In JavaScript, classify the token as:
- number: if it matches a valid integer or decimal format (e.g., "123", "3.14"),
- boolean: if it is exactly "true" or "false" (case-sensitive),
- string: otherwise.
Identify all events where the actual type does not match the expected type and list their names in the order they appear. If every entry matches its expected type, output "All correct".

Input Format:The first line contains an integer n, the number of log entries. Each of the next n lines contains three space-separated tokens: the event name, the expected data type, and the recorded value.

Output Format:If there are mismatches, output the names of flagged events separated by a space. Otherwise, output the string "All correct".

Example 1:Input:
5
login string 12345
age number abc
subscribed boolean false
email string hello@example.com
premium boolean TRUE
Output:
login age premium
Explanation:
"12345" is a number, not a string; "abc" is a string, not a number; "TRUE" is a string, not a boolean. All others match.

Example 2:Input:
3
userId number 1001
isAdmin boolean false
username string Alice
Output:
All correct
Explanation:
All recorded values match their expected data types.

Constraint:1 ≤ n ≤ 100Event name consists of letters onlyExpected data type is one of "string", "number", "boolean"Recorded value is a single token without spaces

---

### 47. JavaScript Data Type Identifier

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** N/A

**Description:**

Task:Read a single JSON literal from standard input. Determine whether the parsed value is one of: number, string, boolean, array, null, or object. Print the corresponding type in lowercase.

Input Format:A single line containing a valid JSON literal representing a number, string, boolean, array, null, or object.

Output Format:A single word indicating the data type: number, string, boolean, array, null, or object.

Example 1:Input:
[1, 2, "three"]
Output:
array
Explanation:
The input is a JSON array.

Example 2:Input:
false
Output:
boolean
Explanation:
The input is a JSON boolean literal.

Constraint:The input is a valid JSON literal.The JSON literal represents exactly one of the six types: number, string, boolean, array, null, or object.Total input length does not exceed 10⁴ characters.

---

### 48. Detect Unsafe JavaScript Type Conversions

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** N/A

**Description:**

Task:An application uses a runtime analyzer that logs type conversion attempts. Each entry records the original data type (string, number, or boolean), the target data type, and the literal value. A conversion is safe if it is one of: number→string, number→boolean, number→number, boolean→string, boolean→number, boolean→boolean, string→string; or if converting string→number when the value matches the regex /^-?\d+(\.\d+)?$/; or if converting string→boolean when the value is exactly "true" or "false". All other conversions are unsafe. Given N log entries, identify each unsafe conversion category along with how many times it occurred.

Input Format:First line contains an integer N, the number of log entries. Each of the next N lines contains three space-separated tokens: original_type, target_type, and value. original_type and target_type are one of "string", "number", or "boolean". Values have no spaces: string values are raw strings; number values are integer or decimal literals; boolean values are "true" or "false".

Output Format:If there is at least one unsafe conversion, output each unsafe conversion category in the format original_type->target_type: count, one per line, sorted by descending count and lexicographically for ties. If no unsafe conversions are found, output Safe.

Example 1:Input:
5
string number 123
string number 12a3
boolean number true
string boolean maybe
number string 42
Output:
string->boolean: 1
string->number: 1
Explanation:
Only "12a3" fails numeric regex (unsafe string→number) and "maybe" is not "true" or "false" (unsafe string→boolean). Both categories have count 1 and are listed lexicographically.

Example 2:Input:
3
string boolean true
number boolean 0
boolean string false
Output:
Safe
Explanation:
All conversions are safe: string->boolean with "true", number->boolean with 0, and boolean->string with "false".

Constraint:1 Value length original_type and target_type ∈ {"string","number","boolean"}

---

### 49. Filter Values Convertible for Arithmetic in JavaScript

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** N/A

**Description:**

Task:Given an array of mixed values, implement a function filterNumeric that returns a new array of numbers representing only those values that can be used in arithmetic operations. A value qualifies if converting it with Number(value) yields a finite number. The relative order of qualifying values must be preserved.

Input Format:A single line containing a JSON array of values (numbers, strings, booleans, null, objects, or arrays).

Output Format:A JSON array of numbers corresponding to the valid converted values in the order they appeared.

Example 1:Input:
[42, "17", "abc", true, false, null, {}, [], "3.14"]
Output:
[42, 17, 1, 0, 0, 3.14]
Explanation:
"abc" is not numeric; {} and [] are excluded. true→1, false→0, null→0.

Example 2:Input:
["10px", "  24  ", "-5", "0x11", "0b101", "12e2", "", "  "]
Output:
[24, -5, 17, 5, 1200, 0, 0]
Explanation:
Numeric strings (hex, binary, exponent) and empty/whitespace-only strings convert to finite numbers.

Constraint:1 Each value is valid JSON: number, string, boolean, null, object, or arrayInclude only values where Number(value) is a finite number

---

### 50. Message Data Type Detector

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:ChatMaster stores each user input as a JavaScript literal. Given a list of stored literals, determine the JavaScript data type of each one. Supported types are: string, number, boolean, null, undefined, and object (for arrays and object literals).

Input Format:The first line contains an integer N, the number of stored literals. Each of the next N lines contains one JavaScript literal: a string enclosed in double quotes, a numeric literal (integer or decimal), a boolean (true or false), the literal null or undefined, or a JSON object/array.

Output Format:Print N lines. On each line, output the type name of the corresponding literal: string, number, boolean, null, undefined, or object.

Example 1:Input:
5
"Hello, world!"
42
false
{"user":"Alice","id":7}
undefined
Output:
string
number
boolean
object
undefined
Explanation:
"Hello, world!" is a string literal, 42 is a number, false is a boolean, the JSON object literal is an object, undefined is undefined.

Example 2:Input:
6
"123"
3.14
null
[1,2,3]
true
"Hi"
Output:
string
number
null
object
boolean
string
Explanation:
"123" is a string literal, 3.14 is a number, null is null, [1,2,3] is an array (object), true is a boolean, "Hi" is a string.

Constraint:1 ≤ N ≤ 100String literals have length between 0 and 100Numeric literals are in the range [-10^9, 10^9] and may include a decimal pointObjects have at most 5 key-value pairs and arrays have at most 10 elementsNesting depth of objects/arrays is at most 2

---

### 51. Separating Numeric Inputs

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:In a web-based calculator application, every user entry is recorded in an array called entries. These entries may include numbers, operator symbols, function names, or other values (e.g., booleans, null). Implement a function separateInputs that processes the entries array and separates all numeric values (typeof number) from non-numeric ones, preserving their original order. Return an object with two properties: numbers and nonNumbers, each containing the corresponding list of entries.

Input Format:A single line containing a JSON array named entries with mixed values.

Output Format:Return an object with two arrays: numbers (containing all numeric entries) and nonNumbers (containing all other entries).

Example 1:Input:
[12, "+", 5, null, "sin", 3.14, false]
Output:
{ numbers: [12, 5, 3.14], nonNumbers: ["+", null, "sin", false] }
Explanation:
Numeric inputs 12, 5, and 3.14 are grouped under numbers; the rest are non-numeric.

Example 2:Input:
["7", 0, "0", true, 42]
Output:
{ numbers: [0, 42], nonNumbers: ["7", "0", true] }
Explanation:
Only entries of type number (0 and 42) are in numbers; strings "7", "0" and boolean true go to nonNumbers.

Constraint:1 Each element in entries is a JavaScript primitive: number, string, boolean, or null

---

### 52. Data Type Identification in JavaScript

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:Write a JavaScript program that reads an integer n and n tokens, then for each token determines its JavaScript data type and prints it on a new line. Tokens classify as follows:
- Numeric literals match the regex ^\d+(\.\d+)?$ and are treated as numbers
- Boolean literals are exactly true or false
- All other tokens are treated as strings

Input Format:The first line contains an integer n, the number of tokens. The second line contains n tokens separated by spaces.

Output Format:Print n lines; each line should be one of: number, boolean, or string, corresponding to the type of each token.

Example 1:Input:
5
42 hello true 3.14 World
Output:
number
string
boolean
number
string
Explanation:
42 and 3.14 match numeric pattern, hello and World are strings, true is boolean.

Example 2:Input:
3
true false JavaScript
Output:
boolean
boolean
string
Explanation:
true and false are boolean literals; JavaScript is treated as a string.

Constraint:1 ≤ n ≤ 100Numeric tokens match regex ^\d+(\.\d+)?$Boolean tokens are exactly 'true' or 'false'String tokens consist of only alphabetical characters

---

### 53. Late Delivery Tracker

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** N/A

**Description:**

Task:DeliveryX app records the actual delivery times for each order against a promised threshold. Given the promised delivery time in minutes and the list of actual delivery times (in minutes) for a sequence of orders numbered starting from 1, determine which orders were delivered late (actual time strictly greater than the promised time).

Input Format:First line contains an integer P, the promised delivery time in minutes. Second line contains space-separated integers representing the actual delivery time for each order.

Output Format:If no orders are late, output "None". Otherwise, output the order numbers of late deliveries in ascending order, separated by spaces.

Example 1:Input:
30
25 30 35 40 28
Output:
3 4
Explanation:
Deliveries 3 and 4 took 35 and 40 minutes, exceeding the promised 30-minute window.

Example 2:Input:
20
10 15 20
Output:
None
Explanation:
All deliveries met or beat the promised 20-minute time.

Constraint:1 1 1

---

### 54. Remove Duplicates from Array

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** N/A

**Description:**

Task:Given an array of integers, remove duplicate elements and return the resulting array preserving the original order of first occurrences.

Input Format:The first line contains an integer n, the number of elements in the array. The second line contains n space-separated integers.

Output Format:Print the elements of the array after removing duplicates, preserving original order, as space-separated integers on a single line.

Example 1:Input:
5
1 2 2 3 1
Output:
1 2 3
Explanation:
The first occurrences of 1, 2, and 3 are kept; subsequent duplicates are removed.

Example 2:Input:
6
4 5 4 4 5 6
Output:
4 5 6
Explanation:
Duplicates of 4 and 5 are removed, only their first occurrences remain.

Constraint:1 -10^9

---

### 55. Detecting Abnormal Sensor Readings

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** N/A

**Description:**

Task:On a remote outpost, a sensor logs atmospheric pressure readings at regular intervals. You need to identify any reading that deviates from the average of the preceding k measurements by at least m units. Given the total number of readings, the window size k, the threshold m, and the list of readings, output the zero-based indices of all abnormal readings in ascending order. If no such reading exists, output None.

Input Format:The first line contains three space-separated integers: n (the number of readings), k (the window size), and m (the deviation threshold). The second line contains n space-separated integers representing the sensor readings.

Output Format:Print the zero-based indices of all abnormal readings in ascending order, separated by spaces. If there are no abnormal readings, print None.

Example 1:Input:
6 3 20
100 102 101 150 103 155
Output:
3 5
Explanation:
At index 3, 150 deviates from the average of [100,102,101] (≈101) by 49 ≥ 20. At index 5, 155 deviates from the average of [101,150,103] (≈118) by 37 ≥ 20.

Example 2:Input:
5 2 50
1000 1005 1010 1020 1030
Output:
None
Explanation:
No reading deviates from the average of the previous 2 measurements by at least 50.

Constraint:1 ≤ k 1 ≤ readings[i] ≤ 10^91 ≤ m ≤ 10^9

---

### 56. Array Manipulation via Commands

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** N/A

**Description:**

Task:Process a series of commands on an initially empty integer array. Commands:
"add i x": insert integer x at index i (0-based).
"remove i": remove the element at index i.
"search x": search for integer x and record the index of its first occurrence or -1 if not found.
After all commands, output each recorded search result in the order issued, one per line, then output a line with the final array state as space-separated integers or "EMPTY" if the array is empty.

Input Format:The first line contains an integer n, the number of commands. Each of the next n lines contains a command in one of these forms: "add i x", "remove i", or "search x".

Output Format:First, output one line per "search" command with its result. Then output a single line with the final array state as space-separated integers or "EMPTY" if the array is empty.

Example 1:Input:
6
add 0 3
add 1 5
search 3
remove 0
search 3
add 1 10
Output:
0
-1
5 10
Explanation:
add 3 at index 0 → [3]; add 5 at index 1 → [3,5]; search 3 → 0; remove index 0 → [5]; search 3 → -1; add 10 at index 1 → [5,10].

Example 2:Input:
3
search 5
add 0 5
remove 0
Output:
-1
EMPTY
Explanation:
search on empty array → -1; add 5 at index 0 → [5]; remove index 0 → []; final state is empty.

Constraint:1 ≤ n ≤ 100000-10^9 ≤ x ≤ 10^90 ≤ i ≤ current array length for "add"0 ≤ i

---

### 57. Highest Test Score Finder

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:A teacher records all students' test scores in a single line, separated by spaces. Write a JavaScript program that reads this line of scores and outputs the highest score.

Input Format:A single line containing space-separated integers representing the students' test scores.

Output Format:A single integer denoting the highest test score.

Example 1:Input:
23 45 67 89 12
Output:
89
Explanation:
Scores recorded are 23, 45, 67, 89, and 12. The highest score is 89.

Example 2:Input:
78
Output:
78
Explanation:
Only one score is recorded, so 78 is the highest.

Constraint:1 ≤ number of scores ≤ 1000 ≤ each score ≤ 100

---

### 58. Playlist Display

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:A music streaming app keeps track of a user’s playlist as a list of song titles in the order they were added. Write a program that reads the number of songs in the playlist followed by each song title, then outputs the titles in the same order. If the playlist is empty, output "No songs in the playlist".

Input Format:The first line contains an integer N, the number of songs. Each of the next N lines contains a non-empty song title.

Output Format:If N > 0, print each song title on its own line in the original order. If N = 0, print "No songs in the playlist".

Example 1:Input:
5
Shape of You
Believer
Lose Yourself
Bohemian Rhapsody
Hallelujah
Output:
Shape of You
Believer
Lose Yourself
Bohemian Rhapsody
Hallelujah
Explanation:
There are 5 songs; the program prints each title in the order given.

Example 2:Input:
0
Output:
No songs in the playlist
Explanation:
The playlist is empty, so the program outputs the specified message.

Constraint:0 ≤ N ≤ 100Each song title has at most 100 characters

---

### 59. Second Largest Distinct Element in an Array

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** N/A

**Description:**

Task:Given an array of numbers with at least two distinct values, find and return the second largest distinct element.

Input Format:The first line contains an integer n, the number of elements in the array.
The second line contains n space-separated integers.

Output Format:A single integer representing the second largest distinct element in the array.

Example 1:Input:
5
3 1 2 2 4
Output:
3
Explanation:
The distinct values in the array are [1, 2, 3, 4]. The second largest is 3.

Example 2:Input:
6
5 5 4 4 3 3
Output:
4
Explanation:
The distinct values in the array are [3, 4, 5]. The second largest is 4.

Constraint:2 -10^9 Array contains at least two distinct elements.

---

