# Python Coding Question Bank

*Total Questions: 273*
*Generated on: 31/5/2026*

---

### 1. Book Summary Formatter

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Define a Book class with attributes title, author, and pages. Read an integer N, then for each of the N books read its title, author, and number of pages. Create Book instances and print a summary for each in the format: "title, author, pages"

Input Format:The first line contains an integer N, the number of books. The following 3×N lines provide, for each book in order: a title (string), an author (string), and pages (integer).

Output Format:Print N lines, each with the summary of a book: "title, author, pages"

Example 1:Input:
2
The Hobbit
J.R.R. Tolkien
310
1984
George Orwell
328
Output:
The Hobbit by J.R.R. Tolkien, 310 pages
1984 by George Orwell, 328 pages
Explanation:
Created two Book objects and printed their formatted summaries.

Example 2:Input:
1
Clean Code
Robert C. Martin
464
Output:
Clean Code by Robert C. Martin, 464 pages
Explanation:
Single book input produces one formatted summary.

Constraint:1 ≤ N ≤ 1001 ≤ pages ≤ 10000Length of title and author ≤ 100 characters

---

### 2. Water Tank Simulator

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task:Design a WaterTank class with a fixed capacity. Each object maintains its water level, which must stay within 0 and its capacity. Provide methods to add and remove water that clamp the level within these bounds. Then read M tank capacities and N operations, apply each operation to the specified tank, and output the final water levels for all tanks in order.

Input Format:The first line contains two integers M and N: the number of tanks and the number of operations. The second line contains M integers: the capacities of tanks 1 through M. Each of the next N lines contains an operation in the format: tank_id operation value, where operation is either 'add' or 'remove', and value is a positive integer.

Output Format:Output a single line with M integers separated by spaces: the final water level of each tank from 1 to M.

Example 1:Input:
3 5
10 5 20
1 add 7
2 add 10
3 remove 5
1 add 10
2 remove 3
Output:
10 2 0
Explanation:
Tank 1: 0 + 7 = 7, then 7 + 10 = 17 clamped to 10; Tank 2: 0 + 10 = 10 clamped to 5, then 5 - 3 = 2; Tank 3: 0 - 5 = -5 clamped to 0.

Example 2:Input:
2 4
8 15
1 remove 3
1 add 12
2 add 7
2 remove 20
Output:
8 0
Explanation:
Tank 1: 0 - 3 = -3 clamped to 0, then 0 + 12 = 12 clamped to 8; Tank 2: 0 + 7 = 7, then 7 - 20 = -13 clamped to 0.

Constraint:1 1 1 1 1

---

### 3. Book Manager

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Design a Book class that stores a title and page count. The class should provide methods to update the page count and to return a description string in the format ": &lt;title&gt;: &lt;page&gt; pages". Then write a program that processes a sequence of commands to create, update, and describe books by name.

Input Format:The first line contains an integer n, the number of commands. Each of the next n lines contains one command in one of the following formats:
• create name title pages
• update name pages
• describe name
Here, name and title are strings without spaces, and pages is an integer

Output Format:For each describe command, print the book's description on its own line.

Example 1:Input:
5
create b1 Harry_Potter 500
create b2 LOTR 1178
update b1 550
describe b1
describe b2
Output:
Harry_Potter: 550 pages
LOTR: 1178 pages
Explanation:
Creates two books, updates pages for b1, then outputs descriptions for both.

Example 2:Input:
4
create a Science 300
describe a
update a 350
describe a
Output:
Science: 300 pages
Science: 350 pages
Explanation:
Outputs initial description of book 'a', then after updating its pages.

Constraint:1 ≤ n ≤ 10001 ≤ length(name) ≤ 201 ≤ length(title) ≤ 501 ≤ pages ≤ 10^4Each create command uses a unique

---

### 4. Workflow Simulation with Method Overriding

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task:Implement a base class Workflow that defines a method run() executing initialize(), process(), and finalize() in that order. The base class provides concrete implementations for initialize() and finalize(), and declares process() to be overridden. Create two subclasses, EmailWorkflow and DataWorkflow, that override process() to print "Processing email workflow" and "Processing data workflow" respectively. Given a list of workflow types, instantiate each as a Workflow reference, invoke run(), and output all printed lines.

Input Format:The first line contains an integer n, the number of workflows to execute. Each of the next n lines contains a string, either "EmailWorkflow" or "DataWorkflow".

Output Format:For each workflow, output the three lines produced by run(), in order. Separate outputs for consecutive workflows with a blank line.

Example 1:Input:
2
EmailWorkflow
DataWorkflow
Output:
Initializing workflow
Processing email workflow
Finalizing workflow

Initializing workflow
Processing data workflow
Finalizing workflow
Explanation:
The first run() call on EmailWorkflow prints its custom process step; the second on DataWorkflow prints the data processing step. Outputs are separated by a blank line.

Example 2:Input:
1
DataWorkflow
Output:
Initializing workflow
Processing data workflow
Finalizing workflow
Explanation:
Only DataWorkflow is executed, displaying its custom process step.

Constraint:1 Workflow type is either "EmailWorkflow" or "DataWorkflow".

---

### 5. Cooperative Method Overriding in Diamond Inheritance

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** 1

**Description:**

Task:Implement the following Python class hierarchy to demonstrate cooperative method overriding with super():

• Class A: define method process(self, trace) that appends "A" to the list trace.
• Class B(A): override process to call super().process(trace), then append "B".
• Class C(A): override process to call super().process(trace), then append "C".
• Class D1(B, C): override process to call super().process(trace), then append "D1".
• Class D2(C, B): override process to call super().process(trace), then append "D2".

Your program should read a single line of input—either "D1" or "D2"—instantiate that class, call its process method with an empty list, and print the final trace as a comma-separated string.

Input Format:A single line containing either "D1" or "D2".

Output Format:A comma-separated sequence of class names in the order their process methods were invoked.

Example 1:Input:
D1
Output:
A,C,B,D1
Explanation:
For D1(B, C), the MRO is D1 → B → C → A. Cooperative super() calls yield invocation order A, then C, then B, then D1.

Example 2:Input:
D2
Output:
A,B,C,D2
Explanation:
For D2(C, B), the MRO is D2 → C → B → A. Cooperative super() calls yield invocation order A, then B, then C, then D2.

Constraint:Input is either "D1" or "D2".

---

### 6. Device Status Formatter

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Implement a base class DeviceStatus with a method getStatusMessage() that returns a formatted string "deviceName: status". Create a derived class DetailedDeviceStatus that extends DeviceStatus, adds an integer uptimeDays, and overrides getStatusMessage() to return "deviceName: status (Uptime: X days)". In the main program, read the device name, status, and uptime days from input, instantiate a DetailedDeviceStatus object via a DeviceStatus reference, invoke getStatusMessage(), and print the result.

Input Format:A single line with three values: deviceName status uptimeDays separated by spaces

Output Format:Print the string returned by getStatusMessage().

Example 1:Input:
Server Active 123
Output:
Server: Active (Uptime: 123 days)
Explanation:
Derived class method overridden by adding uptime.

Example 2:Input:
Printer Idle 0
Output:
Printer: Idle (Uptime: 0 days)
Explanation:
Uptime of zero days is formatted correctly.

Constraint:deviceName contains no spaces and its length is between 1 and 50.status contains no spaces and its length is between 1 and 20.uptimeDays is an integer between 0 and 10000.

---

### 7. Method Overriding and Polymorphism

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Define a class Base with a method getMessage() that returns the string This is the Base class. Create a subclass Derived that overrides getMessage() to return the string This is the Derived class. Read a single line containing either Base or Derived, instantiate the corresponding class via a Base reference, invoke getMessage(), and print the returned string.

Input Format:A single line containing either Base or Derived.

Output Format:Print the string returned by getMessage().

Example 1:Input:
Base
Output:
This is the Base class.
Explanation:
A Base object is created, so getMessage() returns the base class message.

Example 2:Input:
Derived
Output:
This is the Derived class.
Explanation:
A Derived object is created, so getMessage() returns the overridden message.

Constraint:Input is either Base or Derived.

---

### 8. Number Formatter with Polymorphism

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task:Implement a base class NumberFormatter with a method format(double number). Create three subclasses—DecimalFormatter, IntegerFormatter, and ScientificFormatter—that override this method to format the number as follows:
• DecimalFormatter: two decimal places (e.g., 3.1415 → "3.14")
• IntegerFormatter: no decimal places, truncated toward zero (e.g., 3.99 → "3", -2.5 → "-2")
• ScientificFormatter: scientific notation with three decimal places in mantissa and uppercase 'E' (e.g., 0.00123 → "1.230E-03").

In the main program, read an integer N, then N lines each containing a formatter type ("decimal", "integer", or "scientific") and a floating-point number. For each line, instantiate the corresponding subclass, invoke its format method polymorphically, and print the result on its own line.

Input Format:The first line contains an integer N (1 ≤ N ≤ 100). Each of the next N lines contains a formatter type (string) and a floating-point number separated by a space.

Output Format:Print N lines, each the result of calling format on the instantiated formatter.

Example 1:Input:
3
decimal 123.456
integer 78.90
scientific 0.00123
Output:
123.46
78
1.230E-03
Explanation:
DecimalFormatter rounds to two decimals, IntegerFormatter truncates to 78, ScientificFormatter uses three decimals in mantissa.

Example 2:Input:
4
integer -45.67
decimal 0
scientific 1000000
decimal 3.1
Output:
-45
0.00
1.000E+06
3.10
Explanation:
IntegerFormatter truncates toward zero; DecimalFormatter always shows two decimal places; ScientificFormatter shows three decimals and uppercase E.

Constraint:1 ≤ N ≤ 100Formatter type is one of "decimal", "integer", "scientific"Numbers are valid doubles in the range [−1e9, 1e9]

---

### 9. Dynamic Message Formatter with Method Overriding

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Define a base class MessageFormatter with a method format_message(name) that returns "Hello, {name}!". Define a subclass ExcitedMessageFormatter that overrides format_message(name) to return the uppercase greeting followed by three exclamation marks ("HELLO, {NAME}!!!"). Write a program that reads an integer n, then n lines each containing a type indicator ("normal" or "excited") and a name. For each line, instantiate the appropriate formatter through a base-class reference and print the result of calling format_message with the given name.

Input Format:The first line contains an integer n, the number of queries. Each of the next n lines contains a string type and a string name separated by a space.

Output Format:Output n lines, each the formatted message returned by calling format_message on the chosen formatter.

Example 1:Input:
3
normal Alice
excited Bob
normal Charlie
Output:
Hello, Alice!
HELLO, BOB!!!
Hello, Charlie!
Explanation:
Alice and Charlie use the base formatter; Bob uses the overridden method from ExcitedMessageFormatter.

Example 2:Input:
2
excited Anna
normal Tom
Output:
HELLO, ANNA!!!
Hello, Tom!
Explanation:
Anna triggers the overridden formatter; Tom uses the base formatter.

Constraint:1 Name contains only alphabetic characters, 1 type is either "normal" or "excited"

---

### 10. Diamond Inheritance with Cooperative super()

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** 1

**Description:**

Task:Implement a Python class hierarchy with a diamond-shaped multiple-inheritance structure using mixins. Define Base, MixinA, MixinB, CombinedAB, and CombinedBA so that __init__ and perform() methods compose correctly via super() under Python's MRO. The program reads an order string ('AB' or 'BA'), instantiates the corresponding final subclass, and prints its initialization log and perform result.

Implement:Define a Base class with __init__(self) creating self.log = [] and appending 'Base init', and a perform(self) method returning ['Base']Define MixinA and MixinB classes inheriting from Base, each overriding __init__ to call super().__init__() then append '{ClassName} init', and overriding perform() to call super().perform() then append '{ClassName}'Define CombinedAB inheriting (MixinA, MixinB) and CombinedBA inheriting (MixinB, MixinA); each overrides __init__ and perform() in the same cooperative mannerIn the main block, read the input order string, instantiate CombinedAB() if order=='AB' or CombinedBA() if order=='BA'Print self.log joined with '->' on the first line and the returned list from perform() joined with '->' on the second line

Input Format:A single line containing either 'AB' or 'BA'.

Output Format:Two lines. The first line is the initialization order as a '->'-separated sequence. The second line is the perform() result as a '->'-separated sequence.

Example 1:Input:
AB
Output:
Base init->MixinB init->MixinA init->CombinedAB init
Base->MixinB->MixinA->CombinedAB
Explanation:
CombinedAB inherits from MixinA then MixinB. The cooperative __init__ chain is CombinedAB→MixinA→MixinB→Base, so logging after super() yields Base init, MixinB init, MixinA init, CombinedAB init. perform() composes in the same order.

Example 2:Input:
BA
Output:
Base init->MixinA init->MixinB init->CombinedBA init
Base->MixinA->MixinB->CombinedBA
Explanation:
CombinedBA inherits from MixinB then MixinA. The __init__ chain is CombinedBA→MixinB→MixinA→Base, so the log is Base init, MixinA init, MixinB init, CombinedBA init. perform() composes similarly.

Constraint:The input string is exactly 'AB' or 'BA' (uppercase, no spaces)

---

### 11. Digital Content Publish Readiness Score

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task:Design and implement an inheritance-based class hierarchy for digital content. Create an abstract base class Content with shared fields and validation rules, and concrete subclasses Article, Video, and Podcast with type-specific fields and behavior. Each subclass must override a method to compute a “publish readiness” score (rounded down to the nearest integer) based on shared validation (id>0, non-empty title and author) and type-specific metrics. After reading N content items, compute and output each item’s id and readiness score, sorted by descending score (tie-breaker: ascending id).

Implement:Define an abstract base class Content with fields id (int), title (string), author (string), a validate() method enforcing id>0 and non-empty title and author, and an abstract computePublishReadinessScore() method.Implement subclass Article with additional field wordCount (int) and override computePublishReadinessScore() using the scoring rules defined above.Implement subclass Video with additional field duration (int) and override computePublishReadinessScore() using the scoring rules defined above.Implement subclass Podcast with additional fields duration (int) and guestsCount (int) and override computePublishReadinessScore() using the scoring rules defined above.In the main program, read input, instantiate the appropriate subclass for each item, compute scores, sort items by descending score (tie-breaker: ascending id), and print each as 'id score'.

Input Format:First line: integer N (number of content items). Next N lines: each line begins with Type (Article, Video, or Podcast), then id title author, then type-specific integers: Article: wordCount; Video: duration; Podcast: duration guestsCount. All fields are space-separated; title and author contain no spaces.

Output Format:Print N lines, each with 'id score' for a content item. Scores must be rounded down to the nearest integer. Sort lines by descending score; if scores tie, by ascending id.

Example 1:Input:
3
Article 1 Intro_to_OOP Alice 1200
Video 2 OOP_Tutorial Bob 300
Podcast 3 Tech_Podcast Charlie 1800 5
Output:
1 100
3 100
2 85
Explanation:
Article 1: validation=70 + min(1200,1000)/1000*30=70+30=100; Podcast 3: validation=70 + (1800/1800*20 + 5/5*10)=70+30=100; Video 2: validation=70 + (300/600*30)=70+15=85. Sorted by score desc, ties by id asc.

Example 2:Input:
4
Article 10 Short_Read John 200
Video 5 Short_Video Mary 400
Podcast 8 New_Podcast Eve 900 2
Article 2 Perfect_Article Sam 1000
Output:
2 100
5 90
8 84
10 76
Explanation:
Article 10: 70 + (200/1000*30)=76; Video 5: 70 + (400/600*30)=90; Podcast 8: 70 + (900/1800*20 + 2/5*10)=84; Article 2: 70 + (1000/1000*30)=100. Sorted accordingly.

Constraint:1 ≤ N ≤ 1000id > 0 and uniquetitle and author are non-empty strings without spaceswordCount, duration, guestsCount ≥ 0

---

### 12. Polymorphic Ticket Pricing with Inheritance

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task:Design a class hierarchy for event tickets. Create a base class Ticket that validates a non-negative base price and declares a method to compute ticket price. Implement three subclasses: StandardTicket (no extra charges), VIPTicket (adds a service fee), and StudentTicket (applies a percentage discount). Then write a function calculate_total that takes a list of Ticket instances and returns the total price of all tickets using polymorphism (no type-based conditionals).

Implement:Define a base class Ticket with a constructor(base_price) that enforces base_price ≥ 0 and an abstract method get_price().Implement StandardTicket inheriting Ticket; get_price() returns the base price.Implement VIPTicket inheriting Ticket with an additional service_fee; get_price() returns base price + service_fee.Implement StudentTicket inheriting Ticket with an additional discount_rate (0–100); get_price() returns base price × (1 – discount_rate/100).Implement calculate_total(tickets) that iterates over the list, calls get_price() on each Ticket, sums the results, and returns the total rounded to two decimal places.

Input Format:First line: integer n, the number of tickets. Next n lines: each line contains three values separated by spaces:   .
- type: "Standard", "VIP", or "Student".
- base_price: a non-negative float.
- extra_param: a non-negative float. For VIPTicket it is the service fee; for StudentTicket it is the discount percentage (0 to 100); for StandardTicket it will always be 0.

Output Format:A single float: the total price of all tickets rounded to two decimal places.

Example 1:Input:
3
Standard 100 0
VIP 150 20
Student 80 10
Output:
342.00
Explanation:
Standard:100 + VIP:150+20=170 + Student:80×(1–0.10)=72 → total=342.00

Example 2:Input:
2
Student 50 100
Student 200 0
Output:
200.00
Explanation:
First student ticket is free (100% discount), second is full price 200 → total=200.00

Constraint:1 ≤ n ≤ 10000 ≤ base_price ≤ 1e60 ≤ service_fee ≤ 1e50 ≤ discount percentage ≤ 100

---

### 13. Notification System with Inheritance

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Implement a base class Notification with fields recipient and message, and two subclasses EmailNotification and SMSNotification that override send() to format messages differently. Your program should read input describing multiple notifications, instantiate the appropriate subclass for each, and print the result of calling send().

Input Format:The first line contains an integer N, the number of notifications. Each of the next N lines contains three space-separated strings: type recipient message, where type is either "Email" or "SMS", recipient is the address or number, and message is a single word without spaces.

Output Format:For each notification, output the string returned by its send() method on a separate line.

Example 1:Input:
3
Email alice@example.com Hello
SMS 9876543210 Hi
Email bob@domain.com Update
Output:
Sending Email to alice@example.com: Hello
Sending SMS to 9876543210: Hi
Sending Email to bob@domain.com: Update
Explanation:
Three notifications are processed: two Email notifications and one SMS notification, each formatted accordingly.

Example 2:Input:
2
SMS 5551234 Meeting
Email team@company.com ProjectDeadline
Output:
Sending SMS to 5551234: Meeting
Sending Email to team@company.com: ProjectDeadline
Explanation:
Demonstrates both types with SMS first and Email second.

Constraint:1 type is either "Email" or "SMS"recipient contains no spacesmessage contains no spaces

---

### 14. Cooperative Multiple Inheritance with Mixins and MRO Logging

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** 1

**Description:**

Task:Implement a Python class hierarchy using multiple inheritance and mixins with cooperative initialization and method overriding. Given class names, instantiate each and invoke its action() method, printing the sequence of initialization and action log entries according to Python’s MRO.

Implement:Define class Base with an __init__ that calls super().__init__() and initializes self.log to ['Base init'], and an action(self) method that appends 'Base action' to self.log and returns self.log.Define class MixinA inheriting from Base; its __init__ must call super().__init__() then append 'MixinA init' to self.log, and its action() must append 'MixinA action' before calling and returning super().action().Define class MixinB inheriting from Base; its __init__ must call super().__init__() then append 'MixinB init' to self.log, and its action() must append 'MixinB action' before calling and returning super().action().Define class Combined inheriting from MixinA and MixinB; its __init__ must call super().__init__() then append 'Combined init' to self.log, and its action() must append 'Combined action' before calling and returning super().action().In main, read integer N, then for each of the next N lines read a class name, instantiate that class, call its action() method, and print the comma-separated log entries on a new line.

Input Format:The first line contains an integer N (number of class names). Each of the next N lines contains one class name: 'Base', 'MixinA', 'MixinB', or 'Combined'.

Output Format:For each class name, output a line with the comma-separated entries of the log list returned by the action() method.

Example 1:Input:
2
Combined
MixinA
Output:
Base init,MixinB init,MixinA init,Combined init,Combined action,MixinA action,MixinB action,Base action
Base init,MixinA init,MixinA action,Base action
Explanation:
For Combined: __init__ logs Base init → MixinB init → MixinA init → Combined init; action() appends Combined action → MixinA action → MixinB action → Base action. For MixinA: __init__ logs Base init → MixinA init; action() appends MixinA action → Base action.

Example 2:Input:
3
Base
MixinB
Combined
Output:
Base init,Base action
Base init,MixinB init,MixinB action,Base action
Base init,MixinB init,MixinA init,Combined init,Combined action,MixinA action,MixinB action,Base action
Explanation:
Base: __init__ logs Base init; action() appends Base action. MixinB: __init__ logs Base init → MixinB init; action() appends MixinB action → Base action. Combined as before: init logs Base→MixinB→MixinA→Combined; action() logs Combined→MixinA→MixinB→Base.

Constraint:1 Each class name is one of 'Base', 'MixinA', 'MixinB', or 'Combined'.Implementations must use Python 3 and cooperative calls to super() for all __init__ and action methods.

---

### 15. Polymorphic Person Descriptions

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Define a base class Person with a name attribute and a method get_info that returns a formatted description. Create two subclasses: Student (adds an integer grade) and Teacher (adds a string subject). Each subclass must override get_info to return:
- Student: "Student Name: , Grade: "
- Teacher: "Teacher Name: , Subject: "

Read an integer N and then N lines, each describing an object. Instantiate the appropriate subclass objects, store them in a list of Person references, and for each object call get_info and print its result.

Input Format:First line: integer N. Next N lines: each line starts with a type ("Student" or "Teacher"), followed by the name (no spaces), then either grade (integer) for Student or subject (no spaces) for Teacher.

Output Format:Print N lines. Each line is the result of calling get_info on the corresponding object, in the same order as input.

Example 1:Input:
3
Student Alice 90
Teacher Bob Math
Student Charlie 85
Output:
Student Name: Alice, Grade: 90
Teacher Name: Bob, Subject: Math
Student Name: Charlie, Grade: 85
Explanation:
Three objects (Student, Teacher, Student) are created and get_info is called on each, producing the formatted descriptions.

Example 2:Input:
2
Teacher Dana Physics
Teacher Evan Chemistry
Output:
Teacher Name: Dana, Subject: Physics
Teacher Name: Evan, Subject: Chemistry
Explanation:
Two Teacher objects with different subjects. get_info on each prints the teacher descriptions.

Constraint:1 ≤ N ≤ 100Name length ≤ 50 characters0 ≤ grade ≤ 100Subject length ≤ 50 characters

---

### 16. Account Inheritance and Monthly Update

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task:Implement a base class Account and two derived classes, SavingsAccount and CheckingAccount, that override a monthly_update method to apply interest or fees. Then write a program to read a list of mixed account descriptions, instantiate the appropriate objects (using super() in derived constructors), apply one monthly update to each, and output final balances sorted by account ID.

Implement:Define a base class Account with __init__(self, account_id: str, balance: float) and a monthly_update(self) method.Define a subclass SavingsAccount(Account) that calls super().__init__, stores an interest_rate (float), and overrides monthly_update to add interest to the balance.Define a subclass CheckingAccount(Account) that calls super().__init__, stores a monthly_fee (float), and overrides monthly_update to subtract the fee from the balance.In main, read the integer N and then N lines each containing AccountType, account_id, initial_balance, and parameter; instantiate the correct class for each line; apply monthly_update() on each account; sort all accounts by account_id; print each ID and balance formatted to two decimal places.

Input Format:The first line contains an integer N, the number of accounts. Each of the next N lines contains four space-separated values:
AccountType AccountID InitialBalance Parameter
• AccountType is either "Savings" or "Checking"
• AccountID is a string without spaces
• InitialBalance and Parameter are decimal numbers

Output Format:For each account, print a line with AccountID and final balance separated by a space. Balances must be formatted to two decimal places. Accounts must be sorted by AccountID in ascending lexicographical order.

Example 1:Input:
2
Checking C001 1000.00 10.00
Savings S001 2000.00 0.05
Output:
C001 990.00
S001 2100.00
Explanation:
CheckingAccount pays a fee: 1000.00 - 10.00 = 990.00. SavingsAccount earns interest: 2000.00 + 2000.00*0.05 = 2100.00.

Example 2:Input:
3
Savings S100 1000.00 0.02
Checking C200 500.00 5.00
Savings S050 2000.00 0.00
Output:
C200 495.00
S050 2000.00
S100 1020.00
Explanation:
After update: C200 pays 5.00 fee (500.00−5.00); S050 has 0% interest; S100 gains 2% interest (1000.00+1000.00*0.02). Sorted by ID.

Constraint:1 ≤ N ≤ 1000 ≤ InitialBalance ≤ 1e60 ≤ interest_rate ≤ 10 ≤ monthly_fee ≤ 1e5

---

### 17. Order Discount Calculator

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task:Implement a base class Order with a constructor accepting a price. Order should have:
- apply_discount(): returns the discount amount (default 0).
- calculate_total(): calls apply_discount(), ensures discount does not exceed the price, and returns price minus discount.

Derive two subclasses:
1. PercentageOrder(price, percent): override apply_discount() to add a percentage discount (percent% of price) by calling super().apply_discount().
2. FixedOrder(price, amount): override apply_discount() to add a fixed discount amount by calling super().apply_discount().

Read a list of orders, instantiate the correct subclass for each, and use polymorphism to compute and print the total price after discount for every order.

Input Format:The first line contains an integer N, the number of orders. Each of the next N lines contains: order_type price discount_value

Output Format:For each order, print the total price after discount on a new line, formatted to two decimal places.

Example 1:Input:
3
P 200 10
F 150 20
P 50 50
Output:
180.00
130.00
25.00
Explanation:
10% of 200 = 20 → 200 - 20 = 180.00; fixed 20 off 150 = 130.00; 50% of 50 = 25 → 25.00.

Example 2:Input:
5
F 100 200
P 120 25
F 30 10
P 90 100
F 60 0
Output:
0.00
90.00
20.00
0.00
60.00
Explanation:
Discount cannot exceed price: first → 0.00; 25% of 120 = 30 → 90.00; 10 off 30 = 20.00; 100% of 90 = 90 → 0.00; zero fixed discount → 60.00.

Constraint:1 1 0 order_type is either 'P' or 'F'

---

### 18. Employee and Manager Inheritance

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Implement a base class Employee with attributes id (integer) and name (string), and a method get_details() that returns a string in the format "ID: {id}, Name: {name}". Then implement a subclass Manager that inherits from Employee, adds an attribute team_size (integer), and overrides get_details() to call the parent implementation via super() and append ", Team Size: {team_size}". Read a series of records from input, instantiate the appropriate class for each, and print the result of get_details() for each object.

Input Format:The first line contains an integer t, the number of records. Each of the next t lines begins with a type: "Employee" or "Manager". If the type is "Employee", it is followed by id and name. If the type is "Manager", it is followed by id, name, and team_size.

Output Format:Print t lines. For each record, output the string returned by get_details() of the corresponding object.

Example 1:Input:
3
Employee 1 Alice
Manager 2 Bob 5
Employee 3 Charlie

Output:
ID: 1, Name: Alice
ID: 2, Name: Bob, Team Size: 5
ID: 3, Name: Charlie
Explanation:
The first and third entries use the Employee class; the second uses Manager which appends its team size.

Example 2:Input:
2
Manager 10 John 0
Employee 11 Jane

Output:
ID: 10, Name: John, Team Size: 0
ID: 11, Name: Jane
Explanation:
Manager with zero team size still appends ", Team Size: 0"; Employee prints only id and name.

Constraint:1 ≤ t ≤ 1001 ≤ id ≤ 10^6name is a single word containing only letters0 ≤ team_size ≤ 100

---

### 19. Polymorphic Animal Sounds

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Implement a base class Animal with a constructor that accepts a name and a method speak(). Create two subclasses Dog and Cat that override speak() to print “Woof! I am .” and “Meow! I am .” respectively. In the main program, read an integer n, then n lines each containing an animal type ("Dog" or "Cat") and a name. Instantiate each object as an Animal reference, call its speak() method, and print the output.

Input Format:The first line contains an integer n, the number of animals. Each of the next n lines contains an animal type ("Dog" or "Cat") and a name, separated by a space.

Output Format:For each animal, output the result of its speak() method on a separate line.

Example 1:Input:
3
Dog Fido
Cat Whiskers
Dog Rover
Output:
Woof! I am Fido.
Meow! I am Whiskers.
Woof! I am Rover.
Explanation:
Three animals are created and speak() is called on each, demonstrating overridden behavior.

Example 2:Input:
2
Cat Snowball
Cat Midnight
Output:
Meow! I am Snowball.
Meow! I am Midnight.
Explanation:
Two Cat objects override speak() with the Meow message.

Constraint:1 ≤ n ≤ 100Names consist of 1 to 20 alphabetic charactersAnimal type is either "Dog" or "Cat"

---

### 20. Animal Sound Inheritance

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Implement a base class Animal with an attribute name and a method sound() that outputs ": Some generic animal sound". Then derive two classes Dog and Cat that override sound() to first invoke the base class's method and then output ": Bark" for Dog and ": Meow" for Cat. The program reads an integer N (number of animals) followed by N lines, each containing an animal type ("Dog" or "Cat") and a name. Instantiate the corresponding objects, store them in a list, and invoke sound() on each in input order. Print each output line on a new line.

Input Format:First line: integer N, the number of animals.
Next N lines: each contains a string Type and a string Name separated by a space.

Output Format:For each animal object in the order read, invoke sound() and print each line it produces. Each line should follow the formats ": Some generic animal sound", ": Bark" (for Dog) or ": Meow" (for Cat).

Example 1:Input:
3
Dog Tom
Cat Whiskers
Dog Buddy
Output:
Tom: Some generic animal sound
Tom: Bark
Whiskers: Some generic animal sound
Whiskers: Meow
Buddy: Some generic animal sound
Buddy: Bark
Explanation:
For each animal, sound() first calls the base implementation (generic sound) then the overridden behavior (Bark or Meow).

Example 2:Input:
2
Cat Luna
Cat Felix
Output:
Luna: Some generic animal sound
Luna: Meow
Felix: Some generic animal sound
Felix: Meow
Explanation:
Both cats invoke the base sound then their own Meow output.

Constraint:1 Type is either "Dog" or "Cat"Name is a non-empty string without spaces, maximum length 20

---

### 21. Animal Sound Inheritance

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Define a base class Animal with a method makeSound(). Then implement three subclasses—Dog, Cat, and Cow—each overriding makeSound() to return "Woof!", "Meow!", and "Moo!" respectively. Read an integer n from input followed by n lines, each containing one of the strings "dog", "cat", or "cow". For each input line, instantiate the corresponding subclass and print the result of its makeSound() method on its own line.

Input Format:The first line contains an integer n, the number of animals. Each of the next n lines contains a string: "dog", "cat", or "cow".

Output Format:Print n lines. Each line should be the sound returned by makeSound() of the instantiated animal.

Example 1:Input:
3
dog
cat
cow
Output:
Woof!
Meow!
Moo!
Explanation:
Instantiate Dog, Cat, and Cow in order and call makeSound() on each.

Example 2:Input:
5
cat
cow
dog
dog
cat
Output:
Meow!
Moo!
Woof!
Woof!
Meow!
Explanation:
Outputs the overridden sound method for each specified animal in sequence.

Constraint:1 ≤ n ≤ 100Each animal type is one of "dog", "cat", "cow"

---

### 22. Encapsulated User Registry

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task:Design a class UserRegistry that encapsulates a private list of unique user names. Provide methods to add a user (ignore empty or duplicate names), remove a user (ignore if not present), and retrieve all user names sorted lexicographically. Write a program that reads a sequence of commands and uses this class to process them. Supported commands are:
- add 
- remove 
- list
For each list command, output the current users comma-separated. Invalid operations must not alter the internal state.

Input Format:The first line contains an integer n, the number of commands. Each of the next n lines contains one command in the formats described above.

Output Format:For each 'list' command, output a single line with the current user names separated by commas (no spaces). If there are no users, output an empty line.

Example 1:Input:
6
add Alice
add Bob
add Alice
list
remove Charlie
list
Output:
Alice,Bob
Alice,Bob
Explanation:
Alice and Bob are added; duplicate 'Alice' ignored. 'list' shows both. Removing non-existent 'Charlie' is ignored; second 'list' remains the same.

Example 2:Input:
5
add John
remove John
add Eve
remove Eve
list
Output:

Explanation:
John is added then removed, Eve is added then removed, so 'list' outputs an empty line.

Constraint:1 Names consist of 1 to 20 alphabetic charactersCommands are given exactly as 'add ', 'remove ', or 'list'

---

### 23. Temperature Class with Encapsulation and Conversion

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Design a Temperature class with a private field to store the temperature in Celsius. Implement the following methods:

- boolean setCelsius(double celsius): If celsius is within the range [-273.15, 1000], update the internal state and return true; otherwise, leave the state unchanged and return false.
- boolean setFahrenheit(double fahrenheit): Convert fahrenheit to Celsius, then apply the same validation and state update logic; return true if successful, false otherwise.
- double getCelsius(): Return the stored temperature in Celsius.
- double getFahrenheit(): Return the stored temperature converted to Fahrenheit.

In the main program, read and process a sequence of operations using this class and produce output as specified below.

Input Format:The first line contains an integer n, the number of operations. Each of the next n lines contains a character and a double value separated by space:
'C x' — call setCelsius(x)
'F x' — call setFahrenheit(x)

Output Format:For each operation, if the setter succeeds, print the current temperature in Celsius and Fahrenheit formatted to two decimal places and separated by a space. If the setter fails, print "Invalid".

Example 1:Input:
3
C 25
F 212
C -300
Output:
25.00 77.00
100.00 212.00
Invalid
Explanation:
25°C is within range. 212°F converts to 100°C. -300°C is below absolute zero and thus invalid.

Example 2:Input:
2
F -500
F -459.67
Output:
Invalid
-273.15 -459.67
Explanation:
-500°F converts below absolute zero (invalid). -459.67°F equals -273.15°C (valid).

Constraint:1 Valid Celsius range: -273.15 Valid Fahrenheit input converts to a Celsius within the valid range

---

### 24. Encapsulated Sensitive Value Storage

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Design a class SensitiveData that encapsulates a private integer value and only allows updates via a validated setter method. Provide a getter method for safe read access. Then write a program to process a sequence of commands to set or get the value following the rules below.

Implement:Define class SensitiveData with a private attribute __value initialized to 0.Implement method set_value(self, x) that updates __value only if x is a non-negative integer; otherwise, leave it unchanged.Implement method get_value(self) that returns the current __value.Write code to read input: an integer n followed by n commands ('set x' or 'get'), invoke the class methods, and output results for each 'get' command line by line.

Input Format:The first line contains an integer n, the number of commands. Each of the next n lines contains either 'set x' where x is an integer, or 'get'.

Output Format:For each 'get' command, print the current integer value on its own line.

Example 1:Input:
5
get
set 5
get
set -3
get
Output:
0
5
5
Explanation:
Initial value is 0. First get prints 0. set 5 is valid, update to 5, get prints 5. set -3 is invalid, value remains 5, get prints 5.

Example 2:Input:
4
set -1
get
set 20
get
Output:
0
20
Explanation:
set -1 is invalid, value stays 0. get prints 0. set 20 updates to 20, get prints 20.

Constraint:1 ≤ n ≤ 100-10^9 ≤ x ≤ 10^9

---

### 25. BankAccount Class with Encapsulation and Validation

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task:Design a BankAccount class that encapsulates its state using private attributes and controlled accessors. The class must maintain a private __account_holder (string) and __balance (integer). Provide a property account_holder with getter and setter that validates non-empty alphabetic names (setter raises ValueError on invalid), and a read-only property balance. Implement deposit(amount) and withdraw(amount) methods that raise ValueError if the amount is invalid (

Implement:Define a class BankAccount with private attributes __account_holder and __balance.Implement a @property account_holder with getter and setter; the setter must raise ValueError if the new name is empty or contains non-alphabetic characters.Implement a @property balance that returns the current balance.Implement a deposit(amount) method that raises ValueError if amount Implement a withdraw(amount) method that raises ValueError if amount  current balance, otherwise subtracts it from __balance.Write code to read input, create a BankAccount instance, process each operation (deposit, withdraw, update_name) by calling the appropriate methods or setter inside try/except blocks (ignoring any ValueError), and then print the final account_holder and balance separated by a space.

Input Format:First line: initial account holder name (string)
Second line: initial balance (integer)
Third line: n, the number of operations
Next n lines: each operation in one of the formats:
- deposit amount
- withdraw amount
- update_name new_name

Output Format:Print the final account holder name and balance separated by a space.

Example 1:Input:
Alice
1000
5
deposit 500
withdraw 200
update_name Bob
withdraw 2000
deposit -100

Output:
Bob 1300
Explanation:
Initial balance is 1000. deposit 500 → balance 1500; withdraw 200 → balance 1300; update_name Bob → holder becomes Bob; withdraw 2000 and deposit -100 both invalid, so ignored; final state is Bob with 1300.

Example 2:Input:
Mary
1000
3
deposit 0
withdraw 2000
update_name Bob2

Output:
Mary 1000
Explanation:
deposit 0 is invalid (must be >0), withdraw 2000 exceeds balance, update_name Bob2 contains non-alphabetic character; all are ignored, so state remains Mary with 1000.

Constraint:1 0 1 Each operation line consists of a keyword (deposit, withdraw, or update_name) followed by its argumentamount is an integer between -10^9 and 10^9new_name is a non-empty string (may include invalid characters to test validation)

---

### 26. Encapsulated Stock Manager

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task:Implement a Stock class that encapsulates its internal stock level and enforces capacity and non-negativity invariants. The class should be initialized with a given initial stock and capacity. Provide the following methods:
• add(amount): increases stock by amount if the result does not exceed capacity; otherwise the operation is invalid.
• remove(amount): decreases stock by amount if sufficient stock is available; otherwise the operation is invalid.
• getStock(): returns the current stock level.

Use this class to process a sequence of operations and output results as specified.

Input Format:The first line contains two integers initialStock and capacity.
The second line contains an integer n, the number of operations.
Each of the next n lines contains one operation in one of these formats:
- "add x" where x is a non-negative integer.
- "remove x" where x is a non-negative integer.
- "get"

Output Format:For each "get" operation, print the current stock level on its own line.
For each invalid "add" or "remove" operation, print "error" on its own line.
Valid "add" or "remove" operations produce no output.

Example 1:Input:
10 20
7
get
add 5
get
remove 8
get
remove 10
get
Output:
10
15
7
error
7
Explanation:
Initial stock = 10, capacity = 20.
get → 10
add 5 → stock = 15
get → 15
remove 8 → stock = 7
get → 7
remove 10 → invalid → error
get → 7

Example 2:Input:
0 5
5
add 6
add 3
get
remove 2
get
Output:
error
3
1
Explanation:
Initial stock = 0, capacity = 5.
add 6 → invalid → error
add 3 → stock = 3
get → 3
remove 2 → stock = 1
get → 1

Constraint:0 ≤ initialStock ≤ capacity ≤ 10^91 ≤ n ≤ 10^50 ≤ x ≤ 10^9

---

### 27. Encapsulated Bank Account

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Implement a BankAccount class that encapsulates its balance using a private attribute and provides public methods deposit(amount), withdraw(amount), and get_balance(). deposit(amount) and withdraw(amount) should return true if the operation is valid and applied; otherwise false. deposit requires a positive amount; withdraw requires a positive amount not exceeding the current balance. get_balance() returns the current balance. Then write a program to read an initial balance and a sequence of operations, apply each via your class, and output the result of each operation as specified.

Input Format:The first line contains two integers: initial_balance and n, the number of operations. Each of the next n lines contains one operation: 'deposit x', 'withdraw x', or 'balance'.

Output Format:For each 'deposit' or 'withdraw' operation, output 'Success' if the method returns true; otherwise, output 'Failed'. For each 'balance' operation, output the current balance.

Example 1:Input:
100 5
deposit 50
withdraw 30
balance
withdraw 200
balance
Output:
Success
Success
120
Failed
120
Explanation:
Start with balance 100. deposit 50 succeeds (balance 150). withdraw 30 succeeds (balance 120). balance outputs 120. withdraw 200 fails (insufficient funds). balance remains 120.

Example 2:Input:
0 4
withdraw 100
deposit -20
deposit 1000
balance
Output:
Failed
Failed
Success
1000
Explanation:
Start with 0. withdraw 100 fails (no funds). deposit -20 fails (negative amount). deposit 1000 succeeds (balance 1000). balance outputs 1000.

Constraint:0 1 Amounts x are integers where |x|

---

### 28. Cooperative Constructors for Diamond Inheritance

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** 1

**Description:**

Task:Implement classes Record, Timestamped, Validated, Cached, and CombinedRecord that inherits in the order Cached, Validated, Timestamped, Record. Each class’s __init__ must accept exactly its own parameter via keyword arguments (Record: id, Timestamped: timestamp, Validated: is_valid, Cached: cache_size), remove it from kwargs, forward the remaining kwargs to super().__init__(**kwargs), raise TypeError for any unexpected or duplicate fields, and ValueError for invalid values. Then write a main program that reads a single line of space-separated key=value pairs, parses and converts types, instantiates CombinedRecord(**kwargs), and prints its id, timestamp, is_valid, and cache_size separated by spaces, or prints the exception message if an error occurs.

Implement:Define class Record with __init__(self, id: int, **kwargs)Define class Timestamped with __init__(self, timestamp: str, **kwargs)Define class Validated with __init__(self, is_valid: bool, **kwargs)Define class Cached with __init__(self, cache_size: int, **kwargs)Define class CombinedRecord inheriting (Cached, Validated, Timestamped, Record) without overriding __init__Implement main to read input, parse key=value pairs, convert types, instantiate CombinedRecord, and print result or catch and print exceptions

Input Format:A single line with space-separated key=value pairs: id= timestamp= is_valid= cache_size=

Output Format:If instantiation succeeds, print the four attributes in order separated by spaces: id timestamp is_valid cache_size. If an exception is raised, print the exception message.

Example 1:Input:
id=10 timestamp=2023-06-01 is_valid=True cache_size=5
Output:
10 2023-06-01 True 5
Explanation:
All required parameters are provided and valid, so CombinedRecord is instantiated and its attributes are printed.

Example 2:Input:
id=5 unknown=foo timestamp=2023-01-01 is_valid=False cache_size=0
Output:
TypeError: Unexpected field 'unknown'
Explanation:
The parameter 'unknown' is not expected by any constructor, so a TypeError is raised.

Constraint:id > 0timestamp matches YYYY-MM-DD formatis_valid is either True or Falsecache_size ≥ 0Only the keys id, timestamp, is_valid, cache_size are allowed

---

### 29. Rectangle Initialization with Validation and Computed Attributes

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task:Define a custom exception InvalidRectangleError and implement a Rectangle class whose constructor supports two exclusive initialization modes: two integers (width, height) or four integers (x1, y1, x2, y2). The constructor must:
- Accept only exactly two or exactly four integer arguments.
- In two-argument mode: validate width > 0 and height > 0.
- In four-argument mode: validate x2 > x1 and y2 > y1 and normalize to width = x2 - x1 and height = y2 - y1.
- Compute and store attributes area and perimeter.
- Raise InvalidRectangleError for any invalid parameter count or values.

Then write code that reads an integer n followed by n lines of rectangle definitions, attempts to create each Rectangle, and prints its area and perimeter or 'INVALID' if initialization fails.

Input Format:The first line contains an integer n, the number of rectangle definitions. Each of the next n lines contains either two integers width height or four integers x1 y1 x2 y2 separated by spaces.

Output Format:For each rectangle definition, output two integers area and perimeter separated by a space on a new line, or the word 'INVALID' if construction raises InvalidRectangleError.

Example 1:Input:
3
4 5
0 0 3 4
10 2

Output:
20 18
12 14
20 24

Explanation:
First uses width=4, height=5 (area=20, perimeter=18). Second uses coordinates (0,0)-(3,4) → width=3, height=4 (area=12, perimeter=14). Third uses width=10, height=2 (area=20, perimeter=24).

Example 2:Input:
3
-1 5
0 0 0 1
3 4

Output:
INVALID
INVALID
12 14

Explanation:
First has invalid width; second has x2=x1 (invalid); third is valid width=3, height=4 (area=12, perimeter=14).

Constraint:1 ≤ n ≤ 1000All input integers are in the range [-10^5, 10^5]Valid width and height values must be > 0Valid coordinates must satisfy x2 > x1 and y2 > y1

---

### 30. Book Class Initialization and Summary

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Design a Book class whose __init__ method validates and stores the following attributes:
- title (string): if empty, default to "Unknown"
- author (string): if empty, default to "Unknown"
- price (float): if negative, default to 0.0
- year (string or int): optional; if missing, default to "Unknown"

Read an integer n, then n lines of book data as comma-separated values: title, author, price, [year]. Instantiate a Book for each line and print a summary: "Title: {title}, Author: {author}, Price: {price:.2f}, Year: {year}".

Input Format:First line: integer n, the number of books. Next n lines: book data as comma-separated values: title, author, price, [year] (year optional).

Output Format:n lines, each: Title: {title}, Author: {author}, Price: {price:.2f}, Year: {year}.

Example 1:Input:
3
The Great Gatsby,F. Scott Fitzgerald,10.99,1925
Unknown Book,,5.5
1984,George Orwell,15.0,1949
Output:
Title: The Great Gatsby, Author: F. Scott Fitzgerald, Price: 10.99, Year: 1925
Title: Unknown Book, Author: Unknown, Price: 5.50, Year: Unknown
Title: 1984, Author: George Orwell, Price: 15.00, Year: 1949
Explanation:
The second book has missing author and year, so defaults are applied.

Example 2:Input:
2
,Anonymous,-5
Dune,Frank Herbert,9.99
Output:
Title: Unknown, Author: Anonymous, Price: 0.00, Year: Unknown
Title: Dune, Author: Frank Herbert, Price: 9.99, Year: Unknown
Explanation:
Empty title defaults to "Unknown", negative price reset to 0.00, missing year set to "Unknown".

Constraint:1 ≤ n ≤ 1000.0 ≤ price (after validation) ≤ 1e6title and author length ≤ 100 characters

---

### 31. Person Class Constructor Validation

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Implement a class Person with a constructor (__init__) that accepts a name (string) and an age (integer). The constructor should validate the inputs: if the provided name is 'NULL', empty, or contains any non-alphabetic characters, set it to 'Unknown'; if the provided age is -1 or outside the range [0, 120], set it to 0. In the main program, read a name and age from input, create a Person object, and output its stored name and age separated by a space.

Input Format:A single line containing two values separated by a space: a string (the name or 'NULL') and an integer (the age or -1).

Output Format:Output the validated name and age separated by a space.

Example 1:Input:
Alice 30
Output:
Alice 30
Explanation:
Both name and age are valid, so they are stored as provided.

Example 2:Input:
NULL -1
Output:
Unknown 0
Explanation:
Name is missing and age is missing, so defaults "Unknown" and 0 are applied.

Constraint:Name input length is at most 100 characters.Age input is an integer between -1 and 1000.

---

### 32. Cooperative Multiple Inheritance Constructors in Python

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** 1

**Description:**

Task:Implement a set of mixin classes—NameMixin, AgeMixin, EmailMixin, ActiveMixin—each requiring its own __init__ parameter(s). Each mixin must validate its argument(s), set the corresponding attribute, and call super().__init__ with any remaining keyword arguments. Then implement a User class that inherits from all four mixins and whose constructor accepts name, email, optional age, and optional active flag, delegating initialization via super() so that all mixin state is preserved.

Implement:class NameMixin:
    def __init__(self, name: str, **kwargs)class AgeMixin:
    def __init__(self, age: int = 0, **kwargs)class EmailMixin:
    def __init__(self, email: str, **kwargs)class ActiveMixin:
    def __init__(self, active: bool = True, **kwargs)class User(NameMixin, AgeMixin, EmailMixin, ActiveMixin):
    def __init__(self, name: str, email: str, age: int = 0, active: bool = True)

Input Format:A single line with 2 to 4 space-separated tokens: name (string), email (string), optionally age (integer), optionally active flag ('True' or 'False').

Output Format:Print four lines exactly:
Name: {name}
Email: {email}
Age: {age}
Active: {active}

Example 1:Input:
Alice alice@example.com 25 False
Output:
Name: Alice
Email: alice@example.com
Age: 25
Active: False
Explanation:
All parameters provided: mixins validate and set each attribute correctly via super().

Example 2:Input:
Bob bob@example.com
Output:
Name: Bob
Email: bob@example.com
Age: 0
Active: True
Explanation:
Only required parameters provided: age and active use their default values.

Constraint:name: non-empty string without spacesemail: must contain '@'age: integer >= 0active: 'True' or 'False'input token count is between 2 and 4

---

### 33. Cooperative __init__ in Diamond Inheritance

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** 1

**Description:**

Task:Define classes Base, MixinA, MixinB, and Combined in a diamond-shaped hierarchy. Each class must introduce and consume a unique constructor keyword argument ('base_value', 'left_value', 'right_value', 'combined_value') using cooperative __init__ methods with super() and **kwargs, ensuring Base.__init__ is invoked only once according to Python’s MRO. Finally, read input values, instantiate Combined, and print its stored attributes.

Implement:Implement class Base with __init__(self, **kwargs) that extracts 'base_value', sets self.base, then calls super().__init__(**kwargs).Implement class MixinA(Base) with __init__(self, **kwargs) that extracts 'left_value', sets self.left, then calls super().__init__(**kwargs).Implement class MixinB(Base) with __init__(self, **kwargs) that extracts 'right_value', sets self.right, then calls super().__init__(**kwargs).Implement class Combined(MixinA, MixinB) with __init__(self, **kwargs) that extracts 'combined_value', sets self.combined, then calls super().__init__(**kwargs).In main, read four integers and instantiate Combined(base_value=..., left_value=..., right_value=..., combined_value=...), then print its base, left, right, combined attributes each on a new line.

Input Format:A single line with four space-separated integers: base_value, left_value, right_value, combined_value.

Output Format:Four lines containing the attributes base, left, right, and combined of the Combined instance.

Example 1:Input:
1 2 3 4
Output:
1
2
3
4
Explanation:
Parameters are correctly passed and consumed; Base.__init__ runs once and attributes are set.

Example 2:Input:
-5 0 100 200
Output:
-5
0
100
200
Explanation:
Negative, zero, and positive values are handled; no parameter is consumed more than once.

Constraint:All input values are integers within [-10^9, 10^9].

---

### 34. Product Class with Defaults and Validation

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Define a Python class Product with a constructor (__init__) accepting optional parameters: name (string), price (float, default 0.0), and quantity (integer, default 1). The constructor should raise a ValueError if name is empty or price or quantity is negative. Include an attribute total_value computed as price * quantity. Then read an integer N, followed by N lines each containing 1 to 3 space-separated values: name [price] [quantity]. Instantiate a Product for each line using provided values or defaults. Finally, print each product's name, price (two decimal places), quantity, and total_value (two decimal places), separated by spaces.

Input Format:The first line contains an integer N. Each of the next N lines contains 1 to 3 space-separated values: name [price] [quantity].

Output Format:Print N lines. For each product, output: name, price (formatted to two decimal places), quantity, and total_value (formatted to two decimal places), separated by spaces.

Example 1:Input:
3
Apple 1.5 10
Banana 0.75
Orange
Output:
Apple 1.50 10 15.00
Banana 0.75 1 0.75
Orange 0.00 1 0.00
Explanation:
Apple is created with price 1.5 and quantity 10 (total_value=15.00). Banana uses default quantity=1. Orange uses default price=0.0 and quantity=1.

Example 2:Input:
2
Notebook 5.25 3
Pencil 0.50 0
Output:
Notebook 5.25 3 15.75
Pencil 0.50 0 0.00
Explanation:
Notebook uses provided values (total_value=15.75). Pencil has quantity=0 (total_value=0.00).

Constraint:1 name contains no spaces and is non-empty0 0

---

### 35. BankAccount Class Initialization

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Implement a BankAccount class with a constructor that initializes the account holder name and an optional initial balance. The initial balance should default to 0 if not provided. The constructor must validate that the initial balance is non-negative and raise a ValueError with the message "Initial balance must be non-negative" if this condition is violated. After defining the class, read input to create an instance and print its details.

Input Format:A single line containing the account holder name (a non-empty string without spaces) optionally followed by an integer initial balance, separated by a space. If the initial balance is omitted, it defaults to 0.

Output Format:Print the account holder name and the balance separated by a space.

Example 1:Input:
Alice 100
Output:
Alice 100
Explanation:
The account is created for Alice with an initial balance of 100.

Example 2:Input:
Bob
Output:
Bob 0
Explanation:
The account is created for Bob with the default balance of 0.

Constraint:Account holder name is a non-empty string without spaces.Initial balance, if provided, is an integer between 0 and 10^9.

---

### 36. Item Collection Manager

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task:Design a class ItemManager that encapsulates a collection of items. Each item has an id, name, category, and price. The class should support adding items, removing items by id, and querying items by name, category, or price range. Then write a program to process a sequence of operations using this class and output the results of each query.

Implement:Define a class Item with properties: id (integer), name (string), category (string), price (integer).Define a class ItemManager that manages a collection of Item objects and encapsulates the internal representation.Implement methods in ItemManager:- addItem(Item item): adds the specified item.- removeItem(int id): removes the item with the given id if it exists.- getItemsByName(string name): returns a list of ids of items matching the name, sorted ascending.- getItemsByCategory(string category): returns a list of ids of items matching the category, sorted ascending.- getItemsByPriceRange(int minPrice, int maxPrice): returns a list of ids of items whose price is within the inclusive range, sorted ascending.Implement a main program that reads input, processes each operation using ItemManager, and prints results for query operations.

Input Format:The first line contains an integer Q, the number of operations. The following Q lines each contain an operation in one of the following formats:
ADD id name category price
REMOVE id
QUERY_NAME name
QUERY_CATEGORY category
QUERY_PRICE_RANGE minPrice maxPrice

Output Format:For each query operation (QUERY_NAME, QUERY_CATEGORY, or QUERY_PRICE_RANGE), output a single line listing the ids of matching items in ascending order separated by spaces. If no items match, output NONE.

Example 1:Input:
5
ADD 1 Apple Electronics 999
ADD 2 Banana Grocery 1
QUERY_CATEGORY Electronics
REMOVE 1
QUERY_CATEGORY Electronics
Output:
1
NONE
Explanation:
We add items with ids 1 and 2, query category Electronics returns id 1. After removing item 1, the same query returns NONE.

Example 2:Input:
7
ADD 1 TShirt Clothing 20
ADD 2 Jeans Clothing 40
ADD 3 Banana Grocery 1
QUERY_PRICE_RANGE 10 30
QUERY_NAME Jeans
REMOVE 2
QUERY_NAME Jeans
Output:
1
2
NONE
Explanation:
QUERY_PRICE_RANGE 10 30 matches ids 1. QUERY_NAME Jeans matches id 2. After removing id 2, a subsequent QUERY_NAME Jeans returns NONE.

Constraint:1 1 1 name and category are non-empty alphabetic strings with length up to 20.REMOVE operations on non-existent ids should be ignored.

---

### 37. Simple Task Scheduler

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task:Design a TaskScheduler class that stores tasks, each having a non-empty name (string), a non-negative priority (integer), and a positive due timestamp (integer). The class must provide:
- addTask(name, priority, dueTimestamp): adds a new task; invalid inputs or duplicate names must be rejected.
- removeTask(name): removes the task with the given name if it exists.
- getNextTask(): retrieves and removes the next task based on highest priority; if priorities tie, earliest due timestamp; if still tied, lexicographically smallest name. Returns the task name or null if no tasks remain.

Write a program that initializes a TaskScheduler instance, processes a sequence of commands, and for each getNextTask call prints its return value or "NONE" if null.

Input Format:The first line contains an integer Q, the number of operations. Each of the next Q lines is one of:
- "ADD   "
- "REMOVE "
- "NEXT"

Output Format:For each "NEXT" command, output the name of the next task or "NONE" if the scheduler is empty, each on its own line.

Example 1:Input:
7
ADD t1 5 100
ADD t2 5 90
ADD t3 10 200
NEXT
REMOVE t3
NEXT
NEXT
Output:
t3
t2
t1
Explanation:
First NEXT returns t3 (priority 10). After removing t3, t1 and t2 remain with priority 5; earliest due timestamp is t2, so NEXT returns t2; final NEXT returns t1.

Example 2:Input:
5
ADD task1 2 100
REMOVE task2
NEXT
REMOVE task1
NEXT
Output:
task1
NONE
Explanation:
Removing non-existent task2 has no effect. NEXT returns task1. After removing task1, NEXT returns NONE.

Constraint:1 Names are non-empty alphanumeric strings of length at most 200 1 ADD commands will not use a name already present in the schedulerREMOVE commands on names not present have no effect

---

### 38. Student Class Simulation

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Implement a Student class with attributes name (string), age (int), and grade (string). Provide methods updateGrade(newGrade) and displayInfo() which returns a formatted string: "Name: {name}, Age: {age}, Grade: {grade}". Read N student records, then process M operations. Operation types:
1 idx new_grade - call updateGrade on the student at position idx (1-based);
2 idx - call displayInfo on the student at position idx and print the result.

Input Format:First line contains integer N, the number of students. Next N lines each contain a student's name, age, and grade separated by spaces. Next line contains integer M, the number of operations. Each of the following M lines describes an operation:
1 idx new_grade to update a student's grade;
2 idx to display a student's info.

Output Format:For each display operation (type 2), print the student's info returned by displayInfo(), each on its own line.

Example 1:Input:
3
Alice 20 A
Bob 22 B
Charlie 19 C
4
2 1
1 2 A+
2 2
2 3
Output:
Name: Alice, Age: 20, Grade: A
Name: Bob, Age: 22, Grade: A+
Name: Charlie, Age: 19, Grade: C
Explanation:
Display Alice's info, update Bob's grade to A+, then display Bob and Charlie.

Example 2:Input:
2
John 18 B
Jane 18 C
3
2 2
1 1 A
2 1
Output:
Name: Jane, Age: 18, Grade: C
Name: John, Age: 18, Grade: A
Explanation:
First display Jane's info, then update John's grade to A and display John's info.

Constraint:1 1 Grades and names are non-empty strings without spaces1

---

### 39. Library Book Class

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Implement a class Book in an object-oriented language with the following properties:
- title (string)
- author (string)
- availability (boolean)

The class must provide:
1. A constructor that initializes title, author, and sets availability to true.
2. A method borrow() that marks the book unavailable and returns true if it was available; if already borrowed, it returns false without changing status.
3. A method returnBook() that marks the book available and returns true if it was borrowed; if not borrowed, it returns false without changing status.

Write code to read input, perform borrow/return operations on a single Book instance, and print results.

Input Format:Line 1: Book title
Line 2: Book author
Line 3: Integer n (number of operations)
Next n lines: each line is either "BORROW" or "RETURN".

Output Format:For each operation, print on its own line:
- For "BORROW": "Borrow successful" or "Borrow failed"
- For "RETURN": "Return successful" or "Return failed"

Example 1:Input:
The Hobbit
J.R.R. Tolkien
4
BORROW
BORROW
RETURN
RETURN
Output:
Borrow successful
Borrow failed
Return successful
Return failed
Explanation:
First borrow succeeds, second borrow fails since it’s already borrowed; first return succeeds, second return fails since it’s not borrowed.

Example 2:Input:
Clean Code
Robert C. Martin
3
RETURN
BORROW
RETURN
Output:
Return failed
Borrow successful
Return successful
Explanation:
Initial return fails because the book wasn’t borrowed, then borrow and return operations succeed.

Constraint:1 ≤ length of title ≤ 1001 ≤ length of author ≤ 1001 ≤ n ≤ 100Each operation is either "BORROW" or "RETURN"

---

### 40. Book Summary Using Class

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Define a Book class with attributes title (string), author (string), and year (integer). Implement a constructor to initialize these attributes and an instance method summary() that returns the string title by author (year). Read an integer N, then N lines each containing title, author, and year separated by commas. Create N Book objects and print the result of summary() for each on its own line.

Input Format:The first line contains an integer N, the number of books. Each of the next N lines contains title, author, and year separated by commas.

Output Format:Print N lines, each the summary of a Book object in the format title by author (year).

Example 1:Input:
3
The Hobbit,J.R.R. Tolkien,1937
1984,George Orwell,1949
To Kill a Mockingbird,Harper Lee,1960
Output:
The Hobbit by J.R.R. Tolkien (1937)
1984 by George Orwell (1949)
To Kill a Mockingbird by Harper Lee (1960)
Explanation:
Creates three Book objects and prints their summaries.

Example 2:Input:
2
Dune,Frank Herbert,1965
Pride and Prejudice,Jane Austen,1813
Output:
Dune by Frank Herbert (1965)
Pride and Prejudice by Jane Austen (1813)
Explanation:
Creates two Book objects and prints their summaries.

Constraint:1 Title and author are non-empty strings without commas1000

---

### 41. Product Inventory Class Design

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task:Define a class Product that encapsulates a product’s id, name, price, and quantity with strict validation. Implement methods to update price, restock, and sell units, ignoring invalid operations. Provide computed properties for availability (quantity > 0) and total inventory value (price * quantity). Then write a program that reads an initial product state and a sequence of operations, processes them using your class, and outputs the final quantity, availability status, and total inventory value.

Input Format:The first line contains four values separated by spaces: an integer id, a string name (no spaces), a floating-point price, and an integer quantity.
The second line contains an integer n, the number of operations.
Each of the next n lines describes an operation in one of the following formats:
- "restock X" to add X units
- "sell X" to remove X units
- "update_price P" to set a new price

Output Format:Print three values separated by a space: the final quantity (integer), the availability status ("true" or "false"), and the total inventory value formatted to two decimal places.

Example 1:Input:
101 Apple 1.50 10
3
sell 3
restock 5
update_price 2.00
Output:
12 true 24.00
Explanation:
Initial quantity 10 and price 1.50; sell 3 → 7, restock 5 → 12, update price to 2.00; availability true; total value = 2.00 * 12 = 24.00.

Example 2:Input:
200 Banana 0.75 5
4
sell 6
update_price -0.50
sell 2
restock 3
Output:
6 true 4.50
Explanation:
sell 6 and update_price -0.50 are invalid and ignored; sell 2 → 3, restock 3 → 6; price remains 0.75; availability true; total value = 0.75 * 6 = 4.50.

Constraint:0 ≤ id ≤ 10^9name is a non-empty string without spaces and length ≤ 500.0 ≤ price ≤ 10^50 ≤ quantity ≤ 10^61 ≤ n ≤ 10^4

---

### 42. Parking Slot Management with Global Tracking

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task:Implement a ParkingSlot class that assigns each new slot a unique integer ID (starting from 1) and tracks whether it is available or reserved. The class should also maintain a global count of available slots across all instances. Then write a program that reads a sequence of commands to create slots, reserve or release them, and query availability.

Input Format:The first line contains an integer n, the number of commands. Each of the next n lines contains one command from:
- create
- reserve 
- release 
- count_available
- is_available

Output Format:For each command that produces a result (reserve, release, count_available, is_available), output its result on a separate line. For reserve/release/is_available commands, output true or false. For count_available, output an integer.

Example 1:Input:
6
create
create
reserve 1
reserve 1
count_available
is_available 2
Output:
true
false
1
true
Explanation:
Two slots are created (IDs 1 and 2). The first reserve on slot 1 succeeds (true); the second fails because it is already reserved (false). One slot remains available. Slot 2 is still available (true).

Example 2:Input:
5
create
reserve 1
release 1
release 1
count_available
Output:
true
true
false
1
Explanation:
Slot 1 is created and reserved (true), then released successfully (true). A second release fails because the slot is already available (false). Finally, there is 1 available slot.

Constraint:1 ≤ n ≤ 10^5IDs assigned start from 1 and increment by 1 for each createFor reserve/release/is_available, id is a positive integer

---

### 43. Simple Class with Attributes and Methods

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task:Implement a class Person with instance variables name (String) and age (int), and methods setName, setAge, getName, and getAge. Read the initial name and age, then the new name and age from input. Create a Person object using the initial values, update its attributes using setter methods, and print the final name and age separated by a space.

Input Format:Four lines:
Line 1: initial name (string)
Line 2: initial age (integer)
Line 3: new name (string)
Line 4: new age (integer)

Output Format:Print the final name and age separated by a space.

Example 1:Input:
Alice
25
Bob
30
Output:
Bob 30
Explanation:
The Person is created as Alice, 25, then updated to Bob, 30.

Example 2:Input:
Eve
42
Eve
43
Output:
Eve 43
Explanation:
The Person is created as Eve, 42, and only the age is updated to 43.

Constraint:Name contains only alphabetic characters and spaces, length at most 100.0 ≤ age ≤ 150.

---

### 44. Media Storage Calculator with isinstance

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Build a small class hierarchy and compute total storage for mixed items. Create a base class Media and subclasses Text, Image, and Video. Parse input lines into objects, then sum storage in bytes using isinstance checks per subclass. Ignore anything that is not a Media instance.

Implement:Define classes: Media (base), Text(content: str), Image(width: int, height: int), Video(duration_sec: int, bitrate_kbps: int).Implement a function total_storage(objs) that uses isinstance to: (a) include only Media objects, (b) compute bytes by type: Text -> len(content); Image -> width * height * 3; Video -> duration_sec * bitrate_kbps * 125 (since 1 kbps = 1000 bits/s = 125 bytes/s).Read N lines. For each line: TEXT , IMAGE  , VIDEO  . For any other leading word, append the raw line (string) to the list to test ignoring.Print the total bytes as an integer.

Input Format:Input: First line: integer N. Next N lines each start with a type token.
- TEXT 
- IMAGE  
- VIDEO  
- Any other leading token indicates an unknown item (keep as raw string; it should be ignored by total_storage).

Output Format:Output: A single integer: the total storage in bytes for all Media items.

Example 1:Input:
6
TEXT hello
IMAGE 10 10
VIDEO 4 1000
NOTE skip_this
IMAGE 3 2
TEXT world

Output:
500328

Explanation: TEXT 'hello' -> 5 bytes; IMAGE 10x10 -> 10*10*3 = 300 bytes; VIDEO 4s at 1000 kbps -> 4*1000*125 = 500000 bytes; NOTE is not a Media instance, ignored; IMAGE 3x2 -> 18 bytes; TEXT 'world' -> 5 bytes. Total = 5 + 300 + 500000 + 18 + 5 = 500328.

Example 2:Input:
5
VIDEO 1 256
TEXT abcdef
IMAGE 100 0
AUDIO 10 128
TEXT a

Output:
32007

Explanation: VIDEO 1s at 256 kbps -> 1*256*125 = 32000 bytes; TEXT 'abcdef' -> 6 bytes; IMAGE 100x0 -> 0 bytes; AUDIO is unknown (kept as string), ignored by isinstance; TEXT 'a' -> 1 byte. Total = 32000 + 6 + 0 + 1 = 32007.

---

### 45. Pet Voice Filter (isinstance)

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a base class Pet and subclasses Dog and Cat, each with a speak() method. Also create a Robot class that is not a Pet. Read a list of object types and names, construct the corresponding objects, and print the speak() result only for objects that are instances of Pet using isinstance.

Implement:Define classes: Pet (base), Dog(Pet) -> speak() returns "Woof", Cat(Pet) -> speak() returns "Meow", and Robot (not a Pet).Parse input, build objects, and use isinstance(obj, Pet) to print ": " for pets; ignore robots.

Input Format:Input: First line: integer N. Next N lines: a type and an identifier separated by a space. Types are Dog, Cat, or Robot. Example: "Dog Max", "Robot R2D2".

Output Format:Output: For each line that represents a Pet (Dog or Cat), print ": " in the same order as input. Do not output anything for Robot entries.

Example 1:Input:
4
Dog Max
Robot R2D2
Cat Luna
Robot T-800

Output:
Max: Woof
Luna: Meow

Explanation: Dog and Cat are subclasses of Pet, so isinstance(obj, Pet) is True and their speak() results are printed. Robot is not a Pet, so those lines are ignored.

Example 2:Input:
3
Cat Nori
Dog Bolt
Robot WALL-E

Output:
Nori: Meow
Bolt: Woof

Explanation: The Cat and Dog instances pass the isinstance check and produce their sounds in order. The Robot entry is skipped.

---

### 46. Count Animals Using isinstance

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Define a simple class hierarchy and count how many created objects are animals. Create classes Animal, Dog (inherits Animal), Cat (inherits Animal), and Robot (does not inherit Animal). Read the input, instantiate the corresponding objects, and use isinstance(obj, Animal) to count how many are animals (including subclasses).

Implement:Define classes: Animal, Dog(Animal), Cat(Animal), and Robot (no relation to Animal).Read an integer N, then N lines each with one of: Dog, Cat, Animal, Robot.Instantiate an object for each line and count how many are instances of Animal using isinstance.Print the count as an integer.

Input Format:Input: First line contains an integer N (number of objects). The next N lines each contain one case-sensitive type name from the set: Dog, Cat, Animal, Robot.

Output Format:Output: A single integer representing how many of the created objects are instances of Animal (including Dog and Cat).

Example 1:Input:
5
Dog
Robot
Cat
Animal
Robot

Output:
3

Explanation: Created objects: Dog (is an Animal), Robot (not an Animal), Cat (is an Animal), Animal (is an Animal), Robot (not). Total animals = 3.

Example 2:Input:
4
Robot
Robot
Dog
Dog

Output:
2

Explanation: Two Robots (not animals) and two Dogs (animals via inheritance). Count = 2.

---

### 47. Final Price with Overridden Tax Rules

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a base class Product with a method final_price() and override it in subclasses to apply different tax/fee rules. Using method overriding and dynamic dispatch, compute the final price for each item described in the input.

Implement:Create classes: Product (base), GeneralProduct, FoodProduct, BookProduct, ElectronicProduct. Override final_price() in each subclass with its rule: General: +10% tax; Food: +5% tax; Book: +0% tax; Electronic: +15% tax plus a fixed 2.00 recycling fee.Read input, instantiate the correct subclass for each line, call final_price() polymorphically, and print the result rounded to 2 decimal places.

Input Format:Input: The first line contains an integer n. Each of the next n lines has:  , where  is one of General, Food, Book, Electronic, and  is a non-negative number.

Output Format:Output: Print n lines. On each line, output the final price for the corresponding item, rounded to 2 decimal places.

Example 1:Input:
4
General 100
Food 80
Book 50
Electronic 200

Output:
110.00
84.00
50.00
232.00

Explanation: General: 100 + 10% = 110.00; Food: 80 + 5% = 84.00; Book: 50 + 0% = 50.00; Electronic: 200 + 15% = 230.00, then +2.00 fee = 232.00.

Example 2:Input:
3
Electronic 99.99
General 0
Food 12.5

Output:
116.99
0.00
13.13

Explanation: Electronic: 99.99 * 1.15 + 2.00 = 116.9885 → 116.99; General: 0 * 1.10 = 0.00; Food: 12.5 * 1.05 = 13.125 → 13.13 (rounded to 2 decimals).

---

### 48. Speak Up: Override the Animal's Voice

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Demonstrate method overriding by creating a base Animal class with a speak() method and subclasses that override it. Given a list of animal types, create the appropriate objects and print what each one says.

Implement:Define a class Animal with a method speak() that returns the string: "Animal makes a sound".Define classes Dog and Cat that inherit from Animal and override speak() to return "Dog barks" and "Cat meows" respectively.Read input as described, create an object per line (Dog, Cat, or default to Animal for any other word), call speak(), and print the returned string.

Input Format:Input: The first line contains an integer N. The next N lines each contain a single word: the type of animal (e.g., Dog, Cat, Animal, or any other word treated as Animal).

Output Format:Output: Print N lines. Each line is the exact string returned by the object's speak() method for the corresponding input line.

Example 1:Input:
3
Dog
Cat
Animal

Output:
Dog barks
Cat meows
Animal makes a sound

Explanation: Dog and Cat override speak() to return their specific sounds, while Animal uses the base implementation.

Example 2:Input:
4
Dog
Dog
Lizard
Cat

Output:
Dog barks
Dog barks
Animal makes a sound
Cat meows

Explanation: The two Dogs both return the overridden Dog sound. "Lizard" is not a defined subclass, so it defaults to Animal and uses the base speak().

---

### 49. Per-Device Battery Tracker

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a Device class that uses instance variables to track each device's name, battery (0–100), and drain_per_min. Process commands to create devices, use battery, charge battery, and report status. Clamp battery between 0 and 100.

Implement:Create a Device class with instance variables: name, battery, drain_per_min.Add methods: use(minutes), charge(percent), and status() -> " ", all using instance variables.Manage multiple Device instances by name and update only the targeted instance.Ensure battery never goes below 0 or above 100.

Input Format:Input: The first line contains an integer Q (number of commands). Each of the next Q lines is one command:
- NEW name start_battery drain_per_min
- USE name minutes
- CHARGE name percent
- STATUS name
Names have no spaces; all numbers are integers. You may assume operations reference existing devices.

Output Format:Output: For each STATUS command, print one line: "name battery" with the current battery as an integer.

Example 1:Input:
6
NEW phone 80 2
USE phone 10
STATUS phone
CHARGE phone 15
USE phone 20
STATUS phone

Output:
phone 60
phone 35

Explanation: Start at 80. USE 10 drains 10*2=20 -> 60. STATUS prints 60. CHARGE 15 -> 75. USE 20 drains 40 -> 35. STATUS prints 35.

Example 2:Input:
9
NEW cam 50 5
NEW drone 100 8
USE cam 3
USE drone 12
STATUS cam
STATUS drone
CHARGE cam 40
USE drone 20
STATUS drone

Output:
cam 35
drone 4
drone 0

Explanation: cam: 50 - 3*5=35, then STATUS prints 35; CHARGE 40 -> 75. drone: 100 - 12*8=4, STATUS prints 4; USE 20 would drain 160, clamped at 0, STATUS prints 0.

---

### 50. Simple Score Keeper

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a class ScoreKeeper that uses an instance variable to track a running score. Process a list of commands to add or subtract points, and print the final score.

Implement:Define a class ScoreKeeper with an instance variable score initialized to 0.Implement methods add(points) and sub(points) that update the instance variable.Read the input commands, update the score using the object, and print the final score.

Input Format:Input: The first line contains an integer N. The next N lines each contain a command: "ADD x" or "SUB x", where x is an integer.

Output Format:Output: A single integer: the final score after processing all commands.

Example 1:Input:
4
ADD 10
SUB 3
ADD 1
SUB 2

Output:
6

Explanation: Start at 0; +10 → 10, -3 → 7, +1 → 8, -2 → 6.

Example 2:Input:
3
SUB 5
ADD 2
ADD 2

Output:
-1

Explanation: Start at 0; -5 → -5, +2 → -3, +2 → -1.

---

### 51. BankAccount: Track Balance with an Instance Variable

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a class BankAccount that uses an instance variable to store the balance for each account. Read the owner name, initial balance, and a list of deposit/withdraw operations, update the instance variable accordingly, and print the final balance.

Implement:Define a class BankAccount with instance variables: owner (string) and balance (integer).Initialize these in __init__(self, owner, balance).Implement deposit(self, amount) to add to self.balance.Implement withdraw(self, amount) to subtract from self.balance.Read input, create one BankAccount instance, apply all operations, then print the result exactly as specified.

Input Format:Input: 1) A line with the owner's name. 2) A line with the initial balance (integer). 3) A line with an integer N (number of operations). 4) N lines of operations: either "deposit X" or "withdraw Y" where X and Y are integers.

Output Format:Output: A single line: "Owner: , Balance: "

Example 1:Input:
Alice
100
3
deposit 50
withdraw 20
deposit 10

Output:
Owner: Alice, Balance: 140

Explanation: Starting from 100, deposit 50 -> 150, withdraw 20 -> 130, deposit 10 -> 140. The instance variable balance holds the updated value after each method call.

Example 2:Input:
Bob
0
4
deposit 10
deposit 5
withdraw 8
withdraw 1

Output:
Owner: Bob, Balance: 6

Explanation: 0 + 10 + 5 - 8 - 1 = 6. Each operation modifies the account's balance instance variable, leading to the final balance of 6.

---

### 52. Parcel Shipping Calculator with Inheritance

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Build a shipping cost calculator using inheritance. Create a base class Parcel with a method cost(). Implement subclasses that override cost(): StandardParcel uses base_cost = 2.00 + 1.50 * weight + 0.05 * distance; FragileParcel adds a 10% surcharge on base_cost plus 5.00 handling; OversizedParcel adds 8.00 handling plus 0.50 * weight. Read multiple parcels, compute each cost, and print each cost followed by the total.

Implement:Define a base class Parcel with an overridable cost() method.Implement StandardParcel, FragileParcel, and OversizedParcel that override cost() as specified.Parse input to instantiate the correct subclass for each line using the TYPE token.Use polymorphism to compute costs; format each cost to two decimals and print a final total.

Input Format:Input: First line: integer N (number of parcels). Next N lines: TYPE weight distance, where TYPE is one of STANDARD, FRAGILE, OVERSIZED; weight is in kg (float); distance is in km (float).

Output Format:Output: Print N lines, each the cost of the corresponding parcel rounded to two decimals. Then print a final line: Total: X.XX

Example 1:Input:
3
STANDARD 2 100
FRAGILE 1.5 50
OVERSIZED 12 200

Output:
10.00
12.43
44.00
Total: 66.43

Explanation: Base cost = 2 + 1.5*weight + 0.05*distance. STANDARD: 2+3+5=10.00. FRAGILE: base 6.75 -> 6.75*1.10 + 5 = 12.425 -> 12.43. OVERSIZED: base 30 -> 30 + 8 + 0.5*12 = 44.00. Sum = 66.43.

Example 2:Input:
2
FRAGILE 0.5 0
STANDARD 0 10

Output:
8.03
2.50
Total: 10.53

Explanation: FRAGILE: base 2 + 0.75 + 0 = 2.75 -> 2.75*1.10 + 5 = 8.025 -> 8.03. STANDARD: base 2 + 0 + 0.5 = 2.50. Total = 10.53.

---

### 53. Student Intro via Inheritance

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a base class Person with name and age, and a method that returns "name (age)". Then create a subclass Student that inherits from Person, stores a list of scores, and computes the average score. Read input, create a Student, and print a single summary line using both inherited and new behavior.

Implement:Define a class Person with __init__(self, name, age) and a method describe(self) that returns " ()".Define a class Student(Person) that accepts a list of integer scores and adds a method average(self) returning the arithmetic mean as a float.Read input, construct Student, and print: "Student:  - Average: " where  is formatted to one decimal place.

Input Format:Input: Three lines: (1) name (string), (2) age (integer), (3) space-separated integers for scores (at least one).

Output Format:Output: A single line: Student:  () - Average:  where  has exactly one decimal place.

Example 1:Input:
Maya
20
80 90 100

Output:
Student: Maya (20) - Average: 90.0

Explanation: Person.describe() gives "Maya (20)". Student.average() = (80+90+100)/3 = 90.0, formatted to one decimal.

Example 2:Input:
Alex
18
60 75 90 85

Output:
Student: Alex (18) - Average: 77.5

Explanation: Person.describe() gives "Alex (18)". Student.average() = (60+75+90+85)/4 = 77.5, shown with one decimal.

---

### 54. Animal Sounds with Inheritance

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a simple class hierarchy where a base class defines a method and child classes override it. Given an animal type, print the sound it makes.

Implement:Define a base class Animal with a method speak() that returns a default string (e.g., '...').Define Dog and Cat classes that inherit from Animal and override speak() to return 'Woof' and 'Meow'. Read the animal type from input and print the result of speak().

Input Format:Input: A single line containing the animal type: 'Dog' or 'Cat'.

Output Format:Output: A single line with the sound from the corresponding class method: 'Woof' or 'Meow'.

Example 1:Input:
Dog

Output:
Woof

Explanation: The input is 'Dog'. The Dog class overrides speak() to return 'Woof', which is printed.

Example 2:Input:
Cat

Output:
Meow

Explanation: The input is 'Cat'. The Cat class overrides speak() to return 'Meow', which is printed.

---

### 55. Secure Bank Account: Encapsulated Balance

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a BankAccount class that encapsulates its data. The account number and balance must be private. Provide methods to deposit and withdraw money with validation, a method to get a masked account number (only last 4 digits visible), and a read-only way to get the current balance. Then process a sequence of commands and print outputs for each command.

Implement:Encapsulate fields: make account number and balance private; expose balance via a read-only accessor; provide deposit(amount), withdraw(amount), and get_masked_account().Process Q commands: deposit X, withdraw X, mask, balance. Print one line per command. Validation: deposit/withdraw amounts must be positive; withdrawals cannot exceed balance.

Input Format:Input:
- Line 1: account number as a string of digits.
- Line 2: initial balance (integer >= 0).
- Line 3: Q, the number of commands.
- Next Q lines: each command is one of:
  - "deposit X"
  - "withdraw X"
  - "mask"
  - "balance"

Output Format:Output:
Print exactly one line per command:
- For "deposit X": print "OK" if X > 0, else "ERROR: invalid deposit".
- For "withdraw X": print "OK" if 0  balance.
- For "mask": print the masked account number (all but last 4 chars replaced by '*'; if length

Example 1:Input:
123456789012
100
7
deposit 50
withdraw 70
withdraw 100
mask
deposit -10
balance
withdraw 80

Output:
OK
OK
ERROR: insufficient funds
********9012
ERROR: invalid deposit
80
OK

Explanation: Start with balance 100. After deposit 50 -> 150 (OK). Withdraw 70 -> 80 (OK). Withdraw 100 fails (insufficient funds). mask shows only last 4 digits: ********9012. deposit -10 is invalid. balance prints 80. withdraw 80 succeeds, leaving 0.

Example 2:Input:
9999
0
6
balance
mask
withdraw 1
deposit 0
deposit 200
withdraw 50

Output:
0
9999
ERROR: insufficient funds
ERROR: invalid deposit
OK
OK

Explanation: Initial balance is 0. balance prints 0. mask shows the number unchanged (length

---

### 56. Thermostat: Safe Temperature Setter

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a Thermostat class that encapsulates a temperature value. The temperature must be stored in a private/hidden field. Provide a setter that enforces a safe range and a getter to read it. Then, read a desired temperature from input, set it via the setter, and print the final set temperature.

Implement:Create a Thermostat class with a private temperature field and public methods set_temperature(value) and get_temperature().In set_temperature, clamp value to the range 10..30 before storing. Read one integer from input, call set_temperature, then print: "Set to X" where X is get_temperature().

Input Format:Input: A single integer on one line representing the desired temperature.

Output Format:Output: A single line: Set to X, where X is the stored temperature after clamping to the safe range.

Example 1:Input:
22

Output:
Set to 22

Explanation: 22 is within the safe range [10, 30], so it is stored and printed unchanged.

Example 2:Input:
5

Output:
Set to 10

Explanation: 5 is below the minimum of 10. The setter clamps it to 10, which is then printed.

---

### 57. Encapsulated Bank Account: Process Deposits and Withdrawals

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Implement a BankAccount class that encapsulates its balance (keep it private). Read an initial balance and a list of operations, update the account using public methods only, and print the final balance.

Implement:Keep the balance field private; do not read or modify it from outside the class.Provide deposit(amount) to add a non-negative amount.Provide withdraw(amount) to subtract an amount only if sufficient funds exist; otherwise, leave the balance unchanged.Provide get_balance() to return the current balance.Read input, process each operation in order, and output the final balance.

Input Format:Input: First line: integer initial_balance. Second line: integer N (number of operations). Next N lines: an operation in the form "deposit X" or "withdraw X", where X is a non-negative integer.

Output Format:Output: Single integer: the final balance after applying all operations.

Example 1:Input:
100
3
deposit 50
withdraw 30
withdraw 200

Output:
120

Explanation: Start with 100. Deposit 50 -> 150. Withdraw 30 -> 120. Withdraw 200 is ignored due to insufficient funds, so final balance is 120.

Example 2:Input:
0
4
deposit 10
deposit 5
withdraw 8
withdraw 20

Output:
7

Explanation: Deposits: 0 -> 10 -> 15. Withdraw 8 -> 7. Withdraw 20 cannot happen (insufficient funds), so final balance remains 7.

---

### 58. Bank Class: Manage Accounts via Commands

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a class Bank to manage simple bank accounts. Each account has an ID and an integer balance. Support opening accounts, depositing, withdrawing, transferring, and querying balances. Process a sequence of commands and print only the outputs requested by queries.

Implement:Create a class Bank with methods: open(id), deposit(id, amount), withdraw(id, amount), transfer(from_id, to_id, amount), balance(id) -> int or None, and summary() -> list of (id, balance) sorted by id.OPEN creates the account with balance 0 if it does not exist (idempotent if it already exists).DEPOSIT/WITHDRAW/TRANSFER require existing account(s). Ignore the operation if an account is missing or if funds are insufficient. Amounts must be integers >= 0; ignore invalid amounts.BALANCE prints " " if the account exists; otherwise print "ERROR". SUMMARY prints all accounts as "id:balance" sorted by id and joined by ", ", or "EMPTY" if there are no accounts.

Input Format:Input: First line: integer N, the number of commands. Next N lines: one command per line.
Commands:
- OPEN id
- DEPOSIT id amount
- WITHDRAW id amount
- TRANSFER from_id to_id amount
- BALANCE id
- SUMMARY
IDs are non-empty strings without spaces. Amount is an integer (expected >= 0).

Output Format:Output: For each BALANCE command, print either " " or "ERROR". For each SUMMARY command, print either "id:balance" pairs sorted by id and joined by ", ", or "EMPTY" if no accounts exist. Print outputs in the order the queries appear.

Example 1:Input:
10
OPEN A1
DEPOSIT A1 50
OPEN B2
TRANSFER A1 B2 20
BALANCE A1
BALANCE B2
WITHDRAW B2 5
SUMMARY
WITHDRAW A1 100
BALANCE A1

Output:
A1 30
B2 20
A1:30, B2:15
A1 30

Explanation: After transferring 20 from A1 to B2, balances are A1=30, B2=20. Withdrawing 5 from B2 yields B2=15. SUMMARY lists accounts sorted by id. The attempt to withdraw 100 from A1 is ignored due to insufficient funds, so A1 remains 30.

Example 2:Input:
8
BALANCE X
DEPOSIT X 10
OPEN X
DEPOSIT X -5
WITHDRAW X 0
TRANSFER X Y 1
SUMMARY
BALANCE X

Output:
ERROR
X:0
X 0

Explanation: BALANCE X fails before the account exists, so prints ERROR. DEPOSIT on a non-existent account is ignored. After OPEN X, the negative deposit is ignored. WITHDRAW 0 changes nothing. TRANSFER to missing Y is ignored. SUMMARY shows X:0. Finally, BALANCE X prints X 0.

---

### 59. Rectangle Class: Area and Perimeter

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a class Rectangle with width and height. Read input, construct a Rectangle, and use its methods to print the area and perimeter.

Implement:Define a class Rectangle with a constructor that takes width and height (integers).Implement area() that returns width * height.Implement perimeter() that returns 2 * (width + height).Read two integers W and H from input, create a Rectangle, and print results.

Input Format:Input: One line containing two positive integers W and H (width and height), separated by a space.

Output Format:Output: Two lines:
Area: 
Perimeter:

Example 1:Input:
5 3

Output:
Area: 15
Perimeter: 16

Explanation: 5 × 3 = 15 for the area, and 2 × (5 + 3) = 16 for the perimeter.

Example 2:Input:
7 7

Output:
Area: 49
Perimeter: 28

Explanation: 7 × 7 = 49 for the area, and 2 × (7 + 7) = 28 for the perimeter.

---

### 60. Peekable Iterator Wrapper

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a class Peekable that wraps any iterable and behaves like a standard iterator but also supports peek() to look at the next item without advancing.

Implement:Define class Peekable(iterable) with __iter__, __next__, and peek methods.peek() returns the next element without consuming it; multiple peeks return the same value until __next__ is called. Use lazy fetching (do not pre-load the entire iterable).

Input Format:Input:\n- First line: integer N (number of elements).\n- Second line: N space-separated integers.\n- Third line: integer Q (number of commands).\n- Next Q lines: each command is either PEEK or NEXT. Construct a Peekable over the given integers, then execute commands in order.

Output Format:Output:\n- For each command, print the result on its own line.\n- Print the integer value for successful PEEK or NEXT.\n- If no elements remain, print StopIteration.

Example 1:Input:
Input:\n4\n5 7 7 9\n7\nPEEK\nPEEK\nNEXT\nNEXT\nNEXT\nPEEK\nNEXT\n\nOutput:\n5\n5\n7\n7\n7\n9\n9

Output:


Explanation: The first two PEEKs show 5 without consuming it. NEXT then consumes 5. PEEK shows the next value 7. Two NEXTs consume 7 and then 7 again. PEEK shows 9 without consuming; the final NEXT consumes 9.

Example 2:Input:
Input:\n0\n\n3\nPEEK\nNEXT\nPEEK\n\nOutput:\nStopIteration\nStopIteration\nStopIteration

Output:


Explanation: With N=0, the iterator is empty from the start. Both PEEK and NEXT immediately report StopIteration.

---

### 61. OddRange: An Iterator for Odd Numbers

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Build a simple iterator class that yields all odd integers in a given inclusive range.

Implement:Define a class OddRange(start, end) that implements the iterator protocol (__iter__ returning self, and __next__ raising StopIteration when done). It should yield the next odd number each time.Read two integers start and end from input, iterate over OddRange(start, end), and print the yielded numbers in one line separated by single spaces.

Input Format:Input: Two integers start and end on a single line (start

Output Format:Output: All odd numbers in [start, end], separated by a single space. If there are none, print an empty line.

Example 1:Input:
4 9

Output:
5 7 9

Explanation: Between 4 and 9, the odd numbers are 5, 7, and 9. The iterator yields them in order.

Example 2:Input:
1 1

Output:
1

Explanation: The range includes only 1, which is odd, so the iterator yields 1.

---

### 62. Countdown Iterator

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Implement a simple iterator class that counts down from a given positive integer n to 1.

Implement:Create a class Countdown that implements the iterator protocol: __iter__ returns self and __next__ returns the next number from n down to 1, then raises StopIteration.Read an integer n from input, iterate over Countdown(n), and print all yielded numbers separated by a single space on one line.

Input Format:Input: A single integer n (n >= 1).

Output Format:Output: One line containing the numbers from n down to 1, separated by a single space.

Example 1:Input:
5

Output:
5 4 3 2 1

Explanation: The iterator yields 5, 4, 3, 2, 1 in order, then stops.

Example 2:Input:
3

Output:
3 2 1

Explanation: Starting at 3, the iterator produces 3, then 2, then 1, and stops.

---

### 63. Temporary Dict Override Context Manager

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a context manager that temporarily overrides a dictionary key and restores the original state after the with-block. Then, using the given input, for each override operation print the key's value before entering the with-block, inside the with-block, and after the with-block. If a key does not exist, treat its value as "None".

Implement:Create a class TemporaryDictOverride(d, key, value) that supports the context manager protocol.__enter__: store whether the key existed and its old value; set d[key] = value; return the dict or None.__exit__: restore the original value if it existed; otherwise delete the key from the dict.Parse input, build the initial dict, and for each override line run a with TemporaryDictOverride(...) block and print: "  ".

Input Format:Input:
- First line: integer P, the number of initial key-value pairs.
- Next P lines: two strings "key value" (no spaces inside each).
- Next line: integer Q, the number of temporary overrides.
- Next Q lines: two strings "key new_value" to override during a with-block.

Output Format:Output:
- For each of the Q overrides, output one line with three space-separated tokens:
  "  " representing the value of the key before the with-block, inside the with-block, and after it.
- Use the literal string "None" if the key is absent.

Example 1:Input:
2
color blue
size M
3
color red
material cotton
size L

Output:
blue red blue
None cotton None
M L M

Explanation: Initial dict is {color: blue, size: M}. For color: before=blue, inside=red, after=blue (restored). For material: it did not exist, so before=None; inside=cotton; after=None (deleted on exit). For size: before=M; inside=L; after=M (restored).

Example 2:Input:
0
3
a 10
b 20
a 30

Output:
None 10 None
None 20 None
None 30 None

Explanation: Start with an empty dict. Each override sets the key only inside the with-block and removes it afterward, so the before and after values are None for every operation.

---

### 64. Bannered Block

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Implement a context manager Banner that prints a header before a with-block and a footer after it. On enter, print "BEGIN {label}"; on exit, print "END {label}". The testing code will read input, create Banner(label), enter the with-block, and print each message line inside it.

Implement:Create Banner(label) as a context manager (class with __enter__/__exit__ or using contextlib.contextmanager).On __enter__, print: BEGIN {label}.On __exit__, print: END {label} and do not suppress exceptions (return False).

Input Format:Input: First line: a string label. Second line: integer N. Next N lines: messages to be printed inside the with-block.

Output Format:Output: The program prints three parts in order: the line "BEGIN {label}", then the N message lines (unchanged), then the line "END {label}".

Example 1:Input:
Sale
3
Apple
Banana
Cherry

Output:
BEGIN Sale
Apple
Banana
Cherry
END Sale

Explanation: The context manager prints BEGIN Sale on entry, the block prints the three messages, and the manager prints END Sale on exit.

Example 2:Input:
Status
1
All systems go

Output:
BEGIN Status
All systems go
END Status

Explanation: With label "Status" and one message, the manager surrounds the block's output with BEGIN/END lines.

---

### 65. Log Block: A Tiny Context Manager

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Implement a context manager log_block(label) that prints "[label] START" when entering and "[label] END" when exiting. Use it to wrap reading and processing input lines.

Implement:Create a context manager log_block(label) (via a class with __enter__/__exit__ or contextlib.contextmanager).On enter: print "[label] START". On exit: print "[label] END" (always).Read an integer n, then read n lines.Inside with log_block("LINES"): print each of the n lines uppercased, one per line, in order.

Input Format:Input: First line: integer n. Next n lines: arbitrary text lines.

Output Format:Output: Lines in this order: "[LINES] START", then the n input lines converted to uppercase (one per line), then "[LINES] END".

Example 1:Input:
3
hello
world
context

Output:
[LINES] START
HELLO
WORLD
CONTEXT
[LINES] END

Explanation: The context manager prints start and end messages for the block labeled LINES, and the three input lines are printed in uppercase inside the block.

Example 2:Input:
0

Output:
[LINES] START
[LINES] END

Explanation: With n = 0, there are no lines to process; only the start and end messages from the context manager are printed.

---

### 66. Build an Adder with Closures

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Write a function create_adder(n) that returns a function add(x) which returns x + n. Read an integer n and a list of integers, use the closure to add n to each value, and print the results.

Implement:Define create_adder(n) that returns a function which adds n to its input (use a closure, no globals).Read input, build the closure, map it over the list, and print the results space-separated.

Input Format:Input: First line: an integer n. Second line: space-separated integers representing the list.

Output Format:Output: A single line of space-separated integers, each being original value + n.

Example 1:Input:
5
1 2 3

Output:
6 7 8

Explanation: n=5; the closure adds 5 to each number: 1+5=6, 2+5=7, 3+5=8.

Example 2:Input:
-2
10 0 -2

Output:
8 -2 -4

Explanation: n=-2; adding -2 yields 10-2=8, 0-2=-2, -2-2=-4.

---

### 67. Closure Counter: Next Numbers

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a function make_counter(start) that returns another function. The returned function, when called, returns the current count (starting at start) and then increments it by 1. Use this closure to produce a sequence of k numbers.

Implement:Write make_counter(start) that captures and updates the count variable across calls.Read integers s and k, create the counter, call it k times, and print the results space-separated on one line.

Input Format:Input: A single line with two integers: s k — where s is the starting value and k is the number of times to call the counter.

Output Format:Output: Print k integers: the values returned by successive calls to the closure, separated by a single space.

Example 1:Input:
5 4

Output:
5 6 7 8

Explanation: The counter starts at 5. Four calls return: 5, then 6, then 7, then 8.

Example 2:Input:
-2 3

Output:
-2 -1 0

Explanation: Starting at -2, three calls to the closure yield -2, -1, and 0.

---

### 68. Counter Factory with Closure

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement createCounter(initial, step) that returns a function closing over a private number. The returned function accepts commands to update/read the hidden value and returns the current value after each command. Use it to process a list of commands.

Implement:Create createCounter(initial, step) that returns a function counter(cmd, x?) using a closure to keep state; it must support: inc (+= step), dec (-= step), add x (+= x), get (no change), reset (value = initial), returning the current value each time.Read input, create the closure once from the first line, then execute Q commands by calling the returned function and print each result on its own line. Do not use global variables or classes to store the state.

Input Format:Input: Line 1: two integers initial and step. Line 2: integer Q (number of commands). Next Q lines: one command per line, each being one of: inc, dec, get, reset, or add x (where x is an integer and may be negative).

Output Format:Output: Print Q lines. Each line is the integer returned by the closure after executing the corresponding command.

Example 1:Input:
5 2
6
inc
inc
dec
add 10
get
reset

Output:
7
9
7
17
17
5

Explanation: Start at 5 with step 2. inc -> 7, inc -> 9, dec -> 7, add 10 -> 17, get -> 17, reset -> 5.

Example 2:Input:
0 3
5
get
add -4
inc
reset
dec

Output:
0
-4
-1
0
-3

Explanation: Start at 0 with step 3. get -> 0, add -4 -> -4, inc -> -1, reset -> 0, dec -> -3.

---

### 69. Square Odd Numbers with a Generator Expression

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a single line of space-separated integers, output the squares of only the odd numbers in the same order, separated by spaces. Use a generator expression for the transformation and filtering.

Implement:Use a generator expression to filter odd numbers and square them.If there are no odd numbers, print "None"; otherwise print the squared values separated by spaces.

Input Format:Input: One line containing space-separated integers.

Output Format:Output: One line with the squares of the odd integers separated by spaces. If no odd integers exist, output "None".

Example 1:Input:
1 2 3 4 5

Output:
1 9 25

Explanation: Odd numbers are 1, 3, and 5. Their squares are 1, 9, and 25, printed in order.

Example 2:Input:
2 4 6 8

Output:
None

Explanation: There are no odd numbers, so the output is "None".

---

### 70. Round-Robin Iterator for Multiple Lists

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a round-robin iterator over N lists of integers. It should iterate by taking one element from each non-empty list in turn, skipping exhausted lists, until all elements are yielded. Read commands to drive the iterator and print results.

Implement:Create a RoundRobinIterator that accepts a list of lists of integers.Provide methods has_next() -> bool and next() -> int.Do not pre-flatten the input; iterate lazily using an index/queue of active lists.Correctly handle empty lists and lists of different lengths.

Input Format:Input: First line: integer N. Next N lines: each line contains zero or more space-separated integers (an empty line means an empty list). Next line: integer Q. Next Q lines: each is either NEXT or HAS_NEXT. It is guaranteed NEXT is never called when no elements remain.

Output Format:Output: For each command, print on its own line: the next integer for NEXT, or true/false for HAS_NEXT.

Example 1:Input:
3
1 2 3
9 8
4 5 6 7
10
HAS_NEXT
NEXT
NEXT
NEXT
NEXT
HAS_NEXT
NEXT
NEXT
NEXT
HAS_NEXT

Output:
true
1
9
4
2
true
8
5
3
true

Explanation: The round-robin order is 1, 9, 4, 2, 8, 5, 3, 6, 7. The commands consume the first 7 values while checking availability in between; the final HAS_NEXT is true because 6 and 7 remain.

Example 2:Input:
4
10 20

-5
7 8 9 10 11
9
HAS_NEXT
NEXT
NEXT
NEXT
NEXT
NEXT
NEXT
NEXT
HAS_NEXT

Output:
true
10
-5
7
20
8
9
10
true

Explanation: Empty lists are skipped. The merged order is 10, -5, 7, 20, 8, 9, 10, 11. After seven NEXT calls, one element (11) remains, so the last HAS_NEXT is true.

---

### 71. Sum Areas by Type (Using isinstance)

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Build a small shape system and compute the total area of rectangles (including squares) and circles. Treat Square as a Rectangle using isinstance, not by checking type codes.

Implement:Create a base class Shape with an area() method.Create subclasses: Rectangle(w, h), Square(side) that inherits from Rectangle, Circle(r), and Triangle(a, b, c).Implement function compute_totals and parse input and instantiate the correct shape for each line.Use isinstance(obj, Rectangle) to include both Rectangle and Square in the rectangle-area total.Use isinstance(obj, Circle) for the circle-area total and isinstance(obj, Triangle) to count triangles.Output totals rounded to 2 decimal places; do not rely on type strings to distinguish classes.

Input Format:Input: First line: an integer N. Next N lines: one shape per line using a type code followed by its parameters.
- C r  -> Circle with radius r
- R w h -> Rectangle with width w and height h
- S s -> Square with side s
- T a b c -> Triangle with sides a, b, c
Numbers can be integers or decimals.

Output Format:Output: A single line with three fields separated by spaces:
rect_area= circle_area= triangles_ignored=

Example 1:Input:
5
R 3 4
S 2
C 1
T 3 4 5
S 1.5

Output:
rect_area=18.25 circle_area=3.14 triangles_ignored=1

Explanation: Rectangle area: 3*4=12. Square areas: 2*2=4 and 1.5*1.5=2.25. Total rectangle+square area = 18.25. Circle area: pi*1^2 ≈ 3.14. One triangle is present but excluded from area totals, so triangles_ignored=1.

Example 2:Input:
4
C 2.5
R 10 0.2
T 2 2 3
S 3

Output:
rect_area=11.00 circle_area=19.63 triangles_ignored=1

Explanation: Rectangle: 10*0.2=2.00. Square: 3*3=9.00. Total = 11.00. Circle: pi*2.5^2 ≈ 19.63. One triangle is present and excluded, so triangles_ignored=1.

---

### 72. Normalize Mixed Date Formats in Text

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given a single line of text, find all dates in these formats: DD/MM/YYYY, DD-MM-YYYY, and YYYY.MM.DD (day and month are two digits, year is four digits). Replace each with the normalized format YYYY-MM-DD without altering other text.

Implement:Use regular expressions with capturing groups to detect the three date formats and reorder captured parts to YYYY-MM-DD (you may perform multiple substitutions, one per format).Ensure matches occur at non-digit boundaries to avoid partial matches inside longer digit sequences; replace all occurrences while preserving the rest of the text.

Input Format:Input: A single line of text that may contain zero or more dates in the specified formats.

Output Format:Output: The same line with all detected dates converted to YYYY-MM-DD. If no dates are found, output the original line unchanged.

Example 1:Input:
We met on 03/07/2021 and again on 2021.07.04.

Output:
We met on 2021-07-03 and again on 2021-07-04.

Explanation: 03/07/2021 (DD/MM/YYYY) becomes 2021-07-03 and 2021.07.04 (YYYY.MM.DD) becomes 2021-07-04; other text remains unchanged.

Example 2:Input:
Deadlines: 12-11-2020, 13-11-2020; old: 2019.12.31.

Output:
Deadlines: 2020-11-12, 2020-11-13; old: 2019-12-31.

Explanation: Both DD-MM-YYYY dates are converted by reordering to YYYY-MM-DD, and the YYYY.MM.DD date is normalized; punctuation and spacing are preserved.

---

### 73. Extract Hashtags from Text

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a line of text, use a regular expression to find all hashtags. A hashtag starts with '#' and is followed by one or more letters, digits, or underscores. Print each hashtag (without the '#') in the order they appear. If none are found, print 'None'.

Implement:Use a regular expression to match hashtags as #([A-Za-z0-9_]+).Output each captured hashtag (without '#') on a new line, or 'None' if there are no matches.

Input Format:Input: A single line of text.

Output Format:Output: Each extracted hashtag (without the '#') on its own line in order of appearance. If there are no hashtags, output 'None'.

Example 1:Input:
Hello World! #Welcome to the #Regex_101 challenge. Are you #ready?

Output:
Welcome
Regex_101
ready

Explanation: The valid hashtags are #Welcome, #Regex_101, and #ready. Trailing punctuation is not part of the match, so the outputs are 'Welcome', 'Regex_101', and 'ready'.

Example 2:Input:
No tags here, just text.

Output:
None

Explanation: There are no substrings matching the hashtag pattern, so the output is 'None'.

---

### 74. Count Whole-Word Matches Using Regex

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a target word and a line of text, count how many times the target appears as a whole word (case-insensitive) using regular expressions.

Implement:Use a case-insensitive regular expression with word boundaries to match the target word as a whole word.Return 0 if there are no matches; do not count substrings inside longer words.

Input Format:Input: Two lines — first line is the target word (no spaces). Second line is the text to search.

Output Format:Output: A single integer: the count of whole-word occurrences (case-insensitive).

Example 1:Input:
apple
I like Apple pie, green apples, and apple.

Output:
2

Explanation: "Apple" and "apple" match as whole words (case-insensitive). "apples" does not match because it is part of a longer word.

Example 2:Input:
the
The theatre is near the river.

Output:
2

Explanation: "The" at the start and "the" before "river" match as whole words. "theatre" is not counted because the target is not a whole word there.

---

### 75. Safe Division with a Custom Context Manager

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Implement a context manager named suppress_zero_division that suppresses ZeroDivisionError and, when suppression happens, prints "Cannot divide by zero". Use it in a with-block to safely perform integer division of two input numbers and print the result if no error occurs.

Implement:Create a class suppress_zero_division with __enter__ and __exit__ methods; in __exit__, if a ZeroDivisionError occurred, print "Cannot divide by zero" and return True to suppress it.Read two integers a and b, then inside with suppress_zero_division(): print a // b.

Input Format:Input: Two integers a and b on a single line, separated by a space.

Output Format:Output: If b is not zero, print the integer result of a // b. If b is zero, print "Cannot divide by zero".

Example 1:Input:
8 2

Output:
4

Explanation: 8 // 2 equals 4, so no exception occurs and the result is printed inside the with-block.

Example 2:Input:
5 0

Output:
Cannot divide by zero

Explanation: Division by zero raises ZeroDivisionError. The context manager suppresses it and prints the message instead of crashing.

---

### 76. Counter Factory with Hidden State

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a function makeCounter(start, step) that uses closures to keep an internal counter and step private. The factory must return functions that operate on the same hidden state to support next, set_step, reset, and peek operations, and process a series of commands accordingly.

Implement:Use closures to encapsulate current and step; do not use global variables or classes.Expose operations via returned closures (or an equivalent callable/dispatch structure): next -> increment by step and return, set_step x -> update step, reset y -> set current to y, peek -> return current without changing.

Input Format:Input: First line: two integers start and step. Second line: integer Q, the number of commands. Next Q lines: one command per line, each being one of: next, set_step x, reset y, or peek.

Output Format:Output: For each command that returns a value (next, peek), print the result on its own line in the same order as the commands are processed.

Example 1:Input:
5 2
7
next
next
peek
set_step 3
next
reset 0
next

Output:
7
9
9
12
3

Explanation: Start=5, step=2. next -> 7, next -> 9, peek -> 9. set_step 3 updates step. next -> 12. reset 0 sets current to 0. next -> 3 using step=3. Only next and peek produce output, one per line.

Example 2:Input:
0 1
8
peek
set_step -2
next
next
set_step 5
reset 10
next
peek

Output:
0
-2
-4
15
15

Explanation: Start=0, step=1. peek -> 0. step becomes -2. next -> -2, next -> -4. step becomes 5, reset to 10. next -> 15, peek -> 15. Outputs correspond to next/peek calls only.

---

### 77. Adder Factory Using Closures

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a function factory using a closure. Define a function make_adder(b) that returns another function which, when called with x, returns x + b. Use it to add the same number to a list of inputs.

Implement:Define make_adder(b) that returns a function add(x) = x + b (use a closure to capture b).Read input, create the adder with b, apply it to each number in the second line, and print the results space-separated.

Input Format:Input: The first line contains an integer b (the value to add). The second line contains space-separated integers.

Output Format:Output: A single line with the transformed integers (each original value plus b), printed in the same order and separated by single spaces.

Example 1:Input:
3
10 0 -2

Output:
13 3 1

Explanation: The closure adds 3 to each number: 10+3=13, 0+3=3, -2+3=1.

Example 2:Input:
-5
7 5

Output:
2 0

Explanation: The closure adds -5 to each number: 7+(-5)=2 and 5+(-5)=0.

---

### 78. Distinct Same-Ends Words: Sum of Squares

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given a threshold L and M lines of text, compute the sum of squared lengths of all distinct words that are longer than L and whose first and last letters are the same. Words are case-insensitive and consist only of letters A–Z or a–z. Treat words as distinct based on their lowercase form. Use generator expressions to stream, filter, and transform the data.

Implement:Implement a solve() function that reads input from stdin and writes the result to stdout.Tokenize each line into words as contiguous alphabetic sequences (A–Z, a–z); ignore punctuation and digits.Normalize words to lowercase and consider each distinct word only once.Select words with length > L and whose first and last characters match.Compute the result as the sum of (length(word) ** 2) over the distinct selected words.Use at least two generator expressions to process the stream lazily (e.g., for tokenization across lines and for filtering/mapping). Avoid building large intermediate lists.

Input Format:Input:\n- First line: integer L (threshold).\n- Second line: integer M (number of text lines).\n- Next M lines: arbitrary text. Words are sequences of letters A–Z or a–z; case is ignored.

Output Format:Output:\n- A single integer: the sum of squared lengths of all distinct, case-insensitive words that are longer than L and have the same first and last letter.

Example 1:Input:
3
3
Madam, Arora teaches malayalam
Level up your radar!
Stats and solos are seldom level.

Output:
231

Explanation: Distinct qualifying words (case-insensitive) are: madam (5), arora (5), malayalam (9), level (5), radar (5), stats (5), solos (5). Sum of squares: 25 + 25 + 81 + 25 + 25 + 25 + 25 = 231.

Example 2:Input:
3
2
Abba went to see Anna at noon.
An abba song echoed at noon noon!

Output:
48

Explanation: Distinct qualifying words are: abba (4), anna (4), noon (4). Each length &gt; 3 and first = last. Sum of squares: 16 + 16 + 16 = 48.

---

### 79. Max Polynomial via Generator Expression

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given the coefficients of a polynomial (from constant term upward) and a list of x values, evaluate the polynomial for each x using a generator expression and find the x that gives the maximum value. If multiple x tie for the maximum, choose the smallest such x.

Implement:Compute P(x) = sum(c_i * x**i) using a generator expression with enumerate (no intermediate lists).Output the x with the highest P(x) and the corresponding value; on ties, pick the smallest x.

Input Format:Input: Line 1: space-separated integers c0 c1 ... cd (polynomial coefficients).
Line 2: integer n (number of x values).
Line 3: n space-separated integers x1 x2 ... xn.

Output Format:Output: Two space-separated integers: best_x best_value.

Example 1:Input:
2 -1 3
5
-2 -1 0 1 2

Output:
-2 16

Explanation: P(x) = 2 + (-1)*x + 3*x^2. Values: P(-2)=16, P(-1)=6, P(0)=2, P(1)=4, P(2)=12. The maximum is 16 at x = -2, so output "-2 16".

Example 2:Input:
0 0 1
3
-2 2 0

Output:
-2 4

Explanation: P(x) = x^2. Values: P(-2)=4, P(2)=4, P(0)=0. The maximum value 4 occurs at x = -2 and x = 2; choose the smallest x, which is -2.

---

### 80. Sum of Cubes of Positive Odd Numbers

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a line of integers, compute the sum of cubes of all numbers that are both positive and odd. Use a generator expression to do this concisely.

Implement:Read a single line of space-separated integers from standard input.Use a generator expression to produce n**3 for each n that is positive and odd (n > 0 and n % 2 == 1).Pass the generator to sum() and print the result as an integer (no extra text).

Input Format:Input: One line with space-separated integers (e.g., "5 2 -3 0 1 4 7").

Output Format:Output: A single integer — the sum of cubes of all positive odd numbers from the input. If none, print 0.

Example 1:Input:
5 2 -3 0 1 4 7

Output:
469

Explanation: Positive odd numbers are 5, 1, and 7. Cubes: 125, 1, 343. Sum = 125 + 1 + 343 = 469.

Example 2:Input:
2 4 -5 -7 3

Output:
27

Explanation: Only 3 is positive and odd. 3^3 = 27, so the result is 27.

---

### 81. Round-Robin Merge Generator

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Write a generator function round_robin(iterables) that yields items by taking one from each iterable in turn, skipping any iterables that are exhausted, until all are exhausted. Use it to merge the given sequences.

Implement:Define round_robin(iterables) as a true generator (use yield) that does not pre-materialize inputs and works with any iterables.Read input, build the list of iterables from each line, pass them to round_robin, and print yielded items on one line separated by spaces.

Input Format:Input: First line: integer N (number of sequences). Next N lines: each line has zero or more space-separated tokens (treat them as strings).

Output Format:Output: One line with the round-robin merged sequence, tokens separated by single spaces. If no tokens are produced, print an empty line.

Example 1:Input:
3
a b c
1 2
X Y Z W

Output:
a 1 X b 2 Y c Z W

Explanation: Take one from each sequence in turn: a (1st), 1 (2nd), X (3rd), then b, 2, Y, then c, skip exhausted 2nd, take Z, then W from the 3rd. Stop when all are exhausted.

Example 2:Input:
3
hello world
one
X Y

Output:
hello one X world Y

Explanation: Round-robin order: hello (1st), one (2nd), X (3rd), then world (1st), Y (3rd). The 2nd sequence has no more items after 'one', so it is skipped.

---

### 82. Sliding Window Sums Generator

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a generator that yields the sum of each contiguous window of size k over a list of integers, and use it to print all window sums in order.

Implement:Write a generator function window_sums(nums, k) that yields the sum of each length-k window in nums, from left to right.Use a rolling sum (add the incoming element and subtract the outgoing one) and yield on the fly without building intermediate lists.

Input Format:Input: Two lines.
- Line 1: Two integers N and K (1 ≤ K ≤ N).
- Line 2: N space-separated integers.

Output Format:Output: A single line with all window sums, space-separated, in order.

Example 1:Input:
7 3
2 1 5 1 3 2 1

Output:
8 7 9 6 6

Explanation: Windows of size 3 are [2,1,5]=8, [1,5,1]=7, [5,1,3]=9, [1,3,2]=6, [3,2,1]=6. The generator yields these sums in order.

Example 2:Input:
5 5
10 -2 3 0 4

Output:
15

Explanation: Only one window of size 5 exists: [10,-2,3,0,4] with sum 15, which the generator yields once.

---

### 83. Squares Up To N (Generator)

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Write a generator function squares_up_to(limit) that yields perfect squares starting from 1 (1, 4, 9, ...) in increasing order, stopping when the next square would exceed limit. Read an integer N and print the yielded values in one line, separated by spaces.

Implement:Define squares_up_to(limit) as a generator that yields k*k for k = 1, 2, ... while k*k Read N from input and print the generator's values space-separated on a single line (print an empty line if nothing is yielded).

Input Format:Input: A single integer N.

Output Format:Output: One line containing the yielded squares separated by single spaces. If no values are yielded, output an empty line.

Example 1:Input:
20

Output:
1 4 9 16

Explanation: Squares are 1, 4, 9, 16, 25,... and 25 > 20, so the generator yields 1 4 9 16.

Example 2:Input:
1

Output:
1

Explanation: Only 1^2 = 1 is

---

### 84. Running Totals with a Generator

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Write a generator function named prefix_sums(nums) that yields the running total of a sequence of integers. Then use it to process input and print the cumulative sums.

Implement:Define a generator prefix_sums(nums) that yields the cumulative sum after each number.Read input as specified, use the generator, and print all yielded values space-separated on one line.

Input Format:Input: The first line contains an integer n (n >= 0). The second line contains n space-separated integers. If n = 0, the second line may be empty.

Output Format:Output: Print the cumulative sums produced by the generator as space-separated integers on a single line. If n = 0, print nothing.

Example 1:Input:
5
1 2 3 4 5

Output:
1 3 6 10 15

Explanation: The running totals are 1, 1+2=3, 3+3=6, 6+4=10, 10+5=15.

Example 2:Input:
4
2 -1 3 0

Output:
2 1 4 4

Explanation: Cumulative sums: 2, 2+(-1)=1, 1+3=4, 4+0=4.

---

### 85. Even Index Iterator

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Implement a custom iterator that yields elements at even indices (0, 2, 4, ...) of a given list and use it to print those elements.

Implement:Create a class EvenIndexIterator that follows the iterator protocol (e.g., __iter__ and __next__) and returns items at indices 0, 2, 4, ... from a provided sequence.Read input, construct the iterator with the given list, iterate over it, and print the yielded elements in one line separated by a single space.

Input Format:Input: The first line contains an integer n (the number of elements). The second line contains n space-separated integers.

Output Format:Output: Print the elements at even indices (0-based) on a single line separated by a space. If there are no elements, print an empty line.

Example 1:Input:
5
10 20 30 40 50

Output:
10 30 50

Explanation: The elements at indices 0, 2, 4 are 10, 30, and 50, which the iterator yields in order.

Example 2:Input:
4
7 8 9 10

Output:
7 9

Explanation: The elements at indices 0 and 2 are 7 and 9, so those are printed.

---

### 86. Reverse Characters Iterator

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a custom iterator class ReverseStringIterator that iterates over a given string from the last character to the first. Read a single word from input, use the iterator to traverse it, and print the characters in reverse order separated by a single space.

Implement:Define a class ReverseStringIterator with __init__(self, s), __iter__(self) returning self, and __next__(self) returning the next character in reverse, raising StopIteration when done.Read the input word, iterate using ReverseStringIterator, and print the characters in one line separated by a single space (no trailing spaces).Do not use built-in reversed() or slicing like s[::-1]; rely on your iterator.

Input Format:Input: A single word (no spaces) on one line.

Output Format:Output: One line with the characters of the word in reverse order, separated by a single space.

Example 1:Input:
code

Output:
e d o c

Explanation: The iterator visits 'e', 'd', 'o', 'c' in that order, which are printed with spaces.

Example 2:Input:
Hi!

Output:
! i H

Explanation: Starting from the end: '!', 'i', 'H' are yielded by the iterator and printed with spaces.

---

### 87. Divisible Sum Pairs Across Two Lists

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given two integer lists A and B and an integer m, generate all pairs (a,b) with a from A and b from B such that a

Implement:Use a nested list comprehension to construct the list of valid "a,b" strings without explicit loops.Keep the solution functional (no mutation); you may compose comprehensions and conditional filters.

Input Format:Input: Three lines:
- Line 1: Space-separated integers for list A.
- Line 2: Space-separated integers for list B.
- Line 3: A single integer m (m > 0).

Output Format:Output: A single line with valid pairs formatted as "a,b" separated by spaces, or "None" if there are no valid pairs.

Example 1:Input:
1 2 3 4
5 6 7
3

Output:
1,5 2,7 3,6 4,5

Explanation: Valid pairs in A×B with a

Example 2:Input:
2 4
1 3
4

Output:
None

Explanation: No pair satisfies both conditions: either a

---

### 88. Top-3 Even Averages per Sensor

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given several sensors and their integer readings, compute the floor of the average of each sensor’s three largest even readings. Only include sensors that have at least three even readings. Output the results sorted by sensor ID.

Implement:Use list comprehensions to parse each line, filter even readings, and select the top three values.Avoid explicit loops where possible; rely on comprehensions and built-in functions.

Input Format:Input: The first line contains an integer S (number of sensors). Each of the next S lines has the format "ID: v1 v2 v3 ...", where ID is a string (no spaces) and v1, v2, ... are integers separated by single spaces.

Output Format:Output: Print one line per qualifying sensor in ascending lexicographic order of ID. Each line must be "ID average" where average is the floor of the mean of the three largest even readings. If no sensor qualifies, print "None".

Example 1:Input:
4
A1: 2 4 6 8
B2: 3 5 7 9
C3: 10 10 2
D4: 6 4 2 0 12

Output:
A1 6
C3 7
D4 7

Explanation: A1 has even readings [2,4,6,8] → top three [8,6,4] → (8+6+4)//3 = 6. B2 has no evens, skipped. C3 has [10,10,2] → (10+10+2)//3 = 7. D4 has [6,4,2,0,12] → top three [12,6,4] → (12+6+4)//3 = 7. Sorted by ID: A1, C3, D4.

Example 2:Input:
2
X: 1 3 5 7
Y: 2 4

Output:
None

Explanation: X has no even readings and Y has only two even readings, so no sensor meets the requirement of at least three even values.

---

### 89. Square Even Numbers Using List Comprehension

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read a line of integers and output a list containing the squares of the even numbers, in the same order, using a list comprehension.

Implement:Use a single list comprehension to filter even numbers and square them.Avoid explicit loops and built-in functions like map/filter; just print the resulting list.

Input Format:Input: One line with space-separated integers (e.g., "1 2 3 4").

Output Format:Output: A list of integers representing the squares of the even numbers, printed like a Python list (e.g., "[4, 16]"). If there are no even numbers, print "[]".

Example 1:Input:
1 2 3 4 5 6

Output:
[4, 16, 36]

Explanation: The even numbers are 2, 4, and 6. Their squares are 4, 16, and 36, so the output list is [4, 16, 36].

Example 2:Input:
-2 0 7 9

Output:
[4, 0]

Explanation: The even numbers are -2 and 0. Squaring them gives 4 and 0, so the output is [4, 0].

---

### 90. Square Positive Odds with a List Comprehension

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Using a list comprehension, read one line of space-separated integers and output a Python-style list containing the squares of all positive odd numbers, in the same order.

Implement:Use a single list comprehension to both filter (positive and odd) and transform (square).Print the result exactly as [a, b, c] with commas and spaces; print [] if no numbers qualify.

Input Format:Input: One line with space-separated integers (e.g., 3 -2 5 0 4 7).

Output Format:Output: One line: a Python-style list showing the squares of positive odd numbers from the input, in order (e.g., [9, 25, 49]).

Example 1:Input:
3 -2 5 0 4 7

Output:
[9, 25, 49]

Explanation: Positive odd numbers are 3, 5, and 7. Their squares are 9, 25, and 49, so the list is [9, 25, 49].

Example 2:Input:
1 2 3 4

Output:
[1, 9]

Explanation: Positive odd numbers are 1 and 3. Their squares are 1 and 9, so the output is [1, 9].

---

### 91. Aggregate Directory Sizes from Nested JSON

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given a nested JSON representing a directory tree, compute the total file size for every directory path. A directory’s total size includes sizes of its own files and all files in its subdirectories.

Implement:Parse the nested JSON object describing the root directory.Traverse the structure (recursively or using a stack) to accumulate sizes for each directory.Build paths by joining directory names with '/', starting from the root name (e.g., root/photos/vacation).Treat missing 'files' or 'dirs' fields as empty arrays.Output a JSON array sorted lexicographically by 'path'.

Input Format:Input: A single JSON object with fields: 'name' (string), optional 'files' (array of objects with 'name' and numeric 'size'), and optional 'dirs' (array of nested directory objects). Whitespace is arbitrary.

Output Format:Output: A JSON array of objects, each with 'path' (string) and 'totalSize' (number). The array must be sorted by 'path' ascending.

Example 1:Input:
{
  "name": "root",
  "files": [
    { "name": "a.txt", "size": 100 },
    { "name": "b.txt", "size": 50 }
  ],
  "dirs": [
    {
      "name": "docs",
      "files": [ { "name": "readme.md", "size": 10 } ]
    }
  ]
}

Output:
[
  { "path": "root", "totalSize": 160 },
  { "path": "root/docs", "totalSize": 10 }
]

Explanation: 'root' has files totaling 150 and a subdirectory 'docs' with 10, so 150 + 10 = 160. 'root/docs' contains only 'readme.md' (10). Output is sorted by path.

Example 2:Input:
{
  "name": "home",
  "dirs": [
    {
      "name": "music",
      "files": [
        { "name": "song1.mp3", "size": 3000 },
        { "name": "song2.mp3", "size": 2500 }
      ]
    },
    {
      "name": "photos",
      "files": [ { "name": "img1.jpg", "size": 800 } ],
      "dirs": [
        {
          "name": "vacation",
          "files": [
            { "name": "img2.jpg", "size": 1200 },
            { "name": "img3.jpg", "size": 700 }
          ],
          "dirs": [
            { "name": "raw", "files": [ { "name": "img4.raw", "size": 5000 } ] }
          ]
        }
      ]
    }
  ],
  "files": [ { "name": "notes.txt", "size": 5 } ]
}

Output:
[
  { "path": "home", "totalSize": 13205 },
  { "path": "home/music", "totalSize": 5500 },
  { "path": "home/photos", "totalSize": 7700 },
  { "path": "home/photos/vacation", "totalSize": 6900 },
  { "path": "home/photos/vacation/raw", "totalSize": 5000 }
]

Explanation: music = 3000 + 2500 = 5500. photos = 800 + vacation(1200 + 700 + raw(5000)) = 7700. vacation = 1200 + 700 + 5000 = 6900. raw = 5000. home = notes(5) + music(5500) + photos(7700) = 13205. Paths are sorted lexicographically.

---

### 92. Minimum In-Stock Price by Category

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given a nested product catalog JSON, compute the lowest price of any in-stock variant for each category and return a JSON object mapping category names to those prices. If a category has no in-stock variants, return null for that category.

Implement:Parse the nested JSON and collect 'price' values where 'in_stock' is true within each category's items and variants.Produce a JSON object mapping each category 'name' to the minimum in-stock price, or null if none exist.

Input Format:Input: One JSON object read from standard input with key 'catalog' (array). Each element has: name (string), items (array of objects). Each item has: variants (array of objects with price (number) and in_stock (boolean)).

Output Format:Output: A JSON object where each key is a category name and each value is the lowest in-stock price (number) for that category, or null if there is no in-stock variant.

Example 1:Input:
{
  "catalog": [
    {
      "name": "Books",
      "items": [
        {"id": 1, "variants": [{"price": 12.99, "in_stock": false}, {"price": 9.5, "in_stock": true}]},
        {"id": 2, "variants": [{"price": 15, "in_stock": true}]}
      ]
    },
    {
      "name": "Gadgets",
      "items": [
        {"id": 10, "variants": [{"price": 199.99, "in_stock": false}]},
        {"id": 11, "variants": [{"price": 49.99, "in_stock": true}, {"price": 39.99, "in_stock": true}]}
      ]
    }
  ]
}

Output:
{"Books": 9.5, "Gadgets": 39.99}

Explanation: In 'Books', in-stock prices are 9.5 and 15, so the minimum is 9.5. In 'Gadgets', in-stock prices are 49.99 and 39.99, so the minimum is 39.99.

Example 2:Input:
{
  "catalog": [
    {
      "name": "Toys",
      "items": [
        {"id": 1, "variants": [{"price": 20, "in_stock": false}]}
      ]
    },
    {
      "name": "Clothing",
      "items": [
        {"id": 2, "variants": [{"price": 30, "in_stock": true}]},
        {"id": 3, "variants": [{"price": 25, "in_stock": true}, {"price": 28, "in_stock": true}]}
      ]
    }
  ]
}

Output:
{"Toys": null, "Clothing": 25}

Explanation: 'Toys' has no in-stock variants, so it maps to null. 'Clothing' has in-stock prices 30, 25, and 28; the minimum is 25.

---

### 93. Format Full Name and City from Nested JSON

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Parse a nested JSON object describing a user and print "first last - city". If the city is missing, print "Unknown" instead of the city.

Implement:Parse the JSON input and navigate to user.first, user.last, and user.address.city.Output the string: first + " " + last + " - " + (city or "Unknown" if city is absent or empty).

Input Format:Input: A single line containing a JSON object with key "user". The "user" object has string fields "first" and "last", and an "address" object that may include a string field "city".

Output Format:Output: One line in the format: first last - city. If city is not present or empty, use Unknown.

Example 1:Input:
{"user":{"first":"Ada","last":"Lovelace","address":{"city":"London","zip":"SW1A"}}}

Output:
Ada Lovelace - London

Explanation: The city field exists and is "London", so the output combines first and last names with the city.

Example 2:Input:
{"user":{"first":"Linus","last":"Torvalds","address":{}}}

Output:
Linus Torvalds - Unknown

Explanation: The city field is missing inside address, so "Unknown" is used for the city.

---

### 94. Extract User Info from Nested JSON

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Parse a nested JSON object and print the user's full name, city, and primary color in a single line.

Implement:Read one line of input as a JSON object and access user.name.first, user.name.last, user.contact.address.city, and settings.theme.primaryColor.Print them in the exact format: "  -  - ".

Input Format:Input: A single line JSON object with keys: user.name.first, user.name.last, user.contact.address.city, and settings.theme.primaryColor.

Output Format:Output: One line: "  -  - ".

Example 1:Input:
{"user":{"name":{"first":"Maya","last":"Singh"},"contact":{"address":{"city":"Pune"}}},"settings":{"theme":{"primaryColor":"#FF8800"}}}

Output:
Maya Singh - Pune - #FF8800

Explanation: From the nested paths, first=\"Maya\", last=\"Singh\", city=\"Pune\", and primaryColor=\"#FF8800\" are extracted and joined with hyphens.

Example 2:Input:
{"user":{"name":{"first":"Liam","last":"Ng"},"contact":{"address":{"city":"Auckland"}}},"settings":{"theme":{"primaryColor":"#3366FF"}}}

Output:
Liam Ng - Auckland - #3366FF

Explanation: The program reads nested values (\"Liam\", \"Ng\", \"Auckland\", and \"#3366FF\") and prints them in the required format.

---

### 95. Sum Paid Amounts by Currency

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given a JSON array of order objects, parse it and compute the total amount for orders with status "paid", grouped by currency. Amounts may be numbers or numeric strings. Ignore orders with missing/invalid amount or currency.

Implement:Safely parse the input as JSON; if the top-level value is not an array or parsing fails, output "INVALID".Treat status case-insensitively and include only orders with status "paid".Accept amount as a number or a numeric string (e.g., "30"); skip non-numeric values.Currency must be a non-empty string; skip otherwise.Sum amounts by currency and output a JSON object with keys sorted lexicographically; if no valid paid orders exist, output {}.

Input Format:Input: A single JSON array (possibly multi-line) of order objects. Each object may include fields: "status" (string), "amount" (number or numeric string), and "currency" (string).

Output Format:Output: A single line containing either a JSON object mapping currency codes to summed amounts (keys sorted), or the string "INVALID" if the input is not a valid JSON array.

Example 1:Input:
[
  {"id": 1, "status": "paid", "amount": 20, "currency": "USD"},
  {"id": 2, "status": "Paid", "amount": "30", "currency": "USD"},
  {"id": 3, "status": "pending", "amount": 50, "currency": "EUR"},
  {"id": 4, "status": "paid", "amount": "10", "currency": "EUR"},
  {"id": 5, "status": "PAID", "amount": "not-a-number", "currency": "USD"},
  {"id": 6, "status": "paid", "amount": 5, "currency": ""}
]

Output:
{"EUR": 10, "USD": 50}

Explanation: Orders 1, 2, and 4 are counted (status "paid" case-insensitive with valid numeric amounts and non-empty currency). USD total is 20 + 30 = 50; EUR total is 10. Order 5 is skipped (amount not numeric). Order 6 is skipped (empty currency). Keys are sorted: EUR then USD.

Example 2:Input:
[
  {"status": "pending", "amount": 12, "currency": "USD"},
  {"status": "PAID", "amount": "7.5", "currency": null},
  {"status": "paid", "amount": "2.5x", "currency": "EUR"}
]

Output:
{}

Explanation: No valid paid orders to sum: the second has null currency, and the third has a non-numeric amount. Therefore, the result is an empty JSON object.

---

### 96. Count Hobbies from JSON

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read a JSON string representing a person and print the person's name followed by how many hobbies they have.

Implement:Parse the single-line JSON from standard input into a data structure.Retrieve the value of "name" and the length of the "hobbies" array, then print:  has  hobbies

Input Format:Input: One line containing a JSON object with keys "name" (string) and "hobbies" (array of strings). Example: {"name":"Mia","hobbies":["reading","music"]}

Output Format:Output: A single line in the format:  has  hobbies

Example 1:Input:
{"name":"Mia","hobbies":["reading","music","art"]}

Output:
Mia has 3 hobbies

Explanation: The JSON's "name" is "Mia" and the "hobbies" array has 3 items, so the output is "Mia has 3 hobbies".

Example 2:Input:
{"name":"Liu","hobbies":[]}

Output:
Liu has 0 hobbies

Explanation: The "hobbies" array is empty, so its length is 0, and the name is "Liu".

---

### 97. Format Movie Title from JSON

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Parse a JSON object describing a movie and print its title with the release year in parentheses. If the year is missing or null, print 'unknown' instead of the year.

Implement:Use a JSON parser (not manual string splitting) to decode the input.If the 'year' field is absent or null, output 'unknown' as the year.

Input Format:Input: A single line containing a JSON object with: 'title' (string, required) and 'year' (integer, optional; may be null). Example: {"title":"Inception","year":2010}

Output Format:Output: A single line: title followed by a space and the year in parentheses, e.g., Inception (2010) or Metropolis (unknown).

Example 1:Input:
{"title":"Inception","year":2010}

Output:
Inception (2010)

Explanation: The year is present (2010), so the output is 'title (year)'.

Example 2:Input:
{"title":"Metropolis"}

Output:
Metropolis (unknown)

Explanation: The 'year' field is missing, so 'unknown' is used in parentheses.

---

### 98. Account Objects: Clone, Compare, and Execute Commands

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Build an Account object and a simple object store. Parse commands to create accounts, mutate balances, clone accounts, compare accounts by value, and print an account. Equality must ignore the account id and consider only owner and balance.

Implement:Define an Account class with fields: id (string), owner (string), balance (integer).Implement methods: deposit(amount), withdraw(amount) [no negative balance; ignore if insufficient], transferTo(other, amount), equals(other) [compare owner and balance only], clone(newId) [return a new independent Account with newId], and a string representation: Account{id:, owner:, balance:}.Maintain a map from id to Account. Parse and execute commands as described; print outputs only for EQUAL and PRINT.

Input Format:Input: First line: integer Q (number of commands). Next Q lines: one of the following commands:
- NEW id owner balance
- DEPOSIT id amount
- WITHDRAW id amount
- TRANSFER fromId toId amount
- CLONE id newId
- EQUAL id1 id2
- PRINT id
All amounts are non-negative integers. You may assume referenced ids exist when used (except newId is unused before CLONE).

Output Format:Output: For each EQUAL command, print true or false (lowercase). For each PRINT command, print: Account{id:, owner:, balance:}. No other output.

Example 1:Input:
8
NEW A Alice 100
NEW B Bob 50
TRANSFER A B 30
CLONE B C
DEPOSIT C 20
EQUAL B C
WITHDRAW A 70
PRINT A

Output:
false
Account{id:A, owner:Alice, balance:0}

Explanation: After transfer, B has 80. Cloning B creates C with owner Bob and balance 80; depositing 20 to C makes it 100, so EQUAL B C is false. Withdrawing 70 from A leaves 0. PRINT shows A's state.

Example 2:Input:
6
NEW X Kim 200
CLONE X Y
EQUAL X Y
DEPOSIT Y 10
EQUAL X Y
PRINT Y

Output:
true
false
Account{id:Y, owner:Kim, balance:210}

Explanation: Initially, X and Y have the same owner and balance, so they are equal by value (id ignored). After depositing into Y, their balances differ, making them unequal. PRINT shows Y's current state.

---

### 99. Box Objects: Content Equality and Cloning

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a Box class that stores an integer value and supports content-based equality. Manage multiple Box objects by string IDs, process commands to create, clone, update, compare, and count distinct boxes by their values.

Implement:Create a Box object with methods to get/set its integer value and an equals(other) method that returns true when values are the same.Maintain a registry that maps string IDs to Box instances.Support commands: NEW id value, SET id value, CLONE newId fromId, EQ id1 id2, COUNT.For EQ, compare using content equality (equals), not identity. For COUNT, print the number of distinct values among all boxes.

Input Format:Input: The first line contains an integer Q. The next Q lines each contain one command in one of these forms:
- NEW id value
- SET id value
- CLONE newId fromId
- EQ id1 id2
- COUNT
Here, id/newId/fromId/id1/id2 are case-sensitive strings without spaces, and value is an integer.

Output Format:Output: For each EQ command, print true or false. For each COUNT command, print the current number of distinct box values. No output for NEW, SET, or CLONE.

Example 1:Input:
7
NEW a 5
NEW b 5
EQ a b
COUNT
SET b 9
EQ a b
COUNT

Output:
true
1
false
2

Explanation: a and b start with value 5, so EQ prints true. COUNT is 1 because both have the same value. After setting b to 9, EQ is false. Now values are {5, 9}, so COUNT prints 2.

Example 2:Input:
8
NEW x 1
CLONE y x
EQ x y
SET y 3
EQ x y
NEW z 3
COUNT
EQ y z

Output:
true
false
2
true

Explanation: y is a clone of x, so initially both have value 1 and EQ prints true. After setting y to 3, EQ with x is false. With z created as 3, distinct values are {1, 3}, so COUNT is 2. EQ y z is true because both have value 3.

---

### 100. ToyRobot Status: Create and Use an Object

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Define a ToyRobot class and create an object from input, then print its status message.

Implement:Define a class ToyRobot with attributes name (string) and battery (int), and a method status() that returns "Beep! I am {name}. Battery {battery}%."Read two lines of input (name, then battery), create a ToyRobot object, call status(), and print the returned string.

Input Format:Input: Two lines — first line: robot name (string). Second line: battery percentage (integer).

Output Format:Output: One line — the status message from the object's status() method.

Example 1:Input:
Robo
75

Output:
Beep! I am Robo. Battery 75%.

Explanation: The object is created with name "Robo" and battery 75. Calling status() returns "Beep! I am Robo. Battery 75%." which is printed.

Example 2:Input:
Ada
100

Output:
Beep! I am Ada. Battery 100%.

Explanation: The object has name "Ada" and battery 100. The status() method formats these values into the expected message.

---

### 101. Pet Card: Create and Use a Simple Object

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Define a class Pet with a name and a kind (e.g., cat, dog). Create a Pet object from the input and print a sentence returned by its method that describes the pet.

Implement:Create a class Pet with __init__(self, name, kind) and a method describe(self) that returns: This is , the .Read two lines of input (name, kind), create a Pet object, call describe(), and print its result.

Input Format:Input: Two lines: the first line is the pet's name (string), the second line is the pet's kind (string).

Output Format:Output: A single line: This is , the .

Example 1:Input:
Milo
cat

Output:
This is Milo, the cat.

Explanation: A Pet object with name Milo and kind cat produces the description: This is Milo, the cat.

Example 2:Input:
Buddy
dog

Output:
This is Buddy, the dog.

Explanation: A Pet object with name Buddy and kind dog produces the description: This is Buddy, the dog.

---

### 102. Rectangle Class: Compute Area

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Define a class Rectangle with width and height. Read two integers (width and height), create a Rectangle object, and print its area using a method.

Implement:Create a class Rectangle that stores width and height via its constructor.Add a method area() that returns width * height, then print this value for the given input.

Input Format:Input: One line with two integers w and h separated by a space.

Output Format:Output: One line with a single integer: the area w * h.

Example 1:Input:
3 5

Output:
15

Explanation: Rectangle(3, 5) has area 3 * 5 = 15.

Example 2:Input:
7 2

Output:
14

Explanation: Rectangle(7, 2) has area 7 * 2 = 14.

---

### 103. Greet and Age Status with a Person Class

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a Person class that stores a name and age, and use it to print a greeting and whether the person is an adult.

Implement:Define a Person class with a constructor that sets name and age, a greet() method that returns "Hello, !", and a status() method that returns "Adult" if age >= 18, otherwise "Minor".Read the name (string) and age (integer) from input, create a Person object, then print greet() and status() results on separate lines.

Input Format:Input: Two lines: first line is the person's name (string); second line is the age (integer).

Output Format:Output: Two lines: the greeting from greet(), then the age status from status().

Example 1:Input:
Alice
17

Output:
Hello, Alice!
Minor

Explanation: greet() returns "Hello, Alice!" and status() returns "Minor" because 17

Example 2:Input:
Bob
25

Output:
Hello, Bob!
Adult

Explanation: greet() returns "Hello, Bob!" and status() returns "Adult" because 25 >= 18.

---

### 104. Process Bank Transactions with Custom Exceptions

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Build a small transaction processor that uses custom exceptions. Given a starting balance and a list of commands (DEPOSIT, WITHDRAW, FREEZE, UNFREEZE), process them in order. Stop at the first invalid action by raising and handling a custom exception, and report which operation failed.

Implement:Define three custom exceptions inheriting from Exception: OverdraftError, AccountFrozenError, InvalidAmountError.Implement process_transactions(balance, ops) that maintains a frozen flag and applies commands. Rules: while frozen, DEPOSIT/WITHDRAW raise AccountFrozenError; DEPOSIT/ WITHDRAW must use a positive integer amount, otherwise raise InvalidAmountError; WITHDRAW that would make balance negative raises OverdraftError. FREEZE/UNFREEZE are idempotent and never raise errors.Read input, call the processor, and catch the first raised exception to stop processing. Output either OK  if all operations succeed, or ERROR   where op_index is 1-based.

Input Format:Input:
- Line 1: Integer starting balance.
- Line 2: Integer N, the number of operations.
- Next N lines: Each is one command, one of:
  - DEPOSIT X
  - WITHDRAW X
  - FREEZE
  - UNFREEZE
X is a positive integer amount for DEPOSIT/WITHDRAW.

Output Format:Output:
- If all operations succeed: print a single line "OK ".
- If an exception occurs at operation i (1-based): print a single line "ERROR  ".

Example 1:Input:
100
4
FREEZE
DEPOSIT 10
UNFREEZE
WITHDRAW 20

Output:
ERROR AccountFrozenError 2

Explanation: After FREEZE, the account is frozen. The next command is DEPOSIT 10, which is not allowed while frozen, so AccountFrozenError is raised at operation 2. Processing stops immediately.

Example 2:Input:
200
5
DEPOSIT 50
WITHDRAW 70
FREEZE
UNFREEZE
WITHDRAW 30

Output:
OK 150

Explanation: Operations apply in order: 200 + 50 = 250; 250 - 70 = 180; FREEZE then UNFREEZE leaves the account active; 180 - 30 = 150. No exceptions occur, so the final balance is printed.

---

### 105. Safe Running Total with Custom Exceptions

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Build a small calculator that maintains a running total starting at 0. Process a list of operations, and use custom exceptions to handle invalid commands and division by zero. For each operation, print either the new total or an error message, and continue processing the rest.

Implement:Define two custom exceptions inheriting from Exception: InvalidOperationError and UnsafeDivisionError.Read commands and update a running total starting at 0.Support operations: ADD x, SUB x, MUL x, DIV x (integer division; discard remainder).On unknown operation, raise InvalidOperationError with message: "unknown operation: ".On division by zero, raise UnsafeDivisionError with message: "division by zero".Catch exceptions per command, print "ERROR: ", and do not change the total for that command.After all commands, print "FINAL: ".

Input Format:Input: First line: integer N (number of operations). Next N lines: each line is "OP VALUE" where OP is one of ADD, SUB, MUL, DIV and VALUE is an integer.

Output Format:Output: For each operation, output one line: either the updated total (as an integer) or "ERROR: " for that operation. After all operations, output one final line: "FINAL: ".

Example 1:Input:
5
ADD 10
DIV 2
MUL 3
DIV 0
POW 2

Output:
10
5
15
ERROR: division by zero
ERROR: unknown operation: POW
FINAL: 15

Explanation: Starting from 0: ADD 10 -> 10; DIV 2 -> 5; MUL 3 -> 15. DIV 0 triggers UnsafeDivisionError and prints an error, total stays 15. POW is unknown, triggers InvalidOperationError, total still 15. Final line reports the last valid total.

Example 2:Input:
6
ADD 8
SUB 3
MUL 4
DIV 5
DIV 2
ABC 5

Output:
8
5
20
4
2
ERROR: unknown operation: ABC
FINAL: 2

Explanation: 0 -> ADD 8 = 8; SUB 3 = 5; MUL 4 = 20; DIV 5 = 4; DIV 2 = 2. ABC is invalid, so it prints an error and the total remains 2. The final line reflects the last valid total.

---

### 106. Safe Withdrawal with a Custom Exception

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Define and use a custom exception to prevent withdrawing more than the available balance. If the withdrawal exceeds the balance, raise your custom exception and handle it to print an error message; otherwise, print the remaining balance.

Implement:Create a custom exception class InsufficientFundsError with a default message 'Insufficient funds'.Implement a function withdraw(balance, amount) that raises InsufficientFundsError when amount > balance; otherwise returns balance - amount. In main, read input, call withdraw in a try/except, and print the required message.

Input Format:Input: Two integers on one line separated by a space: balance and amount to withdraw.

Output Format:Output: Print 'Remaining: X' if the withdrawal succeeds, where X is the new balance. If it fails, catch the custom exception and print 'Error: Insufficient funds'.

Example 1:Input:
120 45

Output:
Remaining: 75

Explanation: 45

Example 2:Input:
40 100

Output:
Error: Insufficient funds

Explanation: 100 > 40 triggers InsufficientFundsError, which is caught and printed as an error message.

---

### 107. Sum Until Negative (Custom Exception)

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Define and use a custom exception to stop summing numbers when a negative value appears.

Implement:Create a custom exception class NegativeNumberError that extends Exception.Read a single line of space-separated integers from input.While computing the sum, if a negative number is found, raise NegativeNumberError with a message like "Negative number: -5".Catch the exception and print "Error: ". If no exception occurs, print "Sum: ".

Input Format:Input: One line containing space-separated integers (e.g., "3 4 -2 7").

Output Format:Output: If all numbers are non-negative, output "Sum: ". If any number is negative, output "Error: Negative number: " for the first negative encountered.

Example 1:Input:
3 4 5

Output:
Sum: 12

Explanation: All numbers are non-negative, so the program prints the sum 3 + 4 + 5 = 12.

Example 2:Input:
2 -1 3

Output:
Error: Negative number: -1

Explanation: The first negative encountered is -1, so the custom exception is raised and caught, producing the error message.

---

### 108. Raise and Report: Payment Validator

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Write a function that validates a payment request and raises exceptions for invalid cases. If the request is valid, print APPROVED; otherwise, catch the raised exception and print its class name.

Implement:Define three custom exceptions: InvalidAmount, CardBlocked, InsufficientFunds (each subclassing Exception).Implement validate_payment(amount, balance, status) that checks in this order: (1) if amount  balance raise InsufficientFunds; otherwise return normally.Read input, call validate_payment, and print APPROVED if no exception is raised.If an exception is raised, catch it and print its class name exactly.

Input Format:Input: One line with three space-separated values: amount (integer), balance (integer), status (string). Example: 50 120 ACTIVE

Output Format:Output: A single line: either APPROVED or the name of the exception class (InvalidAmount, CardBlocked, or InsufficientFunds).

Example 1:Input:
50 120 ACTIVE

Output:
APPROVED

Explanation: The amount is positive, the card status is ACTIVE, and the balance covers the amount. No exception is raised, so APPROVED is printed.

Example 2:Input:
30 200 BLOCKED

Output:
CardBlocked

Explanation: The card is not ACTIVE, so validate_payment raises CardBlocked during the second check. The program catches it and prints the exception name.

---

### 109. Bank Ledger: Raise on Invalid Transactions

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Build a small ledger that processes deposit and withdraw commands. Raise exceptions for invalid inputs or actions. Stop at the first error and print a formatted error; otherwise, print the final balance.

Implement:Define a custom exception class InsufficientFunds(Exception).Implement apply_transaction(balance, line) that parses a command and either returns the updated balance or raises: ValueError("Amount must be an integer") if the amount is not an integer; ValueError("Invalid amount") if the amount

Input Format:Input: Line 1: initial balance (integer). Line 2: N, the number of commands. Next N lines: each command as "DEPOSIT X" or "WITHDRAW X".

Output Format:Output: If all commands succeed: "Balance: ". If any command fails, stop immediately and print: "Error: : ".

Example 1:Input:
100
3
DEPOSIT 50
WITHDRAW 30
DEPOSIT 20

Output:
Balance: 140

Explanation: Starting at 100: +50 -> 150, -30 -> 120, +20 -> 140. No exceptions were raised, so the final balance is printed.

Example 2:Input:
200
4
DEPOSIT 25
WITHDRAW 50
WITHDRAW 200
DEPOSIT 10

Output:
Error: InsufficientFunds: Cannot withdraw 200 from 175

Explanation: Balance goes 200 -> 225 -> 175. The third command tries to withdraw 200, which exceeds 175, so InsufficientFunds is raised. Processing stops and the error is printed.

---

### 110. Absolute Zero Guard

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read a Celsius temperature and convert it to Kelvin. If the Celsius value is below -273.15 (absolute zero), explicitly raise a ValueError with the message "Invalid temperature" and handle it by printing an error message.

Implement:If the input temperature is less than -273.15, raise ValueError("Invalid temperature").Use try-except to catch the ValueError and print "Error: Invalid temperature"; otherwise, print Kelvin (C + 273.15) rounded to 2 decimals.

Input Format:Input: A single number (integer or float) on one line representing the temperature in Celsius.

Output Format:Output: Either the Kelvin value (C + 273.15) rounded to two decimals, or the exact text: Error: Invalid temperature.

Example 1:Input:
-10.5

Output:
262.65

Explanation: -10.5 is above absolute zero, so no exception is raised. Kelvin = -10.5 + 273.15 = 262.65.

Example 2:Input:
-300

Output:
Error: Invalid temperature

Explanation: -300 is below -273.15, so the program must raise ValueError("Invalid temperature") and print the handled message.

---

### 111. Raise Error for Invalid Username

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Validate a username and raise exceptions for invalid cases. If the username is empty or contains spaces, raise a ValueError with a clear message. Otherwise, print "OK".

Implement:Read one line of input as the username string.If username.strip() == "", raise ValueError("Username cannot be empty").Else if " " is found in the username, raise ValueError("Username cannot contain spaces").Catch ValueError and print only its message; if no exception occurs, print "OK".

Input Format:Input: A single line containing the username.

Output Format:Output: Print "OK" if the username is valid; otherwise print the exception message ("Username cannot be empty" or "Username cannot contain spaces").

Example 1:Input:
alice123

Output:
OK

Explanation: The username is non-empty and has no spaces, so no exception is raised and the program prints "OK".

Example 2:Input:
jo hn

Output:
Username cannot contain spaces

Explanation: The username contains a space, so the program raises a ValueError with that message and prints it.

---

### 112. Division Logger with Finally

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Read N pairs of integers (a, b). For each pair, compute the integer division a // b. Use exception handling with a finally clause so that a log line is printed after every attempt, whether division succeeds or fails.

Implement:Use try/except/finally to handle division by zero and guarantee the log line is printed.For each pair: print 'Result: X' if b != 0 (where X = a // b), otherwise print 'Error: Division by zero', then always print 'Log: processed'.

Input Format:Input: The first line contains an integer N. The next N lines each contain two space-separated integers a and b.

Output Format:Output: For each of the N pairs, output one of the following: 'Result: X' if division is valid, or 'Error: Division by zero' if b is 0. After each of these lines, output 'Log: processed' on its own line.

Example 1:Input:
3
8 2
5 0
7 3

Output:
Result: 4
Log: processed
Error: Division by zero
Log: processed
Result: 2
Log: processed

Explanation: 8 // 2 = 4, so 'Result: 4' is printed, then the log line. For 5 // 0, division by zero occurs, so 'Error: Division by zero' is printed, and the finally clause ensures 'Log: processed' still prints. For 7 // 3 = 2, the result is printed followed by the log line.

Example 2:Input:
2
9 3
11 2

Output:
Result: 3
Log: processed
Result: 5
Log: processed

Explanation: Both divisions are valid: 9 // 3 = 3 and 11 // 2 = 5. After each result, 'Log: processed' is printed due to the finally clause.

---

### 113. Process Commands with Guaranteed Cleanup

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Write a program that processes T commands. Each command is either integer division (DIV a b) or parsing a string as an integer (PARSE s). Print the result for each command or a specific error code. Regardless of success or failure, you must append " | cleaned" to every line and count how many cleanups occurred. Use a finally clause to ensure cleanup always runs.

Implement:Handle commands: DIV a b => output a//b; PARSE s => output the parsed integer.On errors, print: ERROR DIV_BY_ZERO for division by zero, ERROR INVALID_INT for invalid integer parsing.Always append " | cleaned" to each line in a finally block and increment a cleanup counter.After all commands, print a final line: CLEANUPS X, where X equals the number of processed commands.

Input Format:Input: The first line contains an integer T. The next T lines each contain one command: either "DIV a b" where a and b are integers, or "PARSE s" where s is a non-empty string without spaces.

Output Format:Output: For each command, output one line:
- On success: "OK  | cleaned"
- On error: "ERROR  | cleaned" (where  is DIV_BY_ZERO or INVALID_INT)
After processing all commands, output a final line: "CLEANUPS ".

Example 1:Input:
5
DIV 10 2
DIV 7 0
PARSE 42
PARSE 3x
DIV 8 3

Output:
OK 5 | cleaned
ERROR DIV_BY_ZERO | cleaned
OK 42 | cleaned
ERROR INVALID_INT | cleaned
OK 2 | cleaned
CLEANUPS 5

Explanation: DIV 10 2 => 5; DIV 7 0 causes division by zero => ERROR DIV_BY_ZERO; PARSE 42 => 42; PARSE 3x is not an integer => ERROR INVALID_INT; DIV 8 3 => 2 with integer division. Each line ends with " | cleaned" due to the finally clause, and 5 lines were cleaned, so CLEANUPS 5.

Example 2:Input:
4
PARSE -12
DIV 0 5
PARSE 007
PARSE abc

Output:
OK -12 | cleaned
OK 0 | cleaned
OK 7 | cleaned
ERROR INVALID_INT | cleaned
CLEANUPS 4

Explanation: PARSE -12 => -12; DIV 0 5 => 0; PARSE 007 => 7; PARSE abc is invalid => ERROR INVALID_INT. Cleanup runs for all 4 commands via the finally clause, so CLEANUPS 4.

---

### 114. Safe Division with Finally

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read two integers a and b and try to compute a // b. If b is 0, print an error message. Always print a final message from a finally clause, no matter what happened.

Implement:Use try/except to handle division by zero and print "Cannot divide by zero".Use a finally clause that always prints "Operation complete".

Input Format:Input: One line containing two integers a and b separated by a space.

Output Format:Output: Two lines: (1) "Quotient: X" if division succeeds, otherwise "Cannot divide by zero"; (2) "Operation complete" printed from the finally clause.

Example 1:Input:
10 2

Output:
Quotient: 5
Operation complete

Explanation: 10 // 2 is 5, so the quotient is printed. The finally clause then prints "Operation complete".

Example 2:Input:
7 0

Output:
Cannot divide by zero
Operation complete

Explanation: Division by zero is caught and the error message is printed. The finally clause still runs and prints "Operation complete".

---

### 115. Payroll Calculator via Abstraction

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Build a payroll calculator using abstraction. Define an abstract Employee type with a method that computes monthly pay. Implement concrete employee types, read employee records, and output each pay and the total.

Implement:Create an abstract class Employee with fields for name and an abstract method computePay() -> number.Implement three subclasses: SalariedEmployee, HourlyEmployee, CommissionEmployee.SalariedEmployee: pay = monthly_salary.HourlyEmployee: pay = hourly_rate * min(hours, 160) + hourly_rate * 1.5 * max(hours - 160, 0).CommissionEmployee: pay = base_salary + total_sales * (commission_percent / 100).Use a factory or mapping to construct the correct subclass from the type token (no conditionals for pay in the client code).Read input, preserve order, compute each pay via polymorphism, and print formatted amounts with exactly two decimals.Finally, print the overall total on a separate line.

Input Format:Input:\n- First line: integer N (number of employees).\n- Next N lines: one employee per line in one of these forms:\n  • SALARIED name monthly_salary\n  • HOURLY name hourly_rate hours_worked\n  • COMMISSION name base_salary total_sales commission_percent\nNotes:\n- name has no spaces.\n- All numeric values are non-negative.

Output Format:Output:\n- N lines: "name: amount" (amount with exactly two decimals).\n- Last line: "TOTAL: amount" (sum of all pays, two decimals).\n- Preserve the input order.

Example 1:Input:
Input:\n5\nSALARIED Alice 3000\nHOURLY Bob 20 170\nCOMMISSION Cara 1500 10000 10\nHOURLY Dan 15 120\nSALARIED Eve 2800\n\nOutput:\nAlice: 3000.00\nBob: 3500.00\nCara: 2500.00\nDan: 1800.00\nEve: 2800.00\nTOTAL: 13600.00

Output:


Explanation: Salaried Alice earns 3000. Bob has 160 regular hours (160*20=3200) and 10 overtime hours (10*30=300) → 3500. Cara gets base 1500 plus 10% of 10000 (=1000) → 2500. Dan works 120 hours at 15 → 1800. Eve earns 2800. Sum is 13600.00.

Example 2:Input:
Input:\n3\nHOURLY John 25 160\nCOMMISSION Maria 1000 5000 5\nHOURLY Lee 30 200\n\nOutput:\nJohn: 4000.00\nMaria: 1250.00\nLee: 6600.00\nTOTAL: 11850.00

Output:


Explanation: John: 160*25=4000. Maria: 1000 + 5% of 5000 (=250) → 1250. Lee: 160*30=4800 plus 40 overtime hours at 45 (=1800) → 6600. Total is 11850.00.

---

### 116. Ride Fare Aggregator using Abstraction

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Design an abstract base class Ride with an abstract method fare(distance_km). Implement concrete subclasses for BUS, TRAIN, and TAXI. Given a list of rides (type and distance), compute the total fare and report the most expensive single ride (if there's a tie, pick the first occurrence).

Implement:Create an abstract class Ride with an abstract method fare(distance_km: int) -> int.Implement subclasses with fares: BUS = 50 + 6*km, TRAIN = 20 + 9*km, TAXI = 12*km.Parse input: N, followed by N lines of ' ' where TYPE ∈ {BUS, TRAIN, TAXI} and km is a non-negative integer.Use a factory or mapping from type string to subclass; compute fares only via the abstract interface.Output two lines: total fare (sum of all rides) and then ' ' of the costliest ride (break ties by first occurrence).

Input Format:Input: First line: integer N. Next N lines: ' ' where TYPE is one of BUS, TRAIN, TAXI and km is a non-negative integer distance in kilometers.

Output Format:Output: Two lines. Line 1: total fare as an integer. Line 2: ' ' for the most expensive single ride (if multiple, the first in input).

Example 1:Input:
4
BUS 5
TRAIN 3
TAXI 5
BUS 20

Output:
357
BUS 170

Explanation: BUS 5 km = 50 + 6*5 = 80; TRAIN 3 km = 20 + 9*3 = 47; TAXI 5 km = 12*5 = 60; BUS 20 km = 50 + 6*20 = 170. Total = 80+47+60+170 = 357. Highest is BUS 20 km with 170.

Example 2:Input:
3
TRAIN 10
TAXI 6
BUS 7

Output:
274
TRAIN 110

Explanation: TRAIN 10 km = 20 + 9*10 = 110; TAXI 6 km = 12*6 = 72; BUS 7 km = 50 + 6*7 = 92. Total = 110+72+92 = 274. Highest fare is TRAIN with 110.

---

### 117. Choose a Greeter (Abstraction in Action)

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create an abstract class Greeter with an abstract method greet(name) that returns a greeting string. Implement two concrete classes: FriendlyGreeter and FormalGreeter. Based on the input style, instantiate the correct greeter and produce the greeting using only the abstract type.

Implement:Define an abstract class Greeter with an abstract method greet(name) -> string.Implement FriendlyGreeter (returns "Hey NAME!") and FormalGreeter (returns "Good evening, NAME.") and select one based on input style.

Input Format:Input: Two lines:
1) A style string: "friendly" or "formal" (lowercase)
2) A name string without spaces

Output Format:Output: A single line with the greeting produced by the chosen greeter.

Example 1:Input:
friendly
Maya

Output:
Hey Maya!

Explanation: Style is "friendly", so FriendlyGreeter is used and greet("Maya") returns "Hey Maya!".

Example 2:Input:
formal
Drake

Output:
Good evening, Drake.

Explanation: Style is "formal", so FormalGreeter is used and greet("Drake") returns "Good evening, Drake.".

---

### 118. Shape Areas via Abstraction

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Use abstraction to model shapes. Create an abstract base type Shape with an abstract method area(). Implement Circle and Rectangle that compute their own areas internally. Read a list of shapes and output each area rounded to two decimals.

Implement:Define an abstract class (or interface) Shape with method area(). Implement Circle(r) and Rectangle(w, h) that override area().Read input, instantiate the correct shape per line, call area(), and print each result rounded to two decimal places.

Input Format:Input: First line: integer N (number of shapes). Next N lines: each line starts with a type followed by dimensions: 'C r' for circle with radius r, or 'R w h' for rectangle with width w and height h. r, w, h are positive numbers.

Output Format:Output: Print N lines. Each line contains the area of the corresponding shape, rounded to two decimal places.

Example 1:Input:
3
C 2
R 3 4
C 1.5

Output:
12.57
12.00
7.07

Explanation: Circle(2): π×2^2 ≈ 12.57. Rectangle(3,4): 3×4 = 12.00. Circle(1.5): π×1.5^2 ≈ 7.07. Each area is computed inside the respective class via the abstract area() method.

Example 2:Input:
2
R 5 2.5
C 3

Output:
12.50
28.27

Explanation: Rectangle(5,2.5): 5×2.5 = 12.50. Circle(3): π×3^2 ≈ 28.27. Abstraction hides the formula details behind area().

---

### 119. SafeAccount: Encapsulated Bank Account with Daily Limit

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a class that encapsulates a bank account. The account hides its balance and daily withdrawal tracking, and only allows controlled operations (deposit, withdraw, set daily limit, reset day, check balance) via public methods. Your program must read commands and print results as specified.

Implement:Create a class SafeAccount with private fields: balance, dailyLimit, and withdrawnToday.Provide methods: deposit(amount), withdraw(amount), setDailyLimit(limit), resetDay(), getBalance().Amounts and limits must be integers. deposit/withdraw/setDailyLimit accept only positive values; otherwise the operation is denied.withdraw succeeds only if amount setDailyLimit succeeds only if the new limit is >= withdrawnToday; otherwise it is denied.Expose state only through methods (no direct field access); print outputs exactly as specified for each command.

Input Format:Input:\n- Line 1: two non-negative integers initial_balance daily_limit.\n- Line 2: integer N (number of commands).\n- Next N lines: one command per line, one of:\n  • deposit X\n  • withdraw X\n  • set_limit X\n  • balance\n  • reset_day

Output Format:Output: For each command, print exactly one line:\n- deposit X: "Balance: " on success; "DENIED" if X " on success; "DENIED" if X  balance, or exceeds the remaining daily limit.\n- set_limit X: "Limit: " on success; "DENIED" if X ".\n- reset_day: "Day reset" (and withdrawnToday becomes 0).

Example 1:Input:
Input:\n100 50\n7\nwithdraw 30\nwithdraw 25\ndeposit 20\nset_limit 60\nwithdraw 25\nbalance\nreset_day\n\nOutput:\nBalance: 70\nDENIED\nBalance: 90\nLimit: 60\nBalance: 65\nBalance: 65\nDay reset

Output:


Explanation: Start with balance 100, limit 50. Withdraw 30 succeeds (balance 70, withdrawnToday 30). Next withdraw 25 is denied because it would exceed the daily limit (30 + 25 > 50). Deposit 20 increases balance to 90. set_limit 60 succeeds (>= withdrawnToday 30). Then withdraw 25 succeeds (30 + 25

Example 2:Input:
Input:\n40 20\n8\nwithdraw 15\nset_limit 10\nwithdraw 6\nreset_day\nset_limit 10\nwithdraw 11\ndeposit -5\nwithdraw 10\n\nOutput:\nBalance: 25\nDENIED\nDENIED\nDay reset\nLimit: 10\nDENIED\nDENIED\nBalance: 15

Output:


Explanation: Withdraw 15 succeeds (balance 25, withdrawnToday 15). set_limit 10 is denied because it's below withdrawnToday (15). withdraw 6 is denied because it would exceed the daily limit (15 + 6 > 20). reset_day clears withdrawnToday. Now set_limit 10 succeeds. withdraw 11 is denied (exceeds the 10 limit). deposit -5 is invalid and denied. withdraw 10 succeeds (within limit and balance), leaving balance 15.

---

### 120. Encapsulated BankAccount: Safe Balance Operations

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a BankAccount class that encapsulates its balance (not directly accessible). Expose methods to deposit, withdraw, and get the balance. Deposits and withdrawals must be validated via these methods.

Implement:Hide the balance using a private attribute and provide public methods: deposit(amount), withdraw(amount), get_balance().deposit(amount) only accepts positive integers; withdraw(amount) only if positive and not greater than the current balance.Read input, process commands using only the class methods, and never access the balance directly.Print the balance (as an integer) only when the command BALANCE is received.

Input Format:Input: First line: an integer initial_balance. Second line: an integer n (number of commands). Next n lines: each command is one of: "DEPOSIT x", "WITHDRAW x", or "BALANCE". Invalid amounts (non-positive) or withdrawals that exceed the balance should be ignored (no output unless BALANCE).

Output Format:Output: For each BALANCE command, print the current balance on its own line.

Example 1:Input:
100
5
DEPOSIT 50
BALANCE
WITHDRAW 200
WITHDRAW 120
BALANCE

Output:
150
30

Explanation: Start at 100. Deposit 50 -> 150. BALANCE outputs 150. Withdraw 200 is ignored (insufficient funds). Withdraw 120 -> 30. BALANCE outputs 30.

Example 2:Input:
0
6
DEPOSIT -5
DEPOSIT 10
BALANCE
WITHDRAW 3
WITHDRAW 8
BALANCE

Output:
10
7

Explanation: Start at 0. DEPOSIT -5 is ignored (non-positive). DEPOSIT 10 -> 10. BALANCE outputs 10. WITHDRAW 3 -> 7. WITHDRAW 8 is ignored (insufficient funds). BALANCE outputs 7.

---

### 121. Count Pets with isinstance

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Build a tiny class hierarchy and count objects by type. Define a base class Animal and two subclasses Cat and Dog. Read a list of pet types from input, instantiate the appropriate objects, and use isinstance checks to count how many Cat and Dog objects were created. Print the counts.

Implement:Define classes: Animal (base), Cat(Animal), Dog(Animal).Read input and create instances for each line: 'cat' -> Cat(), 'dog' -> Dog(), 'animal' -> Animal().Use isinstance(obj, Cat) and isinstance(obj, Dog) to count (do not rely on strings or type names).Print: Cats: X, Dogs: Y

Input Format:Input: First line: an integer n. Next n lines: each line is one of 'cat', 'dog', or 'animal' (all lowercase).

Output Format:Output: A single line: Cats: X, Dogs: Y where X is the number of Cat instances and Y is the number of Dog instances.

Example 1:Input:
5
cat
dog
cat
dog
cat

Output:
Cats: 3, Dogs: 2

Explanation: Three lines are 'cat' -> three Cat() objects, two lines are 'dog' -> two Dog() objects; both counted via isinstance checks.

Example 2:Input:
6
animal
cat
animal
dog
animal
dog

Output:
Cats: 1, Dogs: 2

Explanation: Only one 'cat' and two 'dog' lines create Cat() and Dog() objects. Lines with 'animal' create Animal() objects that are not counted when checking isinstance(obj, Cat) or isinstance(obj, Dog).

---

### 122. Cooperative Mixins with super(): Uppercase and Surround

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a cooperative class hierarchy that uses super() so multiple mixins can modify a string in order. Build a FancyFormatter that converts text to uppercase and then surrounds it with a given prefix and suffix. Use super() in all overridden methods to ensure both mixins take effect according to the MRO.

Implement:Create a base class Formatter with a cooperative __init__ (accepting *args, **kwargs) and a method format(self, text) that returns text unchanged.Create UppercaseMixin overriding format to return super().format(text) converted to uppercase.Create SurroundMixin with __init__(self, prefix, suffix) that stores prefix/suffix and calls super().__init__(*args, **kwargs). Override format to return prefix + super().format(text) + suffix.Create FancyFormatter(SurroundMixin, UppercaseMixin, Formatter) whose __init__ forwards prefix/suffix using super().__init__(prefix, suffix).Read input, construct FancyFormatter with the given prefix/suffix, and for each line print the formatted result.

Input Format:Input: First line: two space-separated strings P and S (prefix and suffix, no spaces inside each). Second line: integer N, the number of text lines. Next N lines: each a text line to format.

Output Format:Output: Print N lines. For each input text line, output the result of FancyFormatter.format(line): uppercase first, then surrounded by P and S.

Example 1:Input:
>>
3
Hello
mixIn
Super

Output:
>>
>>
>>

Explanation: MRO is SurroundMixin -> UppercaseMixin -> Formatter. For "Hello": Formatter returns "Hello", UppercaseMixin makes it "HELLO", then SurroundMixin wraps it as ">>". The same process applies to other lines.

Example 2:Input:
[ ]
2
keep me
MiXeD

Output:
[KEEP ME]
[MIXED]

Explanation: Each line is uppercased by UppercaseMixin and then wrapped with prefix '[' and suffix ']': "keep me" -> "KEEP ME" -> "[KEEP ME]"; "MiXeD" -> "MIXED" -> "[MIXED]".

---

### 123. Chained Message Formatting with super()

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a small class hierarchy to format messages. Create a base class Message with a format() method that returns the raw text. Create FramedMessage that wraps the base format with a single border character on both sides. Create TimestampedFramedMessage that prefixes a zero-padded hour like [HH:00] and then uses the framed output. Use super() in both __init__ and format() to reuse behavior.

Implement:Define class Message(text) with format() -> str returning the text.Define class FramedMessage(Message) with __init__(text, border) that calls super().__init__(text) and format() that returns border + super().format() + border.Define class TimestampedFramedMessage(FramedMessage) with __init__(text, border, hour) that calls super().__init__(text, border) and format() that returns "[HH:00] " + super().format() where HH is zero-padded.Read commands, construct the appropriate class per line, and print format() for each.

Input Format:Input: First line: integer Q (number of commands). Next Q lines, each command:
- M text
- F border text
- T border hour text
text has no spaces; border is a single character; hour is 0–23.

Output Format:Output: For each command, print the result of format() on its corresponding object on a new line.

Example 1:Input:
4
M hello
F * world
T # 5 ping
T @ 23 night

Output:
hello
*world*
[05:00] #ping#
[23:00] @night@

Explanation: M returns the raw text "hello". F frames "world" with '*' to get "*world*". T at hour 5 zero-pads to [05:00] and frames with '#': "[05:00] #ping#". The last T similarly yields "[23:00] @night@".

Example 2:Input:
3
F + code
M sample
T * 0 midnight

Output:
+code+
sample
[00:00] *midnight*

Explanation: FramedMessage wraps "code" with '+'. Message returns "sample" unchanged. TimestampedFramedMessage prefixes [00:00] and uses super() to reuse framing with '*'.

---

### 124. Reuse a Parent Greeting with super()

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Build two classes, Person and Student, where Student reuses Person behavior using super(). Read a name and a subject, then print the Student's greeting.

Implement:Create class Person with __init__(self, name) and greet(self) that returns "Hello, {name}!"Create class Student(Person) that stores subject; in __init__(self, name, subject) call super().__init__(name)Override greet in Student: start with super().greet() and append " I study {subject}."; return the resultRead two input lines (name, then subject), construct Student, and print student.greet()

Input Format:Input: Two lines: first the person's name (string), then the subject (string).

Output Format:Output: One line: the greeting returned by Student.greet(), combining the parent's greeting with the subject.

Example 1:Input:
Alice
Math

Output:
Hello, Alice! I study Math.

Explanation: Person.greet() returns "Hello, Alice!" and Student.greet() uses super() to extend it with " I study Math."

Example 2:Input:
Bob
History

Output:
Hello, Bob! I study History.

Explanation: The base greeting "Hello, Bob!" is produced by Person.greet(); Student.greet() calls super() and appends the subject phrase.

---

### 125. Extend a Greeting Using super()

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Implement a base class Message with a method greet(name) that returns "{prefix}, {name}". Create a subclass ExcitedMessage that uses super() to call the base constructor and to extend greet by appending a number of exclamation marks.

Implement:Define class Message(prefix) with __init__ storing prefix and greet(name) returning "{prefix}, {name}"Define class ExcitedMessage(prefix, bangs) that uses super().__init__(prefix) and overrides greet(name) to call super().greet(name) then append "!" repeated bangs

Input Format:Input: Three lines: 1) prefix string, 2) name string, 3) integer bangs (number of ! to add).

Output Format:Output: One line: the result of ExcitedMessage(prefix, bangs).greet(name).

Example 1:Input:
Hello
Sam
3

Output:
Hello, Sam!!!

Explanation: Base greet returns "Hello, Sam" and the subclass appends 3 exclamation marks to make "Hello, Sam!!!".

Example 2:Input:
Hi
Ava
1

Output:
Hi, Ava!

Explanation: The subclass uses super().greet("Ava") -> "Hi, Ava" and appends 1 exclamation mark, resulting in "Hi, Ava!".

---

### 126. Rank Passwords Using a Static Scoring Method

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a class PasswordUtil with a static method score(password) that evaluates a password using the rules below. Read N and then N passwords (each may contain spaces). Print the password with the highest score and its score. If multiple passwords tie, print the lexicographically smallest one (case-sensitive). Scoring rules: +4 if length ≥ 8; +2 if contains at least one digit; +2 if contains at least one uppercase letter; +2 if contains at least one lowercase letter; +3 if contains at least one special character from !@#$%^&*?; -2 if it contains any space; -5 if it contains any run of the same character of length ≥ 3 anywhere (apply this penalty at most once).

Implement:Create class PasswordUtil with a static method score(password) that returns the integer score based on the specified rules (do not create instances of PasswordUtil).Read input, compute scores using PasswordUtil.score for all passwords, and print the chosen password and its score separated by a single space; on ties, choose the lexicographically smallest password.

Input Format:Input: First line: integer N. Next N lines: each line is a password (may include spaces; do not trim).

Output Format:Output: One line with the selected password, a single space, then its score.

Example 1:Input:
3
Abcdef12
P@ss w0rd!
aaaAAA111!!!

Output:
P@ss w0rd! 11

Explanation: Scores — Abcdef12: 10; P@ss w0rd!: 4 (length) +2 (digit) +2 (upper) +2 (lower) +3 (special) -2 (space) = 11; aaaAAA111!!!: 4+2+2+2+3-5 (triple run) = 8. The highest is P@ss w0rd! with 11.

Example 2:Input:
4
zzZZ11!!
AA11!!zz
Ab!2
Zz!1Zz!1

Output:
AA11!!zz 13

Explanation: zzZZ11!!, AA11!!zz, and Zz!1Zz!1 each score 13 (length≥8, digit, upper, lower, special, no spaces, no triple runs). Ab!2 scores 9. Tie is broken lexicographically (case-sensitive): AA11!!zz is smallest, so it is printed with 13.

---

### 127. Point Manager with Static Distance and Parser

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a class Point with x and y coordinates. Add an instance method move(dx, dy) to shift the point. Implement two static methods: distance(p1, p2) that returns the Euclidean distance between two Point objects, and from_string(s) that creates a Point from a string "x,y". Use these methods to process commands.

Implement:Define a class Point with attributes x and y (floats) and an instance method move(dx, dy) that updates the coordinates.Add two @staticmethods: distance(p1, p2) -> float (Euclidean distance) and from_string(s: "x,y") -> Point. Use them to handle DIST and PARSE commands.

Input Format:Input: First line: integer Q, the number of commands. Next Q lines, each is one of:
- NEW name x y
- PARSE name x,y
- MOVE name dx dy
- DIST name1 name2
All numbers may be integers or decimals. Names are unique identifiers for stored points.

Output Format:Output: For each DIST command, print one line with the distance between the two named points, rounded to 2 decimal places. No other commands produce output.

Example 1:Input:
6
NEW A 0 0
NEW B 3 4
DIST A B
MOVE A 1 1
DIST A B
PARSE C 1,1

Output:
5.00
3.61

Explanation: Initially A=(0,0) and B=(3,4), so distance is 5.00. After moving A by (1,1), A=(1,1). Distance to B=(3,4) is sqrt((2)^2+(3)^2)=sqrt(13)=3.61 (rounded). PARSE creates C but produces no output.

Example 2:Input:
5
PARSE P1 -2.5,0.5
PARSE P2 2.5,0.5
DIST P1 P2
MOVE P1 0.0 2.0
DIST P1 P2

Output:
5.00
5.39

Explanation: P1 starts at (-2.5,0.5) and P2 at (2.5,0.5). Initial distance is 5.00. After moving P1 to (-2.5,2.5), the distance is sqrt((5.0)^2+(2.0)^2)=sqrt(29)=5.39 (rounded).

---

### 128. Product Code Validator (Static Method)

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a class CodeChecker with a static method is_valid(code) that checks if a product code matches the pattern LLLDDDDD (3 uppercase letters followed by 5 digits). Read a code from input, use the static method, and print Valid or Invalid.

Implement:Define CodeChecker.is_valid(code) as a static method that returns true if code length is 8, the first 3 characters are A-Z, and the last 5 are digits; otherwise return false.Read the input string, call the static method without creating an instance, and print 'Valid' if true; otherwise print 'Invalid'.

Input Format:Input: One line containing a product code string (no spaces).

Output Format:Output: A single line: 'Valid' if the code matches LLLDDDDD; otherwise 'Invalid'.

Example 1:Input:
ABC12345

Output:
Valid

Explanation: ABC are three uppercase letters and 12345 are five digits, so the static method returns true and the program prints Valid.

Example 2:Input:
AbC12X45

Output:
Invalid

Explanation: The last five characters are not all digits (there is an X), and the first three are not all uppercase, so the static method returns false and the program prints Invalid.

---

### 129. Vowel Counter (Static Method)

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Implement a class TextUtil with a static method count_vowels(s) that returns the number of vowels (a, e, i, o, u) in a string, ignoring case. Read a line of text, call the method using the class name (without creating an object), and print the count.

Implement:Define class TextUtil with a static method count_vowels(s) that counts vowels a, e, i, o, u (case-insensitive).Read one line of input, invoke TextUtil.count_vowels on it without creating an instance, and print the returned integer.

Input Format:Input: A single line string that may include letters, spaces, and punctuation.

Output Format:Output: A single integer representing the number of vowels in the input string.

Example 1:Input:
hello world

Output:
3

Explanation: The vowels are e, o, o — total 3. The static method is called via the class name.

Example 2:Input:
AEIOU xyz!

Output:
5

Explanation: AEIOU has 5 vowels; xyz has none. Case is ignored, and punctuation is not counted as vowels.

---

### 130. Session Manager with a Class Method Factory

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a Session class that can only be created via a class method. The class method must assign a unique incremental ID and maintain a class-wide count of active sessions. Process commands to login/logout users and report the current active count.

Implement:Create a Session class with class variables to track next available ID and active session count.Provide a class method create(username) that returns a new Session, assigns a unique ID, and increments the active count.Provide a class method active() that returns the number of currently active sessions.Provide an instance method end() that deactivates the session exactly once (subsequent calls or invalid IDs should not change counts).Do not instantiate Session via a constructor in your solution; always use the class method.Parse commands and print outputs exactly as specified.

Input Format:Input: The first line contains an integer Q. The next Q lines each contain one command:
- LOGIN 
- LOGOUT 
- COUNT
username has no spaces; id is a positive integer.

Output Format:Output: For each command, print a line:
- LOGIN: print "OK " where  is the new session's ID.
- LOGOUT: print "OK" if the session existed and was active, otherwise "IGNORED".
- COUNT: print the current number of active sessions as an integer.

Example 1:Input:
5
LOGIN alice
LOGIN bob
COUNT
LOGOUT 1
COUNT

Output:
OK 1
OK 2
2
OK
1

Explanation: Two logins create sessions with IDs 1 and 2 (active=2). COUNT prints 2. Logging out ID 1 succeeds (active=1). COUNT prints 1.

Example 2:Input:
7
LOGIN x
COUNT
LOGOUT 2
LOGOUT 1
LOGOUT 1
LOGIN y
COUNT

Output:
OK 1
1
IGNORED
OK
IGNORED
OK 2
1

Explanation: After LOGIN x, active=1 and ID=1. COUNT prints 1. LOGOUT 2 is invalid (IGNORED). LOGOUT 1 succeeds (active=0). Logging out ID 1 again is ignored. LOGIN y creates ID=2 (active=1). COUNT prints 1.

---

### 131. Bank Accounts: Class Methods for Rate and Parsing

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Build a BankAccount class that uses class methods to (a) construct an account from a "name,balance" string and (b) set a shared annual interest rate. Read accounts, set the rate, apply one year of simple interest to each balance, then print the total balance and the owner with the highest balance. If there is a tie, choose the earliest in the input.

Implement:Define BankAccount with a class attribute interest_rate (decimal, e.g., 0.05 for 5%), class methods from_string(record) and set_interest_rate(percent), and an instance method apply_interest() that increases balance by balance * interest_rate.Read input, create accounts via from_string, set the rate via set_interest_rate, apply interest to each, then output two lines: the total (2 decimals) and the top owner (earliest on tie).

Input Format:Input: First line: integer N. Next N lines: "Owner,Balance" where Balance is a non-negative number. Last line: interest rate as a percentage (e.g., 5 means 5%).

Output Format:Output: Two lines:
- Total: 
- Top: 
On ties for highest balance, output the owner who appeared first in the input.

Example 1:Input:
3
Alice,1000
Bob,500
Charlie,1500
5

Output:
Total: 3150.00
Top: Charlie

Explanation: set_interest_rate(5) makes interest_rate = 0.05. After apply_interest(): Alice=1050.00, Bob=525.00, Charlie=1575.00. Total is 1050 + 525 + 1575 = 3150.00. Charlie has the highest balance.

Example 2:Input:
4
Dana,200.50
Eli,200.50
Finn,0
Gail,799.50
10

Output:
Total: 1320.55
Top: Gail

Explanation: Rate 10% -> interest_rate = 0.10. New balances: Dana=220.55, Eli=220.55, Finn=0.00, Gail=879.45. Total = 220.55 + 220.55 + 0.00 + 879.45 = 1320.55. Gail is the highest.

---

### 132. Library Label via Class Method

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a Book class that shares a library name across all books. Use a class method to update this shared library name and print each book labeled with the current library.

Implement:Define a Book class with a class variable library_name (default: Central Library) and a class method set_library(name) that updates this class variable for all instances.Read input, optionally update the library using the class method, create Book objects from given title-author pairs, and print each as "library_name: title by author".

Input Format:Input:
- First line: a library name, or the word DEFAULT to keep "Central Library".
- Second line: an integer n (number of books).
- Next n lines: each line contains "title, author" (separated by a comma and a space).

Output Format:Output:
- Print n lines.
- Each line: "library_name: title by author" using the current (possibly updated) library name.

Example 1:Input:
City Library
3
The Hobbit, J.R.R. Tolkien
Dune, Frank Herbert
1984, George Orwell

Output:
City Library: The Hobbit by J.R.R. Tolkien
City Library: Dune by Frank Herbert
City Library: 1984 by George Orwell

Explanation: The first line updates the shared library name via the class method to "City Library". All printed lines use this updated value.

Example 2:Input:
DEFAULT
2
Charlotte's Web, E. B. White
Matilda, Roald Dahl

Output:
Central Library: Charlotte's Web by E. B. White
Central Library: Matilda by Roald Dahl

Explanation: Since the input is DEFAULT, the class method is not used and the default class variable value "Central Library" is used for both books.

---

### 133. Build a Book from a String (Class Method)

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Define a class Book with a class method that creates an instance from a single input string, then print the book's details.

Implement:Create a class Book with attributes title (string) and pages (integer), and add a @classmethod from_string(cls, data) that splits data by a comma, parses pages as an integer, and returns a Book.Read the input line, use Book.from_string to create the object, then print exactly two lines: 'Title: {title}' and 'Pages: {pages}'.

Input Format:Input: One line in the format title,pages (title has no commas; pages is an integer).

Output Format:Output: Two lines: Title:  on the first line, and Pages:  on the second line.

Example 1:Input:
The Hobbit,310

Output:
Title: The Hobbit
Pages: 310

Explanation: The class method splits 'The Hobbit,310' into title='The Hobbit' and pages=310, constructs a Book, and prints its details.

Example 2:Input:
Space Odyssey,200

Output:
Title: Space Odyssey
Pages: 200

Explanation: The input yields title='Space Odyssey' and pages=200; the class method builds the Book, and the two-line format is printed.

---

### 134. Shared Tax Rate Orders

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Build an Order class that uses a shared class variable tax_rate to compute totals. All Order instances must always use the latest tax_rate when calculating totals, even if they were created before the rate changed. Write code to parse commands and print requested totals.

Implement:Define a class variable tax_rate (float) with default 0.05 (5%).Provide a class method set_tax(cls, rate) to update the shared tax_rate for all orders.Store each order's subtotal in an instance; do not store per-order tax.Implement total() that returns subtotal * (1 + Order.tax_rate).Parse commands: SET_TAX r, NEW id amount, TOTAL id, TOTAL_ALL; print results only for TOTAL and TOTAL_ALL.Format all printed numbers to two decimal places and ensure updates to tax_rate affect all totals immediately.

Input Format:Input: First line: integer Q for the number of commands. Next Q lines, each is one of:
- SET_TAX r          (set shared tax rate to r, e.g., 0.08)
- NEW id amount      (create or replace an order with identifier id and subtotal amount)
- TOTAL id           (print total for order id using current tax_rate)
- TOTAL_ALL          (print sum of totals of all known orders using current tax_rate)
Default tax_rate is 0.05.

Output Format:Output: For each TOTAL or TOTAL_ALL command, print a single line with the value rounded to two decimal places. Print nothing for other commands.

Example 1:Input:
7
SET_TAX 0.10
NEW A1 100
NEW B2 50
TOTAL A1
SET_TAX 0.20
TOTAL B2
TOTAL_ALL

Output:
110.00
60.00
180.00

Explanation: A1 total at 10% is 100 * 1.10 = 110.00. After changing tax_rate to 20%, B2 total is 50 * 1.20 = 60.00. TOTAL_ALL uses the current 20% for both orders: 100 * 1.20 + 50 * 1.20 = 180.00.

Example 2:Input:
8
NEW C3 40
TOTAL C3
SET_TAX 0.08
TOTAL C3
NEW C3 60
TOTAL C3
NEW D4 0
TOTAL_ALL

Output:
42.00
43.20
64.80
64.80

Explanation: Default tax_rate is 5%, so 40 * 1.05 = 42.00. After SET_TAX 0.08, the same order reflects the new shared rate: 40 * 1.08 = 43.20. Updating C3's subtotal to 60 yields 60 * 1.08 = 64.80. TOTAL_ALL sums totals (C3 and D4), still using the shared tax_rate, giving 64.80.

---

### 135. Shared Tax Rate with Auto-Incrementing Order IDs

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a class-based solution where all orders share a class-level tax rate. Each new order gets a unique auto-incremented ID, and changing the tax rate affects totals for all orders immediately. Process commands to create orders, update tax, and print totals.

Implement:Create a class Order with class variables: tax_rate (float, default 0.10) shared by all instances, and next_id (int, starting at 1) to auto-assign unique IDs. Each instance stores its id and base price. Provide: a class method set_tax(rate) to update tax_rate, and an instance method total() that returns price * (1 + Order.tax_rate).Write a program to read commands and maintain created orders. Commands: NEW price (create order), TAX rate (update class tax_rate), TOTAL id (print the current total for the given order using the current tax_rate). For each TOTAL, print the total on its own line, formatted to two decimals.

Input Format:Input: The first line contains an integer Q (number of commands). The next Q lines each contain one command:
- NEW price (price is a non-negative number)
- TAX rate (rate is a non-negative number like 0.15)
- TOTAL id (id is a positive integer of an existing order)
Assume inputs are valid.

Output Format:Output: For every TOTAL command, print a single line with the computed total for that order using the current class-level tax_rate, formatted to two decimal places.

Example 1:Input:
8
NEW 100
TOTAL 1
TAX 0.20
NEW 50
TOTAL 1
TOTAL 2
TAX 0.10
TOTAL 2

Output:
110.00
120.00
60.00
55.00

Explanation: Default tax_rate is 0.10, so order 1 total is 100 * 1.10 = 110.00. After TAX 0.20, totals use 20%: order 1 becomes 120.00 and order 2 (price 50) is 60.00. After TAX 0.10, order 2 total updates to 55.00, showing the class variable affects all instances.

Example 2:Input:
6
NEW 200
NEW 80
TOTAL 1
TAX 0.05
TOTAL 1
TOTAL 2

Output:
220.00
210.00
84.00

Explanation: With default tax_rate 0.10, order 1 is 200 * 1.10 = 220.00. After TAX 0.05, order 1 is 210.00 and order 2 is 80 * 1.05 = 84.00. Both totals reflect the shared class-level tax rate.

---

### 136. Auto-Increment User IDs with a Class Variable

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a class User that uses a class variable to auto-assign unique IDs. The class variable next_id starts at 1. Every time a new User is created, assign the current next_id to the user’s id, then increase next_id by 1. Read names, create users, and print each user's id and name in order.

Implement:Define a class User with a class variable next_id initialized to 1; on initialization, set the instance's id from next_id, then increment next_id by 1, and store the given name.Read input, create one User per name, and print: id name for each user in the same order as input.

Input Format:Input: The first line contains an integer n (number of users). The next n lines each contain a single-word name.

Output Format:Output: Print n lines. Each line contains the user's id and name separated by a space, in creation order.

Example 1:Input:
3
Mina
Leo
Ava

Output:
1 Mina
2 Leo
3 Ava

Explanation: The class variable next_id starts at 1. Users are created in order: Mina gets id 1, Leo gets id 2, and Ava gets id 3. The counter increments after each creation.

Example 2:Input:
1
Zed

Output:
1 Zed

Explanation: Only one user is created, so next_id assigns 1 to Zed.

---

### 137. Pet Adoption Counter

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Implement a class Pet that uses a class variable to count how many Pet objects have been created. Read how many pets are adopted and their names, create the objects, and print the total count using the class variable.

Implement:Define a class Pet with a class variable population initialized to 0 and increment it in the constructor each time a Pet is created.Read N and N pet names, create N Pet instances, then print "Total pets: X" where X is the value of the class variable.

Input Format:Input: The first line contains an integer N (N >= 0). The next N lines each contain a pet name (a single word).

Output Format:Output: A single line: "Total pets: X" where X is the number of Pet instances created.

Example 1:Input:
3
Luna
Max
Coco

Output:
Total pets: 3

Explanation: Three Pet objects are created (for Luna, Max, and Coco), so the class variable population becomes 3.

Example 2:Input:
0

Output:
Total pets: 0

Explanation: No Pet objects are created, so the class variable remains 0 and the printed total is 0.

---

### 138. Introduce a Person Using Instance Variables

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Define a class Person with instance variables name and age. Read the name and age from input, create a Person object, and print a greeting produced by a method that uses those instance variables.

Implement:Create a class Person with instance variables name and age set in the constructor.Implement a method introduce that returns: "Hello, I'm NAME and I'm AGE." using the stored instance variables.Read the name (string) and age (integer) from input, build the Person object, and print the result of introduce().Use instance variables (per object), not class/static variables.

Input Format:Input: Two lines: first line is the person's name (string), second line is the age (integer).

Output Format:Output: A single line: Hello, I'm NAME and I'm AGE.

Example 1:Input:
Mina
12

Output:
Hello, I'm Mina and I'm 12.

Explanation: The instance variables name='Mina' and age=12 are stored in the Person object. The introduce method uses them to form the greeting.

Example 2:Input:
Alex Kim
30

Output:
Hello, I'm Alex Kim and I'm 30.

Explanation: The name can include spaces. The instance variables name='Alex Kim' and age=30 are used by introduce to produce the exact output.

---

### 139. Piggy Banks: Independent Coin Counts

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a class PiggyBank that stores each owner's coin count in an instance variable. Read two owners and their deposit amounts, create two PiggyBank objects, update their coin counts, and print the final coins for each owner to show that each object keeps its own state.

Implement:Define a class PiggyBank with instance variables: owner (string) and coins (int, default 0). Include a method deposit(amount) that adds amount to coins.Read four lines of input (owner1, amount1, owner2, amount2). Create two PiggyBank objects, call deposit for each, then print ": " for each in input order.

Input Format:Input: Four lines:
- Line 1: Owner of the first piggy bank (string)
- Line 2: Coins to deposit into the first piggy bank (integer)
- Line 3: Owner of the second piggy bank (string)
- Line 4: Coins to deposit into the second piggy bank (integer)

Output Format:Output: Two lines:
- Line 1: ": "
- Line 2: ": "

Example 1:Input:
Alice
3
Bob
5

Output:
Alice: 3
Bob: 5

Explanation: Each PiggyBank starts with coins = 0. After depositing 3 for Alice and 5 for Bob, their independent instance variables hold 3 and 5 respectively.

Example 2:Input:
Mina
0
Leo
7

Output:
Mina: 0
Leo: 7

Explanation: Mina's bank receives 0 coins and stays at 0. Leo's bank receives 7 coins and ends at 7. The coin counts are stored separately in each object's instance variable.

---

### 140. Shopping Cart Command Processor (Instance Methods)

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a ShoppingCart class with instance methods to manage items and compute totals. Process a sequence of commands using a single ShoppingCart instance. The cart supports adding/removing items, applying a one-time percentage discount, and reporting counts and totals.

Implement:Create class ShoppingCart with instance state for items and an optional discount.add_item(name: str, price: float, qty: int): increase quantity; if item exists, update its unit price to the new price.remove_item(name: str, qty: int): remove up to the available quantity; delete the item when quantity reaches 0.apply_discount(percent: float): apply a single persistent discount (0–100). Subsequent calls do nothing.total_items() -> int: return the sum of all quantities.total_price() -> float: return discounted total; format output to 2 decimals.Process input commands and print outputs only for COUNT and TOTAL commands.

Input Format:Input: First line: integer N (number of commands). Next N lines: one of
- ADD name price qty
- REMOVE name qty
- APPLY_DISCOUNT percent
- COUNT
- TOTAL
Item names have no spaces. price and percent are decimals; qty is an integer.

Output Format:Output: For each COUNT command, print the total item count (integer). For each TOTAL command, print the cart total after discount, formatted to 2 decimal places. If the cart is empty, TOTAL is 0.00.

Example 1:Input:
7
ADD apple 1.50 4
ADD banana 0.80 3
COUNT
APPLY_DISCOUNT 10
TOTAL
REMOVE apple 1
TOTAL

Output:
7
7.56
6.21

Explanation: After two ADDs, there are 4 apples and 3 bananas (COUNT = 7). Subtotal = 4*1.50 + 3*0.80 = 8.40; with 10% discount → 7.56. Removing 1 apple leaves subtotal 3*1.50 + 3*0.80 = 6.90; with 10% discount → 6.21.

Example 2:Input:
8
ADD pen 2 2
ADD pen 3 1
ADD notebook 5 1
TOTAL
REMOVE pen 5
COUNT
APPLY_DISCOUNT 50
TOTAL

Output:
14.00
1
2.50

Explanation: Adding pen again updates its unit price to 3 and total quantity becomes 3, so subtotal at first TOTAL is 3*3 + 1*5 = 14.00. Removing 5 pens removes all pens, leaving only the notebook (COUNT = 1). A 50% discount on 5.00 gives 2.50.

---

### 141. Rectangle Area via Instance Method

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a class Rectangle with width and height stored in the constructor. Add an instance method area() that returns width * height. Read two integers (width and height), create a Rectangle object, call the instance method, and print the result as shown.

Implement:Define a Rectangle class with __init__(self, width, height) storing width and height as instance attributes.Define an instance method area(self) that returns width * height (do not use @staticmethod or @classmethod).Read input, create a Rectangle, call area(), and print: "Area: X".

Input Format:Input: A single line with two non-negative integers W and H separated by a space.

Output Format:Output: A single line: "Area: X" where X is the product W * H computed using the instance method.

Example 1:Input:
3 4

Output:
Area: 12

Explanation: width=3 and height=4, so area() returns 3*4=12. The program prints "Area: 12".

Example 2:Input:
5 0

Output:
Area: 0

Explanation: width=5 and height=0, so area() returns 5*0=0. The program prints "Area: 0".

---

### 142. Book Tagline Generator

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a class Book with an instance method tagline() that returns the string "'' by ". Read a book's title and author from input, create a Book object, and print its tagline.

Implement:Define class Book with __init__(self, title, author) and an instance method tagline(self) that returns the formatted string.Read two input lines (title, author), create a Book object, call tagline(), and print the result.

Input Format:Input: Two lines: first line is the book title, second line is the author's name.

Output Format:Output: A single line: the tagline "'' by " returned by the instance method.

Example 1:Input:
The Hobbit
J.R.R. Tolkien

Output:
'The Hobbit' by J.R.R. Tolkien

Explanation: The instance method uses the stored title ("The Hobbit") and author ("J.R.R. Tolkien") to produce the formatted tagline.

Example 2:Input:
Clean Code
Robert C. Martin

Output:
'Clean Code' by Robert C. Martin

Explanation: The Book object's instance method returns the required format using the provided title and author.

---

### 143. Ticket Fee Calculator with Constructor Defaults

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Build a Ticket class whose constructor (__init__) applies a service fee and computes a final price. Read multiple tickets, create objects, and print each final price.

Implement:In __init__(category, base_price, fee_percent=None): use defaults by category if fee_percent is not provided (standard=5, premium=10, vip=15). Category is case-insensitive; if unknown, use 5. Validate: base_price Compute and store self.final_price during construction as base_price * (1 + fee_percent/100), rounded to 2 decimals. Parse input, create Ticket objects, and print each final_price on its own line with exactly two decimals.

Input Format:Input: First line: integer N (number of tickets). Next N lines: category base_price [fee_percent]. The fee_percent is optional. Example line: "premium 80 12" or "standard 100".

Output Format:Output: Print N lines. Each line is the final_price of the corresponding ticket, rounded to 2 decimals (e.g., 105.00).

Example 1:Input:
3
standard 100
premium 80 12
vip 50 -5

Output:
105.00
89.60
50.00

Explanation: 1) standard 100 uses default 5% -> 100 * 1.05 = 105.00. 2) premium 80 with 12% -> 80 * 1.12 = 89.60. 3) vip 50 with -5% clamps to 0% -> 50 * 1.00 = 50.00.

Example 2:Input:
4
VIP 200
Premium 0 60
standard 99.99 10
unknown 10

Output:
230.00
0.00
109.99
10.50

Explanation: 1) VIP uses default 15% -> 200 * 1.15 = 230.00. 2) 60% clamps to 50%, but base is 0 -> 0.00. 3) 99.99 with 10% -> 109.989 rounds to 109.99. 4) unknown category uses default 5% -> 10 * 1.05 = 10.50.

---

### 144. Movies: Build Objects with a Smart Constructor

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a Movie class using a constructor (__init__) that normalizes input and then process multiple movie records. Use the constructor to strip the title, convert duration to int, and rating (if present) to float with a default of 0.0. After reading all movies, print the longest movie (first in case of tie), the total duration, and the average rating rounded to 1 decimal.

Implement:Define class Movie with __init__(self, title, duration, rating=0.0) that: strips title, converts duration to int, converts rating to float, and stores them as attributes.Read input, create a Movie per line (rating is optional), then compute: (1) the longest movie, (2) total duration, and (3) average rating across all movies (use 0.0 when rating is missing).

Input Format:Input: First line: integer N (number of movies). Next N lines: a record in the form "title,duration[,rating]" where duration is in minutes and rating (0–10) is optional. Titles contain no commas.

Output Format:Output: Three lines: (1) Longest:  ( min) (2) Total:  min (3) Avg rating:

Example 1:Input:
3
Interstellar,169,8.6
Dunkirk,106,7.9
Tenet,150

Output:
Longest: Interstellar (169 min)
Total: 425 min
Avg rating: 5.5

Explanation: Three Movie objects are created. Tenet has no rating, so its rating defaults to 0.0. Longest is Interstellar (169). Total = 169+106+150 = 425. Average rating = (8.6+7.9+0.0)/3 = 5.5.

Example 2:Input:
4
Up,96,8.2
Soul,100
Coco,105,8.4
Brave,93,7.0

Output:
Longest: Coco (105 min)
Total: 394 min
Avg rating: 5.9

Explanation: Ratings are 8.2, 0.0 (default), 8.4, and 7.0. Longest is Coco (105). Total = 96+100+105+93 = 394. Average rating = (8.2+0.0+8.4+7.0)/4 = 5.9.

---

### 145. Rectangle Stats with a Constructor

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a class Rectangle that uses a constructor (__init__) to store width and height, then print its area and perimeter.

Implement:Define class Rectangle with __init__(self, width, height) that saves width and height as integers, and methods area(self) and perimeter(self).Read two integers (width and height), create a Rectangle, then print 'Area: X' and 'Perimeter: Y' on separate lines using its methods.

Input Format:Input: One line with two space-separated integers: width height.

Output Format:Output: Two lines: 'Area: ' and 'Perimeter: ' computed from the given dimensions.

Example 1:Input:
3 4

Output:
Area: 12
Perimeter: 14

Explanation: Area = 3*4 = 12; Perimeter = 2*(3+4) = 14. The constructor stores width=3 and height=4 for the calculations.

Example 2:Input:
5 5

Output:
Area: 25
Perimeter: 20

Explanation: Area = 5*5 = 25; Perimeter = 2*(5+5) = 20. The constructor initializes both sides to 5.

---

### 146. Simple Book Class with Constructor

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a class Book with a constructor (__init__) that stores a book's title and author. Read the title and author from input, create an instance, and print a formatted description.

Implement:Define class Book with __init__(self, title, author) that saves title and author as attributes.Read two lines (title, then author), create a Book, and print: "Title:  by ".

Input Format:Input: Two lines: first the book title, second the author name.

Output Format:Output: A single line: Title:  by

Example 1:Input:
Pride and Prejudice
Jane Austen

Output:
Title: Pride and Prejudice by Jane Austen

Explanation: The constructor stores "Pride and Prejudice" and "Jane Austen". The program prints them in the required format.

Example 2:Input:
Dune
Frank Herbert

Output:
Title: Dune by Frank Herbert

Explanation: The __init__ saves the two input strings in the Book object, and the output uses those stored values.

---

### 147. Strictly Increasing Validator (Use Else Clause)

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given multiple lines of comma-separated values, validate that each value is an integer. If all values are valid integers, determine whether the sequence is strictly increasing. Use an exception handling else clause so the check runs only when parsing succeeds.

Implement:Read an integer Q, then process Q lines of comma-separated values (spaces may appear around numbers).For each line, attempt to convert all trimmed tokens to integers inside a try block. On the first failure, print "ERROR: token" (token is the trimmed invalid value). Use the try/except else clause so that the STRICT/NOT STRICT decision is executed only if all conversions succeeded.

Input Format:Input: First line: integer Q. Next Q lines: each line is a comma-separated list of integers (e.g., "1, 2, 3").

Output Format:Output: For each of the Q lines, output exactly one line:
- If all tokens are valid integers: print "STRICT" if the sequence is strictly increasing, otherwise print "NOT STRICT".
- If any token is invalid: print "ERROR: x", where x is the first invalid token after trimming spaces.

Example 1:Input:
3
1, 2, 3
5,5,6
10, a, 12

Output:
STRICT
NOT STRICT
ERROR: a

Explanation: Line 1 parses to [1,2,3] and is strictly increasing → STRICT. Line 2 parses to [5,5,6] but has equal neighbors → NOT STRICT. Line 3 encounters invalid token "a" first → ERROR: a.

Example 2:Input:
2
-5, -1, 0, 10
9, 4

Output:
STRICT
NOT STRICT

Explanation: In line 1 all tokens are valid and -5

---

### 148. Safe Division with Try/Except Else

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Read N and then N pairs of values. For each pair, safely compute integer division (a // b). Use a try/except with an else clause so that the quotient is printed only when no exception occurs. Count successful and failed operations and print a final summary.

Implement:Use try/except with an else clause: in else, print the quotient and increment success; in except, print "Error" and increment error.After processing all pairs, print a summary line: "Summary: X success, Y error".

Input Format:Input: First line: integer N. Next N lines: two space-separated tokens for dividend (a) and divisor (b). Tokens should be integers.

Output Format:Output: For each pair: print a // b if valid; otherwise print "Error" for that line. After all lines, print "Summary: X success, Y error".

Example 1:Input:
4
10 2
7 0
20 five
9 3

Output:
5
Error
Error
3
Summary: 2 success, 2 error

Explanation: 10 // 2 = 5 (success). 7 // 0 raises division by zero (Error). "five" is not an integer (Error). 9 // 3 = 3 (success). Totals: 2 successes, 2 errors.

Example 2:Input:
3
8 3
15 5
-4 2

Output:
2
3
-2
Summary: 3 success, 0 error

Explanation: All pairs are valid: 8 // 3 = 2, 15 // 5 = 3, -4 // 2 = -2. No errors occurred, so the summary shows 3 success and 0 error.

---

### 149. Safe Division with Else Clause

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Write a program that reads two values and safely divides the first by the second. Use a try-except-else block: if an error occurs (invalid number or division by zero), print "Error"; otherwise, in the else clause, print the quotient.

Implement:Read one line with two space-separated values: a and b.Use try-except-else: convert a and b to integers and compute a / b. On any exception, print "Error"; else print "Quotient: R" where R is the result.

Input Format:Input: A single line containing two space-separated values representing the dividend a and divisor b (they may or may not be valid integers).

Output Format:Output: Print either "Error" if conversion fails or b is zero; otherwise print "Quotient: R" where R is the floating-point result of a / b.

Example 1:Input:
8 2

Output:
Quotient: 4.0

Explanation: Both inputs are valid integers and b != 0, so no exception occurs; the else clause prints the result 8/2 = 4.0.

Example 2:Input:
5 0

Output:
Error

Explanation: Division by zero raises an exception; the except block prints "Error", and the else clause does not run.

---

### 150. Safe Calculator with Try-Except

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Build a program that reads a series of arithmetic commands and prints either the computed result or a specific error message. Use try-except to ensure the program never crashes and continues processing after any error.

Implement:Wrap the per-command processing in try-except. Handle ValueError (print "Error: invalid number"), ZeroDivisionError (print "Error: division by zero"), IndexError (print "Error: missing operand"). For any other unexpected exception, print "Error: unexpected".If the operation is not one of ADD, SUB, MUL, DIV, print "Error: unknown operation". Always continue processing all N lines.

Input Format:Input: First line contains an integer N. Next N lines each contain a command: ADD a b, SUB a b, MUL a b, or DIV a b. Operands a and b are integers (may be negative). Commands and operands are space-separated, and operations are uppercase.

Output Format:Output: For each command, print one line. If valid, print the integer result (DIV uses integer floor division a // b). On errors, print exactly one of: "Error: invalid number", "Error: division by zero", "Error: missing operand", "Error: unknown operation", or "Error: unexpected".

Example 1:Input:
5
ADD 3 7
DIV 10 2
DIV 8 0
MUL 4 x
SUB 9

Output:
10
5
Error: division by zero
Error: invalid number
Error: missing operand

Explanation: ADD 3 7 = 10; DIV 10 2 = 5; DIV 8 0 triggers ZeroDivisionError; MUL 4 x triggers ValueError when converting x to int; SUB 9 lacks a second operand, causing IndexError.

Example 2:Input:
6
ADD -2 5
div 9 3
MUL 7 6
POW 2 3
DIV 7 two
DIV 5 3

Output:
3
Error: unknown operation
42
Error: unknown operation
Error: invalid number
1

Explanation: ADD -2 5 = 3; "div" is lowercase and not supported (unknown operation); MUL 7 6 = 42; POW is unsupported; "two" cannot be parsed as an integer (invalid number); DIV 5 3 uses floor division → 1.

---

### 151. Safe Division with Try-Except

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Write a program that safely divides numbers. Read an integer N, then read N lines, each with two values a and b. For each line, print a/b rounded to exactly 2 decimal places. If b is zero, print 'DIVISION_BY_ZERO'. If a or b cannot be parsed as numbers, print 'INVALID'. Use try-except and continue processing all lines.

Implement:Read N, then process N lines of two space-separated values per line.Use try-except to parse numbers and perform division.Catch division-by-zero and parsing errors; do not pre-check for zero.Print each result on its own line, formatted to exactly 2 decimal places, or an error label.Continue processing even if some lines cause errors.

Input Format:Input: First line: integer N. Next N lines: two space-separated values a and b.

Output Format:Output: For each of the N lines, output either the result of a/b formatted to two decimal places, or 'DIVISION_BY_ZERO', or 'INVALID'. One output per line in the same order as input.

Example 1:Input:
5
10 2
7 0
a 3
9 -2
12 three

Output:
5.00
DIVISION_BY_ZERO
INVALID
-4.50
INVALID

Explanation: 10/2 = 5.00; 7/0 raises division by zero; 'a' is not a number; 9/(-2) = -4.50; 'three' is not a number.

Example 2:Input:
4
100 25
-9 3
0 5
15 0

Output:
4.00
-3.00
0.00
DIVISION_BY_ZERO

Explanation: 100/25 = 4.00; -9/3 = -3.00; 0/5 = 0.00; 15/0 triggers division by zero.

---

### 152. Safe Division with Try-Except

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read two values and print their quotient. Use try-except to handle invalid numbers and division by zero.

Implement:Read two lines from input, convert them to integers, and attempt a / b.Use try-except to print 'Error: Invalid input' for non-integers and 'Error: Division by zero' if the second number is 0.

Input Format:Input: Two lines. First line: numerator (integer). Second line: denominator (integer).

Output Format:Output: If division succeeds, print 'Quotient: X' where X is the result of a / b. Otherwise, print an error message exactly as specified.

Example 1:Input:
8
4

Output:
Quotient: 2.0

Explanation: 8 divided by 4 equals 2.0, so the program prints the quotient.

Example 2:Input:
abc
5

Output:
Error: Invalid input

Explanation: The numerator is not an integer, causing a ValueError, so the program prints the invalid input message.

---

### 153. Polymorphic Areas via Overridden Methods

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a base class Shape with an area() method, then create subclasses Circle, Rectangle, and Triangle that override area() to compute their areas. Read a list of shapes from input, instantiate the correct subclass for each, and use method overriding (polymorphism) to compute and print each area and the final total.

Implement:Create a base class Shape with an area() method intended to be overridden.Implement Circle(r), Rectangle(w, h), and Triangle(a, b, c) that override area(). Use formulas: pi*r*r, w*h, and Heron's formula respectively.Read N and then N lines of shape descriptions. For each line, create the right object and call area() polymorphically.Print each computed area on its own line with 2 decimal places, then print Total: X.YY with the sum of all areas.

Input Format:Input: First line: integer N (number of shapes). Next N lines: one shape per line.
- CIRCLE r
- RECTANGLE w h
- TRIANGLE a b c
All numeric values are positive (integers or decimals).

Output Format:Output: For each shape in order, print its area on a new line formatted to 2 decimal places. After all shapes, print a final line: Total: X.YY

Example 1:Input:
3
CIRCLE 3
RECTANGLE 3 4
TRIANGLE 3 4 5

Output:
28.27
12.00
6.00
Total: 46.27

Explanation: Circle area = pi*3^2 ≈ 28.27, Rectangle area = 3*4 = 12.00, Triangle area (3,4,5) = 6.00 using Heron's formula. The total ≈ 28.27 + 12.00 + 6.00 = 46.27.

Example 2:Input:
2
TRIANGLE 7 8 9
CIRCLE 1.5

Output:
26.83
7.07
Total: 33.90

Explanation: Triangle area with sides 7,8,9 is sqrt(12*5*4*3) ≈ 26.83. Circle area with r=1.5 is pi*1.5^2 ≈ 7.07. Sum ≈ 33.90. Each area and the total are formatted to 2 decimals using overridden area() methods.

---

### 154. Polymorphic Shipping Cost Calculator

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a small class hierarchy where subclasses override a common method to compute shipping costs. Given shipment requests (type and weight), create the appropriate object and print the cost computed via the overridden method.

Implement:Define a base class Package with a method shipping_cost(weight).Create subclasses Economy, Standard, and Express that override shipping_cost using these rules: - Economy: cost = 2 + 6 * weight - Standard: cost = 5 + 10 * weight; if weight >= 10, apply 10% discount to the total - Express: cost = 10 + 18 * weight; if weight > 15, add a surcharge of 25Parse input, instantiate the correct subclass for each line, call shipping_cost, and print each result rounded to two decimals.

Input Format:Input: The first line contains an integer N (number of shipments). Each of the next N lines contains a shipment type and weight separated by a space: type is one of ECONOMY, STANDARD, EXPRESS; weight is a positive number (can be decimal).

Output Format:Output: Print N lines. Each line contains the shipping cost for the corresponding shipment, rounded to two decimals.

Example 1:Input:
3
ECONOMY 3
STANDARD 12.5
EXPRESS 8

Output:
20.00
117.00
154.00

Explanation: ECONOMY 3 => 2 + 6*3 = 20.00. STANDARD 12.5 => 5 + 10*12.5 = 130.00, then 10% off => 117.00. EXPRESS 8 => 10 + 18*8 = 154.00.

Example 2:Input:
4
EXPRESS 16
STANDARD 5
ECONOMY 0.5
EXPRESS 20

Output:
323.00
55.00
5.00
395.00

Explanation: EXPRESS 16 => 10 + 18*16 = 298.00, >15 so +25 => 323.00. STANDARD 5 => 5 + 10*5 = 55.00. ECONOMY 0.5 => 2 + 6*0.5 = 5.00. EXPRESS 20 => 10 + 18*20 = 370.00, >15 so +25 => 395.00.

---

### 155. Pet Talk: Simple Inheritance

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a base class Pet with a name and a method speak(). Derive classes Dog and Cat that override speak() to return their sounds. Based on the input type, create the right object and print what it says using its name.

Implement:Define a base class Pet that stores a name and has a speak() method.Create subclasses Dog and Cat that override speak() to return "Woof!" and "Meow!" respectively.Read two lines of input: pet type (Dog or Cat) and pet name.Instantiate the correct subclass and print: " says: ".

Input Format:Input: Two lines. First line: pet type (Dog or Cat). Second line: the pet's name.

Output Format:Output: A single line: " says: " where  comes from the subclass's speak().

Example 1:Input:
Dog
Max

Output:
Max says: Woof!

Explanation: The type is Dog, so the Dog class's speak() returns "Woof!" and the program prints "Max says: Woof!".

Example 2:Input:
Cat
Luna

Output:
Luna says: Meow!

Explanation: The type is Cat, so the Cat class's speak() returns "Meow!" and the program prints "Luna says: Meow!".

---

### 156. Bicycle Inherits Vehicle: Print Info and Ring Bell

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Implement a base class Vehicle and a subclass Bicycle using inheritance. Read a bicycle brand from input, create a Bicycle with that brand, then print its info and bell sound.

Implement:Create a class Vehicle with attributes brand and wheels, and a method info() that returns: "Brand: {brand}, Wheels: {wheels}"Create a class Bicycle that inherits Vehicle, sets wheels to 2 in its constructor (using the parent constructor), and adds a method ring_bell() that returns: "Ring! Ring!"Read one line (the brand), create a Bicycle with it, then print info() and ring_bell() on separate lines

Input Format:Input: A single line containing the bicycle brand (may include spaces).

Output Format:Output: Two lines: first the result of info(), then the result of ring_bell().

Example 1:Input:
Giant

Output:
Brand: Giant, Wheels: 2
Ring! Ring!

Explanation: Bicycle inherits wheels=2 from Vehicle via the subclass constructor. info() includes the brand and wheels, and ring_bell() prints the bell sound.

Example 2:Input:
Blue Bird

Output:
Brand: Blue Bird, Wheels: 2
Ring! Ring!

Explanation: The brand can have spaces and is used as-is in info(). Since Bicycle fixes wheels at 2, the output reflects that, followed by the bell sound.

---

### 157. Build an Inclusive Integer Range

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given two integers L and R, generate the inclusive range from L to R. If L > R, output "Empty". Use your language's range-like type to construct the sequence.

Implement:Read two integers L and R from inputIf L

Input Format:Input: Two space-separated integers L and R.

Output Format:Output: If L  R, output the word "Empty".

Example 1:Input:
3 7

Output:
3 4 5 6 7

Explanation: L = 3 and R = 7, so the inclusive range is 3, 4, 5, 6, 7.

Example 2:Input:
9 5

Output:
Empty

Explanation: Since L > R, there are no integers in the inclusive range, so the output is "Empty".

---

### 158. Simulate Compound Assignment Updates

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given initial integer variables and a sequence of compound assignment statements (e.g., A += B, X //= 3), apply the updates in order and output the final values.

Implement:Store K variables from space-separated name=value pairs, preserving their input orderProcess M statements of the form: name op= operand, where op is one of +=, -=, *=, //=, %=The operand is either an integer or an existing variable name; evaluate using current valuesUse floor division for //= and the corresponding modulo behavior with negatives; inputs never divide by zeroPrint final variables as space-separated name=value pairs in the original order

Input Format:Input:
- Line 1: Integer K (number of variables)
- Line 2: K space-separated pairs: name=value
- Line 3: Integer M (number of statements)
- Next M lines: A statement in the form "name op= operand" where op ∈ {+=, -=, *=, //=, %=} and operand is an integer or a variable name

Output Format:Output: One line with the final values as space-separated pairs: name=value, in the same order the variables were given.

Example 1:Input:
3
A=10 B=3 C=5
5
A += B
B *= C
C %= A
A //= C
B -= A

Output:
A=2 B=13 C=5

Explanation: Start A=10, B=3, C=5. A += B → A=13. B *= C → B=15. C %= A → C=5. A //= C → A=13//5=2 (floor division). B -= A → B=13. Final: A=2 B=13 C=5.

Example 2:Input:
2
X=-7 Y=4
4
X %= Y
Y += X
X *= -3
Y //= X

Output:
X=-3 Y=-2

Explanation: X %= Y → X = (-7 % 4) = 1. Y += X → Y=5. X *= -3 → X=-3. Y //= X → Y=5//(-3) = -2 (floor division). Final: X=-3 Y=-2.

---

### 159. Apply Bonus, Penalty, and Multiplier

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a starting value and three integers (add, subtract, multiply), update the value in this order using assignment operators and print the final result.

Implement:Use compound assignment operators (+=, -=, *=) to update the same variable in-place.Apply operations in order: add, then subtract, then multiply.

Input Format:Input: One line with four space-separated integers: start add subtract multiply.

Output Format:Output: A single integer — the final value after applying the updates.

Example 1:Input:
10 5 3 2

Output:
24

Explanation: Start=10; 10+=5 -> 15; 15-=3 -> 12; 12*=2 -> 24.

Example 2:Input:
-2 7 4 3

Output:
3

Explanation: Start=-2; -2+=7 -> 5; 5-=4 -> 1; 1*=3 -> 3.

---

### 160. Find the First Mine Using Break

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given a grid of characters, find the coordinates of the first mine ('*') when scanning row by row from top-left to bottom-right. Stop scanning as soon as the first mine is found using a break statement. If no mine exists, output -1 -1.

Implement:Use a break statement to exit the inner loop immediately when you encounter the first '*'.Stop scanning completely after finding that mine (break the outer loop as well, e.g., using a flag or returning).

Input Format:Input: The first line contains two integers R and C (rows and columns). The next R lines each contain a string of length C using only '.' and '*'.

Output Format:Output: If a mine exists, print two integers r c (0-based indices) separated by a space for the first mine found in row-major order. If no mine exists, print -1 -1.

Example 1:Input:
3 4
....
..*.
....

Output:
1 2

Explanation: Scanning left-to-right and top-to-bottom, the first '*' appears at row 1, column 2. The search stops immediately upon finding it.

Example 2:Input:
2 3
...
...

Output:
-1 -1

Explanation: There are no '*' characters in the grid, so the output is -1 -1.

---

### 161. Sum Until Zero

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read a space-separated list of integers. Add them from left to right until you see the first 0, then stop and print the sum (do not include the 0 or any numbers after it). If there is no 0, sum all numbers.

Implement:Use a loop to traverse the numbers from left to right.Use a break statement to stop processing when you encounter the first 0.

Input Format:Input: A single line containing space-separated integers.

Output Format:Output: A single integer: the computed sum as defined.

Example 1:Input:
1 2 3 0 5 6

Output:
6

Explanation: The sum is 1 + 2 + 3 = 6. Stop at the first 0 (ignore 5 and 6).

Example 2:Input:
-2 4 7

Output:
9

Explanation: There is no 0, so sum all numbers: -2 + 4 + 7 = 9.

---

### 162. First Even Before Zero

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: From a list of integers, print the first even number you encounter. Stop scanning immediately if you see 0. If no even number appears before 0, print "None".

Implement:Iterate through the integers from left to right and use a break statement to stop when you find the first even number or when you encounter 0.If the loop ends without finding an even number before 0, output "None".

Input Format:Input: A single line containing space-separated integers. Treat the first 0 as a stopping sentinel and ignore all numbers after it.

Output Format:Output: Print the first even number that appears before 0. If none exists, print "None".

Example 1:Input:
5 9 12 7 0 2

Output:
12

Explanation: Scanning left to right: 5 (odd), 9 (odd), 12 (even). Break after finding 12 and print it. Later values, including 0, are ignored.

Example 2:Input:
3 5 7 0 2 4

Output:
None

Explanation: No even numbers appear before the first 0, so the correct output is "None".

---

### 163. Evaluate Chained Relational Expressions

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given multiple expressions formed by integers and relational operators, determine whether each expression is true. For a chained expression like "a op b op c ...", evaluate it as the logical AND of each adjacent comparison: (a op b) AND (b op c) AND ....

Implement:Parse each expression into tokens: integer, operator, integer, ... with single spaces between tokens.Support operators: , >=, ==, !=.Evaluate each adjacent comparison and output true only if all comparisons are true.

Input Format:Input: First line contains an integer N. The next N lines each contain one expression with tokens separated by single spaces. Numbers are integers (may be negative). Operators are one of: , >=, ==, !=.

Output Format:Output: For each expression, print a line with either "true" or "false" indicating whether the chained relation holds.

Example 1:Input:
4
3 = 10 != 10
4 == 4 > 2
-2 Output:
true
false
true
false

Explanation: 3 = 10 != 10, 10 >= 10 is true but 10 != 10 is false → false. 4 == 4 and 4 > 2 are both true → true. -2

Example 2:Input:
5
5  7
-5 != -5
1 = 2
9 >= 8 == 8

Output:
true
false
false
true
true

Explanation: 5  7 → false. -5 != -5 → false. 1 = 2 → true. 9 >= 8 and 8 == 8 → true.

---

### 164. Print the Relationship Sign

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read two integers and print their relationship as a compact string using ''. For example, if a is 3 and b is 7, print 3

Implement:Read two space-separated integers a and b from standard input.Use relational operators to determine the relation and print either ab with the actual numbers (no spaces).

Input Format:Input: Two integers a and b in one line, separated by a space.

Output Format:Output: One line showing the relationship string with the actual numbers and a single symbol (''), with no spaces.

Example 1:Input:
3 7

Output:
3Explanation: 3 is less than 7, so the correct relationship is 3

Example 2:Input:
10 10

Output:
10=10

Explanation: 10 equals 10, so the correct relationship is 10=10.

---

### 165. Less, Equal, or Greater?

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given two integers A and B, use relational operators to determine their relationship and print exactly one word: less, equal, or greater.

Implement:Read two integers A and B from standard input (space-separated or on separate lines).Use relational operators () to decide and print one word: less, equal, or greater.

Input Format:Input: A single line containing two integers A and B separated by a space.

Output Format:Output: Print a single word: less if A  B.

Example 1:Input:
3 7

Output:
less

Explanation: 3 is less than 7, so the correct output is less.

Example 2:Input:
-5 -9

Output:
greater

Explanation: -5 is greater than -9, so the correct output is greater.

---

### 166. Five-Line Arithmetic Report

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read two positive integers a and b, then compute and print their sum (a + b), difference (a - b), product (a * b), integer quotient (a // b), and remainder (a % b), each on a new line in that order.

Implement:Read two integers a and b from a single line of input.Use arithmetic operators (+, -, *, integer division, %) to compute the results.Print the results on separate lines in the order: sum, difference, product, quotient, remainder.Assume b is not zero.

Input Format:Input: Two positive integers a and b separated by a space (with b != 0).

Output Format:Output: Five lines: sum, difference, product, integer quotient, and remainder.

Example 1:Input:
8 3

Output:
11
5
24
2
2

Explanation: 8 + 3 = 11, 8 - 3 = 5, 8 * 3 = 24, 8 // 3 = 2, and 8 % 3 = 2.

Example 2:Input:
20 7

Output:
27
13
140
2
6

Explanation: 20 + 7 = 27, 20 - 7 = 13, 20 * 7 = 140, 20 // 7 = 2, and 20 % 7 = 6.

---

### 167. Battery Status Classifier with Charging Override

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given a battery percentage and whether the device is charging, output a single status using an if-elif-else chain. If charging, always output "Charging". Otherwise, classify the percentage as High (>=80), Medium (30-79), Low (10-29), or Critical (

Implement:Read one line with two space-separated values: an integer percentage (0-100) and a charging flag ('yes' or 'no').Use an if-elif-else chain to print exactly one of: Charging, High, Medium, Low, or Critical.

Input Format:Input: A single line: P C where P is an integer (0-100) for battery percentage, and C is 'yes' if the device is charging or 'no' otherwise.

Output Format:Output: A single line with one word: 'Charging', 'High', 'Medium', 'Low', or 'Critical'.

Example 1:Input:
25 no

Output:
Low

Explanation: The device is not charging and 25% falls in 10-29, so the status is 'Low'.

Example 2:Input:
5 yes

Output:
Charging

Explanation: The device is charging, so 'Charging' overrides the percentage and is printed.

---

### 168. Symmetric Difference of Two Integer Lists

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given two lines of space-separated integers (with possible duplicates), output the numbers that appear in exactly one of the lines using set operations.

Implement:Use sets to remove duplicates and compute the symmetric difference of the two lines.Print the result in ascending order, space-separated; print "None" if there are no such numbers.

Input Format:Input: Two lines. Each line contains space-separated integers.

Output Format:Output: A single line with the symmetric difference elements in ascending order, space-separated. If empty, print "None".

Example 1:Input:
5 3 3 2 9
2 4 9 9

Output:
3 4 5

Explanation: Set1 = {2,3,5,9}, Set2 = {2,4,9}. Symmetric difference = {3,4,5}. Sorted -> 3 4 5.

Example 2:Input:
1 1 2 2
2 1

Output:
None

Explanation: Both lines contain the same unique numbers {1,2}, so the symmetric difference is empty. Hence, output is "None".

---

### 169. Phonebook Lookup using Dictionary

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Build a phonebook dictionary from given name-number pairs and output the number for a queried name. If the name is not present, output 'Not found'.

Implement:Read an integer N and the next N lines of 'name number' pairs to build a dictionary.Read a single query name and print its phone number if present; otherwise print 'Not found'.

Input Format:Input: First line: integer N. Next N lines: two strings 'name' and 'number' separated by a space. Last line: a single query 'name'.

Output Format:Output: A single line: the number corresponding to the queried name, or 'Not found' if the name does not exist.

Example 1:Input:
3
Alice 555-1234
Bob 555-2345
Eve 555-9999
Bob

Output:
555-2345

Explanation: The dictionary is {'Alice': '555-1234', 'Bob': '555-2345', 'Eve': '555-9999'}. Querying 'Bob' returns '555-2345'.

Example 2:Input:
2
Sam 111
Pam 222
Tom

Output:
Not found

Explanation: The dictionary contains only 'Sam' and 'Pam'. Since 'Tom' is absent, the program outputs 'Not found'.

---

### 170. Merge Two Price Lists

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: You are given two small price lists. Build dictionaries from the inputs and merge them. If a product appears in both lists, keep the smaller price. Print the merged result sorted by product name.

Implement:Build two dictionaries from the given pairs (product, price).Merge them by keeping the smaller price on conflicts, then print each product and price in lexicographical order.

Input Format:Input: The first line contains an integer N. The next N lines each contain a product and an integer price separated by a space. Then a line with integer M, followed by M lines in the same format for the second list.

Output Format:Output: Print the merged dictionary as K lines (one per product) in lexicographical order, each line: product price.

Example 1:Input:
3
apple 120
banana 80
cherry 150
2
banana 75
date 200

Output:
apple 120
banana 75
cherry 150
date 200

Explanation: banana appears in both lists; the smaller price 75 is kept. All products are printed in sorted order: apple, banana, cherry, date.

Example 2:Input:
2
pen 10
pencil 5
3
eraser 7
pen 10
marker 3

Output:
eraser 7
marker 3
pen 10
pencil 5

Explanation: pen has the same price in both lists, so it stays 10. After merging, the products sorted are eraser, marker, pen, pencil.

---

### 171. Even-Then-Odd Index Rearrangement

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given a list of integers, rearrange it so that all elements from even positions (0-based indexing) come first, followed by all elements from odd positions. Maintain the original order within the even and odd groups.

Implement:Read a single line of space-separated integers into a list.Build the new list using list slicing (even indices followed by odd indices) and print it.

Input Format:Input: One line containing space-separated integers.

Output Format:Output: One line with the rearranged integers, space-separated.

Example 1:Input:
1 2 3 4 5 6

Output:
1 3 5 2 4 6

Explanation: Even indices are 0,2,4 → [1,3,5]; odd indices are 1,3,5 → [2,4,6]. Concatenate to get 1 3 5 2 4 6.

Example 2:Input:
10 20 30 40 50

Output:
10 30 50 20 40

Explanation: Even indices → [10,30,50]; odd indices → [20,40]. Combined: 10 30 50 20 40.

---

### 172. Keep the Firsts: Remove Duplicates in Order

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a list of integers, remove duplicates while keeping only the first occurrence of each number, and print the result in the original order.

Implement:Read an integer N, then read a list of N space-separated integers.Build a new list that keeps only the first occurrence of each number (preserve original order).Print the resulting numbers on one line, separated by single spaces (print an empty line if N = 0).

Input Format:Input: Two lines:
1) An integer N (N ≥ 0)
2) N space-separated integers

Output Format:Output: A single line with the de-duplicated list in original order, as space-separated integers. If the result is empty, output a blank line.

Example 1:Input:
7
4 4 2 4 2 9 9

Output:
4 2 9

Explanation: The first occurrences are 4, 2, and 9. Later repeats of 4, 2, and 9 are ignored.

Example 2:Input:
5
10 20 10 30 20

Output:
10 20 30

Explanation: Keep 10, then 20, then 30 when they appear the first time; ignore later repeats.

---

### 173. Smart Sprinkler: Weather and Override Logic

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Control a smart sprinkler using logical operators. For each day, turn the sprinkler ON if override is true OR if it is dry OR a heat wave AND NOT if it is raining OR windy.

Implement:Read N, then read N lines with five booleans: isDry heatWave raining windy override (all in lowercase: true/false).For each line, output ON/OFF.

Input Format:Input: The first line contains an integer N. Each of the next N lines contains five space-separated booleans: isDry heatWave raining windy override (values are true or false).

Output Format:Output: Print N lines. For each line, print ON if the sprinkler should turn on; otherwise, print OFF.

Example 1:Input:
3
true false false false false
false false true false false
false false true true true

Output:
ON
OFF
ON

Explanation: 1) Dry and no bad weather => ON. 2) It's raining, and no override => OFF. 3) Override is true => ON even though raining and windy.

Example 2:Input:
5
false true false true false
false true false false false
true false true false false
false false false false true
false false false false false

Output:
OFF
ON
OFF
ON
OFF

Explanation: 1) Windy blocks watering => OFF. 2) Heat wave with no rain/wind => ON. 3) Raining blocks watering => OFF. 4) Override forces ON. 5) Not dry and no heat wave => OFF.

---

### 174. Limit Calls Decorator

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Implement a parameterized decorator limit_calls(max_calls) that limits how many times a function can be executed. After the limit is reached, the decorated function must return the string "BLOCKED" without calling the original function. Use it to decorate a compute(x) function that returns x*x, and process a sequence of inputs.

Implement:Create limit_calls(max_calls) that returns a decorator. The wrapper should track calls per decorated function instance (no globals) and return "BLOCKED" after the limit is reached.Use functools.wraps to preserve the original function's metadata.Define compute(x) -> x*x. After reading M from input, decorate it (e.g., compute = limit_calls(M)(compute)) and call it for each provided argument, printing each result on its own line.

Input Format:Input: First line: two integers M and Q — the maximum allowed calls and the number of calls to make. Second line: Q space-separated integers x1 x2 ... xQ to pass to compute.

Output Format:Output: Print Q lines. For the first M calls, print x*x. After that, print "BLOCKED" for each remaining call.

Example 1:Input:
3 5
1 2 3 4 5

Output:
1
4
9
BLOCKED
BLOCKED

Explanation: The limit M is 3, so compute is executed for 1, 2, 3 producing 1, 4, 9. Calls 4 and 5 exceed the limit and return "BLOCKED".

Example 2:Input:
0 4
3 1 2 1

Output:
BLOCKED
BLOCKED
BLOCKED
BLOCKED

Explanation: With M = 0, no calls are allowed; every attempted call returns "BLOCKED".

---

### 175. Aggregate Numbers with Variable-Length Arguments

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Write a function compute(op, *nums, **options) that aggregates any number of numeric values. Use *args to accept an arbitrary count of numbers and **kwargs for options. Supported operations: sum, product, mean. Supported options: unique (true/false) to remove duplicates while preserving order before aggregation, and round (non-negative integer) to round the final result to that many decimal places.

Implement:Define compute(op, *nums, **options) using *args for values and **kwargs for options.If options['unique'] is true, remove duplicates in the order they first appear before computing.Perform the operation specified by op: sum, product, or mean.If options['round'] is provided, round the result to that many decimal places and print with exactly that many decimals; otherwise print a plain number (integer without a decimal point if whole).Read input, call compute with parsed *args and **kwargs, and print only the final result.

Input Format:Input: Three lines:
1) A string op in {sum, product, mean}
2) A space-separated list of numbers (ints or floats)
3) Zero or more space-separated key=value pairs. Supported keys:
   - unique=true|false (default false)
   - round= (no rounding if absent)

Output Format:Output: One line with the computed result. If round is provided, format with exactly that many decimal places; otherwise print as an integer if the result is whole, or as a decimal number.

Example 1:Input:
sum
1 2 2 3
unique=true round=0

Output:
6

Explanation: With unique=true, values become [1, 2, 3]. sum = 6. round=0 formats to zero decimal places, so the output is 6.

Example 2:Input:
product
1.5 2 2
round=3

Output:
6.000

Explanation: product = 1.5 × 2 × 2 = 6.0. With round=3, print exactly three decimal places: 6.000.

---

### 176. Command Calculator via Match-Case

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Read several space-separated commands and evaluate them using a match-case dispatch. Supported commands are: add a b, sub a b, mul a b, div a b (integer division), pow a b (non-negative b), neg a, abs a. For any invalid command, wrong number format/arity, division by zero, or negative exponent, output ERR.

Implement:Use a match-case statement to branch by command name and argument count.Validate arguments and handle errors (unknown command, wrong arity, non-integer, division by zero, negative exponent) by printing ERR.

Input Format:Input: The first line contains an integer N. The next N lines each contain a command and its arguments, separated by spaces. All numeric arguments are intended to be integers.

Output Format:Output: Print one line per input command: either the computed integer result or ERR if the command/arguments are invalid.

Example 1:Input:
6
add 3 4
neg -5
pow 2 3
abs -7
div 7 2
sub 10 3

Output:
7
5
8
7
3
7

Explanation: add 3 4 -> 7, neg -5 -> 5, pow 2 3 -> 8, abs -7 -> 7, div 7 2 -> 3 (integer division), sub 10 3 -> 7. All commands are valid.

Example 2:Input:
7
mul 2 5
div 5 0
pow 2 -1
add 8
neg 9
add 1 2 3
foo 1 2

Output:
10
ERR
ERR
ERR
-9
ERR
ERR

Explanation: mul 2 5 -> 10. div 5 0 is invalid (division by zero). pow 2 -1 is invalid (negative exponent). add 8 has wrong arity. neg 9 -> -9. add 1 2 3 has too many args. foo is an unknown command.

---

### 177. Command Router with Match-Case

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read a command and use a match-case statement to print the corresponding action message.

Implement:Use a match-case to map: 'start' -> 'Engine on', 'pause' -> 'Paused', 'resume' -> 'Resumed', and ('stop'|'quit'|'exit') -> 'Engine off'.Treat input case-insensitively (e.g., by lowercasing). For any other command, print 'Unknown command'.

Input Format:Input: A single line containing one command word.

Output Format:Output: A single line with the mapped message.

Example 1:Input:
start

Output:
Engine on

Explanation: The command 'start' matches the 'start' case, so the program prints 'Engine on'.

Example 2:Input:
EXIT

Output:
Engine off

Explanation: The input is case-insensitive. 'EXIT' matches the grouped case ('stop' | 'quit' | 'exit'), so it prints 'Engine off'.

---

### 178. Command Responder (Match-Case)

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read a single command and print the appropriate response using a match-case statement.

Implement:Use a match-case statement to handle: start -> "System starting", stop -> "System stopping", pause | hold -> "System paused", status -> "All systems nominal"Use a default case (_) to print "Unknown command" for any other input

Input Format:Input: One line containing a single lowercase word: the command (e.g., start, stop, pause, hold, status).

Output Format:Output: One line with the corresponding response message.

Example 1:Input:
pause

Output:
System paused

Explanation: The command "pause" matches the pause | hold case, so the program prints "System paused".

Example 2:Input:
reboot

Output:
Unknown command

Explanation: "reboot" does not match any specific case, so the default (_) case prints "Unknown command".

---

### 179. Tuple Ends and Length

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read a line of space-separated integers, convert them into a tuple, and print a new tuple containing the first element, the last element, and the length of the original tuple.

Implement:Convert the input numbers into a tuple of integers.Create and print a new tuple: (first_element, last_element, length_of_original).

Input Format:Input: A single line with space-separated integers (at least one integer).

Output Format:Output: One line printing a tuple in the form (first, last, length).

Example 1:Input:
10 20 30 40

Output:
(10, 40, 4)

Explanation: The tuple is (10, 20, 30, 40). First=10, last=40, length=4, so the result is (10, 40, 4).

Example 2:Input:
7

Output:
(7, 7, 1)

Explanation: The tuple is (7). First and last are both 7, and length is 1, so the result is (7, 7, 1).

---

### 180. Collatz Steps with a Limit

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given two integers n and k, repeatedly apply the Collatz rule to n (if n is even, n = n/2; otherwise, n = 3n + 1) using a while loop. Stop when n becomes 1 or after exactly k steps, whichever comes first. If n reaches 1 within k steps, output the number of steps taken; otherwise, output 'limit'.

Implement:Use a while loop (no recursion) to iterate the Collatz transformation and count steps.Stop after k steps if 1 is not reached. If n is initially 1, output 0.

Input Format:Input: A single line with two integers n and k separated by a space.

Output Format:Output: Print a single integer (steps to reach 1) if 1 is reached within k steps; otherwise print the word 'limit'.

Example 1:Input:
12 10

Output:
9

Explanation: 12 → 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1 takes 9 steps, which is within the 10-step limit.

Example 2:Input:
27 50

Output:
limit

Explanation: Starting from 27, the sequence does not reach 1 within 50 steps, so the output is 'limit'.

---

### 181. Add a Greeting with a Decorator

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a decorator add_greeting that modifies the return value of a single-argument function by prefixing Hello, and suffixing !. Apply it to a function get_name(name) that returns the trimmed name. Read one line as the name and print the decorated result.

Implement:Define a decorator add_greeting(func) that returns Hello, !Decorate get_name(name) so it returns name.strip() before the greeting is added

Input Format:Input: A single line containing a name (may have leading or trailing spaces).

Output Format:Output: One line with the greeting in the form: Hello, !

Example 1:Input:
Sam

Output:
Hello, Sam!

Explanation: The function returns Sam, and the decorator adds Hello, and ! to produce Hello, Sam!

Example 2:Input:
Ada Lovelace

Output:
Hello, Ada Lovelace!

Explanation: get_name strips spaces to Ada Lovelace, and the decorator wraps it as Hello, Ada Lovelace!

---

### 182. Uppercase Greeting Decorator

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Write a decorator function uppercase_result that converts any string returned by a function to uppercase. Use it to decorate a function greet(name) that returns "Hello, {name}". Read a name from input, call the decorated greet, and print its result.

Implement:Create a decorator function uppercase_result(func) that returns a wrapper which uppercases the original function's string result.Define greet(name) -> "Hello, {name}", decorate it with @uppercase_result, read one line as the name, and print the decorated function's output.

Input Format:Input: A single line containing a name (string).

Output Format:Output: A single line: the uppercase greeting returned by the decorated greet function.

Example 1:Input:
Maya

Output:
HELLO, MAYA

Explanation: greet("Maya") returns "Hello, Maya". The decorator converts it to uppercase, producing "HELLO, MAYA".

Example 2:Input:
alice

Output:
HELLO, ALICE

Explanation: The decorated function uppercases the greeting, so "Hello, alice" becomes "HELLO, ALICE".

---

### 183. Closure Calculator: Build an Arithmetic Pipeline

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Using nested functions, build a pipeline of arithmetic operations from the input. Implement build_pipeline(ops) that returns a nested function apply(x) capturing ops and applying them in order, then print the final result.

Implement:Define build_pipeline(ops) that creates and returns a nested function apply(x) which applies each operation in order using only the enclosed ops (no globals).Read input, build the pipeline, apply it to the start value, and print the resulting integer.

Input Format:Input: First line: integer k (number of operations). Next k lines: an operation and an integer, separated by a space. Operation is one of: add n, sub n, mul n, pow n (where n >= 0 for pow). Last line: integer start (the value to transform). All arithmetic is integer-based.

Output Format:Output: A single integer — the result of applying the operations in order to the start value.

Example 1:Input:
4
add 3
mul 2
sub 5
pow 2
7

Output:
225

Explanation: Start 7 -> add 3 = 10 -> mul 2 = 20 -> sub 5 = 15 -> pow 2 = 225.

Example 2:Input:
3
mul 5
sub 10
pow 0
123

Output:
1

Explanation: After mul 5 and sub 10, value is 605. Any number to the power 0 is 1, so the final result is 1.

---

### 184. Vowel Counts per Word using a Nested Function

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Write a function process(sentence) that defines a nested helper function to count vowels in a word and uses it to compute the number of vowels in each word of the sentence. Print the counts separated by spaces.

Implement:Define process(sentence) with an inner function count_vowels(word) that returns the number of vowels (a, e, i, o, u) in word, case-insensitive.Split the sentence by single spaces, map each word through the inner function, and print the counts joined by single spaces.

Input Format:Input: A single line containing a sentence made of words separated by single spaces. Only letters are used; no punctuation.

Output Format:Output: A single line with the vowel count for each word, separated by single spaces, in the original word order.

Example 1:Input:
hello world

Output:
2 1

Explanation: 'hello' has 2 vowels (e, o) and 'world' has 1 vowel (o), so the counts are printed as 2 1.

Example 2:Input:
A aA bcd

Output:
1 2 0

Explanation: Vowels are counted case-insensitively: 'A' -> 1, 'aA' -> 2, 'bcd' -> 0.

---

### 185. Rank Players with a Lambda Sort Key

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given player records (name, points, age) and a number K, print the names of the top K players sorted by: higher points first, then lower age, then name in alphabetical order. Implement the sorting using an anonymous (lambda) function.

Implement:Parse each record into name (string), points (int), and age (int).Sort using a lambda-based composite key: (-points, age, name).Output the top K names, one per line.

Input Format:Input: First line contains two integers N and K. Next N lines each contain: name points age, where name has no spaces and points/age are integers.

Output Format:Output: Print exactly K lines, each with the name of a selected player in the required order.

Example 1:Input:
5 3
Ana 50 23
Bob 50 21
Cara 70 19
Dan 70 22
Eli 50 21

Output:
Cara
Dan
Bob

Explanation: Sorted by (-points, age, name): Cara(70,19), Dan(70,22), Bob(50,21), Eli(50,21), Ana(50,23). Top 3 names are Cara, Dan, Bob.

Example 2:Input:
4 2
Zoe 100 30
Alex 100 30
Mia 100 29
Noah 90 25

Output:
Mia
Alex

Explanation: Players with 100 points come first. Among them, age 29 (Mia) precedes age 30 (Alex, Zoe), and within age 30, Alex precedes Zoe alphabetically. Top 2 are Mia and Alex.

---

### 186. Add K to Every Number Using a Lambda

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Write a program that uses a lambda function to add a given integer k to every integer in a list, preserving the original order.

Implement:Use a lambda function with map (or an equivalent approach) to add k to each element.Do not define any named functions; rely on an anonymous (lambda) function.

Input Format:Input: The first line contains an integer k. The second line contains space-separated integers.

Output Format:Output: Print the transformed integers after adding k, as space-separated values on one line.

Example 1:Input:
3
1 2 3 4

Output:
4 5 6 7

Explanation: Adding 3 to each number yields 4, 5, 6, 7.

Example 2:Input:
-2
10 -1 0

Output:
8 -3 -2

Explanation: Adding -2 to each number gives 8 (10-2), -3 (-1-2), and -2 (0-2).

---

### 187. Shift Numbers with a Lambda

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given an integer k and a list of integers, use an anonymous (lambda) function to add k to each number and print the results.

Implement:Parse k from the first line and the list of integers from the second line.Use a lambda with map() to add k to each number, then print the results space-separated.

Input Format:Input: The first line contains an integer k. The second line contains space-separated integers.

Output Format:Output: A single line with the updated integers, space-separated, after adding k to each.

Example 1:Input:
2
1 4 -3 0

Output:
3 6 -1 2

Explanation: Adding k=2 to [1, 4, -3, 0] gives [3, 6, -1, 2].

Example 2:Input:
0
5 10 15

Output:
5 10 15

Explanation: With k=0, the list remains unchanged.

---

### 188. Decode Nested Repetition

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given a string encoded as k[segment], expand it so that segment is repeated k times. Segments can be nested (e.g., 3[a2[b]]). Write a recursive function to decode the entire string.

Implement:Use a recursive function that processes the string and returns the decoded substring.Handle nested brackets and multi-digit repeat counts; treat plain letters as length-1 segments.

Input Format:Input: A single line containing the encoded string (only digits, lowercase letters, and brackets []).

Output Format:Output: A single line with the fully decoded string.

Example 1:Input:
3[a2[b]]

Output:
abbabbabb

Explanation: a2[b] -> abb, then repeat 3 times -> abbabbabb.

Example 2:Input:
2[ab]3[c]

Output:
ababccc

Explanation: 2[ab] -> abab and 3[c] -> ccc; concatenated -> ababccc.

---

### 189. Count Vowels Recursively

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Write a recursive function to count how many vowels (a, e, i, o, u) appear in a given string. The check should be case-insensitive.

Implement:Implement a recursive function count_vowels(s) that returns the total number of vowels in s without using loops or built-in counting functions.Read a single line string from input and print the vowel count.

Input Format:Input: A single line containing the string S (may include spaces).

Output Format:Output: A single integer — the number of vowels in S.

Example 1:Input:
hello world

Output:
3

Explanation: The vowels are e, o, o — total 3.

Example 2:Input:
APPLE pie

Output:
4

Explanation: Case-insensitive count: A, E, i, e — total 4.

---

### 190. Recursive Sum of Digits

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a non-negative integer n, write a recursive function to return the sum of its digits (for example, 4096 -> 4+0+9+6 = 19).

Implement:Define a function sum_digits(n) that uses recursion to compute the digit sum.Do not use loops or convert the number to a string.

Input Format:Input: A single non-negative integer n on one line.

Output Format:Output: A single integer — the sum of the digits of n.

Example 1:Input:
4096

Output:
19

Explanation: 4 + 0 + 9 + 6 = 19. Recursively add the last digit (n % 10) and the digit sum of the remaining number (n // 10) until a single-digit base case.

Example 2:Input:
0

Output:
0

Explanation: 0 is a single digit, so the base case returns 0.

---

### 191. Format Settings with Keyword Arguments

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Write a function format_settings(**options) that accepts any number of keyword arguments and returns a single string of settings. If no options are provided, return "EMPTY". Otherwise, sort keys alphabetically and join them as "key=value" pairs separated by "; ".

Implement:Implement format_settings(**options) using keyword variable-length arguments.Read input, build a dictionary from the given key=value pairs, call format_settings(**dict), and print the result.

Input Format:Input: The first line contains an integer N (number of settings). The next N lines each contain a setting in the form key=value. Keys contain only letters, digits, and underscores, starting with a letter. Values are non-empty strings without spaces.

Output Format:Output: Print "EMPTY" if N=0. Otherwise, print the formatted string with keys sorted alphabetically and pairs joined by "; ".

Example 1:Input:
3
theme=dark
font=mono
size=12

Output:
font=mono; size=12; theme=dark

Explanation: Three keyword arguments are passed. After sorting keys (font, size, theme), they are joined as "key=value" pairs with "; ".

Example 2:Input:
0

Output:
EMPTY

Explanation: No keyword arguments are provided, so the function returns "EMPTY".

---

### 192. Order Summary with Keyword Arguments

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Write a function order_summary(**items) that accepts any number of keyword arguments, where each key is an item name and each value is its integer price. Return the number of items and the total price. Read item=price pairs from input, pass them as keyword arguments to the function, and print the results.

Implement:Define order_summary(**items) that returns (count_of_items, sum_of_prices). If no items are given, return (0, 0).Parse the input into a dictionary of item names to integer prices and call order_summary using ** to pass them as keyword arguments.Print the results on two lines: Items:  and Total: .

Input Format:Input: The first line contains an integer n (number of pairs). The next n lines each contain one pair in the form item=price, where item has no spaces and price is a non-negative integer.

Output Format:Output: Print two lines:
Items: 
Total:

Example 1:Input:
4
pen=10
notebook=25
eraser=5
marker=20

Output:
Items: 4
Total: 60

Explanation: The function receives four keyword arguments (pen=10, notebook=25, eraser=5, marker=20). Count is 4 and total is 10+25+5+20 = 60.

Example 2:Input:
0

Output:
Items: 0
Total: 0

Explanation: No keyword arguments are passed to order_summary, so the count is 0 and the sum is 0.

---

### 193. Shout Joiner with Variable Arguments

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Write a function shout_join(*words) that accepts any number of words and returns a single string where the words are joined by '-' and converted to uppercase. Read one line of input, split it into words, call the function by unpacking the list, and print the result.

Implement:Create a function shout_join(*words) that joins any number of words with '-' and returns the result in uppercase.Read a single line of space-separated words, call shout_join by unpacking the list (shout_join(*words_list)), and print the returned string.

Input Format:Input: One line containing one or more space-separated words.

Output Format:Output: A single line containing the uppercase words joined by '-'.

Example 1:Input:
sun moon stars

Output:
SUN-MOON-STARS

Explanation: The words 'sun', 'moon', and 'stars' are passed as separate arguments to shout_join, converted to uppercase, and joined with '-'.

Example 2:Input:
echo

Output:
ECHO

Explanation: A single word still works with a variable-length function: it becomes 'ECHO' with no dashes needed.

---

### 194. Count Numbers Above a Threshold

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Write a function count_greater(threshold, *nums) that returns how many of the given numbers are strictly greater than threshold. Read input, use variable-length arguments to pass the numbers to your function, and print the result.

Implement:Define count_greater(threshold, *nums) and use *nums to accept any number of integers.Parse input, pass the parsed integers as variable-length arguments to the function, and print the returned count.

Input Format:Input: The first line contains an integer threshold T. The second line contains zero or more space-separated integers.

Output Format:Output: A single integer — the count of values strictly greater than T.

Example 1:Input:
10
1 20 10 30 5

Output:
2

Explanation: Among the numbers 1, 20, 10, 30, 5, only 20 and 30 are greater than 10, so the count is 2.

Example 2:Input:
7
7 8 6 7 9

Output:
2

Explanation: Values strictly greater than 7 are 8 and 9 (7s are not counted), so the output is 2.

---

### 195. Sensor Averages with Tuple Iteration

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given N readings as pairs (sensor_id, value), compute the average value for each sensor using a for-loop that unpacks each tuple. Print one line per sensor in ascending sensor_id order with the average formatted to two decimals.

Implement:Read N, then read N lines of input and store them as tuples (sensor_id, value).Use a for-loop with tuple unpacking to aggregate sums and counts, compute averages, and print results sorted by sensor_id.

Input Format:Input: The first line contains an integer N. The next N lines each contain a sensor_id (string without spaces) and a value (number), separated by a space.

Output Format:Output: For each distinct sensor_id, print a line: sensor_id average, where average is rounded to exactly two decimal places. Lines must be sorted by sensor_id in ascending order.

Example 1:Input:
7
A 10
B 5
A 20
C 8
B 7
A 0
C 10

Output:
A 10.00
B 6.00
C 9.00

Explanation: A has readings 10, 20, 0 → average = 30/3 = 10.00; B has 5, 7 → 12/2 = 6.00; C has 8, 10 → 18/2 = 9.00. Printed in ascending order of sensor_id.

Example 2:Input:
5
x 1.5
y 2.5
x 2.5
z -1
y 3.5

Output:
x 2.00
y 3.00
z -1.00

Explanation: x → (1.5 + 2.5)/2 = 2.00; y → (2.5 + 3.5)/2 = 3.00; z → only -1 = -1.00. Results are sorted: x, y, z.

---

### 196. Final Displacement from Movement Tuples

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given N movement steps as tuples (dx, dy), use a for loop to sum all dx and dy separately and print the final displacement as two integers.

Implement:Read an integer N, then N lines each with two integers dx and dy.Use a for loop with tuple unpacking (dx, dy) to accumulate totals.Do not use built-in functions like sum() to compute totals.Print total_dx and total_dy separated by a space.

Input Format:Input: The first line contains an integer N. The next N lines each contain two space-separated integers dx and dy.

Output Format:Output: Print two integers: the sum of all dx values and the sum of all dy values, separated by a space.

Example 1:Input:
4
1 2
-3 0
2 -1
0 5

Output:
0 6

Explanation: Summing x values: 1 + (-3) + 2 + 0 = 0; summing y values: 2 + 0 + (-1) + 5 = 6. So the output is 0 6.

Example 2:Input:
3
5 5
-2 -3
-3 1

Output:
0 3

Explanation: x total = 5 + (-2) + (-3) = 0; y total = 5 + (-3) + 1 = 3, hence 0 3.

---

### 197. Sum Each Tuple

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given N pairs of integers, use a for loop with tuple unpacking to compute a + b for each pair. Print all sums in order on one line, separated by spaces.

Implement:Use a for loop that unpacks each tuple (a, b).Print the sums in one line separated by spaces in the same order.

Input Format:Input: The first line contains an integer N. The next N lines each contain two integers a and b separated by a space.

Output Format:Output: A single line with N integers: the sums (a + b) for each pair, in the same order, separated by spaces.

Example 1:Input:
4
1 2
5 -1
0 0
-3 7

Output:
3 4 0 4

Explanation: The sums are 1+2=3, 5+(-1)=4, 0+0=0, and -3+7=4.

Example 2:Input:
3
10 20
-5 5
3 -8

Output:
30 0 -5

Explanation: The sums are 10+20=30, -5+5=0, and 3+(-8)=-5.

---

### 198. Run-Length Encoding (Omit Count of 1)

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given a string S, compress it by replacing each group of consecutive identical characters with the character followed by the group's length. If a group's length is 1, keep just the character. The comparison is case-sensitive.

Implement:Iterate through the string with a for loop, grouping consecutive identical characters.Build the output by appending the character and its count only if the count > 1; otherwise append just the character.

Input Format:Input: A single line containing the string S (ASCII letters only).

Output Format:Output: A single line with the compressed string as described.

Example 1:Input:
aabccccaaa

Output:
a2bc4a3

Explanation: Groups are: aa -> a2, b -> b, cccc -> c4, aaa -> a3. Count of 1 (b) is not shown.

Example 2:Input:
aaABaa

Output:
a2ABa2

Explanation: 'aa' -> a2, then 'A' and 'B' are single groups (case-sensitive), then 'aa' -> a2. Singletons keep only the character.

---

### 199. Growing Echo: Print String Prefixes

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a string s, print a "growing echo" of s: on each line, output the string from the first character up to the current character, moving left to right.

Implement:Use a for loop to iterate through the characters of the input string in order.Keep a running prefix and print it after adding each character (one prefix per line).

Input Format:Input: A single line containing a non-empty string s.

Output Format:Output: Print len(s) lines. Line i (1-based) contains the first i characters of s.

Example 1:Input:
code

Output:
c
co
cod
code

Explanation: The prefixes of "code" are printed line by line: c, co, cod, code.

Example 2:Input:
hi

Output:
h
hi

Explanation: The first line is the first character "h"; the second line is the full string "hi".

---

### 200. Count Vowels Using a For Loop

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a string, use a for loop to count how many vowels (a, e, i, o, u) it contains, ignoring case, and print the total.

Implement:Iterate through each character of the string using a for loop.Ignore case; count only the letters a, e, i, o, u, and output the count.

Input Format:Input: A single line string S.

Output Format:Output: A single integer representing the number of vowels in S.

Example 1:Input:
Hello World

Output:
3

Explanation: The vowels are e, o, o — 3 in total.

Example 2:Input:
I LOVE AI

Output:
5

Explanation: The vowels are I, O, E, A, I — 5 in total.

---

### 201. Compress Consecutive Numbers

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given a list of integers, compress consecutive equal numbers into runs using a for loop. For each run, output "value:count"; if the count is 1, output just "value".

Implement:Iterate through the list with a for loop to track the current run value and its count.When the value changes, append the finished run to the result and start a new run.Format output as value:count for counts > 1; omit :1 when count is 1.Join all parts with a single space, preserving the original order of runs.Do not use helpers like itertools.groupby or collections.Counter.

Input Format:Input: A single line with space-separated integers (the line may have leading/trailing spaces).

Output Format:Output: A single line with compressed runs separated by a single space. Use value:count for counts > 1, otherwise just value.

Example 1:Input:
5 5 5 -1 -1 2 2 2 2 7

Output:
5:3 -1:2 2:4 7

Explanation: The runs are [5,5,5] -> 5:3, [-1,-1] -> -1:2, [2,2,2,2] -> 2:4, and [7] -> 7 (count is 1, so :1 is omitted).

Example 2:Input:
1 2 2 2 1 1

Output:
1 2:3 1:2

Explanation: The runs are [1] -> 1, [2,2,2] -> 2:3, and [1,1] -> 1:2. Only consecutive elements are grouped; the two 1-runs remain separate.

---

### 202. Double the Numbers

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read a list of integers and use a for loop to create a new list where each number is doubled. Print the doubled numbers in the same order.

Implement:Read the line and split it into a list of integers.Use a for loop to build a list of doubled values.Print the doubled values separated by single spaces.

Input Format:Input: A single line containing one or more space-separated integers.

Output Format:Output: A single line with the doubled integers, separated by single spaces, in the original order.

Example 1:Input:
3 0 -2 7

Output:
6 0 -4 14

Explanation: Doubling 3, 0, -2, and 7 gives 6, 0, -4, and 14, printed in order.

Example 2:Input:
10

Output:
20

Explanation: The single number 10 is doubled to 20.

---

### 203. Double the Evens

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a line of space-separated integers, use a for loop to create a new list where even numbers are doubled and odd numbers stay the same. Print the result in the original order.

Implement:Read one line of input and split it into a list of integers.Use a for loop to iterate through the list and apply: if number is even, double it; otherwise, keep it as is.Print the transformed numbers as space-separated values on a single line.

Input Format:Input: A single line containing space-separated integers.

Output Format:Output: A single line with the transformed integers, space-separated, in the same order as the input.

Example 1:Input:
1 2 3 4 5

Output:
1 4 3 8 5

Explanation: The even numbers 2 and 4 are doubled to 4 and 8, while 1, 3, and 5 remain unchanged.

Example 2:Input:
6 11 12

Output:
12 11 24

Explanation: 6 and 12 are even, so they become 12 and 24. The odd number 11 stays 11.

---

### 204. Alternating Sum over Stepped Range

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given three integers start, end, and step, iterate from start to end (inclusive) using a for loop with range and compute the alternating sum of the visited numbers: add the first, subtract the second, add the third, and so on.

Implement:Use a for loop with range to generate numbers inclusively: if start  end use -step.Accumulate an alternating sum starting with addition for the first number.

Input Format:Input: A single line with three integers: start end step. The step is a positive integer (step >= 1). If start

Output Format:Output: A single integer: the alternating sum of the generated sequence.

Example 1:Input:
5 17 4

Output:
-8

Explanation: Sequence: 5, 9, 13, 17. Alternating sum = +5 -9 +13 -17 = -8.

Example 2:Input:
20 5 7

Output:
13

Explanation: Sequence: 20, 13, 6. Alternating sum = +20 -13 +6 = 13.

---

### 205. Squares Up To N

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given an integer N, print the squares of all numbers from 1 to N (inclusive) using a for loop with range.

Implement:Read an integer N from input.Use a for loop with range(1, N+1) to iterate through numbers.Compute the square of each number (i*i).Print all squares on one line separated by single spaces.

Input Format:Input: A single integer N (1

Output Format:Output: One line containing N space-separated integers: the squares of 1 through N.

Example 1:Input:
5

Output:
1 4 9 16 25

Explanation: The squares are 1^2=1, 2^2=4, 3^2=9, 4^2=16, 5^2=25.

Example 2:Input:
1

Output:
1

Explanation: For N=1, only 1^2 is printed.

---

### 206. Divisible by 5 in a Range

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given two integers A and B (A ≤ B), print all numbers divisible by 5 from A to B, inclusive, using a for loop with range.

Implement:Use a for loop with range(A, B + 1) to iterate through the numbers.Print numbers divisible by 5 separated by a single space; if none exist, print "None".

Input Format:Input: A single line with two integers A and B separated by a space.

Output Format:Output: A single line with all qualifying numbers separated by a space, or the word "None" if there are no such numbers.

Example 1:Input:
3 17

Output:
5 10 15

Explanation: From 3 to 17, the numbers divisible by 5 are 5, 10, and 15; they are printed in ascending order, space-separated.

Example 2:Input:
1 4

Output:
None

Explanation: No numbers between 1 and 4 (inclusive) are divisible by 5, so the output is "None".

---

### 207. Speed Limit Checker

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a car's current speed and the road's speed limit, use an if-else statement to print whether the driver is within the limit or speeding.

Implement:Read two integers: current_speed and speed_limit.If current_speed is less than or equal to speed_limit, print "OK"; else print "Over Speeding".

Input Format:Input: Two integers separated by a space: current_speed and speed_limit.

Output Format:Output: A single line containing either "OK" or "Over Speeding" based on the comparison.

Example 1:Input:
50 60

Output:
OK

Explanation: 50 is less than or equal to 60, so the driver is within the limit and the output is "OK".

Example 2:Input:
75 60

Output:
Over Speeding

Explanation: 75 is greater than 60, so the driver is over the limit and the output is "Over Speeding".

---

### 208. Temperature Category using If-Else

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read an integer temperature (Celsius) and use if-else to print a label: 'Freezing' if below 0, 'Comfortable' if between 0 and 25 inclusive, otherwise 'Hot'.

Implement:Read a single integer T from standard input.Use if-else statements to decide the label: T  'Freezing'; 0  'Comfortable'; T > 25 -> 'Hot'.Print only the chosen label with no extra text.

Input Format:Input: One line with an integer T (temperature in Celsius).

Output Format:Output: One line containing exactly one of: Freezing, Comfortable, or Hot.

Example 1:Input:
-2

Output:
Freezing

Explanation: -2 is less than 0, so the program prints 'Freezing'.

Example 2:Input:
30

Output:
Hot

Explanation: 30 is greater than 25, so the program prints 'Hot'.

---

### 209. Triangle Classifier with Right-Angle Check

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given three positive integers representing side lengths, determine if they form a valid triangle. If valid, classify it as Equilateral, Isosceles, or Scalene. Additionally, detect if it is right-angled and append " (Right)" when applicable.

Implement:Read three integers a, b, c.If any side is Otherwise, determine the base classification: 'Equilateral' if a == b == c; 'Isosceles' if exactly two sides are equal; otherwise 'Scalene'.If valid, check for a right triangle by identifying the largest side (hypotenuse) and verifying x^2 + y^2 == z^2; if true, append ' (Right)' to the base classification.Print exactly one line: either 'Invalid' or the classification (with optional ' (Right)')

Input Format:Input: A single line with three space-separated integers: a b c

Output Format:Output: Print one line. If the sides do not form a valid triangle, print 'Invalid'. Otherwise print one of: 'Equilateral', 'Isosceles', or 'Scalene'. If the triangle is right-angled, append ' (Right)' to the classification.

Example 1:Input:
3 4 5

Output:
Scalene (Right)

Explanation: 3, 4, and 5 satisfy the triangle inequality and all sides differ, so 'Scalene'. Also, 3^2 + 4^2 = 5^2, so it is right-angled, hence 'Scalene (Right)'.

Example 2:Input:
2 2 5

Output:
Invalid

Explanation: The sum of the two smaller sides 2 + 2 is not greater than 5, so the sides cannot form a triangle. Output is 'Invalid'.

---

### 210. Free Shipping Checker

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given an order total, print "Free Shipping" if the total is 50 or more; otherwise print "Shipping Charges Apply". Use an if statement.

Implement:Read a single number (integer or decimal) representing the order total.Use an if statement to decide and print exactly one of the two messages.

Input Format:Input: One line containing a single number (e.g., 49.99 or 75) representing the order total.

Output Format:Output: Print exactly one line: either "Free Shipping" or "Shipping Charges Apply".

Example 1:Input:
49.99

Output:
Shipping Charges Apply

Explanation: 49.99 is less than 50, so shipping charges apply.

Example 2:Input:
50

Output:
Free Shipping

Explanation: 50 meets the threshold, so shipping is free.

---

### 211. Traffic Light Helper

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read a traffic light color and print the action a pedestrian should take using if statements.

Implement:Read a single lowercase word representing the light color.Use if/elif/else to print Stop for red, Wait for yellow, and Go for green.If the color is not red, yellow, or green, print Invalid.

Input Format:Input: One line containing a single lowercase word: red, yellow, or green (any other word should be treated as invalid).

Output Format:Output: One line with the action: Stop, Wait, Go, or Invalid.

Example 1:Input:
green

Output:
Go

Explanation: The color is green, so the action is Go.

Example 2:Input:
blue

Output:
Invalid

Explanation: Blue is not a valid traffic light color in this program, so the output is Invalid.

---

### 212. Batch Updates with Compound Assignments

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given a list of updates in the form "name op value", treat each name as an integer variable initialized to 0 and apply the compound assignment op with the given value. After processing all updates, output each variable and its final value, one per line, sorted by variable name.

Implement:Support these compound operators: +=, -=, *=, %=, &=, |=, ^=, >= (assume the right operand for %= is never 0, and shift counts are >= 0).Initialize unseen variables to 0 and print results as name=value lines sorted lexicographically by name.Use compound assignment operators in your implementation wherever applicable.

Input Format:Input: The first line contains an integer M (number of updates). Each of the next M lines contains: name op value, where name is an identifier (letters, digits, underscores), op is one of the supported compound operators, and value is a non-negative integer.

Output Format:Output: Print the final values of all variables that appear, each on its own line as name=value, sorted by variable name. If M = 0, print nothing.

Example 1:Input:
6
alice += 5
bob += 3
alice *= 2
bob Output:
alice=13
bob=1

Explanation: Start at 0 for all names. alice: 0+=5 -> 5, *=2 -> 10, ^=7 -> 13. bob: 0+=3 -> 3,  6, %=5 -> 1. Sorted names yield alice=13 and bob=1.

Example 2:Input:
7
x |= 10
y += 8
x &= 12
y >>= 2
y ^= 3
x -= 4
z *= 3

Output:
x=4
y=1
z=0

Explanation: x: 0|=10 -> 10, &=12 -> 8, -=4 -> 4. y: 0+=8 -> 8, >>=2 -> 2, ^=3 -> 1. z: 0*=3 -> 0. Sorted by name: x=4, y=1, z=0.

---

### 213. Power-Up Score Calculator

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given an initial score and three adjustment values (add, subtract, multiply), update the score using compound assignment operators and print the final score.

Implement:Read four integers: initial score S, add A, subtract B, multiply M.Update a single variable in order using compound operators: x += A, then x -= B, then x *= M, and print x.

Input Format:Input: Four lines, each with an integer:
1) S — initial score
2) A — amount to add
3) B — amount to subtract
4) M — multiplier

Output Format:Output: A single integer — the final score after applying the operations in order.

Example 1:Input:
10
5
3
2

Output:
24

Explanation: Start with 10. After x += 5 → 15, x -= 3 → 12, x *= 2 → 24.

Example 2:Input:
7
0
2
3

Output:
15

Explanation: Start with 7. After x += 0 → 7, x -= 2 → 5, x *= 3 → 15.

---

### 214. Score Tuner with Compound Assignments

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given an initial integer score and a sequence of operations written using compound assignment operators (like += 5, -= 3, *= 2), apply them in order and print the final score.

Implement:Use compound assignment operators (+=, -=, *=) to update the score.Read input exactly as specified and process operations in the given order.Output only the final integer score.

Input Format:Input: The first line contains an integer (initial score). The second line contains an integer n (number of operations). The next n lines each contain an operator (one of +=, -=, *=) followed by a space and an integer.

Output Format:Output: A single integer — the final score after applying all operations.

Example 1:Input:
10
3
+= 5
-= 3
*= 2

Output:
24

Explanation: Start with 10. After += 5 -> 15, then -= 3 -> 12, then *= 2 -> 24. Final score is 24.

Example 2:Input:
-2
4
+= 10
*= 3
-= 5
+= 1

Output:
20

Explanation: Start with -2. After += 10 -> 8, then *= 3 -> 24, then -= 5 -> 19, then += 1 -> 20. Final score is 20.

---

### 215. Are They Equal?

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given two integers, use an equality operator to determine if they are the same. Print "Equal" if they are exactly the same, otherwise print "Not Equal".

Implement:Read two integers a and b from input.Use an equality operator to compare a and b. Print "Equal" if a == b, else print "Not Equal".

Input Format:Input: A single line containing two integers a and b separated by a space.

Output Format:Output: A single line with either "Equal" or "Not Equal".

Example 1:Input:
5 5

Output:
Equal

Explanation: 5 equals 5, so the equality check is true and the program prints "Equal".

Example 2:Input:
3 7

Output:
Not Equal

Explanation: 3 does not equal 7, so the equality check is false and the program prints "Not Equal".

---

### 216. Classify Three Numbers by Equality

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given three integers, determine their equality relationship. Print 'All Equal' if all three are the same, 'Any Two Equal' if exactly two are the same, otherwise 'All Distinct'.

Implement:Read three integers from input.Use equality operators to decide and print exactly one of: All Equal, Any Two Equal, or All Distinct.

Input Format:Input: A single line with three integers a b c separated by spaces.

Output Format:Output: A single line containing one of: All Equal, Any Two Equal, or All Distinct.

Example 1:Input:
5 5 5

Output:
All Equal

Explanation: All three numbers are the same (5 == 5 and 5 == 5), so the result is 'All Equal'.

Example 2:Input:
7 7 3

Output:
Any Two Equal

Explanation: Exactly two numbers match (7 == 7) while the third differs, so the result is 'Any Two Equal'.

---

### 217. Mini Calculator with eval()

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read a single line containing a simple arithmetic expression and print its value. Evaluate the expression using Python's eval() function.

Implement:Read one line of input containing digits, spaces, +, -, *, /, and parentheses.Use eval() to compute the value and print the result with no extra text.

Input Format:Input: A single line string representing an arithmetic expression (e.g., 3 + (4 * 2)).

Output Format:Output: A single line with the evaluated numeric result of the expression.

Example 1:Input:
3 + 4 * 2

Output:
11

Explanation: 4 * 2 = 8, then 3 + 8 = 11.

Example 2:Input:
(10 - 5) / 2

Output:
2.5

Explanation: (10 - 5) = 5, and 5 / 2 = 2.5.

---

### 218. Greet and Predict Age

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read a user's name and current age, then print a friendly greeting and how old they will be next year.

Implement:Read two lines from standard input: a name (single word) and an integer age.Print two lines: 'Hello, !' and 'Next year you will be .'

Input Format:Input: Two lines — first line contains the name (single word, no spaces), second line contains the age as an integer.

Output Format:Output: Two lines exactly: 'Hello, NAME!' on the first line and 'Next year you will be AGE_PLUS_ONE.' on the second line.

Example 1:Input:
Ava
29

Output:
Hello, Ava!
Next year you will be 30.

Explanation: The name is Ava, and 29 + 1 = 30. The outputs match the required sentences.

Example 2:Input:
Jordan
0

Output:
Hello, Jordan!
Next year you will be 1.

Explanation: The name is Jordan, and 0 + 1 = 1, printed in the required format.

---

### 219. Count Unique Ingredient Combos (Frozen Sets)

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given several recipes as space-separated ingredient lists, treat each recipe as an unordered set of unique ingredients. Count how many times each unique combination appears, ignoring duplicates within a recipe and the order of ingredients. Output the number of unique combinations and a sorted summary.

Implement:Represent each recipe's ingredients as a frozenset so it is hashable and can be used as a dictionary key.Count occurrences per frozenset and output combinations sorted by: descending count, then ascending size, then lexicographically by the space-joined sorted ingredients.

Input Format:Input: The first line contains an integer N, the number of recipes. The next N lines each contain a recipe: one or more lowercase words (ingredients) separated by single spaces. Ingredients may repeat within a line; order may vary between lines.

Output Format:Output: Print an integer K (number of unique combinations). Then print K lines in the format: "count | ingredient1 ingredient2 ..." where ingredients are listed once per combo, sorted alphabetically. Lines must be ordered by descending count, then ascending combo size, then lexicographically by the ingredient string.

Example 1:Input:
5
tomato basil mozzarella
basil tomato mozzarella
avocado lime
lime lime avocado
tomato basil

Output:
3
2 | avocado lime
2 | basil mozzarella tomato
1 | basil tomato

Explanation: The first two lines form the same combo {basil, mozzarella, tomato} → count 2. The third and fourth lines both reduce to {avocado, lime} → count 2. The last line is {basil, tomato} → count 1. Sorted by count desc, then size asc (2 before 3 for the top two), then lexicographically.

Example 2:Input:
6
a b c
c b a a
x y
y x z
z x y
m

Output:
4
2 | a b c
2 | x y z
1 | m
1 | x y

Explanation: {a, b, c} appears twice; {x, y, z} appears twice; {m} once; {x, y} once. For count=2, both have size 3, so they are ordered lexicographically. For count=1, size 1 ({m}) comes before size 2 ({x, y}).

---

### 220. Unique Word Checker with Frozen Set

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: From the first line, create a frozenset of unique lowercase words. From the second line, read a query word. Print the number of unique words and whether the query exists in the frozenset.

Implement:Use a frozenset to store unique lowercase words from the first line; do not modify it after creation.Print two lines: the count of unique words, then "YES" if the query (case-insensitive) is in the frozenset, otherwise "NO".

Input Format:Input: Two lines. First line: space-separated words. Second line: a single word to query.

Output Format:Output: Two lines. First line: an integer (count of unique words). Second line: "YES" or "NO" indicating if the query word is present.

Example 1:Input:
apple banana Apple orange
banana

Output:
3
YES

Explanation: Lowercasing the first line gives {"apple", "banana", "orange"} (3 unique). The query "banana" is present, so output is YES.

Example 2:Input:
Cat dog DOG fish
bird

Output:
3
NO

Explanation: Lowercasing gives {"cat", "dog", "fish"} (3 unique). The query "bird" is not in the frozenset, so output is NO.

---

### 221. Frozen Membership and Unique List

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: From the first input line (space-separated items), create a frozenset. Then read the second line (a single item) and print YES if it is in the frozenset, otherwise NO. On the next line, print all unique items in alphabetical order, separated by a single space.

Implement:Create a frozenset from the first input line to store unique items (do not use a mutable set).Print YES or NO for membership of the second-line item, then print the sorted unique items on the next line.

Input Format:Input: Two lines: (1) space-separated items (strings), (2) a single item to check.

Output Format:Output: Line 1: YES or NO. Line 2: the unique items from the first line, sorted alphabetically and separated by a single space.

Example 1:Input:
apple banana apple orange
banana

Output:
YES
apple banana orange

Explanation: The frozenset built from the first line is {apple, banana, orange}. 'banana' is present, so YES is printed. The unique items sorted are apple banana orange.

Example 2:Input:
dog cat dog bird
lion

Output:
NO
bird cat dog

Explanation: The frozenset is {dog, cat, bird}. 'lion' is not present, so NO is printed. The sorted unique items are bird cat dog.

---

### 222. Add Two Numbers Given as Strings

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: You are given two numbers as text on one line. Convert both to integers and print their sum.

Implement:Read a single line containing two space-separated values and treat them as strings.Convert both strings to integers and output their numeric sum (not string concatenation).

Input Format:Input: A single line with two space-separated tokens, each representing a whole number (may include a leading minus sign).

Output Format:Output: A single integer: the sum of the two numbers.

Example 1:Input:
12 8

Output:
20

Explanation: The inputs "12" and "8" are converted to integers and added: 12 + 8 = 20.

Example 2:Input:
-3 10

Output:
7

Explanation: Converting "-3" and "10" to integers gives -3 and 10; their sum is 7.

---

### 223. Convert and Multiply: Price x Quantity

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: You are given a price and a quantity as strings. Convert them to the correct numeric types, multiply them, and print the total cost with exactly two decimal places.

Implement:Read two lines: the first line is price as a string; the second line is quantity as a stringConvert price to float and quantity to intCompute total = price * quantityPrint the total formatted with exactly two decimal places (no extra text)

Input Format:Input: Two lines:
1) A string representing the price (e.g., "12.50").
2) A string representing a whole-number quantity (e.g., "3").

Output Format:Output: One line containing the total cost as a number with exactly two decimal places.

Example 1:Input:
12.50
3

Output:
37.50

Explanation: Convert "12.50" to 12.5 (float) and "3" to 3 (int). 12.5 * 3 = 37.5, which printed with two decimals is 37.50.

Example 2:Input:
5.2
4

Output:
20.80

Explanation: Convert "5.2" to 5.2 (float) and "4" to 4 (int). 5.2 * 4 = 20.8, which formatted to two decimals is 20.80.

---

### 224. Left-to-Right Expression Evaluator (Reduce)

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Evaluate a space-separated arithmetic expression strictly from left to right (ignore normal operator precedence) using a reduce-style accumulation.

Implement:Parse the input into tokens (alternating numbers and operators).Use a reduce function to fold over (operator, number) pairs starting from the first number as the initial accumulator.Support operators: +, -, *; return the final integer result.

Input Format:Input: A single line: "n1 op n2 op n3 ..." where ni are non-negative integers and op is one of +, -, *. Tokens are separated by single spaces. No parentheses.

Output Format:Output: A single integer — the result of evaluating the expression strictly left-to-right.

Example 1:Input:
10 + 3 * 2 - 4

Output:
22

Explanation: Left-to-right: (((10 + 3) * 2) - 4) = (13 * 2) - 4 = 26 - 4 = 22.

Example 2:Input:
7 * 2 - 5 * 3 + 1

Output:
28

Explanation: Left-to-right: ((((7 * 2) - 5) * 3) + 1) = (14 - 5) * 3 + 1 = 9 * 3 + 1 = 27 + 1 = 28.

---

### 225. Hyphen-Join Words with Reduce

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a line of space-separated words, join them into a single string where words are separated by a hyphen (-). Use a reduce operation to combine the words in order.

Implement:Define a function hyphen_join(words) that uses a reduce operation to combine all words with '-' between them.Do not use built-in join helpers; explicitly use reduce (or an equivalent fold) to accumulate the result.

Input Format:Input: A single line containing one or more space-separated words (letters only).

Output Format:Output: A single line: the input words joined by a single hyphen '-' in the same order.

Example 1:Input:
hello world from reduce

Output:
hello-world-from-reduce

Explanation: Reducing from left to right combines 'hello' and 'world' into 'hello-world', then adds 'from' and 'reduce' to form 'hello-world-from-reduce'.

Example 2:Input:
apple banana

Output:
apple-banana

Explanation: The reduce step combines 'apple' and 'banana' with a hyphen, producing 'apple-banana'.

---

### 226. Filter Words by Minimum Length

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given an integer L and a line of space-separated words, use the filter function to keep only the words whose length is at least L, preserving their original order.

Implement:Write a function that uses the built-in filter to select words with length >= L.Read input, apply the function, and print the kept words joined by a single space, or print "None" if no words match.

Input Format:Input: The first line contains an integer L. The second line contains space-separated words.

Output Format:Output: Print a single line with the filtered words in original order, separated by a single space. If no words qualify, print "None".

Example 1:Input:
4
we love coding in python

Output:
love coding python

Explanation: Words with length >= 4 are kept: "love" (4), "coding" (6), and "python" (6). Shorter words like "we" (2) and "in" (2) are filtered out.

Example 2:Input:
6
a list of tiny words

Output:
None

Explanation: No word has length >= 6, so the filtered result is empty and "None" is printed.

---

### 227. Word Length Mapper

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a line of words, write a function that returns the length of a single word and use map to compute the length of every word. Print the lengths in order.

Implement:Define a function word_length(w) that returns the length of w.Use map with word_length over the split input words, and print the resulting lengths as space-separated integers.

Input Format:Input: A single line containing words separated by spaces.

Output Format:Output: A single line with the lengths of the input words, in the same order, separated by single spaces.

Example 1:Input:
apples banana kiwi

Output:
6 6 4

Explanation: The words have lengths 6 (apples), 6 (banana), and 4 (kiwi), so the output is 6 6 4.

Example 2:Input:
Go big or home

Output:
2 3 2 4

Explanation: The lengths are 2 (Go), 3 (big), 2 (or), and 4 (home).

---

### 228. Repeat Greeting Using a Function

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Write a function greet(name, times) that returns a single string with "Hello, !" repeated 'times' times, separated by a space. Read the inputs, call the function, and print the returned string.

Implement:Declare a function greet(name, times) that builds and returns the repeated greeting string (do not print inside the function).Read the name (line 1) and an integer times (line 2), call greet(name, times), and print its return value.

Input Format:Input: Two lines — first line contains a single-word name, second line contains an integer times (1 or greater).

Output Format:Output: One line: the string "Hello, !" repeated 'times' times, separated by a single space.

Example 1:Input:
Ava
3

Output:
Hello, Ava! Hello, Ava! Hello, Ava!

Explanation: The function is called as greet("Ava", 3) and returns the greeting repeated three times, joined by spaces.

Example 2:Input:
Sam
1

Output:
Hello, Sam!

Explanation: Calling greet("Sam", 1) returns the greeting once; no extra spaces are added.

---

### 229. Shout It Out

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Declare a function shout(text) that returns the input text in uppercase followed by an exclamation mark. Read one line of input, call the function, and print the result.

Implement:Declare a function named shout(text) that returns text.upper() + '!'Read one line of input, call shout with it, and print the returned string

Input Format:Input: A single line string (may include spaces).

Output Format:Output: The input converted to uppercase with a trailing '!'.

Example 1:Input:
hello world

Output:
HELLO WORLD!

Explanation: 'hello world' becomes 'HELLO WORLD' in uppercase, then '!' is appended.

Example 2:Input:
Python3

Output:
PYTHON3!

Explanation: 'Python3' in uppercase is 'PYTHON3'; adding '!' gives 'PYTHON3!'.

---

### 230. Sum Values by Starting Letter

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: You are given item names with counts. Build a dictionary from the input, then use a for loop over the dictionary to sum the counts of items whose names start with a given letter (case-insensitive). Print the total.

Implement:Read an integer n, then read n lines of "name count" to build a dictionary (names are unique, counts are integers).Read one more line containing a single letter.Use a for loop over the dictionary to sum counts where the name starts with the given letter (ignore case) and print the sum.

Input Format:Input: First line: integer n. Next n lines: a string name (no spaces) and an integer count separated by a space. Last line: a single letter to match (case-insensitive).

Output Format:Output: A single integer — the sum of counts for names starting with the given letter. If none match, output 0.

Example 1:Input:
4
Apple 3
Avocado 2
Banana 5
Apricot 4
A

Output:
9

Explanation: Names starting with 'A' are Apple (3), Avocado (2), and Apricot (4). Sum = 3 + 2 + 4 = 9.

Example 2:Input:
5
sun 1
Star 4
stone 3
sky 2
cloud 5
S

Output:
10

Explanation: Matching is case-insensitive. Names starting with 'S' are sun (1), Star (4), stone (3), and sky (2). Sum = 1 + 4 + 3 + 2 = 10.

---

### 231. Is It None? (Identity Check)

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read a single line. If it is exactly "None", convert it to the Python value None; otherwise keep it as a string. Print "YES" if the value is None using an identity check, otherwise print "NO".

Implement:Map the exact text "None" to the Python None object; keep any other input as a string.Use identity operators (is / is not) to decide the output; do not use == or !=.

Input Format:Input: One line containing a single token (e.g., None, hello, 0).

Output Format:Output: Print YES if the value is None (by identity), otherwise NO.

Example 1:Input:
None

Output:
YES

Explanation: The text "None" is converted to the None object, and value is None is True, so YES is printed.

Example 2:Input:
hello

Output:
NO

Explanation: The input becomes the string "hello" (not None). Since value is not None is True, NO is printed.

---

### 232. Time Shift with Day Overflow

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given a 24-hour start time HH:MM and an integer minute offset (positive or negative), compute the new time after applying the offset and how many full days were crossed. Print the resulting time in HH:MM with leading zeros and the signed day offset.

Implement:Parse HH and MM from the input time and read the offset in minutes.Use arithmetic only (no date/time libraries) to compute total minutes, the number of full days moved, and the normalized time within a day.Handle negative offsets correctly and format the resulting time as HH:MM with leading zeros.

Input Format:Input: Two lines:
1) A string time in 24-hour format HH:MM
2) An integer K representing the minute offset (can be negative)

Output Format:Output: Two lines:
1) The resulting time in HH:MM (24-hour format, leading zeros)
2) An integer indicating the number of full days moved (e.g., -1, 0, 2)

Example 1:Input:
23:50
25

Output:
00:15
1

Explanation: 23:50 + 25 minutes = 24:15, which wraps to 00:15 and crosses into the next day. Time = 00:15, days moved = 1.

Example 2:Input:
00:10
-75

Output:
22:55
-1

Explanation: 00:10 - 75 minutes = -65 minutes from midnight, which is 22:55 on the previous day. Time = 22:55, days moved = -1.

---

### 233. Convert Days to Weeks and Days

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a non-negative integer representing total days, use arithmetic operators to find how many whole weeks and remaining days it contains, then print them.

Implement:Compute weeks using integer division by 7 and remaining days using the modulo (remainder) operation.Do not use loops or external libraries; handle D = 0 correctly.

Input Format:Input: A single non-negative integer D representing the total number of days.

Output Format:Output: Print two integers separated by a space: W R, where W is the number of whole weeks and R is the remaining days.

Example 1:Input:
15

Output:
2 1

Explanation: 15 divided by 7 gives 2 whole weeks (integer division), and the remainder is 1 day (15 % 7 = 1).

Example 2:Input:
100

Output:
14 2

Explanation: 100 divided by 7 gives 14 whole weeks, with a remainder of 2 days (100 % 7 = 2).

---

### 234. Movie Ticket Category by Age

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a person's age, determine their movie ticket category using an if-elif-else statement: Child, Adult, or Senior.

Implement:Read a single integer (age) from standard input.Use if-elif-else to print "Child" if age

Input Format:Input: A single non-negative integer on one line representing age.

Output Format:Output: Print exactly one word: "Child", "Adult", or "Senior".

Example 1:Input:
8

Output:
Child

Explanation: 8 is less than 13, so the category is Child.

Example 2:Input:
65

Output:
Senior

Explanation: 65 is not less than 65, so it falls into the else case, which is Senior.

---

### 235. Age-Based Ticket Category

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a person's age, print the amusement park ticket category: Child, Adult, or Senior.

Implement:Read a single integer age from standard input.Categorize: 'Child' if age = 60.Use an if-elif-else chain and print only the category word.

Input Format:Input: A single integer age.

Output Format:Output: One line containing exactly one of: Child, Adult, Senior.

Example 1:Input:
8

Output:
Child

Explanation: 8 is less than 13, so the category is Child.

Example 2:Input:
60

Output:
Senior

Explanation: 60 is 60 or older, so the category is Senior.

---

### 236. Smallest Covering Substring

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given two strings S and T, find the shortest substring of S that contains all characters of T (including duplicates). If no such substring exists, print "NOT FOUND".

Implement:Treat character matching as case-sensitive and respect character multiplicity (e.g., T = "Aab" needs one 'A', one 'a', and one 'b').If multiple substrings have the same minimal length, return the one with the smallest starting index.

Input Format:Input: Two lines: the first line is S, the second line is T.

Output Format:Output: The shortest substring of S that contains all characters of T. If none exists, print "NOT FOUND".

Example 1:Input:
ADOBECODEBANC
ABC

Output:
BANC

Explanation: "BANC" is the shortest substring that contains 'A', 'B', and 'C'. No shorter valid window exists.

Example 2:Input:
aabb
abbb

Output:
NOT FOUND

Explanation: T requires three 'b' characters, but S contains only two. Therefore, no valid substring exists.

---

### 237. Swap Case Text Transformer

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a line of text, convert every lowercase letter to uppercase and every uppercase letter to lowercase. Leave digits, spaces, and punctuation unchanged.

Implement:Read a single line of input.For each character, swap its case if it's a letter; otherwise, keep it as is.Print the transformed text.

Input Format:Input: A single line containing any characters.

Output Format:Output: The same text with alphabetic characters having their case toggled.

Example 1:Input:
Hello, World! 123

Output:
hELLO, wORLD! 123

Explanation: 'H' becomes 'h', 'ello' becomes 'ELLO', 'W' becomes 'w', and non-letters (comma, space, exclamation, numbers) stay the same.

Example 2:Input:
PYthon is FUN?

Output:
pyTHON IS fun?

Explanation: Uppercase letters become lowercase and vice versa; spaces and '?' are unchanged.

---

### 238. Zigzag Case by Index

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a string S, convert characters at even indices to uppercase and characters at odd indices to lowercase. Non-letter characters must remain unchanged, but they still count toward index positions. Preserve the original length and spacing.

Implement:Treat the index as 0-based across all characters, including spaces and punctuation.Do not remove or trim characters; only change the casing of letters where applicable.

Input Format:Input: A single line string S (may include spaces and punctuation).

Output Format:Output: A single line string where even-indexed characters are uppercase and odd-indexed characters are lowercase; non-letters are unchanged.

Example 1:Input:
Hello World!

Output:
HeLlO WoRlD!

Explanation: Indices 0,2,4,6,8,10 are uppercase (H,L,O,W,R,D). Indices 1,3,7,9 are lowercase (e,l,o,l). The space at index 5 and '!' at index 11 remain unchanged.

Example 2:Input:
123abc!

Output:
123aBc!

Explanation: Digits and punctuation stay the same but count toward positions. At indices 3,4,5 the letters become a (odd), B (even), c (odd), producing 123aBc!.

---

### 239. Symmetric Difference with Blacklist

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given two integer lists A and B and a blacklist, treat the lists as sets, compute A ⊕ B (symmetric difference), remove any elements found in the blacklist, and print the remaining values in ascending order.

Implement:Treat input lists as sets (ignore duplicates).Use set symmetric difference and set difference; output sorted ascending values or 'EMPTY' if none.

Input Format:Input: Four lines:
1) Three integers n m k — counts for A, B, and blacklist.
2) n space-separated integers for A.
3) m space-separated integers for B.
4) k space-separated integers for the blacklist.
If a count is 0, the corresponding line is empty.

Output Format:Output: One line with the resulting integers in ascending order, space-separated. Print 'EMPTY' if the result set is empty.

Example 1:Input:
5 5 3
1 2 3 5 5
3 4 4 5 6
6 7 2

Output:
1 4

Explanation: A = {1,2,3,5}, B = {3,4,5,6}. Symmetric difference A ⊕ B = {1,2,4,6}. Removing blacklist {6,7,2} leaves {1,4}. Sorted result: 1 4.

Example 2:Input:
2 3 1
1 2
2 1 3
3

Output:
EMPTY

Explanation: A = {1,2}, B = {1,2,3}. A ⊕ B = {3}. Removing blacklist {3} yields an empty set, so the output is 'EMPTY'.

---

### 240. Symmetric Difference of Two Word Lists

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given two lines of space-separated words, print the unique words that appear in exactly one of the lines (the symmetric difference), sorted alphabetically. If there are no such words, print "None".

Implement:Read two lines of input and split them into words.Use sets to compute the symmetric difference of the two word lists.Output the result as space-separated words in alphabetical order, or "None" if empty.

Input Format:Input: Two lines of lowercase words separated by single spaces. Line 1 and Line 2 may contain duplicates.

Output Format:Output: A single line with the symmetric difference as space-separated words in alphabetical order. If there are no words, print "None".

Example 1:Input:
red blue blue green
blue yellow yellow

Output:
green red yellow

Explanation: Line 1 unique set = {red, blue, green}; Line 2 unique set = {blue, yellow}. Words in exactly one line are {red, green, yellow}. Sorted alphabetically: green red yellow.

Example 2:Input:
cat dog dog
dog cat

Output:
None

Explanation: Both lines contain the same set {cat, dog}. The symmetric difference is empty, so the output is "None".

---

### 241. List Command Processor: Reverse, Rotate, and Edit

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given an initial list of integers, apply a sequence of list operations and output the final list after all operations are executed.

Implement:Use zero-based indexing for all positions.Support commands: APPEND x, INSERT i x, REMOVE i, ROTATE k (right rotation), REVERSE l r (inclusive).Handle ROTATE k where k can be larger than the list length (use modulo).Assume all commands are valid (indices are within range).

Input Format:Input: First line: integer n (length of the list). Second line: n space-separated integers. Third line: integer q (number of operations). Next q lines: each operation is one of: 'APPEND x', 'INSERT i x', 'REMOVE i', 'ROTATE k', 'REVERSE l r'.

Output Format:Output: One line with the final list values as space-separated integers. If the list becomes empty, output 'EMPTY'.

Example 1:Input:
5
1 2 3 4 5
6
APPEND 6
ROTATE 2
REVERSE 1 4
INSERT 0 9
REMOVE 3
INSERT 3 8

Output:
9 5 3 8 1 6 4

Explanation: Start [1,2,3,4,5]. APPEND 6 -> [1,2,3,4,5,6]. ROTATE 2 -> [5,6,1,2,3,4]. REVERSE 1 4 -> [5,3,2,1,6,4]. INSERT 0 9 -> [9,5,3,2,1,6,4]. REMOVE 3 -> [9,5,3,1,6,4]. INSERT 3 8 -> [9,5,3,8,1,6,4].

Example 2:Input:
3
10 20 30
5
ROTATE 5
REMOVE 1
APPEND 40
REVERSE 0 2
INSERT 2 25

Output:
40 10 25 20

Explanation: Start [10,20,30]. ROTATE 5 -> rotate right by 5%3=2 -> [20,30,10]. REMOVE 1 -> [20,10]. APPEND 40 -> [20,10,40]. REVERSE 0 2 -> [40,10,20]. INSERT 2 25 -> [40,10,25,20].

---

### 242. Cinema Gate: Allow or Deny

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a person's age, whether they are with a parent, and whether they are banned, decide if they may watch the movie. Allow if (age >= 18) OR (age >= 13 AND with_parent is true), and also NOT banned.

Implement:Use logical operators AND, OR, and NOT to combine the conditions exactly as described.Read input, interpret booleans as lowercase 'true' or 'false', and print only 'ALLOW' or 'DENY'.

Input Format:Input: Three lines: Line 1: integer age. Line 2: 'true' or 'false' indicating with_parent. Line 3: 'true' or 'false' indicating banned.

Output Format:Output: A single line: 'ALLOW' if the rule passes; otherwise 'DENY'.

Example 1:Input:
15
true
false

Output:
ALLOW

Explanation: Age 15 is not >= 18, but it is >= 13 and with_parent is true; banned is false, so NOT banned holds. Combined: (false OR true) AND true -> ALLOW.

Example 2:Input:
19
false
true

Output:
DENY

Explanation: Age 19 satisfies the age rule, but banned is true, so NOT banned is false. Combined: (true OR false) AND false -> DENY.

---

### 243. While-Loop String Reduction (Leftmost Rule)

- **Type:** Coding Question
- **Complexity:** 70
- **Marks:** 1

**Description:**

Task: Given a string S consisting only of the letters A, B, and C, repeatedly perform the following until no change occurs: scan S from left to right to find the leftmost occurrence of the substring "ABC" or "CBA" and replace that 3-letter block with a single "B". After the process stabilizes, output the final string (or "EMPTY" if it becomes empty) and the number of replacements performed.

Implement:Use only while loops for iteration (no for/foreach/recursion).Always replace exactly one leftmost match per full left-to-right scan, then restart scanning from the beginning.

Input Format:Input: A single line containing S (1

Output Format:Output: Two lines: the final reduced string (or "EMPTY" if it is empty) on the first line, and the total number of replacements on the second line.

Example 1:Input:
ABCCBA

Output:
BB
2

Explanation: ABCCBA -> (replace leftmost "ABC") -> BCBA -> (replace leftmost "CBA") -> BB. Final string is "BB" with 2 replacements.

Example 2:Input:
CCCC

Output:
CCCC
0

Explanation: No "ABC" or "CBA" occurs, so the string stays "CCCC" and the replacement count is 0.

---

### 244. Digit Sum Using While Loop

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a non-negative integer N, compute the sum of its digits by repeatedly taking the last digit and removing it with a while loop.

Implement:Use a while loop to process digits until N becomes 0.Correctly handle the case N = 0 (sum is 0).

Input Format:Input: A single non-negative integer N (0 ≤ N ≤ 10^18).

Output Format:Output: A single integer — the sum of the digits of N.

Example 1:Input:
402

Output:
6

Explanation: 402 -> digits 2, 0, 4; 2 + 0 + 4 = 6.

Example 2:Input:
0

Output:
0

Explanation: For N = 0, the while loop runs zero times and the sum remains 0.

---

### 245. Multiply a List with a Nested Function

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Create a function process_numbers(factor, nums) that defines a nested function times(x) which captures factor and multiplies it with x. Use this nested function to multiply each number in nums. The program should read input, call process_numbers, and print the results.

Implement:Define process_numbers(factor, nums) with an inner function times(x) that returns x * factor.Use the inner function to transform every number in nums and return the new list.Read input: line 1 is an integer factor; line 2 is space-separated integers.Print the transformed numbers as space-separated values on one line.

Input Format:Input: Two lines: the first line contains an integer factor. The second line contains space-separated integers representing the list.

Output Format:Output: A single line with the multiplied numbers, space-separated, in the same order as the input list.

Example 1:Input:
3
1 2 5

Output:
3 6 15

Explanation: Each number is multiplied by 3 using the nested function: 1*3=3, 2*3=6, 5*3=15.

Example 2:Input:
-2
4 0 -3

Output:
-8 0 6

Explanation: The factor -2 is applied to each number: 4*-2=-8, 0*-2=0, -3*-2=6.

---

### 246. Drone Action Decider (If-Else)

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given battery (0–100), wind speed (km/h), payload weight (grams), and whether RF link is lost, choose the drone's next action using if-else. Apply the first matching rule in this exact order:
1) If rf_loss == 'yes' -> RETURN
2) Else if battery  LAND
3) Else if battery  45 -> RETURN
4) Else if weight == 0 and wind  PATROL
5) Else if weight > 800 and wind > 25 -> DELAY
6) Else -> DELIVER

Implement:Read input values and parse them in order: battery, wind, weight, rf_loss.Use a single if-elif-else chain to apply the rules in the specified order.Print only the chosen action (RETURN, LAND, PATROL, DELAY, or DELIVER).

Input Format:Input: A single line with four space-separated values: battery(int 0–100) wind(int >= 0) weight(int >= 0) rf_loss('yes' or 'no'). Example: 75 30 900 no

Output Format:Output: A single line with exactly one action: RETURN, LAND, PATROL, DELAY, or DELIVER.

Example 1:Input:
80 10 0 no

Output:
PATROL

Explanation: RF link not lost; battery is not low and wind is not high. With no payload and calm wind (

Example 2:Input:
25 15 0 no

Output:
RETURN

Explanation: Although there is no payload and wind is calm, battery

---

### 247. Quick Math Evaluator

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read a single-line arithmetic expression as a string and print its value by evaluating it using Python’s eval() function.

Implement:Read one line of input as a raw string (do not convert to int).Use eval() to compute the result and print it without extra text.

Input Format:Input: One line containing a valid arithmetic expression with integers, spaces optional. Allowed: +, -, *, //, and parentheses ().

Output Format:Output: A single line with the evaluated result of the expression.

Example 1:Input:
(2 + 3) * 4 // 2

Output:
10

Explanation: (2 + 3) = 5, 5 * 4 = 20, 20 // 2 = 10, so the printed result is 10.

Example 2:Input:
7 + 8*2 - (3 + 1) // 2

Output:
21

Explanation: 8*2 = 16 and (3 + 1) // 2 = 2, so 7 + 16 - 2 = 21.

---

### 248. Column Totals and Max Column Index

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Read a matrix and compute the sum of each column. Print the column sums on one line, then print the 1-based index of the column with the largest sum on the next line (use the smallest index in case of a tie).

Implement:Read two integers R and C, followed by R lines each containing C integers (allow multiple spaces and leading/trailing spaces).Output exactly two lines: (1) column sums separated by a single space, (2) the 1-based index of the maximum-sum column (smallest index on ties).

Input Format:Input: The first line contains two integers R and C. The next R lines each contain C integers separated by spaces. There may be multiple spaces between numbers and optional leading/trailing spaces on lines.

Output Format:Output: Two lines: first, the C column sums separated by a single space; second, a single integer indicating the 1-based index of the column with the largest sum (smallest index if tied).

Example 1:Input:
3 4
1 2 3 4
-5 0 7 8
10 10 10 10

Output:
6 12 20 22
4

Explanation: Column sums are [1-5+10, 2+0+10, 3+7+10, 4+8+10] = [6, 12, 20, 22]. The largest sum is 22 at column 4, so print 4.

Example 2:Input:
3 3
3 4 5
2   3   4
 1 2 0

Output:
6 9 9
2

Explanation: Column sums are [3+2+1, 4+3+2, 5+4+0] = [6, 9, 9]. Columns 2 and 3 tie; choose the smallest index, which is 2.

---

### 249. Welcome Message Formatter

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read the user's name and city from input and print a friendly welcome message in a single line.

Implement:Read two lines of input: the first line is the user's name, the second line is the user's city.Print exactly: "Welcome,  from !" using the input values.

Input Format:Input: Two lines of text.
- Line 1: Name (may include spaces).
- Line 2: City (may include spaces).

Output Format:Output: A single line in the format: Welcome,  from !

Example 1:Input:
Alice
Paris

Output:
Welcome, Alice from Paris!

Explanation: The name is "Alice" and the city is "Paris", so the program prints: Welcome, Alice from Paris!

Example 2:Input:
Mary Jane
New York

Output:
Welcome, Mary Jane from New York!

Explanation: Even with spaces in both the name and city, the program keeps them intact and formats the message correctly.

---

### 250. Product of Integers with Reduce

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a count N and a list of N integers, compute the product of all the integers using a reduce function. Print the product.

Implement:Read N and the list of N integers from standard input.Use a reduce operation (no explicit loops) to compute and print the product.

Input Format:Input: The first line contains an integer N (N ≥ 1). The second line contains N space-separated integers.

Output Format:Output: A single integer — the product of all N numbers.

Example 1:Input:
5
1 2 3 4 5

Output:
120

Explanation: 1×2×3×4×5 = 120, so 120 is printed.

Example 2:Input:
3
-2 3 -1

Output:
6

Explanation: (-2)×3×(-1) = 6, so 6 is printed.

---

### 251. Filter Employees by Department and Salary

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Write a function that filters a list of employee records using a filter function. Keep only employees whose department is in a given allowed list and whose salary is at least a given minimum. Preserve the original order.

Implement:Parse the input to build employee records from lines in the form name|department|salary.Use a filter function (or equivalent) to keep records where department is in the allowed set and salary >= min_salary.Output the names of the remaining employees in original order; if none remain, output 'None'.

Input Format:Input: The first line contains an integer N. The next N lines each contain an employee record as name|department|salary, where salary is an integer. The next line contains a comma-separated list of allowed departments. The last line contains an integer for the minimum salary.

Output Format:Output: Print the names of the filtered employees, one per line, in their original order. If no employee matches, print 'None'.

Example 1:Input:
5
Alice|Engineering|75000
Bob|Sales|50000
Carla|Engineering|68000
Dan|HR|62000
Eli|Sales|80000
Engineering,Sales
70000

Output:
Alice
Eli

Explanation: Allowed departments are Engineering and Sales with a minimum salary of 70000. Alice (Engineering, 75000) and Eli (Sales, 80000) meet both conditions. Bob and Carla fail the salary check, and Dan is not in an allowed department.

Example 2:Input:
4
Tom|Support|40000
Uma|HR|55000
Vic|Support|42000
Wes|Legal|60000
Engineering,Sales
45000

Output:
None

Explanation: None of the employees are in the allowed departments (Engineering or Sales), so the filtered result is empty and 'None' is printed.

---

### 252. Filter Even Numbers

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a list of integers, use a filter function to keep only the even numbers and print them in the original order.

Implement:Define a function filter_evens(nums) that returns the even numbers using the built-in filter function.Read one line of input, apply filter_evens, and print the even numbers space-separated; print 'None' if there are no even numbers.

Input Format:Input: A single line with space-separated integers.

Output Format:Output: A single line with the even integers in the same order, space-separated. If no even integers exist, print 'None'.

Example 1:Input:
1 2 3 4 5 6

Output:
2 4 6

Explanation: The even numbers in the input are 2, 4, and 6, printed in the original order.

Example 2:Input:
7 9 11

Output:
None

Explanation: There are no even numbers in the input, so the output is 'None'.

---

### 253. Pairwise Compare With Tolerance (Using map)

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given two integer lists A and B of the same length and a list T of non-negative tolerances, produce a label for each index: "up" if A[i] - B[i] > T[i], "down" if B[i] - A[i] > T[i], otherwise "equal". Use the map function to process the triples (A[i], B[i], T[i]).

Implement:Implement a function that uses map with three iterables (A, B, T) and a helper to return the list of labels without explicit loops.Read input, apply the transformation, and print the labels in order separated by single spaces.

Input Format:Input: Four lines:
1) An integer N (length of the lists).
2) N space-separated integers for list A.
3) N space-separated integers for list B.
4) N space-separated non-negative integers for list T (tolerances).

Output Format:Output: A single line with N space-separated strings, each being one of: up, down, equal.

Example 1:Input:
5
10 12 9 5 7
8 11 12 5 3
1 0 2 0 3

Output:
up up down equal up

Explanation: For each i: compare A[i] and B[i] with tolerance T[i]. i=0: 10-8=2>1 → up; i=1: 12-11=1>0 → up; i=2: 12-9=3>2 → down; i=3: |5-5|=0≤0 → equal; i=4: 7-3=4>3 → up.

Example 2:Input:
4
-2 100 50 20
-1 95 49 30
0 4 1 9

Output:
down up equal down

Explanation: i=0: |-2 - (-1)|=1>0 → down; i=1: 100-95=5>4 → up; i=2: |50-49|=1≤1 → equal; i=3: 30-20=10>9 → down.

---

### 254. Map Numbers by Operation

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read an operation ("double" or "square") and a list of integers. Use a function together with map() to apply the operation to every number and print the results.

Implement:Define a function apply_op(op, x) that returns x*2 for 'double' and x**2 for 'square'.Use map(...) with apply_op to transform all input numbers and print them space-separated on one line. Do not use explicit loops or list comprehensions.

Input Format:Input: First line: a string 'double' or 'square'. Second line: space-separated integers.

Output Format:Output: One line with the transformed integers, space-separated, in the same order.

Example 1:Input:
double
1 2 3 4

Output:
2 4 6 8

Explanation: The operation is 'double', so each number is multiplied by 2: [1,2,3,4] -> [2,4,6,8].

Example 2:Input:
square
3 0 -2

Output:
9 0 4

Explanation: The operation is 'square', so each number is squared: [3,0,-2] -> [9,0,4].

---

### 255. Function Dispatcher: Tiny Calculator

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Write three functions add(a, b), mul(a, b), and ipow(a, b) that return a + b, a * b, and a to the power b (where b is a non-negative integer). Also write a function call_op(op, a, b) that calls the correct function based on op. Read multiple queries and print one result per line.

Implement:Declare add(a, b), mul(a, b), and ipow(a, b) to perform the operations.Implement call_op(op, a, b) to dispatch case-insensitively to the correct function and use it to process each input line.

Input Format:Input: First line: integer Q (number of queries). Next Q lines: an operation and two integers: op a b, where op is one of ADD, MUL, or POW (case-insensitive). For POW, b >= 0.

Output Format:Output: Q lines, each containing the integer result of the called function for that query.

Example 1:Input:
4
ADD 3 5
MUL 7 -2
POW 2 10
add 10 0

Output:
8
-14
1024
10

Explanation: The dispatcher calls: add(3,5)=8; mul(7,-2)=-14; ipow(2,10)=1024; add(10,0)=10.

Example 2:Input:
5
POW 5 0
POW -2 3
MUL 0 999999
ADD -1 -1
pow -3 2

Output:
1
-8
0
-2
9

Explanation: ipow(5,0)=1 (any number to power 0 is 1); ipow(-2,3)=-8; mul(0,999999)=0; add(-1,-1)=-2; ipow(-3,2)=9.

---

### 256. Sum with Skip Markers

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given an integer N and then N space-separated tokens, each token is either an integer (which may be negative) or the word "SKIP". Compute the sum of all integers, but ignore the token immediately after each "SKIP". If a "SKIP" is the last token, it has no effect. Skipped tokens are not processed at all, even if they are "SKIP".

Implement:Iterate left-to-right through the tokens; when you see "SKIP", mark that the next token must be ignored and immediately continue.If a token is marked to be ignored, skip it with continue and clear the mark; otherwise parse the token as an integer and add it to the sum.

Input Format:Input: The first line contains an integer N. The second line contains N space-separated tokens, where each token is either an integer or the uppercase word "SKIP".

Output Format:Output: Print a single integer — the computed sum after applying the skipping rules.

Example 1:Input:
7
5 SKIP -2 10 SKIP SKIP 3

Output:
18

Explanation: Tokens: 5 (sum=5), SKIP (ignore next), -2 (ignored), 10 (sum=15), SKIP (ignore next), SKIP (ignored and not processed), 3 (sum=18).

Example 2:Input:
8
1 2 SKIP 3 SKIP 4 5 SKIP

Output:
8

Explanation: Sequence: 1 (sum=1), 2 (sum=3), SKIP (ignore next), 3 (ignored), SKIP (ignore next), 4 (ignored), 5 (sum=8), SKIP at end has no effect.

---

### 257. Skip Multiples with Continue

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given two integers N and K, print all numbers from 1 to N in ascending order, skipping any number divisible by K. Use the continue statement to skip.

Implement:Read two integers N and K from a single line (space-separated).Loop i from 1 to N; if i is divisible by K, use continue to skip it; otherwise, output it.Print the kept numbers on one line, separated by a single space.

Input Format:Input: A single line with two integers N and K (N >= 1, K >= 1).

Output Format:Output: One line with all numbers from 1 to N that are not divisible by K, separated by a single space.

Example 1:Input:
10 3

Output:
1 2 4 5 7 8 10

Explanation: 3, 6, and 9 are divisible by 3, so the loop uses continue to skip them. All other numbers are printed.

Example 2:Input:
7 2

Output:
1 3 5 7

Explanation: Even numbers are divisible by 2 and are skipped with continue. The remaining odd numbers are printed.

---

### 258. Skip Multiples of 3 and Square the Rest

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a list of integers, use the continue statement to skip numbers divisible by 3 and print the square of every other number in order.

Implement:Read an integer N and then N space-separated integers.Loop through the numbers; use continue to skip numbers divisible by 3, and output the squares of the remaining numbers separated by spaces.

Input Format:Input: The first line contains an integer N. The second line contains N space-separated integers.

Output Format:Output: Print the squares of all numbers that are not divisible by 3, in their original order, separated by single spaces. If no such numbers exist, print nothing.

Example 1:Input:
5
1 2 3 4 9

Output:
1 4 16

Explanation: 3 and 9 are divisible by 3, so they are skipped using continue. The remaining numbers 1, 2, and 4 are squared to get 1, 4, and 16.

Example 2:Input:
6
3 5 6 7 0 8

Output:
25 49 64

Explanation: 3, 6, and 0 are divisible by 3 and are skipped. 5, 7, and 8 are squared to produce 25, 49, and 64.

---

### 259. First Prime via For-Else

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given a list of integers, print the first prime number found (in input order). If the list contains no primes, print "None".

Implement:Use a for-else loop to test primality: iterate possible divisors from 2 to floor(sqrt(n)); if no divisor breaks the loop, the number is prime.Scan numbers in order and stop at the first prime; if none are prime, output "None".

Input Format:Input: The first line contains an integer n (number of elements). The second line contains n space-separated integers.

Output Format:Output: A single line with the first prime number from the list, or "None" if there is no prime.

Example 1:Input:
6
8 15 21 2 9 11

Output:
2

Explanation: 8, 15, and 21 have divisors found inside the loop, so the loop breaks and they are not prime. For 2, the divisor loop completes without a break, so the for-else marks it as prime and prints 2.

Example 2:Input:
5
1 0 -3 4 9

Output:
None

Explanation: None of the numbers are prime (1 and non-positives are not prime; 4 and 9 are composite). The search finishes without finding a prime, so print "None".

---

### 260. Find Target Using For-Else

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a list of integers and a target number, print the index of the first occurrence of the target using a for-else loop. If the target is not present, print "Not found".

Implement:Read input values and store the list and target.Iterate over the list using a for-else loop; break when the target is found.If the loop completes without a break, print "Not found".Use zero-based indexing and print exactly: "Found at index X" when found.

Input Format:Input: The first line contains an integer n. The second line contains n space-separated integers. The third line contains the target integer.

Output Format:Output: If the target exists, print "Found at index X" where X is the zero-based index of its first occurrence. Otherwise, print "Not found".

Example 1:Input:
5
2 9 7 9 3
9

Output:
Found at index 1

Explanation: The first 9 appears at index 1. The loop breaks when found, so the else part does not run.

Example 2:Input:
4
10 20 30 40
25

Output:
Not found

Explanation: The target 25 does not appear in the list. The for-loop completes without a break, so the else block prints "Not found".

---

### 261. Fruit Counter: Total and Top Item

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read item names with quantities, merge duplicates into a dictionary, then use a for loop over the dictionary to compute the total quantity and find the item with the highest quantity. If there is a tie for highest quantity, choose the item that comes first alphabetically.

Implement:Build a dictionary from the input where keys are item names and values are summed quantities for that item.Iterate over the dictionary with a for loop to compute the total quantity and track the top item (break ties by alphabetical order), then print the results.

Input Format:Input: The first line contains an integer N. The next N lines each contain an item name and an integer quantity separated by a space.

Output Format:Output: Print two lines:
- Total: 
- Top:

Example 1:Input:
4
apple 3
banana 2
apple 4
pear 1

Output:
Total: 10
Top: apple

Explanation: The dictionary becomes {apple: 7, banana: 2, pear: 1}. Summing values gives 10. The highest quantity is apple with 7.

Example 2:Input:
3
apple 5
banana 5
cherry 1

Output:
Total: 11
Top: apple

Explanation: The totals are {apple: 5, banana: 5, cherry: 1}. The sum is 11. apple and banana tie with 5, so apple is chosen because it is alphabetically first.

---

### 262. Running Sum Divisibility Indices

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Given an integer k and an array of n integers, find all 0-based indices i such that the running sum from index 0 to i (inclusive) is divisible by k.

Implement:Use a for loop with enumeration to iterate over values while tracking both index and running sum.Output the indices in increasing order separated by a single space, or print 'None' if there are no such indices.

Input Format:Input: The first line contains an integer k. The second line contains an integer n. The third line contains n space-separated integers.

Output Format:Output: A single line with space-separated 0-based indices where the running sum up to that index is divisible by k, or 'None' if there are none.

Example 1:Input:
5
7
2 3 5 -5 10 1 4

Output:
1 2 3 4 6

Explanation: Running sums: [2, 5, 10, 5, 15, 16, 20]. Those divisible by 5 occur at indices 1, 2, 3, 4, and 6.

Example 2:Input:
7
3
1 2 3

Output:
None

Explanation: Running sums are [1, 3, 6], none of which are divisible by 7, so no indices exist.

---

### 263. Numbered Words with Enumeration

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a single line of space-separated words, print each word preceded by its position in the line, starting at 1. Use a for loop with enumeration to access both the index and the word.

Implement:Use a for loop with enumeration to get both index and word.Start counting at 1 and print each as "index. word" on its own line.

Input Format:Input: A single line containing space-separated words.

Output Format:Output: For each word, output a line in the format "index. word", where index starts at 1.

Example 1:Input:
milk bread eggs

Output:
1. milk
2. bread
3. eggs

Explanation: The words are enumerated starting at 1: milk (1), bread (2), eggs (3).

Example 2:Input:
blue red

Output:
1. blue
2. red

Explanation: Enumeration yields positions 1 and 2 for blue and red, respectively.

---

### 264. Numbered Words

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read a single line of space-separated words and print each word on its own line, prefixed with its 1-based position in square brackets (e.g., [1] firstWord).

Implement:Read one line of input and split it into words by spaces.Use a for loop with enumeration to output each word as "[position] word", with position starting at 1.

Input Format:Input: A single line containing one or more words separated by spaces.

Output Format:Output: For each word, print a line in the format: [position] word. The position starts at 1 and increases by 1 for each subsequent word.

Example 1:Input:
apple banana cherry

Output:
[1] apple
[2] banana
[3] cherry

Explanation: There are three words. Using enumeration starting at 1, they are printed as [1] apple, [2] banana, and [3] cherry in order.

Example 2:Input:
hello world from code

Output:
[1] hello
[2] world
[3] from
[4] code

Explanation: The words are listed in the same order with their 1-based positions: hello is 1, world is 2, from is 3, and code is 4.

---

### 265. Guest List Checker

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: You manage a party guest list. Given a list of invited names and several query names, use membership operators (in / not in) to print whether each queried name is on the list.

Implement:Read the first line as space-separated names and store them in a collection.Read an integer Q, then read Q query names. For each query, use a membership operator to check presence and print YES if present, otherwise NO.Print exactly one result per line, in the same order as the queries.

Input Format:Input: First line: space-separated invited names. Second line: an integer Q (number of queries). Next Q lines: one name per line to check.

Output Format:Output: For each query name, print YES if it is in the invited list; otherwise print NO. Comparisons are case-sensitive.

Example 1:Input:
Alice Bob Charlie
3
Bob
Eve
Alice

Output:
YES
NO
YES

Explanation: Bob and Alice are in the invited list, so YES; Eve is not, so NO.

Example 2:Input:
pen pencil eraser
4
eraser
marker
pencil
pen

Output:
YES
NO
YES
YES

Explanation: eraser, pencil, and pen are found in the list (YES). marker is absent (NO).

---

### 266. Check Membership in a Word List

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given a list of words and two query words, report whether the first query is in the list and whether the second query is not in the list using membership operators.

Implement:Use membership operators ('in' and 'not in') to perform the checks.Print two lines: Line 1 -> 'Present' if the first query is in the list, else 'Absent'; Line 2 -> 'Missing' if the second query is not in the list, else 'Exists'.

Input Format:Input: Line 1: space-separated words. Line 2: first query word. Line 3: second query word.

Output Format:Output: Line 1: 'Present' or 'Absent' for the first query. Line 2: 'Missing' or 'Exists' for the second query.

Example 1:Input:
apple banana cherry
banana
orange

Output:
Present
Missing

Explanation: 'banana' is in the list, so Line 1 is 'Present'. 'orange' is not in the list, so Line 2 is 'Missing'.

Example 2:Input:
red blue green blue
blue
red

Output:
Present
Exists

Explanation: 'blue' appears in the list, so Line 1 is 'Present'. 'red' is also in the list, so it is not missing; Line 2 is 'Exists'.

---

### 267. Alias vs Copy: Identity Check

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read a list of integers, create an alias and a copy of that list, and use identity operators to determine which references point to the exact same object.

Implement:Build a list nums from the input, then set alias_nums = nums and copy_nums = nums.copy().Print on separate lines the results of (alias_nums is nums) and (copy_nums is nums) using identity operators.

Input Format:Input: A single line of space-separated integers.

Output Format:Output: Two lines: Line 1 is the result of alias_nums is nums; Line 2 is the result of copy_nums is nums. Output should be True or False.

Example 1:Input:
1 2 3 4

Output:
True
False

Explanation: alias_nums points to the same object as nums (identity is True). copy_nums is a new list object (identity is False).

Example 2:Input:
5 5 5

Output:
True
False

Explanation: Even though the values are the same, only alias_nums is the very same object as nums. The copied list is a different object, so identity is False.

---

### 268. Circular Rotation of a 32-bit Integer

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Perform K-bit circular rotation on a 32-bit unsigned integer. For each query, given N, an operation op ('L' for left, 'R' for right), and K, rotate N within 32 bits and output the resulting value.

Implement:Treat numbers modulo 2^32 (unsigned 32-bit). Mask results with 0xFFFFFFFF.Reduce K by K %= 32 to handle large rotations.Left rotate: ((N > (32 - K))) & 0xFFFFFFFF.Right rotate: ((N >> K) | (N Handle K = 0 (no rotation) correctly.

Input Format:Input: First line contains an integer Q. Each of the next Q lines contains: N op K, where N is a decimal unsigned 32-bit integer (0 to 4294967295), op is 'L' or 'R', and K is a non-negative integer.

Output Format:Output: For each query, print the rotated value as an unsigned decimal integer on a new line.

Example 1:Input:
3
11 L 2
11 R 1
4294967295 R 16

Output:
44
2147483653
4294967295

Explanation: 11 (…00001011) left-rotated by 2 becomes 44. Right-rotating 11 by 1 moves the LSB to the MSB, yielding 2147483653. All ones (4294967295) remain all ones after any rotation.

Example 2:Input:
2
256 L 40
1 R 33

Output:
65536
2147483648

Explanation: K is reduced modulo 32. 256 L 40 => L 8, moving bit 8 to bit 16 gives 65536. 1 R 33 => R 1, moving the LSB to the MSB yields 2147483648.

---

### 269. AND, OR, XOR of Two Integers

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given two non-negative integers a and b, compute and print their bitwise AND, OR, and XOR, each on a new line in that order.

Implement:Read two non-negative integers a and b from standard input.Compute a & b, a | b, and a ^ b using bitwise operators.Print the three results on separate lines in the order: AND, OR, XOR.

Input Format:Input: Two non-negative integers a and b, separated by space or newline.

Output Format:Output: Three lines: the values of a & b, a | b, and a ^ b, respectively.

Example 1:Input:
5 3

Output:
1
7
6

Explanation: 5 (0101) & 3 (0011) = 1 (0001); 5 | 3 = 7; 5 ^ 3 = 6.

Example 2:Input:
12
10

Output:
8
14
6

Explanation: 12 (1100) & 10 (1010) = 8 (1000); 12 | 10 = 14; 12 ^ 10 = 6.

---

### 270. Format a Scoreboard Table

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: Read N and then N lines of player data (name, score, accuracy). Print a fixed-width scoreboard with a header and a 31-hyphen separator. Columns are separated by a single space and formatted as: Name (width 12, left-aligned, truncate if longer), Score (width 9, right-aligned with thousands separator), Accuracy (width 8, right-aligned as a percentage with exactly 1 decimal and a % sign).

Implement:Format using print/f-strings (or str.format) to align exactly: Name: 12), Score:>9 with thousands separator, Accuracy:>8 as percentage with 1 decimal.Print the header using the same widths, then a separator line of exactly 31 hyphens, followed by the N formatted rows. Use a single space between columns.

Input Format:Input: The first line contains an integer N (1 ≤ N ≤ 100). Each of the next N lines contains: name score accuracy, where name has no spaces, score is an integer, and accuracy is a float in [0, 1].

Output Format:Output: Print the header row using the specified widths, then a line of 31 hyphens, then N rows with the formatted values. Columns are separated by a single space.

Example 1:Input:
3
Alice 1500 0.973
Bob 20000 0.8333
Cara 250 0.5

Output:
Name             Score Accuracy
-------------------------------
Alice            1,500   97.3%
Bob             20,000   83.3%
Cara               250   50.0%

Explanation: Name is left-aligned to width 12. Score uses thousands separators and is right-aligned to width 9. Accuracy is shown as a percentage with one decimal (0.973 -> 97.3%) and right-aligned to width 8. Columns are separated by one space, and the header/separator match the table width.

Example 2:Input:
2
AlexandertheGreat 9999999 1
Zoe 42 0

Output:
Name             Score Accuracy
-------------------------------
Alexanderthe 9,999,999  100.0%
Zoe                 42     0.0%

Explanation: "AlexandertheGreat" is truncated to 12 chars ("Alexanderthe"). Score 9,999,999 fits width 9 with grouping. Accuracy 1 -> 100.0% and 0 -> 0.0%, each right-aligned to width 8. The same header and 31-hyphen separator are used.

---

### 271. Join Three Words with Custom Print Formatting

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Read three words and print them on one line separated by ' - ' and ending with an exclamation mark.

Implement:Use a single print statement with sep=' - ' and end='!' to control spacing and the final character.Do not add extra spaces or characters; match the output format exactly.

Input Format:Input: One line containing exactly three words separated by single spaces.

Output Format:Output: One line: word1 - word2 - word3! (with one space on both sides of the hyphen and an exclamation mark at the end).

Example 1:Input:
apple banana cherry

Output:
apple - banana - cherry!

Explanation: The three input words are printed using the print function with sep=' - ' and end='!' to produce 'apple - banana - cherry!'.

Example 2:Input:
code rocks today

Output:
code - rocks - today!

Explanation: The words are joined by the separator ' - ' and the output ends with '!'.

---

### 272. Merge Stepped Ranges into Compact Form

- **Type:** Coding Question
- **Complexity:** 50
- **Marks:** 1

**Description:**

Task: You are given several inclusive integer ranges with a positive step. Generate all numbers from each range, remove duplicates, sort them, and output a compact comma-separated representation using hyphens for consecutive runs.

Implement:Read N ranges, each as three integers L R S (inclusive L..R with step S>0).Generate all integers L, L+S, ...

Input Format:Input: The first line contains an integer N (N >= 0). Each of the next N lines contains three space-separated integers L R S, where L  0.

Output Format:Output: A single line with the compact representation: items separated by commas, where each item is either a single integer x or a range x-y (inclusive). If no numbers are produced, print EMPTY.

Example 1:Input:
3
1 10 2
5 12 3
20 22 1

Output:
1,3,5,7-9,11,20-22

Explanation: Ranges produce {1,3,5,7,9}, {5,8,11}, and {20,21,22}. The union sorted is 1,3,5,7,8,9,11,20,21,22. Compressing consecutive integers yields 1,3,5,7-9,11,20-22.

Example 2:Input:
4
2 6 1
1 10 2
6 14 4
15 15 1

Output:
1-7,9-10,14-15

Explanation: Generated numbers union to 1,2,3,4,5,6,7,9,10,14,15. Consecutive runs are 1-7, 9-10, and 14-15; thus the compact form is 1-7,9-10,14-15.

---

### 273. Half-Open Range Printer

- **Type:** Coding Question
- **Complexity:** 30
- **Marks:** 1

**Description:**

Task: Given three integers start, end, and step, print all numbers generated by a half-open range starting at start, stepping by step, and stopping before end.

Implement:Use half-open range logic: include start, exclude end.If the range has no values, output the word 'Empty'.

Input Format:Input: A single line with three space-separated integers: start end step (step > 0).

Output Format:Output: The numbers in the range separated by a single space, or 'Empty' if there are none.

Example 1:Input:
2 10 3

Output:
2 5 8

Explanation: Starting at 2, adding 3 gives 5, then 8; the next (11) would reach or pass end=10, so it is excluded. The result is 2 5 8.

Example 2:Input:
5 5 1

Output:
Empty

Explanation: The half-open range from 5 to 5 contains no numbers, so the output is 'Empty'.

---

