## 📚 3‑Day Python Study Plan  

| Day | Goal | Topics & Activities | Suggested Resources |
|-----|------|----------------------|----------------------|
| **Day 1** | **Get comfortable with the basics** | 1. Install Python (download from python.org) and set up VS Code or IDLE.<br>2. Learn how to run a script and use the interactive REPL.<br>3. Variables, data types (int, float, str, bool).<br>4. Basic operators (`+ - * / % // **`).<br>5. Simple input/output with `print()` and `input()`.<br>6. Write a tiny “Hello, World!” program and a calculator that adds two numbers. | • Official Python Tutorial – **Getting Started** (<https://docs.python.org/3/tutorial/introduction.html>)<br>• FreeCodeCamp “Python for Beginners” video (first 30 min) |
| **Day 2** | **Control flow & collections** | 1. Conditional statements: `if`, `elif`, `else`.<br>2. Loops: `while` and `for` (iterating over `range`, lists, strings).<br>3. Collections: lists, tuples, dictionaries, sets – creation, indexing, basic methods (`append`, `pop`, `keys`, etc.).<br>4. Practice: Write a program that asks for a list of numbers and prints the largest, smallest, and average.<br>5. Mini‑project: Build a simple “guess the number” game. | • Real Python article “Python Basics: Control Flow” (<https://realpython.com/python-conditional-statements/>)<br>• W3Schools Python Lists & Dictionaries cheat‑sheet |
| **Day 3** | **Functions, modules & simple file I/O** | 1. Define functions with `def`, parameters, return values.<br>2. Scope basics (local vs. global).<br>3. Importing standard modules (`random`, `math`, `datetime`).<br>4. Reading from and writing to text files (`open`, `with`, `read`, `write`).<br>5. Consolidation project: Create a **to‑do list** program that can add, view, and delete tasks stored in a file. | • Python Docs – **Defining Functions** (<https://docs.python.org/3/tutorial/controlflow.html#defining-functions>)<br>• Automate the Boring Stuff with Python – Chapter 9 (Reading & Writing Files) (free online) |

### How to Use the Plan
1. **Set a timer** – 45 min of focused study, 15 min break, repeat.  
2. **Write code** – typing is the best way to remember.  
3. **Test yourself** – after each topic, try a small exercise without looking at the solution.  
4. **Reflect** – at the end of each day, write 2‑3 things you found easy and 2 you found tricky; revisit those tomorrow.

---

## 📝 5‑Question Quiz (Answers Included)

| # | Question | Answer |
|---|----------|--------|
| 1 | What is the output of the following code?<br>`x = 5<br>y = 2<br>print(x ** y)` | `25` (because `**` is the exponent operator: 5⁲ = 25) |
| 2 | Which of these statements creates a **dictionary**?<br>A) `d = {}`  B) `d = []`  C) `d = ()`  D) `d = set()` | **A** – `{}` creates an empty dictionary (or you can use `{ 'key': value }`). |
| 3 | Write a function called `square` that takes a number and returns its square. | ```python\ndef square(n):\n    return n * n\n``` |
| 4 | How do you open a file named `data.txt` for reading using a context manager? | ```python\nwith open('data.txt', 'r') as f:\n    content = f.read()\n``` |
| 5 | In a `for` loop, what does the `range(3, 8, 2)` produce? List the numbers. | `3, 5, 7` (start at 3, stop before 8, step by 2) |

Feel free to redo the quiz after you finish the three days – it’s a great way to see what’s stuck and what needs a quick review. Happy coding! 🚀