# Full Stack Assessment Bank

*Generated on: 30/5/2026*

---

## 1. Greet Using a Static Initialization Block

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** Static Initialization Block | **Complexity:** 30

<p><b>Task:</b> Create a class with a static initialization block that sets a greeting prefix and suffix. Read a name from input and print the greeting using those static values.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a class (e.g., Greeter) with static variables prefix and suffix initialized inside a static initialization block (e.g., prefix = "Hello, ", suffix = "!").</li><li>Read one full line as the name and print prefix + name + suffix.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single line containing the name (may include spaces).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single line with the greeting formed by the static prefix, the input name, and the static suffix.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
Sam

<strong>Output:</strong>
Hello, Sam!

<b>Explanation:</b> The static block initializes prefix to "Hello, " and suffix to "!". With name = "Sam", the program prints "Hello, Sam!".</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Ada Lovelace

<strong>Output:</strong>
Hello, Ada Lovelace!

<b>Explanation:</b> The input line is used as-is. The static variables supply the greeting parts, producing "Hello, Ada Lovelace!".</pre>

---

## 2. Age Categorizer with Custom Exception

**Topic:** Exception Handling | **Concept:** Custom Exceptions | **Complexity:** 30

<p><b>Task:</b> Create a custom exception InvalidAgeError and use it to validate an input age. If the age is invalid, handle the exception and print an error message; otherwise, print whether the person is a Minor or an Adult.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a custom exception class named InvalidAgeError.</li><li>Write a function categorize_age(age) that raises InvalidAgeError for age < 0 or age > 120; otherwise returns 'Minor' if age < 18 else 'Adult'. In a try-except block, call this function and print the result or 'Invalid age' if the exception occurs.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single integer representing age.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print 'Invalid age' if the age is invalid; otherwise, print 'Minor' if age < 18, or 'Adult' if age >= 18.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
15

<strong>Output:</strong>
Minor

<b>Explanation:</b> 15 is within the valid range (0 to 120), so no exception is raised. Since 15 < 18, the program prints 'Minor'.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
-3

<strong>Output:</strong>
Invalid age

<b>Explanation:</b> The age is negative, so categorize_age should raise InvalidAgeError. The program catches it and prints 'Invalid age'.</pre>

---

## 3. Ticket Billing with super

**Topic:** Inheritance | **Concept:** Super Keyword | **Complexity:** 50

<p><b>Task:</b> Build a small ticket billing system using inheritance. Create a base class that holds a base price and computes a total with a fixed service fee. Then create two subclasses that modify the subtotal differently. In both subclasses, use the <i>super</i> keyword to call the parent constructor and to reuse the parent method inside the overridden method.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a base class Ticket with: constructor Ticket(int basePrice), method int subtotal() returning basePrice, constant SERVICE_FEE = 20, and method int total() returning subtotal() + SERVICE_FEE.</li><li>Create StudentTicket extends Ticket with: constructor StudentTicket(int basePrice, int discountPercent) that calls super(basePrice), and override subtotal() to return super.subtotal() minus the given percentage discount.</li><li>Create VIPTicket extends Ticket with: constructor VIPTicket(int basePrice, int loungeFee) that calls super(basePrice), and override subtotal() to return super.subtotal() plus loungeFee.</li><li>Read input, instantiate the correct subclass based on the type, and print the final total() as an integer.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Three lines:
1) Ticket type: STUDENT or VIP
2) Base price (integer)
3) Extra value (integer): for STUDENT this is discountPercent; for VIP this is loungeFee</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> One line with the final total price (integer).</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
STUDENT
200
15

<strong>Output:</strong>
190

<b>Explanation:</b> Base price = 200. Student discount = 15% => 200 - 30 = 170 as subtotal (using super.subtotal()). Total = 170 + SERVICE_FEE(20) = 190.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
VIP
350
40

<strong>Output:</strong>
410

<b>Explanation:</b> Base price = 350. VIP lounge fee = 40 => subtotal = 350 + 40 = 390 (built from super.subtotal()). Total = 390 + SERVICE_FEE(20) = 410.</pre>

---

## 4. Excited Greeter Using super

**Topic:** Inheritance | **Concept:** Super Keyword | **Complexity:** 30

<p><b>Task:</b> Create a class Greeter with a method greet(name) that returns "Hello, name". Create a subclass ExcitedGreeter that overrides greet and uses super to call the parent greet, then appends '!' exactly k times (if k = 0, append none). Read input, use ExcitedGreeter, and print the final greeting.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define Greeter.greet(name) -> "Hello, name" and ExcitedGreeter.greet(name) that calls super to get the base greeting, then adds '!' k times.</li><li>Read name (string) and k (integer) from input, create ExcitedGreeter with intensity k, call greet(name), and print the result.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines:
1) A name (string)
2) An integer k (0 ≤ k ≤ 10) representing how many exclamation marks to add.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> One line containing the final greeting string.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
Ava
3

<strong>Output:</strong>
Hello, Ava!!!

<b>Explanation:</b> Greeter.greet("Ava") returns "Hello, Ava". ExcitedGreeter.greet uses super to get this base string and appends '!' three times, producing "Hello, Ava!!!".</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Ben
0

<strong>Output:</strong>
Hello, Ben

<b>Explanation:</b> k = 0 means no extra '!' are appended. The subclass still calls super to obtain "Hello, Ben" and leaves it unchanged.</pre>

---

## 5. Classify Java Tokens: Identifier or Literal

**Topic:** Java Fundamentals | **Concept:** Identifiers, Variables & Literals | **Complexity:** 50

<p><b>Task:</b> You are given N lines, each with a single token. For each token, print one of: IDENTIFIER, LITERAL, or INVALID. Use Java-style rules for identifiers and common literals (numbers, booleans, chars, strings, null).</p>

<h4><strong>Implement:</strong></h4><ul><li>Read an integer N, then read N tokens (one per line). Output N lines, one result per token.</li><li>Identifier rules (ASCII only): first char must be a letter (A-Z or a-z), underscore (_), or dollar sign ($); remaining chars may be letters, digits, underscores, or dollar signs. Identifiers are case-sensitive and must not be a reserved keyword.</li><li>Treat these reserved keywords as not valid identifiers: if, else, for, while, class, public, static, void, int, long, float, double, boolean, char, byte, short, return, new, true, false, null</li><li>Literal rules (case-sensitive):</li><li>- Integer: digits only (e.g., 0, 42). Long: digits followed by L or l (e.g., 123L). No leading + or - signs.</li><li>- Floating-point: a number with a decimal point and/or exponent part (e or E with optional +/-, e.g., 3.14, 2e10, 6.0E-3), optionally suffixed with f/F or d/D.</li><li>- Boolean: true or false.</li><li>- Char: a single character in single quotes, like 'A'. No escape sequences; exactly one non-quote, non-backslash character between quotes.</li><li>- String: double quotes surrounding zero or more non-quote characters, like "Hello" or "". No escape sequences.</li><li>- null (exactly this) is a literal.</li><li>Classification priority: If a token matches the literal rules, classify as LITERAL. Else if it matches the identifier rules and is not a reserved keyword, classify as IDENTIFIER. Otherwise, classify as INVALID.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer N. The next N lines each contain a single token. Tokens may include quotes for strings and chars, and no spaces are present within a token.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print N lines. For each token, output IDENTIFIER, LITERAL, or INVALID.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
7
count
2fast
$valid
for
"Hello"
'AB'
3.5f

<strong>Output:</strong>
IDENTIFIER
INVALID
IDENTIFIER
INVALID
LITERAL
INVALID
LITERAL

<b>Explanation:</b> count starts correctly and is not reserved → IDENTIFIER. 2fast starts with a digit → INVALID. $valid is allowed → IDENTIFIER. for is a reserved keyword → INVALID. "Hello" is a valid string literal → LITERAL. 'AB' has two characters → INVALID. 3.5f is a valid floating literal with suffix → LITERAL.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
11
_longVar
null
name
12L
0.001
3e8
'Z'
""
byte
__id__
false

<strong>Output:</strong>
IDENTIFIER
LITERAL
IDENTIFIER
LITERAL
LITERAL
LITERAL
LITERAL
LITERAL
INVALID
IDENTIFIER
LITERAL

<b>Explanation:</b> _longVar follows identifier rules → IDENTIFIER. null is a literal → LITERAL. name is an identifier → IDENTIFIER. 12L is a long literal → LITERAL. 0.001, 3e8 are floating literals → LITERAL. 'Z' is a char literal → LITERAL. "" is an empty string literal → LITERAL. byte is reserved → INVALID. __id__ is a valid identifier → IDENTIFIER. false is a boolean literal → LITERAL.</pre>

---

## 6. Print Product Tag with Valid Identifiers

**Topic:** Java Fundamentals | **Concept:** Identifiers, Variables & Literals | **Complexity:** 30

<p><b>Task:</b> Read a product name and its price (in whole dollars). Store them in clearly named variables using valid Java identifiers, use a character literal for the currency symbol, and print a single formatted line.</p>

<h4><strong>Implement:</strong></h4><ul><li>Declare variables with valid identifiers: productName (String), priceDollars (int), and currencySymbol (char) set to '$'.</li><li>Read input in order: product name (one word) on the first line, integer price on the second line.</li><li>Print exactly: Product: <productName>, Price: <currencySymbol><priceDollars></li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines — first line is a single-word product name (String), second line is an integer price in dollars.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> One line in the format: Product: <name>, Price: $<price></pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
Notebook
15

<strong>Output:</strong>
Product: Notebook, Price: $15

<b>Explanation:</b> productName is "Notebook", priceDollars is 15, and currencySymbol is the char literal '$'. The output matches the required format.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Mug
0

<strong>Output:</strong>
Product: Mug, Price: $0

<b>Explanation:</b> The variables store the inputs correctly, and the literal '$' is used when printing. Zero is a valid integer price.</pre>

---

## 7. Cast It: Convert N Numbers to a Target Primitive

**Topic:** Java Fundamentals | **Concept:** Type Conversion & Casting | **Complexity:** 50

<p><b>Task:</b> Read a target Java primitive type and N numeric strings. For each number, convert it to the target type using Java's casting rules (including truncation for floating-to-integer and wrap-around for narrowing integer casts) and print the result, one per line.</p>

<h4><strong>Implement:</strong></h4><ul><li>Support target types: byte, short, int, long, float, double.</li><li>Parse each input number (integers or decimals). Apply correct Java casting behavior: truncation toward zero for floating-to-integer, wrap-around for narrowing between integer types, and standard widening where applicable.</li><li>Print exactly one cast value per line with no extra text.</li><li>Treat a number as floating if it contains '.' or 'e'/'E'; otherwise treat it as integral for parsing.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: target type (one of byte, short, int, long, float, double). Second line: integer N. Next N lines: each line is a number (e.g., 130, -12.7, 1e3).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> N lines. Each line is the value of the corresponding input number after casting to the target type.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
byte
5
130
-129
12.7
-12.9
255

<strong>Output:</strong>
-126
127
12
-12
-1

<b>Explanation:</b> Casting to byte (8-bit) narrows values with wrap-around: 130 -> -126 and -129 -> 127. Floating values to integer types truncate toward zero: 12.7 -> 12 and -12.9 -> -12. 255 -> -1 after wrap-around.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
int
4
3.9
-3.9
1e20
-1e20

<strong>Output:</strong>
3
-3
2147483647
-2147483648

<b>Explanation:</b> For float/double to int, Java truncates toward zero when in range: 3.9 -> 3 and -3.9 -> -3. Out-of-range values clamp to Integer limits: 1e20 -> 2147483647 and -1e20 -> -2147483648.</pre>

---

## 8. Precise Average with Casting

**Topic:** Java Fundamentals | **Concept:** Type Conversion & Casting | **Complexity:** 30

<p><b>Task:</b> Read two integers and print their average as a double. Use explicit casting to avoid integer division.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read two integers a and b; cast to double before dividing so the average is not truncated.</li><li>Print the average with exactly one digit after the decimal point.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> One line containing two integers a and b separated by a space.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> One line with the average as a number formatted to one decimal place.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
4 7

<strong>Output:</strong>
5.5

<b>Explanation:</b> (4 + 7) / 2 = 5.5 when using double division. Casting prevents integer truncation.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
3 5

<strong>Output:</strong>
4.0

<b>Explanation:</b> Integer division would give 4, but casting to double ensures 4.0, printed with one decimal place.</pre>

---

## 9. Tag Frequency with Streams

**Topic:** Java 8 Features | **Concept:** Lambda Expressions & Stream Api | **Complexity:** 50

<p><b>Task:</b> Given N task lines in the form id;title;tags (tags are comma-separated), use Java 8 Streams and lambda expressions to compute how often each tag appears (case-insensitive). Print only tags with frequency >= K, sorted by frequency descending then alphabetically ascending. If none qualify, print "None".</p>

<h4><strong>Implement:</strong></h4><ul><li>Use the Stream API with lambda expressions; avoid explicit loops</li><li>Split and flatten tags with flatMap, trim spaces, and convert to lowercase</li><li>Group and count with Collectors.groupingBy(..., Collectors.counting())</li><li>Filter counts >= K and sort by count desc, then tag asc before printing</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains integer N. The next N lines each contain id;title;tags where title has no semicolons and tags are comma-separated (spaces around tags may appear). The last line contains integer K (minimum frequency).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Each qualifying tag on its own line as tag:count, sorted by count descending then tag ascending. If no tag meets K, print None.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5
101;Fix login;auth, bug, login
102;Improve docs;docs, enhancement
103;Refactor auth;auth, cleanup
104;Bug in payments;bug, payments, urgent
105;Docs typo;docs, bug
2

<strong>Output:</strong>
bug:3
auth:2
docs:2

<b>Explanation:</b> After lowercasing and trimming, counts are bug=3, auth=2, docs=2, login=1, enhancement=1, cleanup=1, payments=1, urgent=1. Keeping those with count >= 2 and sorting (count desc, then name asc) yields the shown output.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
3
1;A; a , b
2;B; c
3;C; a, c, d
3

<strong>Output:</strong>
None

<b>Explanation:</b> Tag counts are a=2, c=2, b=1, d=1; none reach K=3, so the output is None.</pre>

---

## 10. Highest Average Genre Rating (Java 8 Streams)

**Topic:** Java 8 Features | **Concept:** Lambda Expressions & Stream Api | **Complexity:** 50

<p><b>Task:</b> Given N movie records and a minimum count K, use Java 8 Lambda Expressions & the Stream API to find the genre with the highest average rating among genres that have at least K movies. If there's a tie on average rating, choose the lexicographically smallest genre. Print the average with exactly two decimal places, or print "None" if no genre qualifies.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use Stream API and lambda expressions to parse, group by genre, and compute average ratings.</li><li>Filter out genres with fewer than K movies; handle empty result by printing "None".</li><li>Use a comparator with lambdas to select the highest average, breaking ties by genre name (A-Z).</li><li>Format the average to exactly two decimal places in the output.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer N. The next N lines each contain a movie record in the form title,genre,rating where rating is a decimal number. The final line contains the integer K. Fields are comma-separated. Titles and genres will not contain commas.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print a single line with the selected genre and its average rating formatted to two decimals (e.g., Animation 8.35). If no genre has at least K movies, print "None".</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
7
Skyfall,Action,8.2
Moonlight,Drama,7.9
Mad Max: Fury Road,Action,8.1
La La Land,Drama,8.0
Inside Out,Animation,8.2
Coco,Animation,8.5
Cats,Musical,2.9
2

<strong>Output:</strong>
Animation 8.35

<b>Explanation:</b> Genres with at least K=2 movies are: Action (avg 8.15), Drama (avg 7.95), Animation (avg 8.35). The highest average is Animation 8.35, so it is printed.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
6
A,Romance,7.0
B,Romance,9.0
C,Thriller,8.0
D,Thriller,8.0
E,Comedy,7.5
F,Comedy,7.0
2

<strong>Output:</strong>
Romance 8.00

<b>Explanation:</b> Eligible genres (K=2): Romance (avg 8.00), Thriller (avg 8.00), Comedy (avg 7.25). There's a tie at 8.00 between Romance and Thriller; lexicographically, Romance comes before Thriller, so "Romance 8.00" is printed.</pre>

---

## 11. Filter and Uppercase Names with Streams

**Topic:** Java 8 Features | **Concept:** Lambda Expressions & Stream Api | **Complexity:** 30

<p><b>Task:</b> Read a target letter and a list of names. Using Java 8 lambda expressions and the Stream API, output the names that start with the given letter (case-insensitive), converted to uppercase and sorted alphabetically. If no names match, print "None".</p>

<h4><strong>Implement:</strong></h4><ul><li>Use Stream API with lambdas to filter (case-insensitive), map to uppercase, sort, and join with ", " — do not use loops.</li><li>If there are no matching names, output exactly "None".</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines: (1) a single letter, (2) a space-separated list of names.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single line with matching names in uppercase, sorted and joined by ", ", or "None" if there are no matches.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
a
alice bob Amy Andrew Zoe

<strong>Output:</strong>
ALICE, AMY, ANDREW

<b>Explanation:</b> Names starting with 'a' or 'A' are alice, Amy, and Andrew. After converting to uppercase and sorting, the result is ALICE, AMY, ANDREW.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
z
alice bob charlie

<strong>Output:</strong>
None

<b>Explanation:</b> No names start with 'z', so the output is None.</pre>

---

## 12. Sum of Squares of Even Numbers

**Topic:** Java 8 Features | **Concept:** Lambda Expressions & Stream Api | **Complexity:** 30

<p><b>Task:</b> Given a line of space-separated integers, use Java 8 lambda expressions and the Stream API to compute and print the sum of the squares of all even numbers. If there are no even numbers or the input is empty, print 0.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use Stream API with lambda expressions to filter even numbers, map to their squares, and sum the result.</li><li>Avoid explicit loops; read from standard input and print a single integer.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single line with zero or more space-separated integers. The line may contain extra spaces.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single integer — the sum of squares of all even numbers. Print 0 if none.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
1 2 3 4 5

<strong>Output:</strong>
20

<b>Explanation:</b> Even numbers are 2 and 4. Their squares are 4 and 16; 4 + 16 = 20.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
7 9

<strong>Output:</strong>
0

<b>Explanation:</b> There are no even numbers, so the sum of squares is 0.</pre>

---

## 13. Build a Generic Key-Value Store with an Interface

**Topic:** Generics | **Concept:** Generic Classes & Interfaces | **Complexity:** 50

<p><b>Task:</b> Create a generic interface KeyValueStore<K, V> and a generic class MemoryStore<K, V> that implements it. Then write code to read commands, operate on a typed store (based on the first input line), and print results for queries.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define generic interface KeyValueStore<K, V> with methods: void put(K key, V value), V get(K key), boolean contains(K key), int size().</li><li>Implement generic class MemoryStore<K, V> that uses an internal map/dictionary and implements KeyValueStore<K, V>.</li><li>Updating an existing key with put should overwrite its value.</li><li>Read types (INT or STRING) for K and V from input, instantiate MemoryStore<K, V> accordingly, and execute commands.</li><li>Print results for GET, CONTAINS, and SIZE. For missing keys in GET, print "null" (lowercase).</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line has two tokens for types of key and value: either INT or STRING (e.g., "INT STRING"). Second line is an integer Q (number of operations). Next Q lines each is one command:
- PUT key value
- GET key
- CONTAINS key
- SIZE
Keys/values are space-separated; STRING values contain no spaces.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each GET, print the value or "null" if not found. For each CONTAINS, print true or false. For each SIZE, print the current number of entries. Do not print anything for PUT.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
INT STRING
7
PUT 1 apple
PUT 2 banana
GET 1
CONTAINS 2
CONTAINS 3
SIZE
GET 3

<strong>Output:</strong>
apple
true
false
2
null

<b>Explanation:</b> The store is MemoryStore<Integer, String>. Keys 1 and 2 map to "apple" and "banana". GET 1 returns "apple"; key 3 is absent, so CONTAINS 3 is false and GET 3 prints null. SIZE is 2.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
STRING INT
6
PUT id1 10
PUT id2 20
PUT id1 15
SIZE
GET id1
GET id2

<strong>Output:</strong>
2
15
20

<b>Explanation:</b> The store is MemoryStore<String, Integer>. The second PUT on id1 overwrites 10 with 15. SIZE is 2, and subsequent GETs return the current values.</pre>

---

## 14. Fold a List Using a Generic Combiner

**Topic:** Generics | **Concept:** Generic Classes & Interfaces | **Complexity:** 50

<p><b>Task:</b> Implement a generic interface and class to fold a list using a chosen operation. Create a generic interface Combiner<T> with T combine(T a, T b). Create a generic class Accumulator<T> that takes a Combiner<T> and folds a non-empty list left-to-right. Based on input TYPE and OPERATION, use the appropriate Combiner and print the fold result.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a generic interface Combiner<T> with method T combine(T a, T b).</li><li>Define a generic class Accumulator<T> that, given a Combiner<T>, folds a non-empty list left-to-right (starting from the first element).</li><li>Provide concrete Combiners for INT (SUM, MAX) and STRING (CONCAT, LONGEST; ties for LONGEST keep the first seen).</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b>
1) A line with TYPE: INT or STRING
2) A line with OPERATION:
   - For INT: SUM or MAX
   - For STRING: CONCAT or LONGEST
3) A line with N (number of elements, N >= 1)
4) A line with N space-separated values (integers for INT; tokens for STRING)</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b>
A single line containing the folded result using the chosen Combiner.
- For INT: print the integer result.
- For STRING: print the resulting string.
- Folding is left-to-right; for LONGEST, if lengths tie, keep the earlier token.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
INT
MAX
5
3 9 -2 9 1

<strong>Output:</strong>
9

<b>Explanation:</b> Using MAX as the Combiner, left-folding [3, 9, -2, 9, 1] yields 9 as the maximum.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
STRING
LONGEST
4
a bb ccc bb

<strong>Output:</strong>
ccc

<b>Explanation:</b> Using LONGEST, the fold keeps the longest token seen so far. 'ccc' (length 3) remains the result; the later 'bb' ties are shorter, so 'ccc' is printed.</pre>

---

## 15. Generic Pair & Combiner

**Topic:** Generics | **Concept:** Generic Classes & Interfaces | **Complexity:** 30

<p><b>Task:</b> Create a generic interface and a generic class to combine two values. Define a generic interface Combiner<T> with a method to combine two T values, and a generic class Pair<T> that holds two T values and uses a Combiner<T> to produce a single result.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define interface Combiner<T> with method T combine(T a, T b).</li><li>Define class Pair<T> with fields first and second, and method T reduce(Combiner<T> c). Read input to choose INT or STR, build a Pair, pick the correct Combiner (sum for INT, concatenation for STR), and print the result.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Three lines:
1) Type: INT or STR
2) First value (integer for INT, string without spaces for STR)
3) Second value (same type as above)</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single line with the combined result. For INT, print the sum. For STR, print the concatenation.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
INT
7
5

<strong>Output:</strong>
12

<b>Explanation:</b> The type is INT, so Pair<Integer> is reduced using an integer Combiner that sums 7 and 5, producing 12.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
STR
hello
world

<strong>Output:</strong>
helloworld

<b>Explanation:</b> The type is STR, so Pair<String> is reduced using a string Combiner that concatenates "hello" and "world", producing "helloworld".</pre>

---

## 16. Swap a Pair Using Generic Class & Interface

**Topic:** Generics | **Concept:** Generic Classes & Interfaces | **Complexity:** 30

<p><b>Task:</b> Create a generic interface and a generic class to swap two values of any type, then use them to swap and print a pair based on the input.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a generic interface Swappable<T> with a no-argument method swap() that swaps the internal values.</li><li>Implement a generic class Pair<T> that stores two values (first, second), implements Swappable<T>, and uses the input type to create Pair<Integer> or Pair<String>, call swap(), and print the two values after swapping.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines — Line 1: a type keyword, either int or string. Line 2: two space-separated values matching the type (integers for int; single words for string).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> The two values after swapping, printed on one line separated by a space.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
int
3 7

<strong>Output:</strong>
7 3

<b>Explanation:</b> The type is int, so a Pair of integers is created with (3, 7). After swap(), the order becomes (7, 3), which is printed.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
string
hello world

<strong>Output:</strong>
world hello

<b>Explanation:</b> The type is string, so a Pair of strings is created with (hello, world). After swap(), the order becomes (world, hello).</pre>

---

## 17. Safe Sum with Wrapper Parsing

**Topic:** Exception Handling | **Concept:** Wrapper Classes | **Complexity:** 50

<p><b>Task:</b> Read a single line of space-separated tokens. Using wrapper classes, convert each token to a 32-bit signed integer. Sum all valid integers. For tokens that cannot be parsed (including overflow), handle the exception and collect them in the order they appear. Print the total sum and the list of invalid tokens.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use a wrapper class method (e.g., Integer.parseInt or Integer.valueOf) to convert tokens to integers.</li><li>Catch NumberFormatException (or equivalent) to skip invalid/overflowing tokens and record them in original order.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> One line containing space-separated tokens (e.g., numbers, words, symbols).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Two lines:
- Line 1: "Sum: X" where X is the sum of all successfully parsed integers.
- Line 2: "Invalid: <tokens>" where <tokens> are the invalid tokens in order, separated by a single space. If none, print "Invalid: None".</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
10 -2 abc 7 3x 5

<strong>Output:</strong>
Sum: 20
Invalid: abc 3x

<b>Explanation:</b> Integer.parseInt succeeds for 10, -2, 7, and 5 (sum = 20). It throws NumberFormatException for "abc" and "3x", which are recorded as invalid.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
-2147483648 2147483647 9999999999 -12 0

<strong>Output:</strong>
Sum: -13
Invalid: 9999999999

<b>Explanation:</b> The values -2147483648, 2147483647, -12, and 0 parse correctly and sum to -13. The token "9999999999" overflows 32-bit integer range, causing a parsing exception, so it is listed as invalid.</pre>

---

## 18. Safe Sum with Wrappers and Exceptions

**Topic:** Exception Handling | **Concept:** Wrapper Classes | **Complexity:** 50

<p><b>Task:</b> Read typed values and compute their total using wrapper classes. Each line has a type and a value. Types: INT, DOUBLE, BOOL. Parse using Integer, Double, and Boolean wrappers. For BOOL, true counts as 1 and false as 0. If a value is invalid or type is unrecognized, skip it and count it as invalid. Output the sum and the number of invalid entries.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use wrapper classes (Integer, Double, Boolean) to parse inputs, leveraging auto-unboxing for arithmetic. Accept BOOL values only if they are exactly "true" or "false" (case-insensitive), mapping true->1 and false->0.</li><li>Use try-catch to handle parsing errors (e.g., NumberFormatException) and treat unknown types as invalid. Skip invalid entries, count them, print the sum with exactly two decimal places, then print "invalid_count: N".</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: an integer N. Next N lines: each contains a type and a value separated by a space. Types are one of INT, DOUBLE, BOOL. Values for INT/DOUBLE are numeric strings. Values for BOOL are "true" or "false" (case-insensitive).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Two lines: Line 1 is the total sum as a decimal with exactly two digits after the decimal point. Line 2 is "invalid_count: X" where X is the number of skipped invalid lines.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5
INT 10
DOUBLE 3.5
BOOL true
INT xyz
DOUBLE -2.25

<strong>Output:</strong>
12.25
invalid_count: 1

<b>Explanation:</b> Valid lines: 10 (INT), 3.5 (DOUBLE), true -> 1 (BOOL), and -2.25 (DOUBLE). Sum = 10 + 3.5 + 1 + (-2.25) = 12.25. The line "INT xyz" is invalid, so invalid_count is 1.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
7
BOOL FALSE
DOUBLE 100
INT -30
DOUBLE not_a_number
X 5
BOOL TRUE
INT 20

<strong>Output:</strong>
91.00
invalid_count: 2

<b>Explanation:</b> Valid values: FALSE -> 0, 100, -30, TRUE -> 1, 20. Sum = 0 + 100 + (-30) + 1 + 20 = 91.00. The lines with unknown type "X" and non-numeric DOUBLE are invalid, so invalid_count is 2.</pre>

---

## 19. Safe Sum with Integer Wrapper Parsing

**Topic:** Exception Handling | **Concept:** Wrapper Classes | **Complexity:** 30

<p><b>Task:</b> Read a single line of space-separated values. Convert each value to an integer using a wrapper class method. Use exception handling to skip values that cannot be converted. Output the sum of valid integers on the first line, and the count of invalid values on the second line.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use an integer wrapper class method (e.g., Integer.parseInt or Integer.valueOf) for conversion.</li><li>Use exception handling to catch conversion errors and continue processing.</li><li>Print two lines: the sum of valid integers, then the number of invalid values.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> One line containing space-separated tokens. Each token may be a valid integer or an invalid value.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Two lines:
- First line: the integer sum of all successfully parsed values.
- Second line: the count of tokens that could not be parsed as integers.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
10 20 x 5 -3 hello

<strong>Output:</strong>
32
2

<b>Explanation:</b> Valid integers are 10, 20, 5, and -3, summing to 32. The tokens "x" and "hello" are invalid, so the invalid count is 2.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
7 0 13

<strong>Output:</strong>
20
0

<b>Explanation:</b> All tokens are valid integers (7, 0, 13), summing to 20. No invalid tokens, so the count is 0.</pre>

---

## 20. Greet User with Custom Exception

**Topic:** Exception Handling | **Concept:** Custom Exceptions | **Complexity:** 30

<p><b>Task:</b> Define a custom exception ShortUsernameError. Read a username. If its length is less than 3, raise and handle the exception by printing an error message; otherwise, greet the user.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a custom exception class named ShortUsernameError.</li><li>Use try/except to raise ShortUsernameError when the username is shorter than 3 characters; print 'Error: Username too short' if raised, else print 'Welcome, <username>!'</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> One line containing a username (no spaces).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Either 'Welcome, <username>!' if the username has at least 3 characters, or 'Error: Username too short' if it does not.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
bob

<strong>Output:</strong>
Welcome, bob!

<b>Explanation:</b> 'bob' has 3 characters, so no exception is raised and the program prints the greeting.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Al

<strong>Output:</strong>
Error: Username too short

<b>Explanation:</b> 'Al' has only 2 characters, so ShortUsernameError is raised and caught, and the error message is printed.</pre>

---

## 21. Safe Calculator Using Try-Catch

**Topic:** Exception Handling | **Concept:** Try-Catch Statement | **Complexity:** 50

<p><b>Task:</b> Build a simple calculator that reads multiple expressions, evaluates each using a try-catch block, and prints either the integer result or a specific error message without stopping the program.</p>

<h4><strong>Implement:</strong></h4><ul><li>For each line, parse it as: A OP B (tokens separated by spaces). Use try-catch to convert A and B to integers and to perform the operation. On number parsing failure, print "Error: InvalidNumber".</li><li>Support operations: ADD (+), SUB (-), MUL (*), DIV (integer division truncating toward zero). On division by zero, print "Error: DivisionByZero". If OP is not one of the supported operations, print "Error: InvalidOperation". Continue processing all lines.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer Q (number of expressions). Each of the next Q lines contains an expression in the form: A OP B, where A and B are intended integers and OP is one of ADD, SUB, MUL, DIV.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each expression, output either the integer result or exactly one of these messages: "Error: InvalidNumber", "Error: DivisionByZero", or "Error: InvalidOperation". Use integer arithmetic; DIV uses integer division that truncates toward zero.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5
3 ADD 2
10 DIV 0
7 MUL x
nine SUB 4
8 POW 2

<strong>Output:</strong>
5
Error: DivisionByZero
Error: InvalidNumber
Error: InvalidNumber
Error: InvalidOperation

<b>Explanation:</b> 3 ADD 2 = 5. 10 DIV 0 triggers division by zero. 7 MUL x and nine SUB 4 have invalid numbers. 8 POW 2 uses an unsupported operation.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
4
-8 DIV 4
15 SUB 40
3 ADD 0
12 MOD 5

<strong>Output:</strong>
-2
-25
3
Error: InvalidOperation

<b>Explanation:</b> -8 DIV 4 = -2 (integer division). 15 SUB 40 = -25. 3 ADD 0 = 3. MOD is not supported, so it is an invalid operation.</pre>

---

## 22. Safe Divider with Try-Catch

**Topic:** Exception Handling | **Concept:** Try-Catch Statement | **Complexity:** 50

<p><b>Task:</b> Read T lines of two values A and B. For each line, divide A by B and print the result with two decimals. Use try-catch to handle invalid integers and division by zero. The program must continue processing all lines even if some lines cause errors.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use try-catch to parse A and B as integers; if parsing fails, print "Error: Invalid integer" and continue to the next line.</li><li>If parsing succeeds, use try-catch to perform the division; if dividing by zero occurs, print "Error: Division by zero"; otherwise print A/B as a floating-point number with exactly two decimal places.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer T (number of lines). Each of the next T lines contains two space-separated values intended to be integers A and B.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each line: if both values are valid integers and B is not zero, print A/B as a floating-point number with exactly two decimal places. If parsing fails for either A or B, print "Error: Invalid integer". If B is zero, print "Error: Division by zero".</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3
10 2
5 0
7 x

<strong>Output:</strong>
5.00
Error: Division by zero
Error: Invalid integer

<b>Explanation:</b> 10/2 = 5.00. The second line has division by zero, so an error message is printed. The third line has a non-integer token 'x', so parsing fails and prints "Error: Invalid integer".</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
4
9 3
-7 2
a b
8 -4

<strong>Output:</strong>
3.00
-3.50
Error: Invalid integer
-2.00

<b>Explanation:</b> 9/3 = 3.00. -7/2 = -3.50. "a b" cannot be parsed as integers, so it prints "Error: Invalid integer". 8/(-4) = -2.00.</pre>

---

## 23. Safe Division with Try-Catch

**Topic:** Exception Handling | **Concept:** Try-Catch Statement | **Complexity:** 30

<p><b>Task:</b> Read two space-separated values. Using a try-catch, parse them as integers and print the integer quotient of a divided by b. If parsing fails, print 'Invalid input'. If b is 0, print 'Cannot divide by zero'.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read a single line from standard input containing two space-separated values.</li><li>Use a try-catch to handle errors: if either value is not an integer, print 'Invalid input'; if division by zero occurs, print 'Cannot divide by zero'; otherwise print 'Result: X' where X is the integer quotient of a divided by b.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> One line with two space-separated values representing a and b.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> One line. If both values are valid integers and b != 0, print 'Result: X' where X is the integer quotient of a divided by b. If parsing fails, print 'Invalid input'. If b is 0, print 'Cannot divide by zero'.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
12 3

<strong>Output:</strong>
Result: 4

<b>Explanation:</b> Both values are valid integers, and 12 divided by 3 gives an integer quotient of 4, so 'Result: 4' is printed.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
7 0

<strong>Output:</strong>
Cannot divide by zero

<b>Explanation:</b> Division by zero is attempted, which should be handled in the catch block, so 'Cannot divide by zero' is printed.</pre>

---

## 24. Safe Division with Try-Catch

**Topic:** Exception Handling | **Concept:** Try-Catch Statement | **Complexity:** 30

<p><b>Task:</b> Read two space-separated values (numerator and denominator). Print the integer result of numerator divided by denominator. Use a try-catch to handle invalid input and division by zero.</p>

<h4><strong>Implement:</strong></h4><ul><li>Parse the two integers and perform the division inside a try-catch; if parsing fails, print "Error: Invalid input".</li><li>If division by zero occurs, catch it and print "Error: Division by zero"; otherwise print "Result: Q" where Q is the integer quotient.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single line with two space-separated values: numerator followed by denominator. Both are intended to be integers.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print one line:
- "Result: Q" for a successful integer division.
- "Error: Invalid input" if the values cannot be parsed as integers.
- "Error: Division by zero" if the denominator is 0.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
10 2

<strong>Output:</strong>
Result: 5

<b>Explanation:</b> Both values are valid integers, and 10 divided by 2 equals 5, so the result is printed.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
9 0

<strong>Output:</strong>
Error: Division by zero

<b>Explanation:</b> The denominator is 0, so the division triggers an error that must be caught, resulting in the specific error message.</pre>

---

## 25. Catch and Report Exception Types

**Topic:** Exception Handling | **Concept:** Exception Types | **Complexity:** 50

<p><b>Task:</b> Execute simple commands and report the specific exception type when an operation fails. For each command, if it succeeds, print "OK <result>"; if it throws, catch the exception and print only its type name (e.g., ZeroDivisionError, IndexError, ValueError).</p>

<h4><strong>Implement:</strong></h4><ul><li>Support commands: DIV a b (integer division), CHAR s i (character at index i of string s), TOINT s (convert string s to an integer).</li><li>Use exception handling to catch ZeroDivisionError, IndexError, and ValueError explicitly; any other error may be caught generically. Do not stop on errors—process all commands and print one line per command.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: integer Q. Next Q lines: one command per line, using one of:
- DIV a b (a and b are integers)
- CHAR s i (s has no spaces; i is an integer index)
- TOINT s (s is a string to parse as an integer)</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each command, print one line:
- On success: OK <result>
- On failure: <ExceptionType> (e.g., ZeroDivisionError, IndexError, ValueError, or a generic Exception)</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5
DIV 9 3
DIV 10 0
CHAR hello 1
CHAR hi 5
TOINT 42x

<strong>Output:</strong>
OK 3
ZeroDivisionError
OK e
IndexError
ValueError

<b>Explanation:</b> DIV 9 3 succeeds (OK 3). DIV 10 0 raises divide-by-zero (ZeroDivisionError). CHAR hello 1 returns 'e' (OK e). CHAR hi 5 is out of range (IndexError). TOINT 42x cannot be parsed to int (ValueError).</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
6
TOINT 007
CHAR abc 0
DIV -8 2
CHAR world 3
TOINT -73
DIV 1 0

<strong>Output:</strong>
OK 7
OK a
OK -4
OK l
OK -73
ZeroDivisionError

<b>Explanation:</b> TOINT 007 parses to 7. CHAR abc 0 gives 'a'. DIV -8 2 is -4. CHAR world 3 gives 'l'. TOINT -73 parses to -73. DIV 1 0 triggers ZeroDivisionError.</pre>

---

## 26. Identify Exception Type When Dividing 100

**Topic:** Exception Handling | **Concept:** Exception Types | **Complexity:** 30

<p><b>Task:</b> Read one value, try to convert it to an integer n, and compute 100 // n. If it works, print the result. If it fails, print the exact exception type.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use try-except to handle ValueError (invalid integer) and ZeroDivisionError (division by zero) separately.</li><li>If no exception occurs, print "Result: X" where X is 100 // n; otherwise print exactly "ValueError" or "ZeroDivisionError".</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single line containing one value (e.g., 5, 0, hello).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> One line: either "Result: <integer>" if successful, or the exception name ("ValueError" or "ZeroDivisionError").</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5

<strong>Output:</strong>
Result: 20

<b>Explanation:</b> "5" converts to the integer 5, and 100 // 5 = 20, so the result is printed.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
hello

<strong>Output:</strong>
ValueError

<b>Explanation:</b> "hello" cannot be converted to an integer, which raises ValueError, so the exception name is printed.</pre>

---

## 27. Division Detective: Print the Exception Type

**Topic:** Exception Handling | **Concept:** Exception Types | **Complexity:** 30

<p><b>Task:</b> Read two values and attempt integer division a // b. If an error happens, print the exact exception type name instead of crashing.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read two space-separated values a and b from input.</li><li>Convert both to integers and compute a // b inside a try-except block.</li><li>If conversion fails, print "ValueError"; if dividing by zero, print "ZeroDivisionError"; otherwise print the integer result.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single line with two space-separated values, representing a and b.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> If successful, print the integer result of a // b. If a ValueError occurs, print ValueError. If a ZeroDivisionError occurs, print ZeroDivisionError.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
9 0

<strong>Output:</strong>
ZeroDivisionError

<b>Explanation:</b> Dividing by zero raises a ZeroDivisionError, so the program prints the exception type name.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
x 5

<strong>Output:</strong>
ValueError

<b>Explanation:</b> Converting 'x' to an integer fails, which raises ValueError. The program prints the exception type name.</pre>

---

## 28. Index Lookup with Safe Exception Handling

**Topic:** Exception Handling | **Concept:** Exception Handling Basics | **Complexity:** 50

<p><b>Task:</b> Given a list of integers and several index queries, print the element at each index. Use exception handling to manage bad inputs and out-of-range access without stopping the program.</p>

<h4><strong>Implement:</strong></h4><ul><li>Treat indices as 0-based; negative indices are invalid. Use exceptions to handle non-integer inputs and out-of-range indices.</li><li>For each query, print either the element value, "Error: Invalid integer", or "Error: Index out of range"; continue processing all queries.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: space-separated integers forming the array. Second line: integer Q (number of queries). Next Q lines: each contains one value to be interpreted as an index.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each query line, output either the array value at that index, or one of the exact messages: "Error: Invalid integer" or "Error: Index out of range".</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3 5 8 13
4
0
2
-1
5

<strong>Output:</strong>
3
8
Error: Index out of range
Error: Index out of range

<b>Explanation:</b> Index 0 -> 3, index 2 -> 8. Index -1 is invalid (negative), and index 5 exceeds the last index (3), so both produce "Error: Index out of range".</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
10 20 30
3
a
1
1000

<strong>Output:</strong>
Error: Invalid integer
20
Error: Index out of range

<b>Explanation:</b> "a" cannot be parsed as an integer, so it's an invalid integer. Index 1 returns 20. Index 1000 is outside the array bounds, so it's out of range.</pre>

---

## 29. Safe Integer Division with Errors

**Topic:** Exception Handling | **Concept:** Exception Handling Basics | **Complexity:** 50

<p><b>Task:</b> Read T lines of two values (numerator and denominator). For each line, perform integer division (numerator divided by denominator) and print the result. Use exception handling so the program never crashes on bad input.</p>

<h4><strong>Implement:</strong></h4><ul><li>For each line, try to parse two integers a and b and print a // b. Continue processing all lines even if some lines are invalid.</li><li>Use exceptions to print specific messages: print "ERROR: INVALID_INTEGER" if parsing fails, and "ERROR: DIVISION_BY_ZERO" if b is 0.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer T. Each of the next T lines contains two space-separated values representing the numerator and denominator.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print T lines. For each input line, output either the integer division result or one of the exact messages: "ERROR: INVALID_INTEGER" or "ERROR: DIVISION_BY_ZERO".</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
4
10 2
3 0
x 5
7 3

<strong>Output:</strong>
5
ERROR: DIVISION_BY_ZERO
ERROR: INVALID_INTEGER
2

<b>Explanation:</b> 10 // 2 = 5. The second line attempts division by zero, so print the corresponding error. The third line has a non-integer "x", so print the invalid integer error. The last line 7 // 3 = 2.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
3
-9 3
8 2
6 y

<strong>Output:</strong>
-3
4
ERROR: INVALID_INTEGER

<b>Explanation:</b> -9 // 3 = -3 and 8 // 2 = 4 are valid integer divisions. The last line contains a non-integer "y", so print the invalid integer error.</pre>

---

## 30. Divide 100 Safely

**Topic:** Exception Handling | **Concept:** Exception Handling Basics | **Complexity:** 30

<p><b>Task:</b> Read one value and safely divide 100 by it using exception handling. If the input is not an integer or the number is zero, handle the error and print a clear message.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use exception handling (try-catch/try-except) to convert the input to an integer and perform integer division 100 // n.</li><li>Print "Result: X" on success, "Error: Invalid input" if conversion fails, and "Error: Division by zero" if n is 0.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single line containing one value. If it is an integer n, compute the result.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single line: either "Result: X" (where X is the integer result of 100 // n), "Error: Division by zero", or "Error: Invalid input".</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
25

<strong>Output:</strong>
Result: 4

<b>Explanation:</b> 25 is a valid integer and 100 // 25 equals 4, so the program prints "Result: 4".</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
0

<strong>Output:</strong>
Error: Division by zero

<b>Explanation:</b> Dividing by zero is not allowed; the program catches this and prints "Error: Division by zero".</pre>

---

## 31. Compute Shape Areas with Inheritance

**Topic:** Inheritance | **Concept:** Inheritance | **Complexity:** 50

<p><b>Task:</b> Build a Shape class hierarchy using inheritance. Read a list of shapes and their dimensions, compute each area using overridden methods, print each area, and report the shape with the largest area (rounded to 2 decimals).</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a base class Shape with a method area() to be overridden by subclasses.</li><li>Implement subclasses: Circle(r), Rectangle(w, h), and Triangle(b, h) with correct area formulas.</li><li>Parse input lines to instantiate the correct subclass for each shape based on its leading token (C, R, T).</li><li>Print each shape’s type and area (rounded to 2 decimals) in input order, then print the max-area line; on ties, choose the earliest shape.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: integer N (number of shapes). Next N lines: each line starts with a shape type followed by its parameters:
- C r       (Circle with radius r)
- R w h     (Rectangle with width w and height h)
- T b h     (Triangle with base b and height h)</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each shape in input order, print a line: <type> <area_rounded_to_2_decimals>. After all shapes, print: MAX <type> <area_rounded_to_2_decimals> for the shape with the largest area. If multiple shapes share the maximum area, select the first occurrence.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
4
C 3
R 4 5
T 10 2
C 1.5

<strong>Output:</strong>
C 28.27
R 20.00
T 10.00
C 7.07
MAX C 28.27

<b>Explanation:</b> Areas are: Circle(3) = π*3^2 = 28.27; Rectangle(4,5) = 20.00; Triangle(10,2) = (10*2)/2 = 10.00; Circle(1.5) = π*1.5^2 = 7.07. The largest area is 28.27 from the first circle.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
3
R 4 4
T 8 4
C 1

<strong>Output:</strong>
R 16.00
T 16.00
C 3.14
MAX R 16.00

<b>Explanation:</b> Areas are: Rectangle(4,4) = 16.00; Triangle(8,4) = (8*4)/2 = 16.00; Circle(1) = π ≈ 3.14. There is a tie for the maximum (16.00), so the earliest shape with that area is the rectangle.</pre>

---

## 32. Library Inventory: Sum by Type with instanceof

**Topic:** Polymorphism | **Concept:** Instanceof Operator | **Complexity:** 50

<p><b>Task:</b> Build a small library inventory using polymorphism. Read a mixed list of items (Book, DVD, Magazine), create objects, and using the instanceof operator compute total printed pages (Books + Magazines) and total video minutes (DVDs). Print the two totals.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a base class Item and subclasses: Book (pages), DVD (minutes), Magazine (pages).</li><li>Parse input, create the correct subclass for each line, store them polymorphically, then iterate and use instanceof to sum pages (Book + Magazine) and minutes (DVD). Print exactly: 'Pages: X' and 'VideoMinutes: Y'.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: integer N. Next N lines: one item per line as: TYPE TITLE VALUE, where TYPE is one of Book, DVD, Magazine; TITLE has no spaces; and VALUE is a non-negative integer (pages for Book/Magazine, minutes for DVD).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Two lines:
Pages: <sum of pages from Book and Magazine>
VideoMinutes: <sum of minutes from DVD></pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5
Book Hobbit 310
DVD Matrix 136
Magazine NatGeo 98
DVD SpiritedAway 125
Book Dune 412

<strong>Output:</strong>
Pages: 820
VideoMinutes: 261

<b>Explanation:</b> Books (310 + 412) and Magazine (98) sum to 820 pages. DVDs (136 + 125) sum to 261 minutes.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
3
DVD Up 96
DVD WallE 98
Magazine Tech 120

<strong>Output:</strong>
Pages: 120
VideoMinutes: 194

<b>Explanation:</b> Only one Magazine contributes pages (120). Two DVDs contribute 96 + 98 = 194 minutes.</pre>

---

## 33. Shape Area Aggregator using instanceof

**Topic:** Polymorphism | **Concept:** Instanceof Operator | **Complexity:** 50

<p><b>Task:</b> Build a small shape system with polymorphism. Given N shape descriptions, create objects (Circle, Rectangle, Triangle) that compute area via an overridden method. Then use the instanceof operator to count how many of each type appear and to sum their areas. Print counts and totals per type, rounded to 2 decimals.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define an abstract/base class Shape with a method area(). Create subclasses: Circle(r), Rectangle(w, h), Triangle(b, h) overriding area().</li><li>Parse input to create a list of Shape objects using the provided dimensions.</li><li>Iterate over the list: use instanceof to detect the concrete type and update that type's count and total area.</li><li>Print results in the exact order: Circle, Rectangle, Triangle. Format each line as: Name count totalAreaRoundedTo2Decimals.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: integer N (number of shapes). Next N lines: one shape per line in one of these forms:
- CIRCLE r
- RECT w h
- TRI b h
All dimensions are non-negative numbers.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Three lines in this exact order:
- Circle count totalArea
- Rectangle count totalArea
- Triangle count totalArea
Where totalArea is rounded to 2 decimal places.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
6
CIRCLE 1
RECT 2 3
TRI 3 4
CIRCLE 2
RECT 4 1
TRI 5 2

<strong>Output:</strong>
Circle 2 15.71
Rectangle 2 10.00
Triangle 2 11.00

<b>Explanation:</b> Areas via polymorphic area(): CIRCLE(1)=π≈3.14, CIRCLE(2)=4π≈12.57 → sum≈15.71. RECT(2,3)=6, RECT(4,1)=4 → sum=10.00. TRI(3,4)=0.5*3*4=6, TRI(5,2)=5 → sum=11.00. Counts are 2 per type. instanceof is used to classify each Shape while aggregating.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
4
TRI 10 3
RECT 5 5
CIRCLE 3
CIRCLE 1

<strong>Output:</strong>
Circle 2 31.42
Rectangle 1 25.00
Triangle 1 15.00

<b>Explanation:</b> TRI(10,3)=15. RECT(5,5)=25. Circles: r=3 → ≈28.27, r=1 → ≈3.14, total≈31.42. Counts match the number of lines per type, determined using instanceof.</pre>

---

## 34. Identify Animal Type with instanceof

**Topic:** Polymorphism | **Concept:** Instanceof Operator | **Complexity:** 30

<p><b>Task:</b> Create a small class hierarchy and use the instanceof operator to print the most specific type of each object.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a base class Animal and subclasses Cat and Dog.</li><li>Read an integer N, then N lines each with one word: "cat", "dog", or "animal".</li><li>Create the corresponding object for each line and store them as Animal references.</li><li>For each object, use instanceof checks (check subclasses before the base class) to print "Cat", "Dog", or "Animal" on its own line.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer N. The next N lines each contain a lowercase word: "cat", "dog", or "animal".</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print N lines. For each created object, output its most specific type name: "Cat", "Dog", or "Animal".</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3
cat
dog
animal

<strong>Output:</strong>
Cat
Dog
Animal

<b>Explanation:</b> A Cat and Dog are specific subtypes of Animal, so instanceof matches Cat and Dog first; the base Animal remains Animal.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
5
dog
dog
cat
animal
cat

<strong>Output:</strong>
Dog
Dog
Cat
Animal
Cat

<b>Explanation:</b> Each line creates the corresponding object. Using instanceof prioritizes the subclass checks (Dog/Cat) before Animal, producing the shown sequence.</pre>

---

## 35. Vehicle Counter using instanceof

**Topic:** Polymorphism | **Concept:** Instanceof Operator | **Complexity:** 30

<p><b>Task:</b> Build a small class hierarchy (Vehicle, Car, Bike). Read a list of vehicle names, create objects accordingly, and use the instanceof operator to count how many are Car and how many are Bike. Ignore any unknown types.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a base class Vehicle.</li><li>Create subclasses Car and Bike that extend Vehicle.</li><li>Parse input and for each token create the matching Vehicle object (skip tokens that are not Car or Bike).</li><li>Use the instanceof operator to count Car and Bike objects.</li><li>Print the counts exactly in the required format.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer N. The second line contains N space-separated strings, each being Car, Bike, or another word (unknown types are ignored).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print two lines:
Cars: <count_of_cars>
Bikes: <count_of_bikes></pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
4
Car Bike Car Truck

<strong>Output:</strong>
Cars: 2
Bikes: 1

<b>Explanation:</b> Two tokens are Car and one is Bike; Truck is ignored. Using instanceof on created objects yields counts 2 and 1.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
5
Bike Bike Car Scooter Bike

<strong>Output:</strong>
Cars: 1
Bikes: 3

<b>Explanation:</b> Three objects are Bike and one is Car; Scooter is ignored. instanceof correctly identifies each subclass.</pre>

---

## 36. Dynamic Shape Areas via Runtime Polymorphism

**Topic:** Polymorphism | **Concept:** Runtime Polymorphism | **Complexity:** 50

<p><b>Task:</b> Implement a base class Shape with an overridable method area(), and subclasses Circle, Rectangle, and Triangle that each override area(). Read a list of shapes, instantiate them, store them as Shape references, and print each area computed via runtime polymorphism. Round all areas to 2 decimal places.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use runtime polymorphism: call area() through the base type without using conditional logic to choose which formula to run.</li><li>Preserve input order in the output; print each computed area on its own line, rounded to 2 decimals.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: integer N (number of shapes). Next N lines: one shape per line in one of the following forms:
- "C r" for Circle with radius r
- "R w h" for Rectangle with width w and height h
- "T b h" for Triangle with base b and height h
All numeric values can be integers or decimals.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print N lines. Each line contains the area of the corresponding shape in the same order as input, rounded to 2 decimal places.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3
C 3
R 4 5
T 10 2

<strong>Output:</strong>
28.27
20.00
10.00

<b>Explanation:</b> Circle area = π*3^2 ≈ 28.27; Rectangle area = 4*5 = 20.00; Triangle area = (10*2)/2 = 10.00. Areas are computed by the overridden area() of each shape at runtime.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
4
T 5 12
C 1.5
R 3.2 2
C 0

<strong>Output:</strong>
30.00
7.07
6.40
0.00

<b>Explanation:</b> Triangle = (5*12)/2 = 30.00; Circle = π*1.5^2 ≈ 7.07; Rectangle = 3.2*2 = 6.40; Circle with radius 0 = 0.00. Each result comes from the subclass-specific area() invoked via the base reference.</pre>

---

## 37. Animal Soundboard (Runtime Polymorphism)

**Topic:** Polymorphism | **Concept:** Runtime Polymorphism | **Complexity:** 30

<p><b>Task:</b> Use runtime polymorphism to print animal sounds. For each animal name, create the correct subclass and call a common method on a base-class reference to get its sound.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a base class Animal with a method speak() and subclasses Dog, Cat, and Cow that override speak() to return Woof, Meow, and Moo respectively. For any unrecognized type, use a fallback subclass that returns Unknown.</li><li>Read input, instantiate the appropriate subclass for each name, and print the result of speak() for each line using base-class references only.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: an integer N. Next N lines: each line is one animal name (case-sensitive): Dog, Cat, or Cow. Other names should be treated as unrecognized.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print N lines. Each line is the sound produced by calling speak() on the created object for the corresponding input line.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3
Dog
Cat
Cow

<strong>Output:</strong>
Woof
Meow
Moo

<b>Explanation:</b> Dog, Cat, and Cow map to subclasses that override speak() to return Woof, Meow, and Moo respectively.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
4
Cat
Dog
Dragon
Cow

<strong>Output:</strong>
Meow
Woof
Unknown
Moo

<b>Explanation:</b> Cat and Dog return Meow and Woof via their overrides. Dragon is unrecognized, so the fallback subclass returns Unknown. Cow returns Moo.</pre>

---

## 38. Chaining Point Operations with this

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** This Keyword | **Complexity:** 50

<p><b>Task:</b> Implement a Point class supporting movement, scaling, distance calculations, and comparisons. Use the this keyword to resolve shadowed fields in the constructor, to refer to the current object's fields in methods, and to enable method chaining by returning this.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a class Point with private fields x and y.</li><li>Constructor Point(int x, int y) must assign to fields using this.x = x and this.y = y.</li><li>Method move(int dx, int dy) updates coordinates and returns this for chaining.</li><li>Method scale(int k) multiplies both coordinates by k and returns this.</li><li>Method double distanceTo(Point other) computes Euclidean distance from this to other.</li><li>Method String closerTo(Point a, Point b) returns "A" if a is closer to this, "B" if b is closer, or "Equal" if distances are the same (within exact equality).</li><li>Process commands and print outputs as specified.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: two integers x y (initial coordinates of the current point). Second line: integer q (number of commands). Next q lines: one of the following commands:
- MOVE dx dy: translate the point by (dx, dy).
- SCALE k: scale the point by factor k.
- DIST x y: print distance from the current point to (x, y).
- COMPARE ax ay bx by: print which of (ax, ay) [A] or (bx, by) [B] is closer to the current point, or Equal if the same.
- DOCHAIN dx dy k: perform move(dx, dy).scale(k) (no direct output).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each DIST command, print the distance with exactly two decimal places. For each COMPARE command, print one of: A, B, or Equal. No output for MOVE, SCALE, or DOCHAIN.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
0 0
5
DIST 3 4
MOVE 1 2
DIST 3 4
SCALE 2
COMPARE 5 6 10 10

<strong>Output:</strong>
5.00
2.83
A

<b>Explanation:</b> Start at (0,0). DIST to (3,4) is 5.00. After MOVE 1 2, point is (1,2); DIST to (3,4) is sqrt(2^2+2^2)=2.83. After SCALE 2, point is (2,4); (5,6) is closer than (10,10), so output A.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
2 3
6
DIST 2 3
DOCHAIN 2 1 2
DIST 10 10
COMPARE 7 7 20 20
MOVE -8 -8
DIST 3 4

<strong>Output:</strong>
0.00
2.83
A
5.00

<b>Explanation:</b> Start at (2,3); DIST to (2,3) is 0.00. DOCHAIN applies move(2,1) -> (4,4), then scale(2) -> (8,8). DIST to (10,10) is sqrt(2^2+2^2)=2.83. From (8,8), (7,7) is closer than (20,20), so A. After MOVE -8 -8, point is (0,0); DIST to (3,4) is 5.00.</pre>

---

## 39. Fluent Counters: Practice the this Keyword

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** This Keyword | **Complexity:** 50

<p><b>Task:</b> Implement a Counter class that uses the this keyword to manage its state and support method chaining. You will maintain two counters (A and B), apply operations from input, and print their final values and the comparison between them.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a class Counter with a private int field named value and a constructor Counter(int value). Use this.value = value in the constructor.</li><li>Implement Counter increment(int value) and decrement(int value) that update the field and return this (method chaining). Parameters purposely share the name value; use this to disambiguate.</li><li>Implement Counter setTo(Counter other) that sets this counter's value to other.value and returns this.</li><li>Implement int compareTo(Counter other): return 1 if this.value > other.value, -1 if this.value < other.value, otherwise 0.</li><li>Parse input, instantiate counters A and B, process commands, then print final results using compareTo.</li></ul>

<h4><strong>Input Format:</strong></h4><pre class="ql-syntax" spellcheck="false">Line 1: Integer initial value for A
Line 2: Integer initial value for B
Line 3: Integer M, number of operations
Next M lines: One command per line in one of the following forms:
INC A x
INC B x
DEC A x
DEC B x
SET A B (set A to B’s value)
SET B A (set B to A’s value)
Here, x is an integer.
</pre>

<h4><strong>Output Format:</strong></h4><pre class="ql-syntax" spellcheck="false">Print exactly three lines:
A= followed by the final value of A
B= followed by the final value of B
COMPARE= followed by one of &gt;, &lt;, or = comparing A to B using compareTo
</pre>

<h4><strong>Example 1:</strong></h4><pre class="ql-syntax" spellcheck="false">Input:
5
3
4
INC A 2
DEC B 1
SET B A
INC B 3

Output:
A=7
B=10
COMPARE=&lt;

Explanation:
Start A=5, B=3. INC A 2 → A=7. DEC B 1 → B=2. SET B A → B=7. INC B 3 → B=10. Since 7 &lt; 10, COMPARE is &lt;.
</pre>

<h4><strong>Example 2:</strong></h4><pre class="ql-syntax" spellcheck="false">Input:
10
10
5
DEC A 4
INC B 1
SET A B
DEC B 7
INC A 2

Output:
A=13
B=4
COMPARE=&gt;

Explanation: Start A=10, B=10. DEC A 4 → A=6. INC B 1 → B=11. SET A B → A=11. DEC B 7 → B=4. INC A 2 → A=13. Since 13 &gt; 4, COMPARE is &gt;.
</pre>

---

## 40. Say Hello with 'this'

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** This Keyword | **Complexity:** 30

<p><b>Task:</b> Create a Player class with a field name. Use the this keyword in the constructor Player(name) and in rename(name) to assign the parameter to the instance field. Implement greet() that returns 'Hello, NAME!'. Read two lines: initial name and new name (or '-' to skip), then print greet() after applying rename if needed.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define class Player with field name; in Player(name) and rename(name), use this.name = name to avoid shadowing.</li><li>Read input, construct Player, optionally call rename, then print greet().</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines of text. Line 1: initial name. Line 2: new name, or a single dash '-' to skip renaming.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> One line: the greeting returned by greet(), e.g., 'Hello, Grace!'.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
Ada
Grace

<strong>Output:</strong>
Hello, Grace!

<b>Explanation:</b> The player is created with name 'Ada', then renamed to 'Grace' using this.name = name. greet() reads the updated field and prints 'Hello, Grace!'.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Linus
-

<strong>Output:</strong>
Hello, Linus!

<b>Explanation:</b> The second line is '-', so rename is skipped. The field remains 'Linus', and greet() prints 'Hello, Linus!'.</pre>

---

## 41. Account Manager: Deposits, Withdrawals, and Transfers

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** Classes & Objects | **Complexity:** 50

<p><b>Task:</b> Implement classes to manage simple bank accounts. You will process a sequence of commands (deposit, withdraw, transfer) and then output each account's final balance sorted by account ID.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a BankAccount class with fields: id (int) and balance (int). Add methods: deposit(amount), withdraw(amount) -> bool, and transfer_to(other_account, amount) -> bool.</li><li>Create a BankSystem (or similar) class to store accounts by ID, process commands, and produce the final report.</li><li>Ignore invalid operations: unknown account IDs, negative or zero amounts, or insufficient funds. Transfers must be atomic (no partial effects).</li><li>At the end, print each account on a new line as: "id balance", sorted by id ascending.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: two integers A and N (number of accounts, number of commands). Next A lines: account_id balance. Next N lines: one command per line, in one of the forms: "DEPOSIT id amount", "WITHDRAW id amount", "TRANSFER from_id to_id amount". All ids and amounts are integers; amounts are non-negative.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print A lines, each as "account_id balance" for all existing accounts, sorted by account_id in ascending order.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3 5
101 100
42 0
7 50
DEPOSIT 42 30
WITHDRAW 101 20
TRANSFER 101 42 50
WITHDRAW 7 60
TRANSFER 7 101 10

<strong>Output:</strong>
7 40
42 80
101 40

<b>Explanation:</b> Starting balances: {101:100, 42:0, 7:50}. Deposit to 42 -> 42:30. Withdraw 20 from 101 -> 101:80. Transfer 50 from 101 to 42 -> 101:30, 42:80. Withdraw 60 from 7 fails (insufficient). Transfer 10 from 7 to 101 -> 7:40, 101:40. Sorted by id: 7 40, 42 80, 101 40.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
2 6
5 200
3 10
TRANSFER 5 9 50
WITHDRAW 3 15
DEPOSIT 3 40
TRANSFER 3 5 25
DEPOSIT 9 5
WITHDRAW 5 300

<strong>Output:</strong>
3 25
5 225

<b>Explanation:</b> Transfer to id 9 is ignored (unknown account). Withdraw 15 from 3 fails (insufficient). Deposit 40 to 3 -> 3:50. Transfer 25 from 3 to 5 -> 3:25, 5:225. Deposit to id 9 ignored (unknown). Withdraw 300 from 5 fails (insufficient). Final balances sorted: 3 25, 5 225.</pre>

---

## 42. Polymorphic Areas: Override area() in Shapes

**Topic:** Polymorphism | **Concept:** Method Overriding | **Complexity:** 50

<p><b>Task:</b> Create a Shape hierarchy that uses method overriding. Implement a base class Shape with an area() method, and subclasses Circle, Rectangle, and Triangle that each override area(). Read a list of shapes from input, instantiate the correct subclass, and print each area using a polymorphic call to area(), formatted to 2 decimal places.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define an abstract/virtual base class Shape with a method area() that returns a numeric value.</li><li>Implement subclasses: Circle(radius), Rectangle(width, height), and Triangle(base, height), each overriding area().</li><li>Area formulas: Circle = π * r^2, Rectangle = w * h, Triangle = 0.5 * b * h (use a precise π, e.g., Math.PI).</li><li>Read input, construct the appropriate Shape for each line, then call area() via a Shape reference and print the result rounded to exactly 2 decimal places in order.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer n (number of shapes). Each of the next n lines describes one shape:
- C r       (Circle with radius r)
- R w h     (Rectangle with width w and height h)
- T b h     (Triangle with base b and height h)
All numeric values are non-negative real numbers.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print n lines. Each line contains the area of the corresponding shape, formatted with exactly 2 decimal places, in the same order as the input.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3
C 3
R 4 5
T 10 2

<strong>Output:</strong>
28.27
20.00
10.00

<b>Explanation:</b> Areas are computed by overridden methods: Circle π*3^2 ≈ 28.27, Rectangle 4*5 = 20.00, Triangle 0.5*10*2 = 10.00. Each result is printed to 2 decimal places.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
4
R 1.5 2.5
C 1
T 3 3
C 2.2

<strong>Output:</strong>
3.75
3.14
4.50
15.21

<b>Explanation:</b> Rectangle area 1.5*2.5 = 3.75, Circle π*1^2 ≈ 3.14, Triangle 0.5*3*3 = 4.50, Circle π*2.2^2 ≈ 15.21. The area() method is invoked polymorphically for each shape.</pre>

---

## 43. Overloaded Area Calculator

**Topic:** Polymorphism | **Concept:** Method Overloading | **Complexity:** 50

<p><b>Task:</b> Implement a class with an overloaded method area() that handles 1, 2, or 3 real-number parameters. Use overloading to compute: circle area (1 param: radius), rectangle area (2 params: width and height), and triangle area via Heron's formula (3 params: side lengths). Use π = 3.14159. Read multiple queries and print each computed area to exactly two decimal places.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a class AreaCalculator with three overloaded methods: area(radius), area(width, height), and area(a, b, c).</li><li>Compute: circle = π * r * r; rectangle = w * h; triangle = sqrt(s * (s - a) * (s - b) * (s - c)), where s = (a + b + c) / 2.</li><li>Read input lines; based on the count of numbers (1, 2, or 3), call the corresponding overload and print the result rounded to 2 decimals.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer Q (number of queries). Each of the next Q lines contains one, two, or three positive real numbers separated by spaces.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print Q lines. Each line contains the computed area for the corresponding query, formatted to exactly two decimal places.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3
3
4 5
3 4 5

<strong>Output:</strong>
28.27
20.00
6.00

<b>Explanation:</b> 1 value (3) -> circle with r=3: 3.14159*9=28.27; 2 values (4,5) -> rectangle: 4*5=20.00; 3 values (3,4,5) -> triangle: s=6, area=sqrt(6*3*2*1)=6.00.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
4
2.5
10 0.5
1.2 3.4 4.5
7

<strong>Output:</strong>
19.63
5.00
0.94
153.94

<b>Explanation:</b> 2.5 -> circle: 3.14159*2.5^2=19.63; 10 0.5 -> rectangle: 10*0.5=5.00; 1.2 3.4 4.5 -> triangle: s=4.55, area≈0.94; 7 -> circle: 3.14159*49=153.94.</pre>

---

## 44. Safe Sum and Average with Nullable Integers

**Topic:** Java Fundamentals | **Concept:** Autoboxing & Unboxing | **Complexity:** 50

<p><b>Task:</b> Read N space-separated tokens that are either integers or the word "null". Store them in a List<Integer> (autoboxing). Safely compute and print two values: (1) the sum of all numbers treating null as 0, and (2) the average of only the non-null numbers using integer division that truncates toward zero. If there are no non-null numbers, print "0 0".</p>

<h4><strong>Implement:</strong></h4><ul><li>Parse the tokens into a List<Integer> using autoboxing; map the token "null" to a null reference.</li><li>Safely unbox values to compute: sum of all numbers (null as 0) and average = sum / countNonNull (truncate toward zero). If countNonNull is 0, output "0 0".</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines. First line: an integer N. Second line: N space-separated tokens; each token is either an integer (e.g., -12, 0, 45) or the word "null".</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Two integers separated by a space: the sum (treating null as 0) and the average of non-null numbers (integer division, truncating toward zero). If there are no non-null numbers, output 0 0.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
7
5 null -3 10 null 8 0

<strong>Output:</strong>
20 4

<b>Explanation:</b> Non-null values are [5, -3, 10, 8, 0]. Sum = 5 + (-3) + 10 + 8 + 0 = 20. CountNonNull = 5, so average = 20 / 5 = 4.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
5
null -3 2 null null

<strong>Output:</strong>
-1 0

<b>Explanation:</b> Non-null values are [-3, 2]. Sum = -1. CountNonNull = 2, so average = -1 / 2 = 0 (integer division truncates toward zero).</pre>

---

## 45. Mini Evaluator: Identifiers and Integer Literals

**Topic:** Java Fundamentals | **Concept:** Identifiers, Variables & Literals | **Complexity:** 50

<p><b>Task:</b> Build a tiny evaluator that tracks variables. Accept commands to set, increment, and print variables. A variable name must be a valid Java identifier and not a Java keyword. Integer literals may use Java-style forms (decimal, 0x hex, 0b binary) with optional underscores and optional L/l suffix. Use 64-bit signed arithmetic.</p>

<h4><strong>Implement:</strong></h4><ul><li>Validate identifiers: start with a letter (A-Z/a-z), underscore (_), or dollar ($); remaining chars can be letters, digits, underscores, or dollar; and the name must not be a Java keyword.</li><li>Parse integer literals: optional leading +/-, base prefixes 0x/0X (hex) or 0b/0B (binary) or plain decimal, underscores allowed between digits, optional trailing L/l (ignored for value). Process commands: set, incr, and print as specified.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line has an integer Q. Each of the next Q lines is one command:
- set <identifier> = <integer-literal>
- incr <identifier> by <integer-literal>
- print <identifier>
Rules:
- If <identifier> is invalid in set/incr, ignore the command. If invalid in print, output "INVALID IDENTIFIER".
- If <integer-literal> is malformed in set/incr, ignore the command.
- For incr, if the variable does not exist yet, treat its current value as 0 and create it.
- For print, if the identifier is valid but not yet set, output "UNSET".
- Store values as 64-bit signed integers.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For every print command, output exactly one line: either the current decimal value of the variable, or "UNSET" (unset but valid identifier), or "INVALID IDENTIFIER" (name is not a valid Java identifier or is a Java keyword).</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
7
set total = 1_5
set $x = 0b1010L
incr total by 0x10
print total
print $x
print class
print not_set

<strong>Output:</strong>
31
10
INVALID IDENTIFIER
UNSET

<b>Explanation:</b> total is set to 15 and then incremented by hex 0x10 (16) to become 31. $x is set from binary 0b1010L to 10. "class" is a Java keyword, so print yields "INVALID IDENTIFIER". not_set is a valid identifier but was never assigned, so it is "UNSET".</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
7
print _ok
set _ok = -0b1_000_000
incr _ok by 5
set 2bad = 7
incr $sum by 0xA
print $sum
print _ok

<strong>Output:</strong>
UNSET
10
-59

<b>Explanation:</b> _ok is valid but unset at first, so "UNSET". Then _ok becomes -64 and is incremented by 5 to -59. "2bad" is invalid (starts with a digit), so that set is ignored. incr on $sum creates it as 0 + 10 (0xA) = 10. Printing $sum yields 10, and printing _ok yields -59.</pre>

---

## 46. Safe Integer Parsing with Exceptions

**Topic:** Exception Handling | **Concept:** Wrapper Classes | **Complexity:** 30

<p><b>Task:</b> Read N strings and convert each to an integer using a wrapper class method. Use exception handling to safely parse; if conversion fails, print 'INVALID'. For successful parses, print the number doubled.</p>

<h4><strong>Implement:</strong></h4><ul><li>Trim each input line and convert it with a wrapper class method (e.g., Integer.parseInt or valueOf).</li><li>Use a try-catch to handle invalid or out-of-range values; print 'INVALID' on failure, otherwise print the doubled integer.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer N. The next N lines each contain a string that should represent an integer and may include leading/trailing spaces.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print N lines. For each input string, output the parsed integer multiplied by 2. If parsing throws an exception (e.g., invalid format or out-of-range), output 'INVALID' for that line.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
4
42
-3
  10 
abc

<strong>Output:</strong>
84
-6
20
INVALID

<b>Explanation:</b> 42 -> 84; -3 -> -6; "  10 " trims to 10 -> 20; "abc" cannot be parsed, so 'INVALID'.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
5
0
+7
9999999999
18
-0

<strong>Output:</strong>
0
14
INVALID
36
0

<b>Explanation:</b> 0 -> 0; +7 -> 14; 9999999999 is out of 32-bit int range, so parsing fails -> 'INVALID'; 18 -> 36; -0 is valid and doubles to 0.</pre>

---

## 47. Safe Division with throw, throws, and finally

**Topic:** Exception Handling | **Concept:** throw, throws, finally Keywords | **Complexity:** 50

<p><b>Task:</b> Write a program that reads several division operations and prints their results. Implement a method safeDivide(a, b) that declares the exceptions it may throw (using throws), actively throws exceptions for invalid cases (using throw), and ensure a finally block always prints a completion message.</p>

<h4><strong>Implement:</strong></h4><ul><li>Implement safeDivide(int a, int b) that declares throws. Throw IllegalArgumentException("NEGATIVE") if a < 0 or b < 0, throw ArithmeticException("DIV0") if b == 0, otherwise return a / b (integer division).</li><li>In main, for each input pair, call safeDivide inside try-catch-finally. On success print "RESULT:<value>", on error print "ERROR:<reason>" (use the exception message), and in finally always print "DONE".</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer Q (number of operations). Each of the next Q lines contains two integers a and b.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each operation, print two lines: (1) either "RESULT:x" if the division succeeds or "ERROR:REASON" if an exception occurs (REASON is "NEGATIVE" or "DIV0"), and (2) "DONE" printed by the finally block.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3
10 2
-4 1
8 0

<strong>Output:</strong>
RESULT:5
DONE
ERROR:NEGATIVE
DONE
ERROR:DIV0
DONE

<b>Explanation:</b> 10/2 = 5 succeeds. -4 is negative, so safeDivide throws IllegalArgumentException("NEGATIVE"); it is caught and prints ERROR:NEGATIVE. 8/0 triggers ArithmeticException("DIV0"); prints ERROR:DIV0. The finally block prints DONE after each attempt.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
2
0 5
7 -2

<strong>Output:</strong>
RESULT:0
DONE
ERROR:NEGATIVE
DONE

<b>Explanation:</b> 0/5 = 0 is valid, so RESULT:0 is printed. -2 is negative, so an exception with message NEGATIVE is thrown and caught; ERROR:NEGATIVE is printed. DONE appears after every operation due to the finally block.</pre>

---

## 48. Transaction Simulator with throw/throws/finally

**Topic:** Exception Handling | **Concept:** throw, throws, finally Keywords | **Complexity:** 50

<p><b>Task:</b> Build a program (e.g., in Java) that processes bank withdrawals using custom exceptions and proper cleanup. Implement a withdraw operation that may fail and must always log completion. Use throw to raise errors, declares throws on the method that can propagate a checked exception, and use a finally block to print a log after every attempt.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a checked exception class named InsufficientFundsException with the message "Insufficient funds".</li><li>Implement int withdraw(int balance, int amount) throws InsufficientFundsException.</li><li>Behavior of withdraw: if amount <= 0, throw new IllegalArgumentException("Invalid amount"); if amount > balance, throw new InsufficientFundsException(); otherwise return balance - amount.</li><li>Read input, process each withdrawal in a try-catch-finally. On success, update balance and print "OK <new_balance>". On error, do not change balance and print "Error <message>".</li><li>In the finally block for every attempt, print "Logged".</li><li>After all transactions, print "Final <balance>".</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines.
- Line 1: An integer initial balance.
- Line 2: Space-separated integers for withdrawal amounts (may be empty or have extra spaces).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b>
- For each withdrawal, print exactly one result line and one log line:
  - Success: "OK <new_balance>"
  - Failure: "Error <message>" where the message is either "Invalid amount" or "Insufficient funds"
  - Then print "Logged"
- After processing all withdrawals, print "Final <balance>".</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
100
20 0 50 40

<strong>Output:</strong>
OK 80
Logged
Error Invalid amount
Logged
OK 30
Logged
Error Insufficient funds
Logged
Final 30

<b>Explanation:</b> Start with 100. Withdraw 20 -> 80 (OK). Withdraw 0 -> invalid amount (Error), balance stays 80. Withdraw 50 -> 30 (OK). Withdraw 40 -> exceeds 30 (Insufficient funds), balance stays 30. A "Logged" line is printed after each attempt via finally. Final balance is 30.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
250
-10 100 200 50

<strong>Output:</strong>
Error Invalid amount
Logged
OK 150
Logged
Error Insufficient funds
Logged
OK 100
Logged
Final 100

<b>Explanation:</b> Start with 250. -10 -> invalid (Error), balance 250. 100 -> OK, balance 150. 200 -> exceeds 150 (Error), balance 150. 50 -> OK, balance 100. Each attempt logs "Logged" from finally. Final balance is 100.</pre>

---

## 49. Score Validator with throw, throws, and finally

**Topic:** Exception Handling | **Concept:** throw, throws, finally Keywords | **Complexity:** 30

<p><b>Task:</b> Read a single integer score and validate it using a method that demonstrates the use of throw, throws, and finally. If the score is valid (0 to 100), print it. Otherwise, throw an exception with a clear message and handle it. Always print "Processed" at the end using a finally block.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a method validateScore(int score) that declares throws Exception.</li><li>Inside validateScore, if score < 0, throw new IllegalArgumentException("Negative score"); if score > 100, throw new IllegalArgumentException("Score out of range"); otherwise return the score.</li><li>In main (or equivalent entry point), read the integer, call validateScore inside a try block, print "Valid: <score>" on success, print "Error: <message>" if an exception is caught.</li><li>Use a finally block to always print "Processed" on a new line.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> One line with a single integer representing the score.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print either:
- "Valid: <score>" if the score is between 0 and 100 (inclusive), then on the next line "Processed".
- Or print "Error: <reason>" if invalid, then on the next line "Processed".</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
75

<strong>Output:</strong>
Valid: 75
Processed

<b>Explanation:</b> 75 is within 0 to 100, so no exception is thrown. The finally block prints "Processed".</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
-5

<strong>Output:</strong>
Error: Negative score
Processed

<b>Explanation:</b> The score is negative, so validateScore throws an IllegalArgumentException with message "Negative score". The catch prints the error, and the finally block prints "Processed".</pre>

---

## 50. Safe Division with finally, throw, and throws

**Topic:** Exception Handling | **Concept:** throw, throws, finally Keywords | **Complexity:** 30

<p><b>Task:</b> Write a Java program that reads two integers (numerator and denominator), divides them using a method that declares an exception with 'throws', uses 'throw' to signal division by zero, and always prints a final message in a 'finally' block.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a method int divide(int a, int b) throws IllegalArgumentException that uses 'throw' to raise new IllegalArgumentException("Division by zero") when b == 0.</li><li>In main, read input and call divide inside try-catch; on success print "Result: X", on exception print "Error: Division by zero"; in a finally block always print "Cleanup complete".</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single line with two integers: numerator and denominator, separated by a space.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Two lines. First line: either "Result: <quotient>" or "Error: Division by zero". Second line (always): "Cleanup complete" printed from the finally block.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
10 2

<strong>Output:</strong>
Result: 5
Cleanup complete

<b>Explanation:</b> 10 / 2 = 5, so the result is printed. The finally block runs and prints the cleanup line.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
7 0

<strong>Output:</strong>
Error: Division by zero
Cleanup complete

<b>Explanation:</b> The denominator is 0, so divide() throws an IllegalArgumentException using 'throw'. The catch prints the error message, and the finally block still prints the cleanup line.</pre>

---

## 51. Safe Division with Finally Log

**Topic:** Exception Handling | **Concept:** Try-Catch-Finally | **Complexity:** 50

<p><b>Task:</b> Read multiple pairs of values and, for each pair, try to compute integer division (quotient and remainder). If parsing fails or the divisor is zero, output an error. Regardless of success or failure, always append " | Attempted" to the line using a finally block.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read an integer N, then process N subsequent lines.</li><li>For each line, attempt to parse two integers a and b.</li><li>If both are valid and b != 0, output: "Quotient: q Remainder: r" where q = a // b and r = a % b.</li><li>If parsing fails or b == 0, output: "Error".</li><li>Use a try-catch-finally per line so that you always append " | Attempted" to the end of that line's output.</li><li>Continue processing all lines without terminating on errors.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer N. Each of the next N lines contains two space-separated tokens expected to be integers a and b.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each of the N lines, print either "Quotient: q Remainder: r | Attempted" if valid, or "Error | Attempted" if an error occurs. Preserve input order. Match spacing and capitalization exactly.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3
10 3
8 0
7 two

<strong>Output:</strong>
Quotient: 3 Remainder: 1 | Attempted
Error | Attempted
Error | Attempted

<b>Explanation:</b> 10 divided by 3 gives quotient 3 and remainder 1. Dividing 8 by 0 is invalid, producing an error. The pair "7 two" fails to parse as integers, producing an error. Each line includes " | Attempted" due to the finally block.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
4
9 2
5 5
12 7
100 10

<strong>Output:</strong>
Quotient: 4 Remainder: 1 | Attempted
Quotient: 1 Remainder: 0 | Attempted
Quotient: 1 Remainder: 5 | Attempted
Quotient: 10 Remainder: 0 | Attempted

<b>Explanation:</b> All pairs are valid and the divisor is non-zero, so each line shows the correct quotient and remainder, followed by " | Attempted" added in the finally block.</pre>

---

## 52. Safe Division with Finally Counter

**Topic:** Exception Handling | **Concept:** Try-Catch-Finally | **Complexity:** 50

<p><b>Task:</b> Write a program that processes N division attempts. For each of the next N lines, read two space-separated values and try to compute integer division and remainder (a // b and a % b). If parsing fails or b is zero, output "Error" for that line. Regardless of success or failure, print a final summary line using a finally block.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read integer N, then read N lines of input.</li><li>Use try-catch to parse each line as two integers a and b, then compute q = a // b and r = a % b.</li><li>If parsing fails or division by zero occurs, catch the exception and output "Error" for that line.</li><li>After processing all N lines, use a finally block to print exactly one summary line: "Processed: N".</li><li>Preserve the order of outputs: one result per input line, then the final summary line.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line contains an integer N (number of attempts). Each of the next N lines contains two space-separated tokens intended to be integers a and b.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each of the N lines, print either "q r" where q = a // b and r = a % b, or "Error" if parsing or division fails. After all lines, print a final line: "Processed: N".</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3
10 3
7 0
9 x

<strong>Output:</strong>
3 1
Error
Error
Processed: 3

<b>Explanation:</b> 10 // 3 = 3 and 10 % 3 = 1, so "3 1". Division by zero for "7 0" causes an error. "9 x" fails to parse, so "Error". The finally block ensures the summary "Processed: 3" is printed.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
4
12 4
5 2
100 10
3 7

<strong>Output:</strong>
3 0
2 1
10 0
0 3
Processed: 4

<b>Explanation:</b> All lines parse and divide successfully: 12 // 4 = 3 (r=0), 5 // 2 = 2 (r=1), 100 // 10 = 10 (r=0), 3 // 7 = 0 (r=3). The finally block prints the summary line "Processed: 4".</pre>

---

## 53. Safe Division with Finally

**Topic:** Exception Handling | **Concept:** Try-Catch-Finally | **Complexity:** 30

<p><b>Task:</b> Read two integers a and b. Use a try-catch-finally block to attempt integer division a // b. If division by zero occurs, print "Cannot divide by zero". Regardless of success or failure, print "Done" in the finally block.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use a try-catch-finally structure to handle division.</li><li>On success, print the integer quotient of a // b on the first line.</li><li>On Division by Zero, print "Cannot divide by zero" instead of a result.</li><li>In the finally block, always print "Done" on a new line.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two space-separated integers a and b on a single line.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> If b != 0, print a // b. If b == 0, print "Cannot divide by zero". In all cases, print "Done" on a new line after the first line.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
10 2

<strong>Output:</strong>
5
Done

<b>Explanation:</b> 10 // 2 equals 5, so 5 is printed. The finally block runs afterward and prints "Done".</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
7 0

<strong>Output:</strong>
Cannot divide by zero
Done

<b>Explanation:</b> Division by zero raises an exception, so the catch block prints the error message. The finally block still executes and prints "Done".</pre>

---

## 54. Extend Parent Info Using super

**Topic:** Inheritance | **Concept:** Super Keyword | **Complexity:** 30

<p><b>Task:</b> Create a base class Vehicle that stores a brand and provides info(). Create a subclass Car that adds doors and overrides info() to append the doors. Use super to call the parent constructor and to reuse the parent's info(). Read input, create a Car, and print its info.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a Vehicle class with a constructor that takes brand and an info() method that returns "Brand: {brand}".</li><li>Define a Car class that extends Vehicle, adds doors, and uses super to call the Vehicle constructor.</li><li>Override info() in Car to call super.info() and append ", Doors: {doors}".</li><li>Read input, construct Car, and print Car.info().</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines — first line is the brand (string), second line is the number of doors (integer).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single line in the format: "Brand: <brand>, Doors: <doors>" produced by Car.info().</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
Toyota
4

<strong>Output:</strong>
Brand: Toyota, Doors: 4

<b>Explanation:</b> The Vehicle stores brand="Toyota". Car adds doors=4, calls the Vehicle constructor with super, and its overridden info() uses super to include the brand info, appending ", Doors: 4".</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Mini
2

<strong>Output:</strong>
Brand: Mini, Doors: 2

<b>Explanation:</b> The base part prints "Brand: Mini" via super, and the Car override appends the number of doors: 2.</pre>

---

## 55. Geometry via Interfaces & Abstract Classes

**Topic:** Inheritance | **Concept:** Interfaces & Abstract Classes | **Complexity:** 50

<p><b>Task:</b> Build a tiny geometry system using an interface and an abstract class. Implement concrete shapes that compute area and perimeter, then read one shape from input and print its results.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define an interface Measurable with methods area() and perimeter().</li><li>Create an abstract class Shape that implements Measurable and stores a name (e.g., "Circle", "Rectangle", "Triangle").</li><li>Implement classes Circle, Rectangle, and Triangle that extend Shape and correctly compute area and perimeter (use PI = 3.14159 for Circle, Heron's formula for Triangle).</li><li>Read input, instantiate the correct shape, and print area and perimeter rounded to 2 decimals.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines.
1) Shape type: one of CIRCLE, RECTANGLE, TRIANGLE
2) Space-separated positive numbers for that shape:
   - CIRCLE: radius
   - RECTANGLE: width height
   - TRIANGLE: sideA sideB sideC</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Two lines:
Area: <area rounded to 2 decimals>
Perimeter: <perimeter rounded to 2 decimals></pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
RECTANGLE
4 3

<strong>Output:</strong>
Area: 12.00
Perimeter: 14.00

<b>Explanation:</b> Rectangle area = 4×3 = 12.00 and perimeter = 2×(4+3) = 14.00.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
TRIANGLE
3 4 5

<strong>Output:</strong>
Area: 6.00
Perimeter: 12.00

<b>Explanation:</b> For sides 3, 4, 5: s = (3+4+5)/2 = 6. Area = sqrt(6×(6-3)×(6-4)×(6-5)) = sqrt(36) = 6.00. Perimeter = 3+4+5 = 12.00.</pre>

---

## 56. Billing Engine with Interfaces & Abstract Classes

**Topic:** Inheritance | **Concept:** Interfaces & Abstract Classes | **Complexity:** 50

<p><b>Task:</b> Build a small billing engine using an interface and an abstract class. Define an interface Billable with a totalCost() method. Create an abstract class Purchase that implements Billable and stores unitPrice and quantity, provides subtotal() and a public totalCost() that returns the rounded result of an abstract computeTotal(). Implement two concrete classes: Grocery and Luxury, each with different pricing rules. Parse input lines to create the correct objects and print each purchase’s total cost.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define interface Billable with method totalCost().</li><li>Create abstract class Purchase implementing Billable with: fields unitPrice (decimal) and quantity (int); protected subtotal(); protected round2(x); public totalCost() that returns round2(computeTotal()); and an abstract computeTotal().</li><li>Implement class Grocery(unitPrice, quantity, perishable: boolean): Start with subtotal. If perishable and quantity >= 5, apply a 10% discount. Then add 5% tax on the (possibly discounted) subtotal.</li><li>Implement class Luxury(unitPrice, quantity): Start with subtotal. Add 9% luxury tax. Add a flat packaging fee of 25.00 if quantity < 3, otherwise 0.</li><li>Write a parser/factory that reads each line, constructs the proper Purchase (GROCERY or LUXURY), and prints totalCost() rounded to 2 decimals for each line.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: integer N, the number of purchases. Next N lines: either
- GROCERY unitPrice quantity perishableFlag(Y/N)
- LUXURY unitPrice quantity
unitPrice is a decimal; quantity is an integer.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print N lines. Each line contains the total cost for the corresponding purchase, rounded to 2 decimal places.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3
GROCERY 10 5 Y
GROCERY 10 4 N
LUXURY 100 2

<strong>Output:</strong>
47.25
42.00
243.00

<b>Explanation:</b> 1) Grocery: subtotal=50, perishable and qty>=5 => 10% off => 45; tax 5% => 47.25. 2) Grocery: subtotal=40, no discount; tax 5% => 42.00. 3) Luxury: subtotal=200; tax 9% => 18; packaging fee (qty<3) => 25; total=200+18+25=243.00.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
4
LUXURY 60 3
GROCERY 2.5 10 Y
LUXURY 80 5
GROCERY 3 2 N

<strong>Output:</strong>
196.20
23.63
436.00
6.30

<b>Explanation:</b> 1) Luxury: subtotal=180; tax 9% => 16.20; qty=3 so no packaging fee; total=196.20. 2) Grocery: subtotal=25; perishable and qty>=5 => 10% off => 22.50; tax 5% => 23.625 -> 23.63. 3) Luxury: subtotal=400; tax 9% => 36; qty>=3 so no fee; total=436.00. 4) Grocery: subtotal=6; tax 5% => 6.30.</pre>

---

## 57. CleanerBot: Move with Interfaces & Abstract Classes

**Topic:** Inheritance | **Concept:** Interfaces & Abstract Classes | **Complexity:** 30

<p><b>Task:</b> Build a tiny robot system using both an interface and an abstract class. Define a Movable interface and a Robot abstract class, then implement a CleanerBot that uses both. Read a name and a number of steps from input, create the bot, and print its identity and movement.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define interface Movable with a method move(steps: int) that returns a string.</li><li>Create abstract class Robot with a protected name field, a constructor that sets name, and an abstract method identity() that returns a string.</li><li>Create class CleanerBot that extends Robot and implements Movable.</li><li>CleanerBot.identity() must return: "I am CleanerBot <name>."</li><li>CleanerBot.move(steps) must return: "Moving <steps> steps."</li><li>Read input, create a CleanerBot with the given name, call identity() and move(steps), and print each result on its own line.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines: first line is the robot name (string), second line is the number of steps (integer).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Two lines: line 1 is the result of identity(), line 2 is the result of move(steps).</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
Spark
3

<strong>Output:</strong>
I am CleanerBot Spark.
Moving 3 steps.

<b>Explanation:</b> The bot is named "Spark" and moves 3 steps, so the identity line shows its type and name, followed by the movement line.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Mira
0

<strong>Output:</strong>
I am CleanerBot Mira.
Moving 0 steps.

<b>Explanation:</b> A bot named "Mira" moving 0 steps still prints both lines with the supplied values.</pre>

---

## 58. Prefix Star Formatter (Interfaces & Abstract Classes)

**Topic:** Inheritance | **Concept:** Interfaces & Abstract Classes | **Complexity:** 30

<p><b>Task:</b> Build a tiny text formatter using an interface and an abstract base class. Read one line of text and print it prefixed with "* " using your StarFormatter class.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define an interface Formatter with a method format(text) that returns a string.</li><li>Create an abstract class BaseFormatter that implements Formatter: store a prefix set via constructor, and implement format(text) to return prefix + text.</li><li>Create a class StarFormatter that extends BaseFormatter and passes "* " as the prefix.</li><li>Read one line of input, use StarFormatter to format it, and print the result.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single line of text (may contain spaces).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> The input text prefixed with "* ".</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
Hello, World!

<strong>Output:</strong>
* Hello, World!

<b>Explanation:</b> StarFormatter uses the base class to add the prefix "* " before the input text.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Code time

<strong>Output:</strong>
* Code time

<b>Explanation:</b> The formatter returns the prefix followed by the exact input string.</pre>

---

## 59. Immutable ID and Non-Overridable Method in an Inheritance Chain

**Topic:** Inheritance | **Concept:** Final Keyword | **Complexity:** 50

<p><b>Task:</b> Build a small class hierarchy using inheritance and the final keyword. Create a base class Person with a private final id set via constructor and a public final getId() method. Let getRole() in Person return "Person" and be overridable. Create subclasses Employee and Manager that override getRole() to return "Employee" and "Manager". Also create a final utility class BadgeUtil with a static method make(Person p) that returns a badge code: the first letter of p.getRole() + "-" + the last up to 3 characters of p.getId(). Read input to construct objects and print each person's name, role, id, and badge code.</p>

<h4><strong>Implement:</strong></h4><ul><li>Person: private final String id; public final String getId(); String name; String getRole() (non-final) returns "Person".</li><li>Employee extends Person: adds String department; overrides getRole() to "Employee".</li><li>Manager extends Employee: overrides getRole() to "Manager".</li><li>final class BadgeUtil: public static String make(Person p) returns roleInitial + "-" + last up to 3 characters of id.</li><li>Parse input, construct the correct type per line, and print: name role id badge. Do not provide a setter for id, and prevent overriding getId() by declaring it final.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: integer N. Next N lines: each describes one object.
- Person name id
- Employee name id department
- Manager name id department
name, id, and department contain no spaces.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each input line, print one line:
name role id badge
Where badge = first letter of role + "-" + last up to 3 characters of id.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3
Person Alice P12345
Employee Bob E98765 Sales
Manager Cara M55555 Finance

<strong>Output:</strong>
Alice Person P12345 P-345
Bob Employee E98765 E-765
Cara Manager M55555 M-555

<b>Explanation:</b> Roles come from overrides (Person, Employee, Manager). BadgeUtil computes badges using the role's first letter and the last 3 characters of id. The id is constructed once and exposed via a final getId(), ensuring it cannot be overridden or reassigned.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
2
Employee Dina X2 HR
Person Eli AB

<strong>Output:</strong>
Dina Employee X2 E-X2
Eli Person AB P-AB

<b>Explanation:</b> The id may be shorter than 3 characters; use all available characters ("X2" and "AB"). getId() remains final, getRole() is overridden in Employee, and BadgeUtil (final class) is used to compute the badge.</pre>

---

## 60. Fixed Brand via Final Method

**Topic:** Inheritance | **Concept:** Final Keyword | **Complexity:** 30

<p><b>Task:</b> Create a base class with a final method that returns a fixed brand name. Then create a subclass that uses this inherited method to build a label using the model name read from input, and print the label.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a base class Product with a final method getBrand() that returns "Acme".</li><li>Create a subclass Phone that extends Product; do not override getBrand().</li><li>Read the model name from input, create a Phone instance, and print: Brand: <brand>, Model: <model> using getBrand() for the brand.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single line containing the phone model (may include spaces).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single line: Brand: Acme, Model: <model></pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
Nova X

<strong>Output:</strong>
Brand: Acme, Model: Nova X

<b>Explanation:</b> The final method getBrand() always returns "Acme". Combined with the input model "Nova X", the printed line is "Brand: Acme, Model: Nova X".</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Edge 10

<strong>Output:</strong>
Brand: Acme, Model: Edge 10

<b>Explanation:</b> The inherited final method ensures the brand is fixed as "Acme". With model "Edge 10", the result is "Brand: Acme, Model: Edge 10".</pre>

---

## 61. Greet with a Final Signature

**Topic:** Inheritance | **Concept:** Final Keyword | **Complexity:** 30

<p><b>Task:</b> Use inheritance and the final keyword. Create a base class with a final method that returns a fixed signature. A subclass should build a greeting using that signature and extra exclamation marks based on input.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a BaseGreeter class with a final method signature() that returns "BaseGreeter". Create a LoudGreeter class that extends BaseGreeter and has a method greet(name, level) which returns: Hello, <name><'!' repeated level times> - <signature()>.</li><li>Read a name (string) and an integer level from input. Instantiate LoudGreeter and print the result of greet(name, level). Do not override the final method.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines: first line is the name (a single word), second line is an integer level (0 or more) indicating how many '!' to add.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> One line: Hello, <name><'!' repeated level times> - BaseGreeter</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
Sam
3

<strong>Output:</strong>
Hello, Sam!!! - BaseGreeter

<b>Explanation:</b> The final signature() returns "BaseGreeter", so the ending is fixed. With level = 3, three exclamation marks are added after the name.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Lia
0

<strong>Output:</strong>
Hello, Lia - BaseGreeter

<b>Explanation:</b> With level = 0, no exclamation marks are added. The final method still ensures the suffix " - BaseGreeter".</pre>

---

## 62. Polymorphic Bonus Payout

**Topic:** Inheritance | **Concept:** Inheritance | **Complexity:** 50

<p><b>Task:</b> Build a class hierarchy to compute yearly bonuses for different employee types using inheritance and method overriding. Given a list of employees and their data, print each employee's bonus and the total bonus payout.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a base class Employee with fields name and salary and a method bonus() that returns 10% of salary (rounded down).</li><li>Create subclasses Manager, Sales, and Intern that override bonus(): Manager = 20% of salary + 100 * teamSize; Sales = 10% of salary + 5% of totalSales; Intern = 0.</li><li>Parse the input, instantiate the correct subclass for each line, and compute bonuses polymorphically.</li><li>Print one line per employee: "<name> <bonus>" and finally a line: "TOTAL <sum>".</li><li>Do not use conditional logic inside bonus() to branch on employee type; use inheritance.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: integer N (number of employees). Next N lines, each in one of the forms:
- EMP name salary
- MGR name salary teamSize
- SALES name salary totalSales
- INTERN name stipend
All numeric values are integers. Percentages are rounded down.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each employee in input order, print a line: "<name> <bonus>". After all employees, print "TOTAL <sumOfAllBonuses>".</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
4
EMP Alice 50000
MGR Bob 80000 5
SALES Carol 40000 300000
INTERN Dan 12000

<strong>Output:</strong>
Alice 5000
Bob 16500
Carol 19000
Dan 0
TOTAL 40500

<b>Explanation:</b> Alice (EMP): 10% of 50000 = 5000. Bob (MGR): 20% of 80000 = 16000 plus 100*5 = 500, total 16500. Carol (SALES): 10% of 40000 = 4000 plus 5% of 300000 = 15000, total 19000. Dan (INTERN): 0. Sum = 5000 + 16500 + 19000 + 0 = 40500.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
3
SALES Eve 60000 100000
EMP Frank 30000
MGR Grace 90000 0

<strong>Output:</strong>
Eve 11000
Frank 3000
Grace 18000
TOTAL 32000

<b>Explanation:</b> Eve (SALES): 6000 + 5000 = 11000. Frank (EMP): 10% of 30000 = 3000. Grace (MGR): 20% of 90000 = 18000 (no team bonus). Total = 11000 + 3000 + 18000 = 32000.</pre>

---

## 63. Woof Inheritance: Animal and Dog

**Topic:** Inheritance | **Concept:** Inheritance | **Complexity:** 30

<p><b>Task:</b> Create a base class Animal with a name, and a subclass Dog that inherits from Animal. Use inheritance to reuse the name handling from Animal, and add a dog-specific sound.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define class Animal with a constructor that stores name and a method describe() that returns "Animal: <name>".</li><li>Define class Dog(Animal) that calls super() in its constructor and implements speak() returning "Woof!". Read one line (the dog's name), create a Dog, then print describe() and "Dog says: " + speak() on separate lines.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> One line containing the dog's name (a string).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Two lines: (1) "Animal: <name>", (2) "Dog says: Woof!"</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
Buddy

<strong>Output:</strong>
Animal: Buddy
Dog says: Woof!

<b>Explanation:</b> The Dog inherits the describe() method from Animal to print "Animal: Buddy" and its speak() method returns "Woof!".</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Luna

<strong>Output:</strong>
Animal: Luna
Dog says: Woof!

<b>Explanation:</b> The name "Luna" is stored by the base class Animal and reused by Dog. The Dog-specific speak() prints the expected sound.</pre>

---

## 64. Alphabet Scorer using a Static Initialization Block

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** Static Initialization Block | **Complexity:** 50

<p><b>Task:</b> Build a letter-scoring utility that assigns A=1, B=2, ..., Z=26. Implement a class that uses a static initialization block to prepare a lookup so the mapping is created only once. Given multiple strings, output the total score of alphabetic characters in each (case-insensitive); ignore non-letters.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a class (e.g., AlphabetScorer) with a static Map/array that stores weights for both uppercase and lowercase letters (A-Z and a-z). Populate it in a static initialization block—do not fill it in constructors or methods.</li><li>Expose a public static method score(String s) that sums weights of all letters in s (ignore non-letters). In main, read input, call score for each line, and print one result per line.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line contains an integer Q (number of strings). Each of the next Q lines contains a string to score.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print Q lines. Each line contains a single integer: the score of the corresponding input string.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3
Hello
ABC
a1b2c

<strong>Output:</strong>
52
6
6

<b>Explanation:</b> Hello -> H(8)+e(5)+l(12)+l(12)+o(15)=52. ABC -> 1+2+3=6. a1b2c ignores digits -> a(1)+b(2)+c(3)=6.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
2
Z
Crazy-Zebra

<strong>Output:</strong>
26
125

<b>Explanation:</b> Z -> 26. Crazy-Zebra ignores '-' -> C(3)+r(18)+a(1)+z(26)+y(25)+Z(26)+e(5)+b(2)+r(18)+a(1)=125.</pre>

---

## 65. Ticketing System with Static Base Fee

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** Static Members | **Complexity:** 50

<p><b>Task:</b> Implement a Ticket class that uses static members to share a base fee across all tickets and to auto-assign incremental IDs. Support commands to set the base fee, create tickets, compute prices using price = baseFee + 0.75 * distance, and report how many tickets have been issued.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a Ticket class with static members: baseFee (shared by all tickets) and issuedCount (used to assign IDs starting from 1). Provide a static method to update baseFee.</li><li>Process commands: FEE x, NEW name, PRICE id dist, COUNT. Print: NEW -> id, PRICE -> price with two decimals (or 'Not found' for invalid id), COUNT -> total tickets issued. FEE produces no output.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: integer Q (number of commands). Next Q lines, one of:
- FEE x             (set shared base fee to x)
- NEW name          (create a ticket for 'name')
- PRICE id dist     (print price for ticket with ID 'id' and distance 'dist')
- COUNT             (print total number of issued tickets)</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each command:
- NEW -> print the assigned ticket ID
- PRICE -> print the computed price with exactly two decimals, or 'Not found' if the ID does not exist
- COUNT -> print the total number of issued tickets
- FEE -> no output</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
7
FEE 10
NEW Alice
NEW Bob
PRICE 1 20
FEE 12.5
PRICE 2 10
COUNT

<strong>Output:</strong>
1
2
25.00
20.00
2

<b>Explanation:</b> baseFee is set to 10, so Ticket 1 with distance 20 costs 10 + 0.75*20 = 25.00. After updating baseFee to 12.5, Ticket 2 with distance 10 costs 12.5 + 0.75*10 = 20.00. COUNT reports two tickets issued.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
5
NEW Zoe
PRICE 2 5
FEE 3
PRICE 1 4
COUNT

<strong>Output:</strong>
1
Not found
6.00
1

<b>Explanation:</b> Only one ticket (ID 1) exists, so PRICE for ID 2 prints 'Not found'. After setting baseFee to 3, Ticket 1 with distance 4 costs 3 + 0.75*4 = 6.00. COUNT confirms one ticket issued.</pre>

---

## 66. Ticket IDs with a Static Counter

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** Static Members | **Complexity:** 50

<p><b>Task:</b> Build a small ticket system using a class with static members. Each new ticket gets a unique ID from a shared static counter, and the system also tracks how many tickets were ever created. Support commands to create, clone, reset the next ID, show a ticket, and print the total count.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a Ticket class with static members: next_id (starts at 1) and created_count (starts at 0).</li><li>Ticket constructor assigns id = next_id, then increments next_id and created_count.</li><li>Add a static method reset(n) to set next_id = n (does not change created_count).</li><li>Maintain a map from id to Ticket for lookups.</li><li>Process commands: NEW <title>, CLONE <id>, RESET <n>, SHOW <id>, COUNT.</li><li>For SHOW, print "<id>:<title>". For COUNT, print the total number of created tickets.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: integer Q, the number of commands. Next Q lines: one command per line. Commands are:
- NEW <title> (title has no spaces)
- CLONE <id>
- RESET <n>
- SHOW <id>
- COUNT</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each SHOW, print "<id>:<title>". For each COUNT, print the total created tickets. No output for NEW, CLONE, or RESET.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
8
NEW BugFix
NEW UI
COUNT
SHOW 1
RESET 100
CLONE 1
SHOW 100
COUNT

<strong>Output:</strong>
2
1:BugFix
100:BugFix
3

<b>Explanation:</b> Two tickets are created (IDs 1 and 2), so COUNT prints 2. SHOW 1 prints "1:BugFix". RESET sets the next ID to 100. CLONE 1 creates a new ticket with the same title as ID 1, assigning ID 100. SHOW 100 prints "100:BugFix". Finally, three tickets exist in total, so COUNT prints 3.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
7
NEW Alpha
RESET 5
NEW Beta
CLONE 1
COUNT
SHOW 6
SHOW 5

<strong>Output:</strong>
3
6:Alpha
5:Beta

<b>Explanation:</b> NEW Alpha creates ID 1. RESET sets next ID to 5. NEW Beta uses ID 5. CLONE 1 creates a copy of ticket 1 with a new ID 6. COUNT prints 3 total tickets created. SHOW 6 and SHOW 5 display the expected id:title pairs.</pre>

---

## 67. Track Object Count with a Static Member

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** Static Members | **Complexity:** 30

<p><b>Task:</b> Create a class that uses a static member to count how many objects of that class have been created. Process commands to create new objects and report the total count so far.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a class Gadget with a static integer variable total initialized to 0.</li><li>Increment total in the Gadget constructor each time a new instance is created.</li><li>Provide a static method getTotal() that returns the current value of total.</li><li>Read commands: on "new" create a Gadget; on "total" print Gadget.getTotal().</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line contains an integer Q (number of commands). Next Q lines each contain either "new" or "total".</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For every "total" command, print the current total number of Gadget instances on its own line, in the order the commands appear.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5
new
new
total
new
total

<strong>Output:</strong>
2
3

<b>Explanation:</b> After two "new" commands, total is 2, so the first "total" prints 2. Another "new" makes total 3, so the second "total" prints 3.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
6
total
new
total
new
new
total

<strong>Output:</strong>
0
1
3

<b>Explanation:</b> Initially, no objects exist, so the first "total" prints 0. After one "new", total is 1. After two more "new" commands, total becomes 3, which is printed by the last "total".</pre>

---

## 68. Greet Using the this Keyword

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** This Keyword | **Complexity:** 30

<p><b>Task:</b> Create a Person class and use the this keyword to assign and access its fields. Read a name and an age, construct a Person, and print a greeting from a method.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a Person class with fields name (string) and age (integer).</li><li>Write a constructor Person(name, age) that assigns fields using this.name = name and this.age = age.</li><li>Implement a greet() method that uses this to return: "Hello, I'm {name} and I'm {age} years old".</li><li>Read input, create a Person, call greet(), and print the returned string.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines: first line is the name (string), second line is the age (integer).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> One line: the greeting returned by greet().</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
Alice
23

<strong>Output:</strong>
Hello, I'm Alice and I'm 23 years old

<b>Explanation:</b> The constructor uses this.name and this.age to store "Alice" and 23. greet() accesses these via this and formats the message.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Sam
0

<strong>Output:</strong>
Hello, I'm Sam and I'm 0 years old

<b>Explanation:</b> Even with age 0, the constructor assigns using this, and greet() returns the correctly formatted string.</pre>

---

## 69. Box Builder: Overloaded Constructors and Volume

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** Constructors | **Complexity:** 50

<p><b>Task:</b> Create a class Box that can be constructed either as a cube (one side) or as a rectangular box (length, width, height). Use overloaded constructors and constructor chaining. Replace any non-positive dimension with 1 inside the constructor. For each created box, output its volume and whether it is a cube.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define class Box with two constructors: Box(side) and Box(length, width, height).</li><li>Use constructor chaining (where supported) so Box(side) delegates to Box(side, side, side).</li><li>If any provided dimension is <= 0, store it as 1.</li><li>Provide methods: volume() -> integer and isCube() -> boolean.</li><li>Read commands, construct the appropriate Box, and print: "<volume> <is_cube>", where is_cube is true or false.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer N. Each of the next N lines is a command:
- "CUBE s" to create a cube with side s.
- "BOX l w h" to create a box with dimensions l, w, h.
All dimensions are integers.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each command, output one line: "volume is_cube".
- volume is the integer volume of the box.
- is_cube is true if all three dimensions are equal, otherwise false.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5
CUBE 3
BOX 2 3 4
CUBE -2
BOX 5 5 5
BOX 10 2 1

<strong>Output:</strong>
27 true
24 false
1 true
125 true
20 false

<b>Explanation:</b> CUBE 3 => 3*3*3=27 (cube). BOX 2 3 4 => 24 (not a cube). CUBE -2 => side<=0 becomes 1 => 1 (cube). BOX 5 5 5 => 125 (cube). BOX 10 2 1 => 20 (not a cube).</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
4
BOX 0 0 0
CUBE 7
BOX 2 -3 4
BOX 9 9 8

<strong>Output:</strong>
1 true
343 true
8 false
648 false

<b>Explanation:</b> BOX 0 0 0 => all corrected to 1 => 1 (cube). CUBE 7 => 343 (cube). BOX 2 -3 4 => becomes 2,1,4 => 8 (not a cube). BOX 9 9 8 => 648 (not a cube).</pre>

---

## 70. Square or Rectangle via Constructors

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** Constructors | **Complexity:** 50

<p><b>Task:</b> Implement a Rectangle class that supports two constructors. If constructed with one integer, it creates a square (width = height = side). If constructed with two integers, it creates a rectangle with the given width and height. For each input line, construct the appropriate Rectangle and print its area and perimeter.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a class Rectangle with two constructors: Rectangle(int side) and Rectangle(int width, int height).</li><li>Implement methods area() = width * height and perimeter() = 2 * (width + height).</li><li>Read input lines; if a line has one integer, use the single-parameter constructor (square), otherwise use the two-parameter constructor; output area and perimeter separated by a space for each shape.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer N, the number of shapes. Each of the next N lines contains either one integer s (to create a square of side s) or two integers w h (to create a rectangle of width w and height h).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each shape, print a line with two integers: area and perimeter, separated by a space.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
4
5
3 7
10
2 2

<strong>Output:</strong>
25 20
21 20
100 40
4 8

<b>Explanation:</b> Line 1 creates a 5x5 square (area 25, perimeter 20). Line 2 creates a 3x7 rectangle (area 21, perimeter 20). Line 3 creates a 10x10 square (area 100, perimeter 40). Line 4 creates a 2x2 rectangle (area 4, perimeter 8).</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
3
1 4
6
9 3

<strong>Output:</strong>
4 10
36 24
27 24

<b>Explanation:</b> 1 4 uses the two-parameter constructor (area 4, perimeter 10). 6 uses the single-parameter constructor to form a 6x6 square (area 36, perimeter 24). 9 3 forms a 9x3 rectangle (area 27, perimeter 24).</pre>

---

## 71. Book Class with Constructor

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** Constructors | **Complexity:** 30

<p><b>Task:</b> Create a class Book with a constructor that takes a title (string) and pages (integer). Read input, construct a Book using the constructor, and print a formatted description.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a class Book with a constructor that initializes title and pages.</li><li>Read the title from line 1 and pages from line 2, create a Book instance, then print: Book 'TITLE' has PAGES pages</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines:
1) A string for the book title (may contain spaces)
2) An integer for the number of pages</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single line: Book 'TITLE' has PAGES pages</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
The Hobbit
310

<strong>Output:</strong>
Book 'The Hobbit' has 310 pages

<b>Explanation:</b> The constructor receives title='The Hobbit' and pages=310, stores them, and the program prints the required sentence.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Clean Code
464

<strong>Output:</strong>
Book 'Clean Code' has 464 pages

<b>Explanation:</b> The constructor initializes the Book with title='Clean Code' and pages=464, so the formatted output matches the input values.</pre>

---

## 72. One Object, Two References

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** Object And References | **Complexity:** 30

<p><b>Task:</b> Define a class Message with a mutable field content. Read two lines: the initial content and the updated content. Create one Message object using the initial content. Then create a second variable that references the very same Message object (no new object or copy). Update the content via this second reference, and print the content using the original reference.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a class Message with a field content that can be changed after construction.</li><li>Create two variables that reference the same Message instance (do not clone or create a second object).</li><li>Update content through the second reference and print using the first reference.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines of text:
- Line 1: initial content for the Message
- Line 2: new content to update via the alias/reference</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single line: the content of the original reference after the update.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
Start
Done

<strong>Output:</strong>
Done

<b>Explanation:</b> Both variables refer to the same Message object. Updating content via the alias changes the underlying object, so printing from the original reference shows "Done".</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Hello World
Hello World

<strong>Output:</strong>
Hello World

<b>Explanation:</b> The update sets the same value. Since both references point to the same object, printing from the original still shows the updated (identical) content.</pre>

---

## 73. Shared Counter: One Object, Two References

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** Object And References | **Complexity:** 30

<p><b>Task:</b> Create a Counter class and demonstrate that two variables can refer to the same object. Use one reference to increment the counter N times and the other to increment it M times, then print the final value using the second reference.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a Counter class with an integer value starting at 0 and an increment() method that adds 1.</li><li>Read two non-negative integers N and M from input.</li><li>Create a single Counter object and two variables (refA and refB) that both refer to this same object (do not construct a second object).</li><li>Call increment() on refA N times, then on refB M times.</li><li>Print the counter's value using refB.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single line containing two non-negative integers N and M separated by a space.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single integer — the final value of the shared counter after all increments.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3 2

<strong>Output:</strong>
5

<b>Explanation:</b> refA increments 3 times and refB increments 2 times on the same object, so the counter becomes 0 + 3 + 2 = 5.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
0 7

<strong>Output:</strong>
7

<b>Explanation:</b> No increments via refA and 7 increments via refB on the same object result in a final value of 7.</pre>

---

## 74. Product Prices with Shared Tax and Item Discounts

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** Member Variables | **Complexity:** 50

<p><b>Task:</b> Implement a Product class that uses member variables to model a shared tax rate (class variable) and per-item discounts (instance variables). Process commands to add products, set discounts, change the global tax rate, and print each product’s final price.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a Product class with instance variables: name (string), base_price (float), and discount_percent (float, default 0.0).</li><li>Add a class variable tax_rate (float) shared by all products, default 0.08.</li><li>Provide a method apply_discount(percent) to set the product’s discount percentage (0–100).</li><li>Provide a method final_price() that returns base_price * (1 - discount_percent/100) * (1 + Product.tax_rate).</li><li>Provide a class-level method or mechanism to update Product.tax_rate for all instances.</li><li>Parse commands, store products by name, and for each PRICE command print "<name>: <price>" with the price rounded to 2 decimals.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line is an integer N. The next N lines each contain one command:
- ADD name price
- DISCOUNT name percent
- TAX rate
- PRICE name
Assume names are unique and inputs are valid.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For every PRICE command, output a single line: "<name>: <final_price>" where final_price is rounded to 2 decimal places.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
6
ADD Pen 10
PRICE Pen
TAX 0.1
PRICE Pen
DISCOUNT Pen 50
PRICE Pen

<strong>Output:</strong>
Pen: 10.80
Pen: 11.00
Pen: 5.50

<b>Explanation:</b> Initial tax_rate is 0.08, so 10 * 1.08 = 10.80. After TAX 0.1, 10 * 1.10 = 11.00. With a 50% discount and 0.10 tax: 10 * 0.5 * 1.1 = 5.50.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
9
ADD A 100
ADD B 200
DISCOUNT A 10
PRICE A
PRICE B
TAX 0.2
PRICE A
DISCOUNT B 25
PRICE B

<strong>Output:</strong>
A: 97.20
B: 216.00
A: 108.00
B: 180.00

<b>Explanation:</b> With tax 0.08: A is 100 * 0.9 * 1.08 = 97.20; B is 200 * 1.08 = 216.00. After TAX 0.2, A is 100 * 0.9 * 1.2 = 108.00. Then B with 25% discount at 0.2 tax is 200 * 0.75 * 1.2 = 180.00.</pre>

---

## 75. Bank Accounts with Member Variables

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** Member Variables | **Complexity:** 50

<p><b>Task:</b> Implement a BankAccount class using member variables to track each account's id, owner, and balance. Use a class/static member to auto-assign unique ids starting from 1. Process commands to create accounts and modify/query balances, validating inputs and preserving state across commands.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define instance member variables: id (int), owner (string), and a private balance (int). Expose balance only through a getter.</li><li>Use a class/static member variable next_id to assign incremental ids starting from 1 for each new account.</li><li>Implement methods: deposit(amount), withdraw(amount), and transferTo(other, amount). Amounts must be positive integers.</li><li>Reject invalid operations (unknown id, non-positive amount, or insufficient funds) without changing any balance and output "ERROR" for that command.</li><li>Commands that query (BALANCE, TOTAL) must print results. CREATE/DEPOSIT/WITHDRAW/TRANSFER print nothing on success.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: an integer Q for the number of commands. Next Q lines: one of the following commands:
- CREATE owner initial_balance
- DEPOSIT id amount
- WITHDRAW id amount
- TRANSFER from_id to_id amount
- BALANCE id
- TOTAL
Notes: owner has no spaces; all balances/amounts are integers; amounts used in operations must be > 0; ids start at 1 and are assigned in order of creation.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print one line for each BALANCE command: the current balance (integer) of that id, or "ERROR" if the id does not exist. Print one line for each TOTAL command: the sum of balances of all existing accounts (integer). For any invalid CREATE/DEPOSIT/WITHDRAW/TRANSFER command (unknown id(s), non-positive amount, or insufficient funds), print a line with "ERROR" at the point it occurs. Successful non-query commands produce no output.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
7
CREATE Alice 100
CREATE Bob 50
DEPOSIT 1 25
TRANSFER 1 2 80
BALANCE 1
BALANCE 2
TOTAL

<strong>Output:</strong>
45
130
175

<b>Explanation:</b> Two accounts are created with balances 100 (id=1) and 50 (id=2). After depositing 25 to id=1, its balance is 125. Transferring 80 from id=1 to id=2 results in balances 45 and 130. BALANCE prints 45 and 130. TOTAL prints 45+130 = 175.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
6
CREATE Zoe 0
WITHDRAW 1 10
DEPOSIT 2 5
TRANSFER 1 2 1
BALANCE 1
TOTAL

<strong>Output:</strong>
ERROR
ERROR
ERROR
0
0

<b>Explanation:</b> Account 1 starts at 0. WITHDRAW 1 10 fails (insufficient funds) -> ERROR. DEPOSIT 2 5 fails (id 2 does not exist) -> ERROR. TRANSFER 1 2 1 fails (destination id missing) -> ERROR. BALANCE 1 prints 0. TOTAL sums only existing accounts (just id=1) -> 0.</pre>

---

## 76. City Card: Using Member Variables

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** Member Variables | **Complexity:** 30

<p><b>Task:</b> Define a class City with two member variables (name and population). Read a city's name and population from input, create a City object, and print a sentence using those member variables.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a class named City with member variables: name (string) and population (integer).</li><li>Read two lines: the city name, then its population as an integer. Create a City object and print: <name> has <population> people</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines — first line is the city name (string). Second line is the population (integer).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single line in the format: <name> has <population> people</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
Springfield
30720

<strong>Output:</strong>
Springfield has 30720 people

<b>Explanation:</b> The City object's member variables are name='Springfield' and population=30720, so the printed sentence uses those values.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Riverton
100000

<strong>Output:</strong>
Riverton has 100000 people

<b>Explanation:</b> The member variables are set from input (name='Riverton', population=100000), and the output reflects them.</pre>

---

## 77. Book Discount Using Member Variables

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** Member Variables | **Complexity:** 30

<p><b>Task:</b> Define a class Book with member variables title (string), price (integer), and discountPercent (integer). Read the input, set these member variables, update price by applying the discount, and print the title and final price.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create the Book class and set its member variables from input.</li><li>Update the price using discountPercent and print exactly the required two lines.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Three lines: 1) title (string, may contain spaces), 2) price (integer), 3) discount percent (integer, 0-100).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Two lines: "Title: {title}" and "Final Price: {finalPrice}", where finalPrice = price - (price * discountPercent) // 100.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
The Time Machine
300
10

<strong>Output:</strong>
Title: The Time Machine
Final Price: 270

<b>Explanation:</b> 10% of 300 is 30, so the discounted price is 300 - 30 = 270.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Hello World
99
0

<strong>Output:</strong>
Title: Hello World
Final Price: 99

<b>Explanation:</b> With 0% discount, the price remains 99.</pre>

---

## 78. Task Queue with Priorities

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** Classes & Objects | **Complexity:** 50

<p><b>Task:</b> Implement two classes to manage tasks using objects. Create a Task class and a TaskManager class that stores tasks, marks them done, and returns the highest-priority pending task without removing it. Priorities are integers where a smaller number means higher priority. If multiple tasks share the same priority, choose the one with the smallest id.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a class Task with fields: id (int), title (string), priority (int), and completed (bool). Include a method to mark a task as completed.</li><li>Define a class TaskManager that can add tasks, mark a task done by id, and return the title of the next pending task based on priority and id tie-breaker.</li><li>Process commands from input using these classes; for each NEXT command, print the appropriate title or "None" if no pending tasks exist.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: integer Q, the number of commands. Next Q lines: one command per line of the form:
- ADD id title priority
- DONE id
- NEXT
Assume title has no spaces, ids are unique integers, and priorities are integers (lower is higher priority).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For every NEXT command, print exactly one line: the title of the highest-priority pending task (tie-breaker: smallest id). If there is no pending task, print "None".</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
7
ADD 1 email 2
ADD 2 report 1
NEXT
DONE 2
NEXT
ADD 3 lunch 1
NEXT

<strong>Output:</strong>
report
email
lunch

<b>Explanation:</b> After adding tasks {1: email, p=2} and {2: report, p=1}, NEXT returns "report" (highest priority). After DONE 2, only {1: email, p=2} is pending, so NEXT prints "email". Adding {3: lunch, p=1} makes it the new highest-priority pending task, so NEXT prints "lunch".</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
6
NEXT
ADD 10 write 3
ADD 5 read 3
NEXT
DONE 5
NEXT

<strong>Output:</strong>
None
read
write

<b>Explanation:</b> Initially there are no tasks, so NEXT prints "None". Then tasks 10 (write, p=3) and 5 (read, p=3) are added; priorities tie, so the smallest id (5) wins and NEXT prints "read". After DONE 5, the only pending task is 10, so NEXT prints "write".</pre>

---

## 79. Person Card: Build a Class and Decide Adult Status

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** Classes & Objects | **Complexity:** 30

<p><b>Task:</b> Create a class Person with first_name, last_name, and age. The class must provide (1) full_name() that returns "First Last" and (2) is_adult() that returns true if age >= 18. Read input, create a Person object, and print the full name and whether the person is an Adult or Minor.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a Person class with a constructor that stores first_name, last_name, and age</li><li>Implement full_name() to return the combined first and last name separated by a space</li><li>Implement is_adult() to return true if age >= 18, otherwise false</li><li>Read input, create a Person object, then print two lines: 'Full Name: <full name>' and 'Status: Adult' or 'Status: Minor' based on is_adult()</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Three lines: first line is the first name (string), second line is the last name (string), third line is the age (integer).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Two lines:
1) Full Name: <first_name> <last_name>
2) Status: Adult if age >= 18, otherwise Status: Minor</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
Alice
Smith
21

<strong>Output:</strong>
Full Name: Alice Smith
Status: Adult

<b>Explanation:</b> full_name() returns 'Alice Smith'. Since 21 >= 18, is_adult() is true, so the status is 'Adult'.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Bob
Lee
15

<strong>Output:</strong>
Full Name: Bob Lee
Status: Minor

<b>Explanation:</b> full_name() returns 'Bob Lee'. Since 15 < 18, is_adult() is false, so the status is 'Minor'.</pre>

---

## 80. Student Average with a Simple Class

**Topic:** Object-Oriented Programming Fundamentals | **Concept:** Classes & Objects | **Complexity:** 30

<p><b>Task:</b> Create a class Student that stores a student's name and three test scores. The class should have a method to compute the average score. Read input, create a Student object, and print the student's name with the average rounded to two decimal places.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a class Student with attributes: name (string) and marks (list of three integers).</li><li>Add a method average(self) that returns the average of the three marks as a float.</li><li>Read input, create a Student object, call average(), and print the result formatted to two decimal places.</li><li>Output exactly: Student: <name>, Average: <avg></li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines:
- Line 1: The student's name (string).
- Line 2: Three integers separated by spaces representing the test scores.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single line: Student: <name>, Average: <avg> where <avg> is rounded to two decimal places.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
Alice
90 80 100

<strong>Output:</strong>
Student: Alice, Average: 90.00

<b>Explanation:</b> The average is (90 + 80 + 100) / 3 = 90.00, formatted to two decimal places.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Bob
70 65 75

<strong>Output:</strong>
Student: Bob, Average: 70.00

<b>Explanation:</b> The average is (70 + 65 + 75) / 3 = 70.00, printed with two decimal places.</pre>

---

## 81. Parking Fees via Overridden Methods

**Topic:** Polymorphism | **Concept:** Method Overriding | **Complexity:** 50

<p><b>Task:</b> Implement a class hierarchy using polymorphism. Create a base class Vehicle with a method fee(hours). Override this method in subclasses to compute parking fees based on vehicle type. Read multiple entries, instantiate the correct subclass, call fee(hours), and print each fee.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a base class Vehicle with method fee(hours) that returns a numeric fee.</li><li>Create subclasses Car, Truck, Motorcycle, and ElectricCar that override fee(hours).</li><li>Rules: Car — first 1 hour is free, then $2.00 per additional hour; Truck — $3.50 per hour; Motorcycle — $1.00 per hour with a minimum of $1.00 if hours > 0; ElectricCar — 50% off the Car fee for the same hours.</li><li>Read input, build the appropriate object per line, and use polymorphism (method overriding) to compute the fee.</li><li>Output each fee on its own line, formatted to two decimal places.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer N (number of entries). The next N lines each contain a vehicle type and a non-negative integer number of hours, separated by a space. Vehicle type is one of: CAR, TRUCK, MOTO, ELEC. Example: "CAR 3".</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print N lines. Each line is the computed parking fee for the corresponding entry, formatted to two decimal places.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
4
CAR 1
CAR 3
TRUCK 2
ELEC 5

<strong>Output:</strong>
0.00
4.00
7.00
4.00

<b>Explanation:</b> CAR 1 → first hour free → 0.00. CAR 3 → 2 additional hours × $2.00 = 4.00. TRUCK 2 → 2 × $3.50 = 7.00. ELEC 5 → Car fee for 5h is (5−1)×2 = 8.00 → 50% discount = 4.00.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
5
MOTO 0
MOTO 1
TRUCK 1
ELEC 1
ELEC 2

<strong>Output:</strong>
0.00
1.00
3.50
0.00
1.00

<b>Explanation:</b> MOTO 0 → no parking → 0.00. MOTO 1 → $1.00 per hour with minimum $1.00 → 1.00. TRUCK 1 → 1 × $3.50 = 3.50. ELEC 1 → Car fee at 1h is 0.00 → half is 0.00. ELEC 2 → Car fee is (2−1)×2 = 2.00 → half is 1.00.</pre>

---

## 82. Polymorphic Instruments: Override play()

**Topic:** Polymorphism | **Concept:** Method Overriding | **Complexity:** 30

<p><b>Task:</b> Use method overriding to make different instruments produce different sounds. Create a base class Instrument with a method play(). Create subclasses Guitar, Piano, and Drum that override play() to return specific sounds. Read instrument names from input, create the matching object, and print play() for each. If the instrument is unknown, use the base class behavior.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create a base class Instrument with a method play() that returns "Unknown sound".</li><li>Create subclasses Guitar, Piano, and Drum that override play() to return "Strum", "Plink", and "Boom" respectively.</li><li>Read an integer N, then N lines with instrument names in lowercase (guitar, piano, drum, or others).</li><li>For each name, instantiate the appropriate class and print the result of play() on its own line.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: an integer N (number of instruments). Next N lines: one instrument name per line (e.g., guitar, piano, drum).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print N lines. For each input instrument, output the sound produced by its play() method. Use "Unknown sound" for instruments not defined as subclasses.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3
guitar
piano
drum

<strong>Output:</strong>
Strum
Plink
Boom

<b>Explanation:</b> Each subclass overrides play(): Guitar -> Strum, Piano -> Plink, Drum -> Boom. Polymorphism ensures the correct method is called for each object.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
4
drum
flute
guitar
piano

<strong>Output:</strong>
Boom
Unknown sound
Strum
Plink

<b>Explanation:</b> Drum overrides play() to Boom. Flute is not a defined subclass, so the base Instrument's play() returns "Unknown sound". Guitar and Piano return Strum and Plink respectively.</pre>

---

## 83. Animal Sounds via Method Overriding

**Topic:** Polymorphism | **Concept:** Method Overriding | **Complexity:** 30

<p><b>Task:</b> Create a base class Animal with a method speak(). Then create Dog, Cat, and Duck classes that override speak() to return their unique sounds. Read animal types from input, instantiate the right class, and print each sound using a polymorphic call.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a base class Animal with a method speak(self) that returns a string.</li><li>Define subclasses Dog, Cat, and Duck that override speak() to return "Woof", "Meow", and "Quack" respectively.</li><li>Read the input, create the corresponding objects, store them as Animal references, and print obj.speak() for each on a new line.</li><li>Assume inputs are case-sensitive and only one of: Dog, Cat, Duck.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: an integer N (number of animals). Next N lines: one word per line, each being Dog, Cat, or Duck.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> N lines. For each input animal type, print the string returned by its speak() method.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
4
Dog
Cat
Duck
Dog

<strong>Output:</strong>
Woof
Meow
Quack
Woof

<b>Explanation:</b> Dog.speak() -> "Woof", Cat.speak() -> "Meow", Duck.speak() -> "Quack". The method calls are made through the Animal type, demonstrating polymorphism via overriding.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
3
Duck
Duck
Cat

<strong>Output:</strong>
Quack
Quack
Meow

<b>Explanation:</b> Two Ducks both override speak() to return "Quack"; Cat overrides speak() to return "Meow". Each line corresponds to the polymorphic speak() result.</pre>

---

## 84. Overloaded Shape Area Calculator

**Topic:** Polymorphism | **Concept:** Method Overloading | **Complexity:** 50

<p><b>Task:</b> Implement a class ShapeArea with three overloaded methods named area that compute areas for different shapes: (1) area(int side) for a square, (2) area(int length, int width) for a rectangle, and (3) area(double radius) for a circle. Use π = 3.14159. Then read multiple queries and print the area for each. For circle results, round to 2 decimal places.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create three overloaded methods: area(int side), area(int length, int width), area(double radius).</li><li>Use π = 3.14159 and round circle areas to exactly 2 decimal places.</li><li>Read Q queries and, based on the command, call the correct overload and print the result.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer Q. Each of the next Q lines is one of the following commands:
- SQUARE s (s is an int)
- RECT l w (l and w are ints)
- CIRCLE r (r is a decimal number)</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each query, print the area on a new line. For SQUARE and RECT, print as an integer. For CIRCLE, print rounded to exactly two decimal places.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5
SQUARE 4
RECT 3 7
CIRCLE 2.5
RECT 10 10
CIRCLE 1

<strong>Output:</strong>
16
21
19.63
100
3.14

<b>Explanation:</b> area(4) = 16 for the square; area(3, 7) = 21 for the rectangle; area(2.5) = π × 2.5² = 19.6349... → 19.63 for the circle; area(10, 10) = 100; area(1) = 3.14159 → 3.14.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
4
CIRCLE 3
SQUARE 12
RECT 8 5
CIRCLE 0.75

<strong>Output:</strong>
28.27
144
40
1.77

<b>Explanation:</b> area(3) = π × 9 = 28.27431... → 28.27; area(12) = 144; area(8, 5) = 40; area(0.75) = π × 0.5625 = 1.7671... → 1.77.</pre>

---

## 85. Area Calculator with Method Overloading

**Topic:** Polymorphism | **Concept:** Method Overloading | **Complexity:** 30

<p><b>Task:</b> Implement a class ShapeArea with two overloaded methods named area: one that takes a single integer (side) to return the area of a square, and one that takes two integers (length, width) to return the area of a rectangle. Read input, choose the correct overload, and print the area.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define class ShapeArea with overloaded methods area(int side) and area(int length, int width).</li><li>Read the shape type and dimensions, call the correct overload, and print only the integer area.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: shape type, either "square" or "rect". If "square", the second line has one integer: side. If "rect", the second line has two space-separated integers: length width.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single line containing the area as an integer.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
square
5

<strong>Output:</strong>
25

<b>Explanation:</b> Shape is a square with side 5, so area = 5 * 5 = 25.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
rect
4 7

<strong>Output:</strong>
28

<b>Explanation:</b> Shape is a rectangle with length 4 and width 7, so area = 4 * 7 = 28.</pre>

---

## 86. Secure BankAccount (Encapsulation)

**Topic:** Abstraction & Encapsulation | **Concept:** Encapsulation | **Complexity:** 50

<p><b>Task:</b> Build a single BankAccount class that hides its data (owner, balance, pin). Allow changes and queries only through methods that validate the PIN and enforce rules.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use private fields and expose only methods for deposit, withdraw, balance lookup, and owner rename with PIN validation.</li><li>Read commands, operate on one account instance, and print exactly the required messages without exposing fields directly.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Line 1: owner initial_balance pin (owner is one word; initial_balance is a non-negative integer; pin is a string). Line 2: integer Q. Next Q lines: one of:
- DEPOSIT amount pin
- WITHDRAW amount pin
- BALANCE pin
- RENAME new_owner pin</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each command:
- DEPOSIT/WITHDRAW: print "OK <new_balance>" on success; else print "INVALID_PIN", "INVALID_AMOUNT" (amount <= 0), or "INSUFFICIENT_FUNDS".
- BALANCE: print "<balance>" if PIN is correct; else "INVALID_PIN".
- RENAME: print "OK <new_owner>" if PIN is correct; else "INVALID_PIN".</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
Alice 1000 1234
5
DEPOSIT 200 1234
WITHDRAW 150 1234
BALANCE 9999
RENAME Alicia 1234
BALANCE 1234

<strong>Output:</strong>
OK 1200
OK 1050
INVALID_PIN
OK Alicia
1050

<b>Explanation:</b> Starting at 1000, deposit 200 -> 1200. Withdraw 150 -> 1050. BALANCE with wrong PIN is rejected. RENAME succeeds with correct PIN. Final BALANCE with correct PIN prints 1050.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Bob 50 4321
6
WITHDRAW 60 4321
DEPOSIT -10 4321
DEPOSIT 40 0000
BALANCE 4321
RENAME Robert 0000
WITHDRAW 50 4321

<strong>Output:</strong>
INSUFFICIENT_FUNDS
INVALID_AMOUNT
INVALID_PIN
50
INVALID_PIN
OK 0

<b>Explanation:</b> Withdraw 60 fails due to insufficient funds. Negative deposit is invalid. Deposit with wrong PIN is rejected. BALANCE with correct PIN shows 50. RENAME with wrong PIN fails. Final withdraw succeeds, leaving balance 0.</pre>

---

## 87. Safe Counter with Encapsulation

**Topic:** Abstraction & Encapsulation | **Concept:** Encapsulation | **Complexity:** 30

<p><b>Task:</b> Create a Counter class that hides its internal count so it cannot be changed directly. Only allow updates through methods that validate input, then compute the final count from a series of operations.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define a class Counter with a private field to store the count.</li><li>Provide a constructor that sets the initial count.</li><li>Add a method increment(n) that adds n to the count only if n > 0; otherwise ignore it.</li><li>Add a method get_count() that returns the current count.</li><li>Use the class to process input and print the final count.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer initial_count. The second line contains an integer M, the number of operations. The next M lines each contain an integer n for an increment.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print a single integer: the final count after applying all valid increments.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5
4
3
-2
0
7

<strong>Output:</strong>
15

<b>Explanation:</b> Start at 5. Add 3 -> 8. -2 is ignored, 0 is ignored. Add 7 -> 15. Final count is 15, accessed via get_count().</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
10
0

<strong>Output:</strong>
10

<b>Explanation:</b> No operations to apply, so the encapsulated count remains 10 and is returned as-is.</pre>

---

## 88. Abstract Shapes: Area Aggregator

**Topic:** Abstraction & Encapsulation | **Concept:** Abstraction | **Complexity:** 50

<p><b>Task:</b> Use abstraction to compute areas of different shapes uniformly. Create an abstract base type with an area() operation, implement concrete shapes, parse input lines to build shapes, print each area, then the total.</p>

<h4><strong>Implement:</strong></h4><ul><li>Define an abstract type Shape with an abstract method area() -> float/double.</li><li>Implement Circle(radius), Rectangle(width, height), and RightTriangle(base, height); each overrides area().</li><li>Create a simple factory/parser that maps: C r -> Circle, R w h -> Rectangle, T b h -> RightTriangle.</li><li>Read input, build shapes only if all dimensions are positive; skip invalid/unknown lines.</li><li>Print each valid shape's area on its own line rounded to 2 decimals; finally print "Total: X.XX" (sum of unrounded areas, then rounded).</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: integer N (number of shape lines). Next N lines: one shape per line in one of these forms:
- C r (circle with radius r)
- R w h (rectangle with width w and height h)
- T b h (right triangle with base b and height h)
Values can be integers or decimals. Skip a line if the type is unknown or any value is non-positive.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each valid shape, print its area on a new line rounded to 2 decimals. After all shapes, print a final line: "Total: X.XX". If no valid shapes exist, print only "Total: 0.00".</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
4
C 3
R 4 2
T 3 4
C 1.5

<strong>Output:</strong>
28.27
8.00
6.00
7.07
Total: 49.34

<b>Explanation:</b> Areas are computed via the abstract area() method implemented by each shape: circle πr^2 = 28.27, rectangle w·h = 8.00, right triangle (b·h)/2 = 6.00, circle π·1.5^2 = 7.07. The total is the sum of precise areas rounded to 2 decimals at the end: 49.34.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
6
R 5 5
X 2 2
T 10 3
C -2
C 2
R 4 -1

<strong>Output:</strong>
25.00
15.00
12.57
Total: 52.57

<b>Explanation:</b> Valid shapes: R 5 5 = 25.00, T 10 3 = 15.00, C 2 = 12.57. Lines with X (unknown), C -2 (negative), and R 4 -1 (negative) are skipped. The total is 25.00 + 15.00 + 12.566... rounded to 52.57.</pre>

---

## 89. Abstract Shape Area

**Topic:** Abstraction & Encapsulation | **Concept:** Abstraction | **Complexity:** 30

<p><b>Task:</b> Use abstraction to define an abstract Shape with an area() method. Implement Circle and Rectangle to compute their areas. Read the shape and its dimensions from input and print the area with 2 decimal places using PI = 3.14.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create an abstract type Shape with abstract method area(); implement concrete classes Circle and Rectangle overriding area().</li><li>Read input, create the appropriate Shape, compute the area using PI = 3.14 for circles, and print it formatted to 2 decimal places.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single line. Either:
- "circle r" (r is the radius)
- "rectangle w h" (w is width, h is height)
All numbers are positive.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single line with the computed area, formatted to 2 decimal places.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
circle 3

<strong>Output:</strong>
28.26

<b>Explanation:</b> For a circle with r = 3, area = 3.14 * r^2 = 3.14 * 9 = 28.26.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
rectangle 4 5

<strong>Output:</strong>
20.00

<b>Explanation:</b> For a rectangle, area = w * h = 4 * 5 = 20.00.</pre>

---

## 90. Abstract Greeter: Choose a Greeting Style

**Topic:** Abstraction & Encapsulation | **Concept:** Abstraction | **Complexity:** 30

<p><b>Task:</b> Use abstraction to design a base Greeter that defines how greetings are produced, and concrete greeters that implement the actual greeting style. Based on input, select the correct greeter and output the greeting.</p>

<h4><strong>Implement:</strong></h4><ul><li>Create an abstract class/type Greeter with an abstract method greet(name) -> string.</li><li>Implement CasualGreeter that returns "Hi, <name>!" and FormalGreeter that returns "Hello, <name>."</li><li>Read two input lines: the greeter type ("casual" or "formal") and the name.</li><li>Instantiate the correct greeter via the abstraction and print the result of greet(name).</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines:
1) A string: "casual" or "formal".
2) A string: the name to greet (may include spaces).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> One line containing the greeting produced by the selected greeter.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
casual
Alex

<strong>Output:</strong>
Hi, Alex!

<b>Explanation:</b> The type is "casual", so CasualGreeter is used and returns "Hi, Alex!"</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
formal
Dr. Smith

<strong>Output:</strong>
Hello, Dr. Smith.

<b>Explanation:</b> The type is "formal", so FormalGreeter is used and returns "Hello, Dr. Smith."</pre>

---

## 91. Labeled Break & Continue: Token Aggregator

**Topic:** Java Fundamentals | **Concept:** Jump, Break & Continue Statements | **Complexity:** 50

<p><b>Task:</b> Read multiple lines of space-separated tokens. Each token is either an integer, the word "SKIP", or the word "STOP". Sum only the positive integers and count how many were added. If a token is "SKIP", skip the rest of that line and move to the next line. If a token is "STOP", stop processing entirely (ignore all remaining tokens and lines).</p>

<h4><strong>Implement:</strong></h4><ul><li>Use nested loops to process lines and tokens.</li><li>Use continue to ignore non-positive integers (<= 0).</li><li>Use a labeled continue to skip the remaining tokens of the current line when "SKIP" appears.</li><li>Use a labeled break to exit all loops immediately when "STOP" appears.</li><li>Output the total sum and the count of positive integers added.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer L (number of lines). The next L lines each contain space-separated tokens: integers or the words "SKIP" or "STOP".</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print two integers separated by a space: the sum of all positive integers processed and the count of those integers.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
4
3 -1 5 SKIP 9
2 0 7
-5 STOP 10
8

<strong>Output:</strong>
17 4

<b>Explanation:</b> Line 1: 3 and 5 are added; "SKIP" ignores 9. Line 2: 2 and 7 are added; 0 is ignored. Line 3: -5 is ignored; "STOP" ends processing (10 and the last line are ignored). Total sum = 3+5+2+7 = 17; count = 4.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
3
SKIP 100
1 2 STOP 3
9 9 9

<strong>Output:</strong>
3 2

<b>Explanation:</b> Line 1 has "SKIP", so the entire line is ignored. Line 2 adds 1 and 2, then "STOP" ends processing (3 and the last line are ignored). Sum = 3; count = 2.</pre>

---

## 92. First K Unique Positives with Break and Continue

**Topic:** Java Fundamentals | **Concept:** Jump, Break & Continue Statements | **Complexity:** 50

<p><b>Task:</b> Read K and M. Then read a sequence of integers ending with 0 (sentinel). Collect the first K unique positive integers that are not divisible by M. Ignore (continue) negatives, numbers divisible by M, and duplicates. Stop (break) when you either collect K numbers or encounter 0. Print the collected numbers in the order found; if fewer than K are collected, print NA.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use break to stop when 0 appears or after collecting K valid numbers.</li><li>Use continue to skip negatives, numbers divisible by M, and duplicates.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: two integers K and M. Second line: space-separated integers ending with 0 (0 is a sentinel and not part of the data).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> If K numbers are collected, print them space-separated on one line. Otherwise, print NA.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3 4
5 9 -2 8 12 7 15 0 11

<strong>Output:</strong>
5 9 7

<b>Explanation:</b> K=3, M=4. Process: 5 (keep), 9 (keep), -2 (skip), 8 and 12 (skip as multiples of 4), 7 (keep). Now 3 numbers are collected, so stop early. Output is 5 9 7.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
4 3
3 6 7 9 -5 10 0 11 12

<strong>Output:</strong>
NA

<b>Explanation:</b> K=4, M=3. Multiples of 3 (3, 6, 9) and negative (-5) are skipped. Collected numbers before 0 are 7 and 10 only. Since fewer than K were collected when 0 appears, output is NA.</pre>

---

## 93. Sum Until Zero (Skip Negatives)

**Topic:** Java Fundamentals | **Concept:** Jump, Break & Continue Statements | **Complexity:** 30

<p><b>Task:</b> Read an integer N and then N space-separated integers. Iterate through them, adding numbers to a running sum. Skip any negative number, and stop processing entirely when you encounter the first 0. If no 0 appears, process all N numbers. Output the final sum.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use a loop to process the N integers in order.</li><li>Use continue to skip negative numbers.</li><li>Use break to stop when a 0 is found.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer N. The second line contains N space-separated integers.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single integer representing the sum of processed numbers (positives before the first 0).</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
7
5 -2 3 0 10 4 1

<strong>Output:</strong>
8

<b>Explanation:</b> 5 is added, -2 is skipped, 3 is added, then 0 triggers break. Numbers after 0 are ignored. Total = 5 + 3 = 8.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
6
-4 2 -1 7 -3 1

<strong>Output:</strong>
10

<b>Explanation:</b> No 0 appears, so all numbers are processed. Negatives (-4, -1, -3) are skipped. Sum = 2 + 7 + 1 = 10.</pre>

---

## 94. Cafe Order Tally with For-Each

**Topic:** Java Fundamentals | **Concept:** For-Each Loop | **Complexity:** 50

<p><b>Task:</b> Given N drink names, tally how many times each drink was ordered (case-insensitive) and print each unique drink in the order it first appears, followed by its count. Use Java's enhanced for-each loop for iteration.</p>

<h4><strong>Implement:</strong></h4><ul><li>Normalize names to lowercase to count case-insensitively.</li><li>Preserve first-appearance order when storing and printing results (e.g., use a LinkedHashMap).</li><li>Use enhanced for-each loops to traverse the input array/list and to iterate over the result entries; avoid index-based loops.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: integer N. Second line: N space-separated drink names (alphabetic).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> One line per unique drink in first-appearance order: "<name> <count>". If N is 0, output nothing.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
7
Latte latte Mocha latte Tea MOCHA tea

<strong>Output:</strong>
latte 3
mocha 2
tea 2

<b>Explanation:</b> Names are counted case-insensitively (e.g., "Latte" and "latte" are the same). The first time each appears determines output order: latte, then mocha, then tea. Their counts are 3, 2, and 2.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
5
Juice Water juice WATER water

<strong>Output:</strong>
juice 2
water 3

<b>Explanation:</b> The first-appearance order is "Juice" then "Water" (normalized to lowercase in output). Counts combine different casings, giving 2 for juice and 3 for water.</pre>

---

## 95. Longest Alternating Parity Run

**Topic:** Java Fundamentals | **Concept:** For-Each Loop | **Complexity:** 50

<p><b>Task:</b> Given a list of integers, find the length of the longest contiguous run where each adjacent pair has opposite parity (even/odd alternating). Use a for-each loop to traverse the numbers.</p>

<h4><strong>Implement:</strong></h4><ul><li>Iterate through the numbers using a Java for-each loop (no index-based access in the main logic).</li><li>Track only the previous number's parity to update the current run length and the maximum run length.</li><li>Handle negative numbers correctly (parity is based on divisibility by 2).</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer N. The second line contains N space-separated integers.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print a single integer: the length of the longest contiguous alternating parity run.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
7
5 2 7 8 10 3 1

<strong>Output:</strong>
4

<b>Explanation:</b> The longest alternating segment is 5 (odd), 2 (even), 7 (odd), 8 (even) with length 4. The parity breaks at 10 (even) following 8 (even).</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
9
-1 0 1 2 3 4 5 6 7

<strong>Output:</strong>
9

<b>Explanation:</b> The entire sequence alternates parity: odd, even, odd, even, ... for all 9 numbers, so the maximum length is 9.</pre>

---

## 96. Sum Positive Numbers Using For-Each

**Topic:** Java Fundamentals | **Concept:** For-Each Loop | **Complexity:** 30

<p><b>Task:</b> Given N integers, compute the sum of all positive numbers using a for-each loop.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read an integer N, then N space-separated integers.</li><li>Use a Java for-each loop to iterate over the numbers.</li><li>Accumulate only values greater than 0.</li><li>Print the sum as a single integer (0 if none are positive).</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer N. The second line contains N space-separated integers.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single integer representing the sum of all positive numbers.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5
3 -1 4 0 2

<strong>Output:</strong>
9

<b>Explanation:</b> Positive numbers are 3, 4, and 2; their sum is 9.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
4
-5 -2 0 -1

<strong>Output:</strong>
0

<b>Explanation:</b> There are no positive numbers, so the sum is 0.</pre>

---

## 97. Sum of Even Numbers (For-Each Loop)

**Topic:** Java Fundamentals | **Concept:** For-Each Loop | **Complexity:** 30

<p><b>Task:</b> Read N integers, use a for-each loop to sum only the even numbers, and print the sum.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use a for-each loop (enhanced for) to iterate over the array; do not use index-based loops.</li><li>Output only the final sum as an integer; if no even numbers exist, print 0.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer N. The second line contains N space-separated integers.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single integer: the sum of all even numbers from the input.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5
1 2 3 4 5

<strong>Output:</strong>
6

<b>Explanation:</b> Even numbers are 2 and 4; 2 + 4 = 6.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
4
-2 7 10 3

<strong>Output:</strong>
8

<b>Explanation:</b> Even numbers are -2 and 10; -2 + 10 = 8.</pre>

---

## 98. For-Loop String Compressor

**Topic:** Java Fundamentals | **Concept:** For Loop | **Complexity:** 50

<p><b>Task:</b> Given an uppercase string S, compress it using run-length encoding: replace each group of repeated characters with the character followed by its count. Omit the count if it is 1. If the compressed string is not shorter than the original, output the original string instead.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use a for loop to scan the string and build runs (groups of identical consecutive characters).</li><li>Append the character and its count only if count > 1; otherwise append just the character.</li><li>After building, compare lengths and print the shorter; if equal, print the original.</li><li>Use StringBuilder (or equivalent) for efficient concatenation; do not use regex or library compression utilities.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single line containing S (1 to 100000 characters), consisting only of uppercase letters A-Z.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single line: the compressed string if it is strictly shorter than S, otherwise S unchanged.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
AABCCCDEEEE

<strong>Output:</strong>
A2BC3DE4

<b>Explanation:</b> Runs are A(2), B(1), C(3), D(1), E(4). Counts of 1 are omitted, producing A2BC3DE4, which is shorter than the original.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
AABBCC

<strong>Output:</strong>
AABBCC

<b>Explanation:</b> Compression yields A2B2C2, which has the same length as the original (6). Since it is not shorter, the original string is printed.</pre>

---

## 99. Digit-Filtered Range Sum (For Loop)

**Topic:** Java Fundamentals | **Concept:** For Loop | **Complexity:** 50

<p><b>Task:</b> Write a Java program that reads integers A, B, and a digit D (0-9). Using a for loop, compute the sum of all integers in the inclusive range between A and B that do not contain the digit D in their decimal representation (ignore the minus sign), and also count how many numbers were skipped because they contained D.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use a single for loop from Math.min(A, B) to Math.max(A, B) inclusive.</li><li>For each number, check if its decimal form (ignoring '-') contains digit D without using regex or streams.</li><li>Accumulate the sum of allowed numbers and count the skipped numbers, then print results.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Three space-separated integers: A B D. A and B define the inclusive range; D is a single digit 0-9.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Two lines: first line is the sum of integers that do not contain D; second line is the count of numbers skipped because they contained D.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
-5 5 5

<strong>Output:</strong>
0
2

<b>Explanation:</b> Range [-5, 5] includes -5 and 5, both containing digit 5, so they are skipped. The remaining numbers sum to 0. Skipped count is 2.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
7 3 7

<strong>Output:</strong>
18
1

<b>Explanation:</b> Effective range is [3, 7]. Only 7 contains digit 7, so it is skipped. Sum of 3+4+5+6 is 18; skipped count is 1.</pre>

---

## 100. Squares Up To N

**Topic:** Java Fundamentals | **Concept:** For Loop | **Complexity:** 30

<p><b>Task:</b> Given an integer N (N >= 1), use a for loop to print the squares of numbers from 1 to N on a single line, separated by spaces.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read an integer N from standard input.</li><li>Use a for loop from 1 to N to compute i*i for each i.</li><li>Collect the results in order and print them separated by a single space.</li><li>Do not print any extra spaces at the beginning or end.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single integer N on one line.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single line with N integers: 1^2, 2^2, ..., N^2, separated by single spaces.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5

<strong>Output:</strong>
1 4 9 16 25

<b>Explanation:</b> The squares from 1 to 5 are 1, 4, 9, 16, and 25.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
1

<strong>Output:</strong>
1

<b>Explanation:</b> For N = 1, only 1^2 is printed, which is 1.</pre>

---

## 101. Print Multiplication Table (1–10)

**Topic:** Java Fundamentals | **Concept:** For Loop | **Complexity:** 30

<p><b>Task:</b> Given an integer N, use a for loop to print its multiplication table from 1 to 10. Each line must be in the format "N x i = product".</p>

<h4><strong>Implement:</strong></h4><ul><li>Read an integer N from input.</li><li>Use a for loop from i = 1 to 10 to compute N * i.</li><li>Print each line as: N x i = product.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single integer N.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Ten lines. For each i from 1 to 10, output: "N x i = product".</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
4

<strong>Output:</strong>
4 x 1 = 4
4 x 2 = 8
4 x 3 = 12
4 x 4 = 16
4 x 5 = 20
4 x 6 = 24
4 x 7 = 28
4 x 8 = 32
4 x 9 = 36
4 x 10 = 40

<b>Explanation:</b> The for loop multiplies 4 by each i from 1 to 10, producing 4, 8, 12, ..., 40.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
7

<strong>Output:</strong>
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 6 = 42
7 x 7 = 49
7 x 8 = 56
7 x 9 = 63
7 x 10 = 70

<b>Explanation:</b> Each line shows 7 multiplied by i (1 through 10), resulting in 7, 14, 21, ..., 70.</pre>

---

## 102. Collatz Steps Until 1

**Topic:** Java Fundamentals | **Concept:** Iteration Statements | **Complexity:** 50

<p><b>Task:</b> For each given positive integer n, iteratively apply the Collatz rules (n = n/2 if even, else n = 3n + 1) and count how many steps it takes to reach 1. Read multiple values and stop when you read 0.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read integers line by line until you encounter 0 (do not process 0).</li><li>For each n > 0, use a loop to apply Collatz rules and count steps until n becomes 1.</li><li>Print results in the format: original_n -> steps, one per line.</li><li>Use iteration statements (for/while); do not use recursion. Use 64-bit arithmetic (long) for safety.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Multiple lines, each containing a single non-negative integer n. The input ends with a line containing 0.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each input n (excluding the terminating 0), print a line: n -> s, where s is the number of steps needed to reach 1.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
7
1
0

<strong>Output:</strong>
7 -> 16
1 -> 0

<b>Explanation:</b> 7 reaches 1 in 16 steps using the Collatz process. 1 is already 1, so it needs 0 steps. The 0 line is just a terminator and is not processed.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
6
19
0

<strong>Output:</strong>
6 -> 8
19 -> 20

<b>Explanation:</b> 6 takes 8 steps to reach 1. 19 takes 20 steps. Processing stops when 0 is read.</pre>

---

## 103. Rotate Square Matrix 90° Clockwise

**Topic:** Java Fundamentals | **Concept:** Iteration Statements | **Complexity:** 50

<p><b>Task:</b> Given an N x N integer matrix, rotate it 90 degrees clockwise in-place using iteration statements (for/while). After rotation, print the resulting matrix.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read N, then read N lines each containing N space-separated integers.</li><li>Rotate the matrix 90° clockwise in-place using only iteration statements (no extra matrix, no streams).</li><li>Print the rotated matrix with rows on new lines and single spaces between numbers.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer N. The next N lines each contain N space-separated integers representing the matrix.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print the rotated matrix as N lines, each line having N space-separated integers.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3
1 2 3
4 5 6
7 8 9

<strong>Output:</strong>
7 4 1
8 5 2
9 6 3

<b>Explanation:</b> Rotating the matrix 90° clockwise moves the first column [1,4,7] to the first row [7,4,1], and so on.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
4
5 1 9 11
2 4 8 10
13 3 6 7
15 14 12 16

<strong>Output:</strong>
15 13 2 5
14 3 4 1
12 6 8 9
16 7 10 11

<b>Explanation:</b> Each layer is rotated using swaps: top becomes right, left becomes top, bottom becomes left, and right becomes bottom.</pre>

---

## 104. Sum of Even Numbers up to N

**Topic:** Java Fundamentals | **Concept:** Iteration Statements | **Complexity:** 30

<p><b>Task:</b> Given a positive integer N, use an iteration statement to compute the sum of all even numbers from 1 to N (inclusive). Print the sum.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use a loop (for or while) to iterate from 1 to N and accumulate even values.</li><li>Do not use a direct arithmetic series formula; compute the sum via iteration.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single line containing an integer N.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single integer representing the sum of all even numbers from 1 to N.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
6

<strong>Output:</strong>
12

<b>Explanation:</b> Even numbers up to 6 are 2, 4, and 6. Their sum is 2 + 4 + 6 = 12.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
1

<strong>Output:</strong>
0

<b>Explanation:</b> There are no even numbers from 1 to 1, so the sum is 0.</pre>

---

## 105. List Multiples of 3 or 5 Up To N

**Topic:** Java Fundamentals | **Concept:** Iteration Statements | **Complexity:** 30

<p><b>Task:</b> Read an integer N and print all numbers from 1 to N (inclusive) that are divisible by 3 or 5, each on a new line. If no such numbers exist, print "None".</p>

<h4><strong>Implement:</strong></h4><ul><li>Use a loop (for or while) to iterate from 1 to N and check divisibility.</li><li>Print qualifying numbers in ascending order; if none qualify, print "None".</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single integer N (1 ≤ N ≤ 1000) on one line.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Each number between 1 and N divisible by 3 or 5 on its own line. If there are no such numbers, output exactly the word "None". Do not print extra spaces or blank lines.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
15

<strong>Output:</strong>
3
5
6
9
10
12
15

<b>Explanation:</b> Between 1 and 15, the numbers divisible by 3 or 5 are 3, 5, 6, 9, 10, 12, and 15.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
2

<strong>Output:</strong>
None

<b>Explanation:</b> No numbers from 1 to 2 are divisible by 3 or 5, so the output is "None".</pre>

---

## 106. Safe Unboxing: Sum and First-Match Count

**Topic:** Java Fundamentals | **Concept:** Autoboxing & Unboxing | **Complexity:** 50

<p><b>Task:</b> Read N and then N space-separated tokens (each either an integer or the literal 'null'). Store them in a List<Integer>, then print the sum of all non-null values and how many elements are equal in value to the first non-null element.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use a List<Integer> to store values (autoboxing occurs when adding ints).</li><li>Safely unbox: skip nulls when summing and comparing; avoid '==' on Integer and prevent NullPointerException.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line: integer N. Second line: N space-separated tokens, each either an integer (e.g., -3, 0, 42) or the exact word 'null'.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Two lines: 'Sum: S' where S is the sum of all non-null values, and 'EqualToFirstNonNull: C' where C is the count of elements equal in value to the first non-null element (ignore nulls). If all elements are null, C is 0.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
7
10 20 null 10 -5 10 null

<strong>Output:</strong>
Sum: 45
EqualToFirstNonNull: 3

<b>Explanation:</b> Stored as List<Integer>. Sum of non-null values = 10 + 20 + 10 + (-5) + 10 = 45. First non-null is 10; values equal to 10 appear 3 times (positions 1, 4, and 6 if 1-indexed).</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
5
null null null null null

<strong>Output:</strong>
Sum: 0
EqualToFirstNonNull: 0

<b>Explanation:</b> All elements are null, so the sum is 0 and there is no first non-null element, making the count 0.</pre>

---

## 107. Sum with Autoboxing

**Topic:** Java Fundamentals | **Concept:** Autoboxing & Unboxing | **Complexity:** 30

<p><b>Task:</b> Read a single line of space-separated integers, store them as Integer objects (autoboxing), then compute and print their total using unboxing.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read one line of input containing space-separated integers.</li><li>Convert tokens to Integer objects (autoboxing) and compute the sum using unboxing when adding.</li><li>Print only the sum as an integer.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> One line containing one or more space-separated integers. No extra lines.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single integer — the sum of all input numbers.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
1 2 3 4

<strong>Output:</strong>
10

<b>Explanation:</b> The numbers 1, 2, 3, and 4 are boxed into Integer objects and then unboxed when added: 1+2+3+4=10.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
-5 15 0

<strong>Output:</strong>
10

<b>Explanation:</b> After boxing, unboxing during addition yields (-5)+15+0=10.</pre>

---

## 108. Sum Even Numbers with Autoboxing

**Topic:** Java Fundamentals | **Concept:** Autoboxing & Unboxing | **Complexity:** 30

<p><b>Task:</b> Read an integer N followed by N space-separated integers. Autobox the values into an ArrayList<Integer>, then unbox them to compute and print the sum of the even numbers.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read N and N space-separated integers from input.</li><li>Autobox each int into Integer and store them in an ArrayList<Integer>.</li><li>Unbox while iterating to sum only the even values and print the total.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer N. The second line contains N space-separated integers.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single integer representing the sum of all even numbers from the list.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5
1 2 3 4 5

<strong>Output:</strong>
6

<b>Explanation:</b> Even numbers are 2 and 4. Their sum is 6. The ints are autoboxed into Integer when added to the list and unboxed during summation.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
4
10 11 12 13

<strong>Output:</strong>
22

<b>Explanation:</b> Even numbers are 10 and 12. Their sum is 22. Autoboxing occurs when storing in the list; unboxing occurs when adding to the sum.</pre>

---

## 109. Cast and Combine: Int, Double, Char

**Topic:** Java Fundamentals | **Concept:** Type Conversion & Casting | **Complexity:** 50

<p><b>Task:</b> Read three values: an integer n, a double x, and a single character c (no quotes). Convert and combine them as follows: print the sum of n, the truncated integer part of x, and the integer value derived from c; then print the average of n, x, and the same derived value from c, rounded to 2 decimal places.</p>

<h4><strong>Implement:</strong></h4><ul><li>Parse input as: int n, double x, and char c (the third token's first character).</li><li>For c: if it is a digit '0'..'9', use its numeric value (e.g., '7' -> 7); otherwise use its Unicode code (int) value.</li><li>Compute the sum as a long: (long) n + (int) x + derivedC, and print it on the first line.</li><li>Compute the average as a double: (n + x + derivedC) / 3.0, round to exactly 2 decimal places, and print it on the second line.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single line with three space-separated tokens: an integer n, a double x, and a single character c (e.g., 15 8.99 7 or 100 3.14 A).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Two lines:
1) The sum (as a long) of n, truncated x, and derived c.
2) The average (as a double) of n, x, and derived c, rounded to 2 decimal places.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
15 8.99 7

<strong>Output:</strong>
30
10.33

<b>Explanation:</b> x is truncated to 8; '7' is a digit so derivedC = 7. Sum = 15 + 8 + 7 = 30. Average = (15 + 8.99 + 7) / 3 = 10.33 (rounded to 2 decimals).</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
100 3.14 A

<strong>Output:</strong>
168
56.05

<b>Explanation:</b> x is truncated to 3; 'A' is not a digit so derivedC = 65 (Unicode code). Sum = 100 + 3 + 65 = 168. Average = (100 + 3.14 + 65) / 3 = 56.05 after rounding.</pre>

---

## 110. Truncate-then-Sum (Cast double to int)

**Topic:** Java Fundamentals | **Concept:** Type Conversion & Casting | **Complexity:** 30

<p><b>Task:</b> Read an integer a and a decimal number b. Explicitly cast b to int (truncating its fractional part), then output the sum: a + (int)b.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read a and b from one line, separated by a space.</li><li>Use explicit casting for b to int and print the integer sum.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> One line with two values: an integer a and a floating-point number b (e.g., 7 3.9).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> One integer: the result of a + (int)b.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
7 3.9

<strong>Output:</strong>
10

<b>Explanation:</b> (int)3.9 is 3. The sum is 7 + 3 = 10.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
-2 -4.5

<strong>Output:</strong>
-6

<b>Explanation:</b> In Java, casting a negative double to int truncates toward zero: (int)-4.5 is -4. So -2 + (-4) = -6.</pre>

---

## 111. Which Primitive Types Fit?

**Topic:** Java Fundamentals | **Concept:** Primitive Data Types | **Complexity:** 50

<p><b>Task:</b> Given several integer values as strings, determine which Java primitive data types can store each value without overflow. Consider the signed ranges of byte, short, int, long, and the unsigned range of char (0 to 65535). For each number, print all fitting types in the fixed order: byte short char int long. If none fit, print "None".</p>

<h4><strong>Implement:</strong></h4><ul><li>Compare the input values against type bounds using string-based logic (do not rely on 64-bit parsing) and handle an optional leading '+' or '-' and leading zeros.</li><li>For each value, output the fitting types in the exact order: byte short char int long; print "None" if it does not fit any primitive integer type.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer T (number of values). The next T lines each contain a decimal integer as a string, optionally with a leading '+' or '-' and leading zeros.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each input value, output a single line with the space-separated list of primitive types it fits (from: byte short char int long) in that exact order. Include 'char' only for non-negative values within [0, 65535]. If it fits none, output 'None'.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5
127
-150
65535
9223372036854775808
0

<strong>Output:</strong>
byte short char int long
short int long
char int long
None
byte short char int long

<b>Explanation:</b> 127 fits byte, short, char, int, and long. -150 fits short, int, and long. 65535 fits char, int, and long (but not short). 9223372036854775808 exceeds long's max, so it fits none. 0 fits all integer types and char.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
3
-9223372036854775808
32767
-129

<strong>Output:</strong>
long
short char int long
short int long

<b>Explanation:</b> -9223372036854775808 is Long.MIN_VALUE, so only long fits. 32767 fits short, char, int, and long. -129 does not fit byte but fits short, int, and long.</pre>

---

## 112. Smallest Fitting Primitive (Integers)

**Topic:** Java Fundamentals | **Concept:** Primitive Data Types | **Complexity:** 50

<p><b>Task:</b> For each given decimal integer, determine the smallest Java primitive integer type that can store it: byte, short, int, or long. If it does not fit in any of these, output None.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read an integer N, then read N lines, each a signed decimal integer (optional leading '+' or '-').</li><li>For each value, check ranges in order: byte, short, int, long, and choose the smallest that fits.</li><li>Print exactly: "value -> type" where type is one of byte, short, int, long, or None.</li><li>Handle boundary values correctly (e.g., -128, 127, -32768, 32767, -2147483648, 2147483647, -9223372036854775808, 9223372036854775807).</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line contains N (number of values). Each of the next N lines contains one decimal integer (no spaces within the number, optional leading '+' or '-'). Values may be larger than 64-bit range.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> For each input value, output a line in the form: "value -> smallestType". If it fits none of byte, short, int, or long, print "value -> None".</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5
-128
127
128
2147483648
-9223372036854775809

<strong>Output:</strong>
-128 -> byte
127 -> byte
128 -> short
2147483648 -> long
-9223372036854775809 -> None

<b>Explanation:</b> -128 and 127 fit in byte. 128 exceeds byte but fits in short. 2147483648 exceeds int but fits in long. -9223372036854775809 is smaller than Long.MIN_VALUE, so None.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
6
0
-129
32768
9223372036854775807
-32768
999999999999999999999999

<strong>Output:</strong>
0 -> byte
-129 -> short
32768 -> int
9223372036854775807 -> long
-32768 -> short
999999999999999999999999 -> None

<b>Explanation:</b> 0 fits in byte. -129 needs short (byte min is -128). 32768 needs int (short max is 32767). 9223372036854775807 is Long.MAX_VALUE, so long. -32768 is Short.MIN_VALUE, so short. The last number exceeds 64-bit range, so None.</pre>

---

## 113. Mini Ops with Primitive Types

**Topic:** Java Fundamentals | **Concept:** Primitive Data Types | **Complexity:** 30

<p><b>Task:</b> Read an integer n, a double x, and a character c. Print n squared, the integer part of x (truncate toward zero), and the next Unicode character after c.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read input in the order: int n, double x, char c (space-separated).</li><li>Compute nSquared = n * n using int arithmetic.</li><li>Compute whole = (int) x to truncate the fractional part toward zero.</li><li>Compute nextChar = (char)(c + 1).</li><li>Output exactly three lines with labels: nSquared, whole, nextChar.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> One line with three space-separated values: an int n, a double x, and a single character c.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Three lines:
nSquared: <int>
whole: <int>
nextChar: <char></pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
7 12.9 A

<strong>Output:</strong>
nSquared: 49
whole: 12
nextChar: B

<b>Explanation:</b> 7 squared is 49; (int)12.9 is 12; the next character after 'A' is 'B'.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
-3 -2.3 z

<strong>Output:</strong>
nSquared: 9
whole: -2
nextChar: {

<b>Explanation:</b> (-3) * (-3) = 9; casting -2.3 to int yields -2 (truncation toward zero); 'z' + 1 is '{' in Unicode.</pre>

---

## 114. Precise Division with Primitive Types

**Topic:** Java Fundamentals | **Concept:** Primitive Data Types | **Complexity:** 30

<p><b>Task:</b> Read two integers a and b, and print the result of a / b as a double, formatted to exactly two decimal places. Use primitive types and explicit casting to avoid integer division.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read two integers a and b</li><li>Compute a / b as a double using explicit casting</li><li>Print the result with exactly two decimal places</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> One line containing two integers a and b separated by a space (b != 0).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> One line with the value of a divided by b as a double rounded to two decimal places.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5 2

<strong>Output:</strong>
2.50

<b>Explanation:</b> Using casting avoids integer division: 5 / 2 = 2.5, printed as 2.50.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
-3 4

<strong>Output:</strong>
-0.75

<b>Explanation:</b> -3 / 4 = -0.75; formatting ensures exactly two decimal places.</pre>

---

## 115. Simple Profile Printer

**Topic:** Java Fundamentals | **Concept:** Identifiers, Variables & Literals | **Complexity:** 30

<p><b>Task:</b> Declare variables with valid Java identifiers to store a person's name, age, and GPA. Read the values from input and print a short profile in the exact format shown.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use descriptive and valid Java identifiers with appropriate types (String for name, int for age, double for GPA).</li><li>Read the inputs and print exactly three lines in the specified format.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Three lines:
1) A name (may include spaces)
2) An integer age
3) A decimal GPA (one digit after the decimal point)</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Exactly three lines:
Hello, <name>!
Age: <age>
GPA: <gpa></pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
Ada Lovelace
36
4.0

<strong>Output:</strong>
Hello, Ada Lovelace!
Age: 36
GPA: 4.0

<b>Explanation:</b> The variables (name=String, age=int, gpa=double) store the input literals and are printed in the required three-line format.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
Kai
12
3.7

<strong>Output:</strong>
Hello, Kai!
Age: 12
GPA: 3.7

<b>Explanation:</b> The output uses the provided literals directly and preserves the exact formatting of each value.</pre>

---

## 116. Identifier Check and Simple Assignment

**Topic:** Java Fundamentals | **Concept:** Identifiers, Variables & Literals | **Complexity:** 30

<p><b>Task:</b> Read a candidate name for a variable and an integer literal. If the name is a valid Java identifier (and not a keyword), print an assignment using that identifier and the literal. Otherwise, print Invalid identifier.</p>

<h4><strong>Implement:</strong></h4><ul><li>Validate the identifier: it must not start with a digit, may contain letters, digits, '_' or '$', and must not be a Java keyword.</li><li>If valid, output: <identifier> = <integer_literal>; otherwise output: Invalid identifier.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines —
1) A single token (no spaces): the candidate identifier.
2) An integer literal (e.g., 0, -15, 42).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> If the identifier is valid, print: <identifier> = <integer_literal>. If not valid, print: Invalid identifier.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
myVar
7

<strong>Output:</strong>
myVar = 7

<b>Explanation:</b> myVar starts with a letter, uses only allowed characters, and is not a keyword, so the assignment myVar = 7 is printed.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
class
5

<strong>Output:</strong>
Invalid identifier

<b>Explanation:</b> class is a reserved Java keyword, so it cannot be used as an identifier.</pre>

---

## 117. Rotate Array by K (Both Directions)

**Topic:** Java Fundamentals | **Concept:** Arrays | **Complexity:** 50

<p><b>Task:</b> Given an integer array and an integer k, rotate the array to the right by k steps. If k is negative, rotate to the left by |k| steps. Return/print the rotated array.</p>

<h4><strong>Implement:</strong></h4><ul><li>Implement a method: public static void rotate(int[] arr, int k)</li><li>Handle k values larger than the array length and negative k (use modulo).</li><li>Time complexity must be O(n) and extra space O(1) (no extra arrays).</li><li>Preserve the order relative to the rotation; do not sort.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> First line contains two integers n and k. Second line contains n space-separated integers representing the array.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print the rotated array as n space-separated integers on one line.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
7 3
1 2 3 4 5 6 7

<strong>Output:</strong>
5 6 7 1 2 3 4

<b>Explanation:</b> Rotating right by 3 moves the last three elements (5, 6, 7) to the front while preserving their order.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
5 -2
10 20 30 40 50

<strong>Output:</strong>
30 40 50 10 20

<b>Explanation:</b> k = -2 means rotate left by 2, so the first two elements (10, 20) move to the end.</pre>

---

## 118. Smallest Covering Subarray

**Topic:** Java Fundamentals | **Concept:** Arrays | **Complexity:** 50

<p><b>Task:</b> Given an integer array, find the shortest contiguous subarray that contains all distinct values present in the entire array. If multiple such subarrays have the same minimal length, choose the one with the smallest starting index; if still tied, choose the one with the smallest ending index. Output 1-based indices.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use an efficient sliding window with frequency counting to track how many distinct values are covered.</li><li>Return the 1-based start and end indices of the chosen subarray according to the tie-breaking rules.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer n (n >= 1). The second line contains n space-separated integers representing the array.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Print two integers l r — the 1-based start and end indices of the shortest covering subarray.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
7
1 2 2 3 1 2 1

<strong>Output:</strong>
3 5

<b>Explanation:</b> The set of distinct values is {1, 2, 3}. The subarray from positions 3 to 5 is [2, 3, 1], which contains all distinct values with minimal length 3. Another window [3, 1, 2] at positions 4 to 6 also works, but 3 5 is chosen due to the earlier start.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
5
4 4 4 4 4

<strong>Output:</strong>
1 1

<b>Explanation:</b> All elements are the same, so the set of distinct values is {4}. The shortest covering subarray is any single element; choose the earliest, which is positions 1 to 1.</pre>

---

## 119. Reverse the Lineup

**Topic:** Java Fundamentals | **Concept:** Arrays | **Complexity:** 30

<p><b>Task:</b> Given an array of integers, print the elements in reverse order.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read an integer N followed by N space-separated integers into an array.</li><li>Output the integers in reverse order, separated by a single space, with no trailing space.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer N. The second line contains N space-separated integers.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single line with the N integers in reverse order, separated by a single space.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5
10 20 30 40 50

<strong>Output:</strong>
50 40 30 20 10

<b>Explanation:</b> Reversing [10, 20, 30, 40, 50] gives [50, 40, 30, 20, 10].</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
1
99

<strong>Output:</strong>
99

<b>Explanation:</b> A single-element array remains the same when reversed.</pre>

---

## 120. Count Numbers Above Average

**Topic:** Java Fundamentals | **Concept:** Arrays | **Complexity:** 30

<p><b>Task:</b> Given an array of integers, compute its average and print how many elements are strictly greater than that average.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read the array and compute the average as a floating-point value.</li><li>Count elements greater than the average and print the count.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> The first line contains an integer n (1 ≤ n ≤ 100). The second line contains n space-separated integers.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single integer — the number of elements strictly greater than the average.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
5
1 2 3 4 5

<strong>Output:</strong>
2

<b>Explanation:</b> The average is 3.0. Values greater than 3.0 are 4 and 5, so the answer is 2.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
6
10 20 20 20 20 30

<strong>Output:</strong>
1

<b>Explanation:</b> The average is (10+20+20+20+20+30)/6 = 120/6 = 20. Only 30 is greater than 20, so the answer is 1.</pre>

---

## 121. Savings Goal Simulator (While Loop)

**Topic:** Java Fundamentals | **Concept:** While Loop | **Complexity:** 50

<p><b>Task:</b> Starting from a balance of 0, simulate monthly savings until you reach or exceed a target amount. Each month, deposit a fixed amount, then apply a monthly interest rate to the new balance. Output the number of months needed and the final balance.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use a while loop to simulate month-by-month growth: deposit first, then apply interest.</li><li>Print the number of months on the first line, and the final balance on the second line with exactly two decimal places.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Three lines:
1) Target amount G (> 0)
2) Monthly deposit D (> 0)
3) Monthly interest rate R in percent (>= 0). Values may be integers or decimals.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Two lines:
1) An integer: the number of months required to reach or exceed G
2) A decimal: the final balance formatted to exactly two decimal places.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
100
30
10

<strong>Output:</strong>
3
109.23

<b>Explanation:</b> Month 1: 0+30=30, +10%=>33.00; Month 2: 33+30=63, +10%=>69.30; Month 3: 69.30+30=99.30, +10%=>109.23. Goal reached in 3 months; final balance 109.23.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
250
80
5

<strong>Output:</strong>
3
264.81

<b>Explanation:</b> Month 1: 0+80=80, +5%=>84.00; Month 2: 84+80=164, +5%=>172.20; Month 3: 172.20+80=252.20, +5%=>264.81. Goal reached in 3 months; final balance 264.81.</pre>

---

## 122. Collatz Steps and Peak (While Loop)

**Topic:** Java Fundamentals | **Concept:** While Loop | **Complexity:** 50

<p><b>Task:</b> Given a positive integer n, repeatedly apply the Collatz operation using a while loop until n becomes 1. Count how many operations are performed and track the maximum value reached (including the starting n). Output the step count and the peak value.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use a while loop to continue until n == 1 (no for-loops or recursion).</li><li>If n is even, set n = n / 2; otherwise, set n = 3 * n + 1.</li><li>Increment a step counter for each operation and track the maximum value seen (including the initial n).</li><li>Use 64-bit integers (long in Java) to avoid overflow.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single line containing one positive integer n (1 <= n <= 10^9).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> Two integers separated by a space: the number of steps to reach 1, and the maximum value encountered.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
12

<strong>Output:</strong>
9 16

<b>Explanation:</b> Sequence: 12,6,3,10,5,16,8,4,2,1. There are 9 operations and the peak value is 16.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
7

<strong>Output:</strong>
16 52

<b>Explanation:</b> Starting at 7, it takes 16 operations to reach 1, and the largest value seen is 52.</pre>

---

## 123. Count Digits with a While Loop

**Topic:** Java Fundamentals | **Concept:** While Loop | **Complexity:** 30

<p><b>Task:</b> Given a non-negative integer N, use a while loop to count and print how many digits it has. Remember: 0 has exactly 1 digit.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read an integer N from standard input.</li><li>Use a while loop (not a for loop) to compute the number of digits and print the count.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single non-negative integer N on one line (0 <= N <= 2147483647).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single integer - the number of digits in N.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
0

<strong>Output:</strong>
1

<b>Explanation:</b> 0 is a single-digit number, so the digit count is 1.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
90876

<strong>Output:</strong>
5

<b>Explanation:</b> 90876 has five digits (9, 0, 8, 7, 6), so the output is 5.</pre>

---

## 124. Countdown to Liftoff

**Topic:** Java Fundamentals | **Concept:** While Loop | **Complexity:** 30

<p><b>Task:</b> Given a positive integer N, print a countdown from N to 1 and then print "Liftoff!". You must use a while loop.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read a single positive integer N from standard input.</li><li>Use a while loop (not a for loop) to print N, N-1, ..., 1 each on its own line.</li><li>After the countdown, print Liftoff! on a new line with no extra spaces.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single line containing one positive integer N (1 ≤ N ≤ 100).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> N lines for the countdown (from N down to 1), followed by a final line: Liftoff!</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3

<strong>Output:</strong>
3
2
1
Liftoff!

<b>Explanation:</b> Starting at 3, the while loop prints 3, 2, and 1 on separate lines, then prints Liftoff!.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
1

<strong>Output:</strong>
1
Liftoff!

<b>Explanation:</b> With N = 1, the loop prints only 1, then prints Liftoff!.</pre>

---

## 125. Grading Mode Switch

**Topic:** Java Fundamentals | **Concept:** Conditional & Switch Statements | **Complexity:** 50

<p><b>Task:</b> Given a grading mode and a student's score, output the letter grade. Use a switch on the mode to decide rules, then use conditionals for ranges. Modes: STRICT (A≥90, B=80–89, C=70–79, D=60–69, F otherwise), LENIENT (A≥85, B=75–84, C=65–74, D=50–64, F otherwise), BONUS5 (add 5 to score, cap at 100, then apply STRICT).</p>

<h4><strong>Implement:</strong></h4><ul><li>Read mode (STRICT, LENIENT, or BONUS5) and an integer score.</li><li>Use a switch on mode to select rules; use conditionals to map score to A/B/C/D/F.</li><li>For BONUS5, add 5 to the score and cap at 100 before grading.</li><li>Handle errors: if mode is invalid, print "Invalid mode"; else if score is not in [0, 100], print "Invalid score".</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Two lines:
- Line 1: A string mode (STRICT, LENIENT, or BONUS5)
- Line 2: An integer score in the range [0, 100]</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> One line with the letter grade (A, B, C, D, or F). If the mode is not recognized, print "Invalid mode". If the score is outside [0, 100], print "Invalid score".</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
STRICT
82

<strong>Output:</strong>
B

<b>Explanation:</b> STRICT thresholds apply; 82 falls in 80–89, so the grade is B.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
BONUS5
97

<strong>Output:</strong>
A

<b>Explanation:</b> BONUS5 adds 5 to 97 (capped at 100), then STRICT thresholds are used. 100 maps to A.</pre>

---

## 126. Movie Ticket Pricing: Day and Age Discounts

**Topic:** Java Fundamentals | **Concept:** Conditional & Switch Statements | **Complexity:** 50

<p><b>Task:</b> Calculate the final movie ticket price using day-of-week, age, and show type. Base price by day: MON–THU = 12.00, FRI = 14.00, SAT/SUN = 16.00. Apply discounts sequentially: Child (age <= 12) -40%, Teen (13–17) -15%, Senior (age >= 60) -30%. If show type is MATINEE, apply an extra -20%. If day is WED, apply an extra -10% at the end. Print the final price rounded to two decimals.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use a switch statement on the day string to set the base price and detect Wednesday for the extra discount.</li><li>Use conditional statements (if/else) to apply the appropriate age and matinee discounts in order, then the Wednesday discount.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> Three lines: 1) Integer age. 2) Day of week as one of MON, TUE, WED, THU, FRI, SAT, SUN. 3) Show type as MATINEE or EVENING.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> One line with the final ticket price as a decimal rounded to two digits (e.g., 12.50).</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
10
WED
MATINEE

<strong>Output:</strong>
5.18

<b>Explanation:</b> WED base = 12.00. Child -40% -> 7.20. Matinee -20% -> 5.76. WED extra -10% -> 5.184, rounded to 5.18.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
65
SAT
EVENING

<strong>Output:</strong>
11.20

<b>Explanation:</b> SAT base = 16.00. Senior -30% -> 11.20. No matinee and no Wednesday discount.</pre>

---

## 127. Traffic Light Action with Switch

**Topic:** Java Fundamentals | **Concept:** Conditional & Switch Statements | **Complexity:** 30

<p><b>Task:</b> Write a Java program that reads the name of a traffic light color and prints the driving action. Normalize the input and handle unknown or empty values using a combination of conditional and switch statements.</p>

<h4><strong>Implement:</strong></h4><ul><li>Read one line of text representing the traffic light color.</li><li>Trim the input; if it becomes empty, print Invalid.</li><li>Use a switch on the lowercase color to print: red -> Stop, yellow -> Slow down, green -> Go; for any other value, print Invalid.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> A single line string with a color name (e.g., red, yellow, green). The input may include leading/trailing spaces and any letter case.</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> A single line with the action: Stop, Slow down, Go, or Invalid.</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
Green

<strong>Output:</strong>
Go

<b>Explanation:</b> "Green" becomes "green" after normalization and matches the switch case for green, so the program prints Go.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
blue

<strong>Output:</strong>
Invalid

<b>Explanation:</b> After trimming and lowering case, the input is "blue", which does not match red, yellow, or green, so the program prints Invalid.</pre>

---

## 128. Season and Day Type

**Topic:** Java Fundamentals | **Concept:** Conditional & Switch Statements | **Complexity:** 30

<p><b>Task:</b> Given a month number (1-12) and a day-of-week number (1-7), print the season for the month and whether the day is a Weekend or Weekday, in the format 'Season - DayType'. Use a switch for the season and an if/else for the day type.</p>

<h4><strong>Implement:</strong></h4><ul><li>Use a switch statement to map months to seasons: Winter (12,1,2), Spring (3,4,5), Summer (6,7,8), Autumn (9,10,11).</li><li>Use an if/else to print 'Weekend' when the day is 6 or 7; otherwise print 'Weekday'.</li></ul>

<h4><strong>Input Format:</strong></h4><pre><b>Input:</b> One line with two space-separated integers: month day (e.g., 3 7).</pre>

<h4><strong>Output Format:</strong></h4><pre><b>Output:</b> One line: Season - DayType (e.g., Spring - Weekend).</pre>

<h4><strong>Example 1:</strong></h4><pre><strong>Input:</strong>
3 7

<strong>Output:</strong>
Spring - Weekend

<b>Explanation:</b> Month 3 maps to Spring via switch; day 7 is a Weekend, so output is 'Spring - Weekend'.</pre>

<h4><strong>Example 2:</strong></h4><pre><strong>Input:</strong>
11 2

<strong>Output:</strong>
Autumn - Weekday

<b>Explanation:</b> Month 11 maps to Autumn via switch; day 2 is a Weekday, so output is 'Autumn - Weekday'.</pre>

---

