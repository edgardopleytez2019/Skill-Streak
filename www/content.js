// Lesson content for Skill Streak. Each skill mirrors one project in the
// "Valuable Tech Skills" folder of the Obsidian vault: unit N = step N.
// Unit: [title, idea, questions, hands-on task]
// Question: [prompt, options, correct index, why]
window.SKILLS = [
{id:"aie",name:"AI-assisted engineering",prefix:"AIE",project:"a small Python CLI tool built with an AI coding assistant",
why:"Teams now expect you to work well with AI tools, and to check their work.",
wins:["Push your AI-built CLI tool to GitHub with a clear README","Add a resume bullet: \"Built and shipped a Python CLI tool using an AI-assisted workflow with spec, tests and code review\""],
units:[
["Meet your AI pair","An AI coding assistant reads your project, writes code and runs commands. You stay in charge: you decide what to build and you check what it made.",[
["When an AI writes code for you, what is your main job?",["Accept it quickly","Review and test it","Never read it"],1,"You own the code. Reading and testing it is what makes you the engineer."],
["Where should you start an AI coding session?",["In your home folder","Inside the project's folder","It doesn't matter"],1,"Starting in the project folder lets the assistant see the right files and nothing else."],
["Knowing how to use AI coding tools well is a skill employers look for.",["True","False"],0,"Yes. Many job posts in 2026 name AI-assisted development directly."]],"Install the assistant and start it in a new project folder."],
["Write a clear prompt","A good prompt says the goal, the context, the limits and what done looks like. Vague in, vague out.",[
["Which prompt is better?",["Make a CLI","Make a Python CLI that counts words in a .txt file, uses only the standard library, and prints the top 10 words"],1,"It names the goal, the limits and the expected output."],
["What does \"done criteria\" mean in a prompt?",["How you will know the task is finished","How long the AI should think","The file names"],0,"Saying what finished looks like stops the AI from guessing."],
["If the AI misunderstands you, the best move is to:",["Start over angry","Add the missing context and try again","Give up on AI"],1,"Misunderstandings usually mean context was missing. Add it."]],"Write a prompt for your CLI with goal, context, limits and done criteria."],
["Spec before code","A short spec file says what the tool does, its inputs and outputs, and edge cases. You and the AI both work from it.",[
["Why write a spec before asking for code?",["It slows you down on purpose","It makes the target clear for you and the AI","Specs are only for big companies"],1,"A clear target means fewer rewrites."],
["Which belongs in a spec?",["Expected input and output examples","Your favourite colour","The AI's name"],0,"Concrete examples are the most useful part of a spec."],
["An edge case is:",["The main happy path","An unusual input, like an empty file","A CSS style"],1,"Edge cases like empty or huge inputs are where bugs hide."]],"Write SPEC.md for your tool with 3 input/output examples."],
["Context files","A context file (like CLAUDE.md) tells the assistant your project's rules: how to run tests, code style and what not to touch.",[
["What goes in a project context file?",["Commands to run tests and style rules","Your passwords","Nothing useful"],0,"It saves you repeating the same instructions every session."],
["Should secrets like API keys go in the context file?",["Yes","No"],1,"Never. Context files are often committed to git."],
["Updating the context file when the AI keeps making the same mistake is:",["A good habit","A waste of time"],0,"Fix the instructions once and the mistake stops repeating."]],"Create a context file with your test command and two style rules."],
["Small steps, frequent commits","Ask for one change at a time. Run it, check it, commit it. Small steps are easy to review and easy to undo.",[
["Why ask for one change at a time?",["It's easier to review and undo","AI can only do one thing","It uses fewer files"],0,"Small diffs are easy to read and easy to roll back."],
["When should you commit?",["Once at the very end","After each working step","Never"],1,"Each commit is a save point you can return to."],
["The AI made a mess of a change. With small commits you can:",["Roll back to the last good commit","Only delete the whole project"],0,"git restore or git reset takes you back to a known good state."]],"Build one feature in 3 small commits."],
["Review the diff","Read every changed line before you accept it. Ask the AI why it made a choice if you don't understand it.",[
["What is a diff?",["The lines that changed","A type of test","A Python library"],0,"A diff shows exactly what was added and removed."],
["You don't understand a line the AI wrote. You should:",["Ship it anyway","Ask it to explain, then decide","Delete the file"],1,"If you can't explain it in an interview, you don't own it yet."],
["Which is a red flag in an AI diff?",["It changed files you didn't ask about","It added a comment"],0,"Unexpected changes outside the task deserve a close look."]],"Review one AI diff line by line and write down one thing you changed."],
["Tests as guardrails","Ask the AI to write tests first, then the code. Tests tell you, not the AI, whether it works.",[
["Why ask for tests before code?",["Tests define what correct means","Tests make code faster","It's a rule of Python"],0,"Tests turn the spec into something you can run."],
["The AI says \"all tests pass\". You should:",["Believe it","Run the tests yourself"],1,"Verify. Run them and read the output."],
["If the AI edits a test so it passes, that is:",["Fine","Suspicious: check that the test still checks the right thing"],1,"Changing the test to match broken code hides bugs."]],"Get the AI to write 3 tests for your tool, then run them yourself."],
["Debug with AI","Give the AI the exact error, the command you ran and what you already tried. Specific details get specific help.",[
["Best way to ask for debugging help?",["It's broken, fix it","Paste the full error, the command, and what you tried"],1,"The full traceback points straight to the problem."],
["The AI's first fix didn't work. Next step?",["Share the new error and ask it to reason about the cause","Ask for the same fix again"],0,"New evidence leads to better guesses."],
["Is it OK to understand the bug yourself before accepting the fix?",["Yes, that's how you learn","No, it wastes time"],0,"Understanding the cause is how bugs stop coming back."]],"Break your tool on purpose and fix it with the AI's help."],
["Refactor safely","Refactoring changes how code is written without changing what it does. Tests prove nothing broke.",[
["Refactoring means:",["Adding new features","Improving structure without changing behaviour"],1,"Same behaviour, cleaner code."],
["What makes a refactor safe?",["Tests passing before and after","Doing it late at night"],0,"Green tests before and after show behaviour stayed the same."],
["A good refactor request to the AI is:",["Make it better","Split main() into parse_args() and count_words() without changing output"],1,"Specific and testable."]],"Ask the AI for one refactor and confirm the tests still pass."],
["Ship it","Shipping means others can use it: a README with install and usage, a version, and the code on GitHub.",[
["A README should have:",["What it does, how to install, how to use","Only the license"],0,"Those three answer every visitor's first questions."],
["Why does shipping matter for job hunting?",["Recruiters can see real, working code","It doesn't"],0,"A shipped project is proof you can finish things."],
["Before pushing to GitHub, check for:",["Secrets or API keys in the code","The number of files"],0,"Leaked keys are a common and costly mistake."]],"Push your tool to GitHub with a README."]
]},
{id:"test",name:"Testing and verification",prefix:"TEST",project:"pytest tests and CI for a small Python app",
why:"\"Writes tests\" is on almost every junior job post. It shows you can be trusted with a codebase.",
wins:["Get a green CI badge on a GitHub repo","Add a resume bullet: \"Added unit, integration and property-based tests with pytest and GitHub Actions CI, reaching 90% coverage\""],
units:[
["Your first test","A test is a function that checks your code does what you expect. In pytest, a test is any function named test_ something that uses assert.",[
["How does pytest find tests?",["Functions starting with test_","Any function","Functions with @test"],0,"pytest collects files named test_*.py and functions named test_*."],
["What does assert add(2, 3) == 5 do?",["Prints 5","Fails the test if the result isn't 5"],1,"assert raises an error when the condition is false."],
["Which command runs your tests?",["python test","pytest","run tests"],1,"Just type pytest in the project folder."]],"Write test_add and run pytest."],
["Arrange, Act, Assert","Good tests have three parts: set things up, do the one thing, check the result.",[
["In Arrange-Act-Assert, what happens in Act?",["You call the code being tested","You check the result","You install pytest"],0,"Act is the one action under test."],
["How many behaviours should one test check?",["One","As many as possible"],0,"One behaviour per test makes failures easy to read."],
["A good test name is:",["test_1","test_empty_cart_total_is_zero"],1,"The name should say what behaviour is expected."]],"Rewrite a test in clear Arrange-Act-Assert form."],
["Testing errors","Sometimes the right result is an error. pytest.raises checks that code fails the way you expect.",[
["How do you check that a function raises ValueError?",["with pytest.raises(ValueError):","assert ValueError","try/except and print"],0,"The test passes only if that error is raised inside the block."],
["Why test error cases?",["Bad input is common in real use","They make tests slower"],0,"Users and other code will send bad input."],
["If the code doesn't raise inside pytest.raises, the test:",["Passes","Fails"],1,"No error means the expected behaviour didn't happen."]],"Add a test that bad input raises ValueError."],
["Parametrize","@pytest.mark.parametrize runs one test with many inputs, so you don't copy and paste tests.",[
["What does parametrize do?",["Runs a test once per set of inputs","Makes tests run in parallel"],0,"Each input row becomes its own test case."],
["Main benefit?",["Less copy-paste, more cases","Prettier output"],0,"Adding a case is one new line."],
["If one parameter set fails, the others:",["Still run and report separately","Are skipped"],0,"Each case is reported on its own."]],"Turn 3 similar tests into one parametrized test."],
["Fixtures","A fixture is reusable setup. Put @pytest.fixture on a function, then name it as a test argument.",[
["How does a test use a fixture?",["Name it as a parameter","Import it","Call it in a loop"],0,"pytest sees the name and passes in the fixture's value."],
["Fixtures are good for:",["Shared setup like a sample cart or database","Printing results"],0,"They remove repeated setup code."],
["Code after yield in a fixture runs:",["After the test, as cleanup","Before the test"],0,"yield splits setup from teardown."]],"Move repeated setup into a fixture."],
["Integration tests","Unit tests check one piece. Integration tests check pieces working together, like saving to a real file. tmp_path gives each test a fresh folder.",[
["What does tmp_path give you?",["A temporary folder unique to the test","Your home folder"],0,"Tests don't touch your real files."],
["An integration test checks:",["One function in isolation","Several parts working together"],1,"For example: save, then load, then compare."],
["Should tests depend on the order they run in?",["Yes","No"],1,"Each test should set up its own world."]],"Write a test that saves and reloads data using tmp_path."],
["Mocking","Mocking swaps a slow or unpredictable piece (network, time, random) for a fake you control.",[
["Why mock a network call in a unit test?",["To make tests fast and reliable","To hide bugs"],0,"Tests shouldn't fail because the Wi-Fi did."],
["Which pytest fixture replaces an attribute for one test?",["monkeypatch","tmp_path","capsys"],0,"monkeypatch.setattr swaps it and restores it afterwards."],
["Risk of too much mocking?",["Tests pass but real code is broken","Tests get too slow"],0,"Mock the edges, not the logic you're testing."]],"Mock one external call in a test."],
["Coverage","Coverage shows which lines your tests ran. Low coverage marks untested code. High coverage doesn't prove correctness.",[
["What does pytest --cov show?",["Which lines tests executed","How fast tests are"],0,"From the pytest-cov plugin."],
["100% coverage means:",["No bugs","Every line ran at least once"],1,"Lines can run and still be wrong."],
["Best use of a coverage report?",["Find important code with no tests","Chase a perfect number"],0,"Use it as a map, not a score."]],"Run coverage and test one uncovered branch."],
["Property-based tests","Instead of picking examples, you state a rule that's always true. Hypothesis generates hundreds of inputs to try to break it.",[
["Which library does property testing in Python?",["Hypothesis","Requests","Flask"],0,"Use @given with strategies like st.integers()."],
["A good property for a sort function:",["The output is in order and has the same items","It returns 5"],0,"True for every input."],
["When Hypothesis finds a failure it:",["Shrinks it to the simplest failing input","Deletes the test"],0,"Shrinking makes the bug easy to understand."]],"Write one @given test."],
["Continuous integration","CI runs your tests on every push, so broken code is caught before it's merged. GitHub Actions reads workflow files in .github/workflows/.",[
["Where do GitHub Actions workflows live?",[".github/workflows/","src/ci/","tests/"],0,"Any .yml file there is a workflow."],
["What should trigger the test workflow?",["Pushes and pull requests","Only once a month"],0,"Every change gets checked."],
["A red X on a pull request means:",["A check failed. Read the logs","GitHub is down"],0,"Click into the job to see which test failed."]],"Add a workflow that runs pytest on push."]
]},
{id:"dbg",name:"Code review and debugging",prefix:"DBG",project:"fixing and reviewing a deliberately buggy project",
why:"Most of a junior's week is reading and fixing existing code. Calm debugging stands out in interviews.",
wins:["Write up one bug you found and fixed (cause, fix, test) as a short blog post or README section","Add a resume bullet: \"Diagnosed and fixed N bugs using pdb, logging, git bisect and profiling; wrote regression tests for each\""],
units:[
["Read the traceback","A Python traceback reads top to bottom, oldest call first. The last line names the error. The last frame from your own code is usually where to look.",[
["Which line of a traceback names the error?",["The first","The last"],1,"For example: KeyError: 'amount'."],
["Where should you look first?",["The last frame that's in your own code","The first library frame"],0,"Library code is rarely the culprit."],
["KeyError: 'amount' means:",["A dictionary had no key 'amount'","The math was wrong"],0,"Check the data's real keys."]],"Run the buggy project and find the first error's line."],
["Reproduce it","You can't fix what you can't repeat. Find the smallest input that triggers the bug every time.",[
["Why make a minimal reproduction?",["It isolates the cause","It looks nicer"],0,"Less code means fewer suspects."],
["A bug that happens only sometimes often involves:",["Time, randomness or ordering","Comments"],0,"Look for anything non-deterministic."],
["Once you can reproduce a bug, write:",["A failing test","An apology"],0,"The test proves the fix and stops it coming back."]],"Write a failing test that reproduces one bug."],
["Logging over print","logging gives you levels (DEBUG, INFO, WARNING, ERROR), timestamps and an easy off switch.",[
["Which level for details you only need while debugging?",["DEBUG","ERROR"],0,"Turn DEBUG on when you need it, off when you don't."],
["Advantage of logging over print?",["Levels and on/off control","It's faster to type"],0,"You can leave logs in production code."],
["Set up basic logging with:",["logging.basicConfig(level=logging.DEBUG)","import print"],0,"One line gets you started."]],"Replace prints with logging calls."],
["Use the debugger","breakpoint() pauses your program. In pdb: n runs the next line, s steps into a call, c continues, p x prints x.",[
["What does breakpoint() do?",["Pauses and opens the debugger","Crashes on purpose"],0,"It's built into Python 3.7+."],
["Which pdb command steps into a function?",["s","n","c"],0,"n steps over, s steps in."],
["How do you see a variable's value in pdb?",["p name","show name"],0,"p prints any expression."]],"Pause inside the buggy function and inspect a variable."],
["Classic Python traps","Two classics: off-by-one in ranges, and mutable default arguments like def f(items=[]) that share one list across calls.",[
["range(1, 5) gives:",["1, 2, 3, 4","1, 2, 3, 4, 5"],0,"The end is excluded."],
["Why is def add(x, items=[]) a bug?",["The same list is reused across calls","Lists can't be defaults"],0,"Use items=None, then items = items or []."],
["Off-by-one bugs usually show up at:",["The edges: first and last items","Only in the middle"],0,"Test the boundaries."]],"Find and fix one off-by-one and one mutable default bug."],
["Debug like a scientist","Guess a cause, predict what you'd see if you're right, then check. Explaining the code out loud (rubber-ducking) often reveals the bug.",[
["The scientific method in debugging:",["Hypothesis, prediction, experiment","Change random lines until it works"],0,"Each check rules something in or out."],
["Rubber duck debugging means:",["Explaining code line by line out loud","Using a duck library"],0,"Saying it out loud exposes wrong assumptions."],
["You're stuck after an hour. Good next move:",["Take a short break and restate the problem","Rewrite everything"],0,"Fresh eyes find bugs fast."]],"Write down 2 hypotheses before your next fix."],
["git bisect","git bisect does a binary search through history to find the commit that broke something.",[
["What does git bisect find?",["The commit that introduced a bug","The biggest file"],0,"You mark commits good or bad, Git halves the range."],
["To start you need:",["One good commit and one bad commit","A pull request"],0,"git bisect start, git bisect bad, git bisect good <hash>."],
["About how many checks to search 1,000 commits?",["About 10","About 500"],0,"Binary search: log2(1000) is about 10."]],"Use bisect to find the commit that broke a test."],
["Profiling","Don't guess what's slow. Measure it. cProfile shows where time goes.",[
["Run a script with the profiler:",["python -m cProfile -s cumtime app.py","python --fast app.py"],0,"Sort by cumulative time to see the big costs."],
["First step to speed up code?",["Measure where time goes","Rewrite it in C"],0,"The slow part is often a surprise."],
["A list membership check inside a loop is slow. A common fix:",["Use a set","Use a longer list"],0,"Set lookups are O(1) on average."]],"Profile the slow function and make it faster."],
["Write review comments","Good review comments are kind, specific and say why. Suggest a fix, and mark small things as nits.",[
["Which is a better comment?",["This is wrong","This loop skips the last item because range ends early. Maybe range(len(x))?"],1,"Specific, explains why, suggests a fix."],
["A \"nit\" is:",["A small, optional suggestion","A blocking bug"],0,"Labeling nits helps the author prioritise."],
["Comment on the code, not the person.",["True","False"],0,"\"This function\" not \"you\"."]],"Write 3 review comments on the buggy project."],
["Review a pull request","Review in order: does it do what it says, is it correct, is it tested, is it readable. Approve when it's better than before, not perfect.",[
["First question in a review?",["Does this change do what it claims?","Are variable names short?"],0,"Start with purpose and correctness."],
["Should you approve only perfect code?",["Yes","No, approve when it improves the codebase"],1,"Perfect blocks progress."],
["A PR with no tests for new logic:",["Ask for tests","Approve fast"],0,"Tests protect the next person."]],"Review your own fix PR with this checklist."]
]},
{id:"sql",name:"Data and SQL",prefix:"SQL",project:"a personal-finance SQLite database",
why:"SQL shows up in backend, data, analyst and even frontend interviews. It's one of the most reused skills.",
wins:["Publish your finance database and 10 queries as a GitHub repo","Add a resume bullet: \"Designed a SQLite schema and wrote analytics queries using joins, CTEs and window functions; cut a slow query's time with an index\""],
units:[
["Your first query","SELECT picks columns, FROM picks the table. SELECT * means all columns.",[
["Which gets every column from transactions?",["SELECT * FROM transactions;","GET transactions;"],0,"The star means all columns."],
["Which gets only date and amount?",["SELECT date, amount FROM transactions;","SELECT transactions(date, amount);"],0,"List columns with commas."],
["SQL keywords are case sensitive.",["True","False"],1,"select works, but UPPERCASE keywords are easier to read."]],"Create the database and run your first SELECT."],
["Filter with WHERE","WHERE keeps only the rows that match a condition.",[
["Spending over $50:",["WHERE amount > 50","FILTER amount > 50"],0,"WHERE goes after FROM."],
["Food category only:",["WHERE category = 'food'","WHERE category == food"],0,"Strings use single quotes and one = sign."],
["Combine two conditions with:",["AND / OR","PLUS"],0,"WHERE category = 'food' AND amount > 20."]],"Find all food spending over $20."],
["Sort and limit","ORDER BY sorts. DESC means biggest first. LIMIT keeps the first N rows.",[
["Top 5 biggest expenses:",["ORDER BY amount DESC LIMIT 5","LIMIT 5 ORDER BY amount"],0,"ORDER BY comes before LIMIT."],
["Default sort order is:",["Ascending","Descending"],0,"ASC is the default."],
["Sort by category, then amount:",["ORDER BY category, amount","ORDER BY category AND amount"],0,"Commas separate sort keys."]],"List your 5 biggest purchases."],
["Group and total","SUM, COUNT and AVG summarise rows. GROUP BY makes one summary row per group.",[
["Total spent per category:",["SELECT category, SUM(amount) FROM transactions GROUP BY category;","SELECT SUM(category) FROM transactions;"],0,"One row per category with its total."],
["COUNT(*) counts:",["Rows","Columns"],0,"It counts every row in the group."],
["Every non-aggregated column in SELECT should be:",["In the GROUP BY","Ignored"],0,"Otherwise the result is ambiguous."]],"Total your spending by category."],
["HAVING vs WHERE","WHERE filters rows before grouping. HAVING filters groups after.",[
["Categories with total over $200:",["HAVING SUM(amount) > 200","WHERE SUM(amount) > 200"],0,"You can't use aggregates in WHERE."],
["Which runs first?",["WHERE","HAVING"],0,"Rows are filtered, then grouped, then groups are filtered."],
["Can one query use both?",["Yes","No"],0,"WHERE for rows, HAVING for groups."]],"Find categories where you spent over $200."],
["Joins","JOIN connects tables on matching keys. INNER JOIN keeps matches only. LEFT JOIN keeps every row from the left table.",[
["Show transactions with their account names:",["JOIN accounts ON transactions.account_id = accounts.id","MERGE accounts"],0,"Match the foreign key to the primary key."],
["List all accounts, even ones with no transactions:",["LEFT JOIN","INNER JOIN"],0,"Unmatched rows get NULLs."],
["After a LEFT JOIN, missing matches show as:",["NULL","0"],0,"Use COALESCE to replace NULLs."]],"Join transactions to accounts."],
["Design tables","CREATE TABLE defines columns and types. A primary key identifies each row. A foreign key links to another table.",[
["What does PRIMARY KEY guarantee?",["Each row is unique and identifiable","Rows are sorted"],0,"Usually an id column."],
["account_id in transactions pointing to accounts.id is a:",["Foreign key","Primary key"],0,"It references another table."],
["Why split accounts into their own table?",["Avoid repeating the same data","SQL requires it"],0,"Store each fact once (normalisation)."]],"Add a budgets table with a foreign key."],
["Subqueries and CTEs","A CTE (WITH name AS (...)) names a step so complex queries read top to bottom.",[
["A CTE starts with:",["WITH","DEFINE"],0,"WITH monthly AS (SELECT ...) SELECT * FROM monthly;"],
["Main benefit of a CTE?",["Readability","Speed always"],0,"Break a big query into named steps."],
["Find expenses above the average expense:",["WHERE amount > (SELECT AVG(amount) FROM transactions)","WHERE amount > AVG"],0,"A subquery in WHERE."]],"Rewrite one query using a CTE."],
["Window functions","A window function computes across related rows without collapsing them. SUM(amount) OVER (ORDER BY date) gives a running total.",[
["Running total by date:",["SUM(amount) OVER (ORDER BY date)","SUM(amount) GROUP BY date"],0,"Each row keeps its detail plus the total so far."],
["Biggest expense per category, numbered:",["ROW_NUMBER() OVER (PARTITION BY category ORDER BY amount DESC)","COUNT() BY category"],0,"PARTITION BY restarts numbering per group."],
["Do window functions reduce the number of rows?",["No","Yes"],0,"That's the difference from GROUP BY."]],"Add a running balance column."],
["Indexes and EXPLAIN","An index is like a book's index: it lets the database find rows without scanning the whole table. EXPLAIN QUERY PLAN shows whether one is used.",[
["What does an index speed up?",["Lookups and filters on that column","Inserts"],0,"Inserts get a little slower."],
["In SQLite, see how a query runs with:",["EXPLAIN QUERY PLAN","SHOW PLAN"],0,"Look for SCAN vs SEARCH USING INDEX."],
["SCAN in a query plan means:",["Reading the whole table","Using an index"],0,"Often a sign an index could help."]],"Add an index on date and compare the query plan."]
]},
{id:"sd",name:"System design",prefix:"SD",project:"a URL shortener designed and built step by step",
why:"System design rounds are showing up earlier, even for new grads. It shows you think beyond one function.",
wins:["Publish your URL shortener with a one-page design doc and diagram","Add a resume bullet: \"Designed and built a URL shortener with caching and rate limiting; documented scaling trade-offs\""],
units:[
["Requirements first","Start every design by asking what it must do (functional) and how well (non-functional: speed, scale, uptime).",[
["\"Users can create a short link\" is:",["Functional","Non-functional"],0,"It's a feature."],
["\"Redirects take under 100 ms\" is:",["Functional","Non-functional"],1,"It's a quality."],
["First step in a design interview?",["Ask clarifying questions","Draw servers immediately"],0,"Scope before boxes."]],"Write 3 functional and 3 non-functional requirements."],
["Design the API","Two endpoints: POST /shorten takes a URL and returns a code. GET /{code} redirects.",[
["Which HTTP method creates a short link?",["POST","GET"],0,"POST creates, GET reads."],
["Which status code redirects?",["301 or 302","404"],0,"302 if you want to count every click."],
["Unknown code should return:",["404","200"],0,"Not found."]],"Build the two endpoints with an in-memory dict."],
["Make short codes","Base62 (a-z, A-Z, 0-9) packs lots of IDs into few characters. 7 characters give about 3.5 trillion codes.",[
["Why base62?",["URL-safe and compact","It's encrypted"],0,"Letters and digits are safe in URLs."],
["Two URLs getting the same code is a:",["Collision","Cache hit"],0,"Avoid it with unique IDs or check-and-retry."],
["Encoding an auto-increment ID avoids collisions because:",["Every ID is unique","Base62 is random"],0,"Unique in, unique out."]],"Write encode and decode for base62."],
["Store the data","Pick a database to fit the access pattern. Here: simple key lookups, mostly reads.",[
["The main query is:",["Find the long URL by code","Join five tables"],0,"A simple key-value lookup."],
["Which column needs an index or primary key?",["code","created_at"],0,"Every redirect looks it up."],
["The read-to-write ratio is likely:",["Many more reads than writes","Equal"],0,"Links are created once and clicked often."]],"Move storage from a dict to SQLite."],
["Add a cache","A cache keeps hot data in memory. Cache-aside: check the cache, and on a miss read the DB and fill the cache.",[
["In cache-aside, on a miss you:",["Read the DB, then store in cache","Return 404"],0,"Next time it's a hit."],
["A popular tool for this cache:",["Redis","CSV files"],0,"In-memory key-value store."],
["Why does caching help here?",["Reads dominate and repeat","Writes are slow"],0,"Popular links get served from memory."]],"Add an in-memory cache with hit/miss counters."],
["Rate limiting","Limit how often each client can call you, to stop abuse. Token bucket: tokens refill at a steady rate, each request spends one.",[
["Status code for too many requests:",["429","500"],0,"Too Many Requests."],
["Token bucket allows short bursts because:",["Saved tokens can be spent at once","It has no limit"],0,"The bucket size sets the burst size."],
["Which endpoint most needs a limit?",["POST /shorten","GET /health"],0,"Creation is where spam comes from."]],"Add a token-bucket limiter to POST /shorten."],
["Queues for slow work","Don't make users wait for slow side jobs. Put them on a queue and let a worker handle them.",[
["Good thing to queue here:",["Click analytics","The redirect itself"],0,"Users shouldn't wait on stats."],
["A queue separates:",["Producers from consumers","Code from tests"],0,"They can run at different speeds."],
["If the worker is down, jobs:",["Wait in the queue","Are lost forever"],0,"A durable queue keeps them."]],"Record clicks through a queue and a worker."],
["Scale out","Horizontal scaling adds more servers behind a load balancer. It works best when servers are stateless.",[
["Horizontal scaling means:",["More machines","A bigger machine"],0,"Vertical is a bigger machine."],
["Why keep app servers stateless?",["Any server can handle any request","It uses less memory"],0,"Shared state lives in the DB and cache."],
["What spreads traffic across servers?",["A load balancer","A compiler"],0,"Round-robin or least-connections."]],"Draw your design with a load balancer and 3 app servers."],
["Back-of-envelope math","Quick estimates guide choices. 100M new links a month is about 40 writes a second.",[
["Seconds in a day, roughly:",["86,400","10,000"],0,"Round to 100k for quick math."],
["If reads are 100x writes at 40 writes/s, reads are:",["About 4,000/s","About 400/s"],0,"40 times 100."],
["Why estimate in interviews?",["To justify design choices","To show off"],0,"Numbers tell you if a cache or sharding is needed."]],"Estimate storage for 5 years of links."],
["Write up trade-offs","Every design trades something: speed vs cost, simplicity vs scale. Say what you chose and why.",[
["A strong design doc includes:",["Options considered and why you picked one","Only the final diagram"],0,"Trade-offs show judgment."],
["Which is a real trade-off here?",["302 counts clicks but adds load vs 301 is cached by browsers","There are none"],0,"Each has a cost."],
["Saying \"it depends\" is fine if you:",["Say what it depends on","Stop there"],0,"Then pick, given the stated needs."]],"Write a one-page design summary."]
]},
{id:"llm",name:"LLM application engineering",prefix:"LLM",project:"a Q&A bot over your own Obsidian notes (RAG)",
why:"AI features are in most new products. Building one end to end is a standout portfolio piece.",
wins:["Demo your notes Q&A bot in a 2-minute screen recording","Add a resume bullet: \"Built a retrieval-augmented Q&A app over 100+ notes with embeddings, citations and an evaluation set\""],
units:[
["Your first API call","You send a list of messages and get a reply. You choose the model and set max_tokens to cap the answer length.",[
["What do you send to a chat model API?",["A list of messages","A SQL query"],0,"Each message has a role and content."],
["max_tokens controls:",["The longest reply allowed","How smart the model is"],0,"It's a length cap."],
["Where should the API key live?",["In an environment variable","In the code on GitHub"],0,"Never commit keys."]],"Make one API call and print the reply."],
["System prompts","The system prompt sets the role and rules for the whole chat: who the model is, what to do, what not to do.",[
["The system prompt is for:",["Standing instructions and role","The user's question"],0,"Questions go in user messages."],
["Good rule for a notes bot:",["Answer only from the provided notes","Make up anything you like"],0,"Grounding is the whole point."],
["Clear, specific instructions usually get:",["Better results","Worse results"],0,"Same as with people."]],"Write a system prompt for your notes bot."],
["Tokens and context","Models read tokens (word pieces). The context window is how many tokens fit at once. Cost grows with tokens.",[
["A token is roughly:",["A piece of a word","A whole page"],0,"About 4 English characters on average."],
["Why not paste all your notes into every prompt?",["Cost, speed and context limits","It's not allowed"],0,"Retrieval sends only what's relevant."],
["Input and output tokens are both billed.",["True","False"],0,"Check current pricing per model."]],"Count tokens for your largest note."],
["Embeddings","An embedding turns text into a list of numbers. Similar meanings land close together.",[
["An embedding is:",["A vector of numbers representing meaning","A compressed file"],0,"Close vectors, similar meaning."],
["\"car\" and \"automobile\" embeddings are:",["Close","Far apart"],0,"Same meaning, different words."],
["Common way to compare embeddings:",["Cosine similarity","Alphabetical order"],0,"1 means same direction."]],"Embed 5 notes and compare two."],
["Chunking","Split notes into chunks of a few hundred words so retrieval finds the right part, not a whole note.",[
["Why chunk documents?",["Find precise, relevant passages","Make files smaller on disk"],0,"Small focused chunks match questions better."],
["Natural split points for Obsidian notes:",["Headings","Every 10 characters"],0,"Headings keep ideas together."],
["Keeping a note title with each chunk helps:",["Citations and context","Nothing"],0,"You can show where an answer came from."]],"Chunk your notes by heading."],
["Retrieval","Embed the question, find the top-k most similar chunks, and pass them to the model.",[
["Top-k retrieval returns:",["The k most similar chunks","k random chunks"],0,"Ranked by similarity."],
["If k is too small you may:",["Miss the right chunk","Pay more"],0,"Too big adds noise and cost."],
["Questions must be embedded with:",["The same model as the chunks","Any model"],0,"Vectors from different models don't compare."]],"Retrieve the top 3 chunks for a question."],
["The RAG prompt","Put retrieved chunks in the prompt, ask for an answer with citations, and allow \"I don't know\".",[
["Why allow \"I don't know\"?",["Reduces made-up answers","Saves tokens"],0,"Better honest than wrong."],
["Citations let users:",["Check the source note","Skip reading"],0,"Trust comes from checking."],
["RAG stands for:",["Retrieval-augmented generation","Random answer generator"],0,"Retrieve, then generate."]],"Answer a question with cited notes."],
["Tool use","Give the model tools (functions) it can ask to call, like search_notes. Your code runs the tool and returns the result.",[
["Who actually runs the tool?",["Your code","The model"],0,"The model asks; you execute."],
["A tool needs:",["A name, description and input schema","Only a name"],0,"The description tells the model when to use it."],
["After running the tool you:",["Send the result back to the model","Stop"],0,"The model then writes the answer."]],"Add a search_notes tool."],
["Evals","An eval is a test set for AI: questions with expected answers, graded every time you change something.",[
["Why build evals?",["To measure if changes help or hurt","Because models are perfect"],0,"Without them you're guessing."],
["A good first eval set is:",["20 real questions with known answers","One question"],0,"Small but real."],
["You changed chunk size and scores dropped. You should:",["Revert or investigate","Ship it"],0,"That's what evals are for."]],"Write 10 eval questions and score your bot."],
["Ship it safely","Add guardrails: handle API errors, limit input size, show sources, and log questions that failed.",[
["The API times out. Your app should:",["Retry or show a friendly error","Crash"],0,"Errors happen. Plan for them."],
["Streaming responses improve:",["How fast it feels","Accuracy"],0,"Words appear as they're generated."],
["Logging failed questions helps:",["Grow your eval set","Nothing"],0,"Real failures are the best test cases."]],"Add error handling and a simple web UI."]
]},
{id:"ops",name:"Cloud and DevOps",prefix:"OPS",project:"a small app containerized and deployed with CI",
why:"\"Can deploy what they build\" moves you ahead of candidates who only code locally.",
wins:["Get a live public URL for one of your apps","Add a resume bullet: \"Containerized a Python web app with Docker and deployed it to the cloud with a GitHub Actions pipeline, logs and health checks\""],
units:[
["Your first Dockerfile","A Dockerfile is a recipe for an image: FROM a base, COPY your code, RUN installs, CMD starts the app.",[
["Which line picks the base image?",["FROM","CMD"],0,"For example: FROM python:3.13-slim."],
["CMD is:",["The command that starts the container","A build step"],0,"RUN happens at build time; CMD at start."],
["An image vs a container:",["Image is the recipe result; container is a running copy","They're the same"],0,"Many containers can run from one image."]],"Write a Dockerfile for your app."],
["Build and run","docker build -t name . makes the image. docker run -p 8000:8000 name runs it and maps the port.",[
["What does -p 8000:8000 do?",["Maps your machine's port to the container's","Sets priority"],0,"host:container."],
["The dot in docker build -t app . means:",["Use this folder as the build context","Current version"],0,"Docker sends this folder to the builder."],
["The app runs but localhost:8000 fails. Likely cause:",["App listens on 127.0.0.1 inside the container","Docker is broken"],0,"Listen on 0.0.0.0."]],"Build and run your container."],
["Config and secrets","Pass config with environment variables. Never bake secrets into images.",[
["Pass an env var to docker run:",["-e API_KEY=...","--key API_KEY"],0,"Or use --env-file."],
["Secrets inside an image are risky because:",["Anyone with the image can read them","Images are slow"],0,"Images get shared and pushed."],
["Read an env var in Python:",["os.environ[\"NAME\"]","env.NAME"],0,"Or os.getenv with a default."]],"Move config to environment variables."],
["Smaller, faster builds","Use slim base images, a .dockerignore, and copy requirements before code so installs are cached.",[
["Why copy requirements.txt before the code?",["Dependency layer stays cached when only code changes","Alphabetical order"],0,"Layers rebuild from the first change down."],
[".dockerignore keeps out:",[".git, venvs and caches","Your app code"],0,"Smaller context, faster builds."],
["A slim base image is:",["Smaller with fewer packages","Slower"],0,"Less to download and patch."]],"Cut your image size and compare."],
["Docker Compose","Compose runs several containers together (app + database) from one compose.yaml file.",[
["Start everything in compose.yaml:",["docker compose up","docker start all"],0,"Add -d to run in background."],
["Services in Compose reach each other by:",["Service name","Your Wi-Fi IP"],0,"For example: host db."],
["Compose is mainly for:",["Local multi-container setups","Writing Python"],0,"Great for dev environments."]],"Run your app plus Postgres with Compose."],
["GitHub Actions basics","A workflow has triggers (on:), jobs, and steps. Steps run commands or reuse actions.",[
["Where are steps defined?",["Inside jobs","At the top level"],0,"workflow > jobs > steps."],
["uses: actions/checkout does what?",["Gets your repo's code into the runner","Pays for CI"],0,"Almost every workflow starts with it."],
["Trigger on pushes to main:",["on: push: branches: [main]","when: main"],0,"YAML indentation matters."]],"Create a workflow that runs tests."],
["Build and push in CI","CI can build your image and push it to a registry like GitHub Container Registry after tests pass.",[
["Why push images only after tests pass?",["So broken builds never ship","It's faster"],0,"Gate deploys on green tests."],
["A container registry stores:",["Images","Source code"],0,"GHCR, Docker Hub, Artifact Registry."],
["Registry credentials in CI belong in:",["Repository secrets","The workflow file in plain text"],0,"Use ${{ secrets.NAME }}."]],"Push your image to a registry from CI."],
["Deploy to the cloud","Hosts like Cloud Run run your container and give you a URL. Your app must listen on the port in $PORT.",[
["Cloud Run tells your app which port via:",["The PORT environment variable","A config file"],0,"Default 8080."],
["\"Serverless containers\" means:",["The host manages servers and scaling for you","There are no servers anywhere"],0,"You just provide the image."],
["Scale-to-zero means:",["No cost when idle, slower first request","Always free"],0,"Cold starts are the trade-off."]],"Deploy and open your live URL."],
["Logs","Write logs to stdout. Cloud hosts collect them so you can search them. Structured (JSON) logs are easier to filter.",[
["Where should containers write logs?",["stdout/stderr","A file inside the container"],0,"The platform collects them."],
["Structured logs are:",["Key-value or JSON","Random text"],0,"Filter by fields like level or path."],
["Should logs contain passwords or tokens?",["No","Yes"],0,"Logs are widely readable."]],"Add JSON logging and find a request in the cloud logs."],
["Monitoring","A health endpoint plus uptime checks and alerts tell you something broke before users do.",[
["A /health endpoint should:",["Return 200 quickly when the app is OK","Run all tests"],0,"Cheap and fast."],
["An alert should fire when:",["Users are affected, like errors or downtime","Every log line"],0,"Too many alerts get ignored."],
["The three common signals:",["Logs, metrics, traces","CPU, RAM, disk only"],0,"The pillars of observability."]],"Add /health and an uptime check."]
]},
{id:"sec",name:"Security fundamentals",prefix:"SEC",project:"hardening a small Flask app against the OWASP Top 10",
why:"Security awareness is expected everywhere now. Knowing the basics prevents the mistakes interviewers probe for.",
wins:["Publish a before-and-after security write-up of your Flask app","Add a resume bullet: \"Found and fixed OWASP Top 10 issues (SQL injection, XSS, CSRF, broken access control) in a Flask app; added pip-audit to CI\""],
units:[
["The OWASP Top 10","OWASP publishes the ten most critical web app risks. It's the shared checklist for web security.",[
["The OWASP Top 10 is:",["A list of top web security risks","A list of top programming languages"],0,"Updated every few years."],
["Which tops the list in recent editions?",["Broken access control","Slow pages"],0,"Users doing things they shouldn't."],
["Security is mostly about:",["Not trusting input and checking permissions","Fancy encryption only"],0,"The basics prevent most issues."]],"Run the vulnerable Flask app and list what looks risky."],
["SQL injection","Building SQL with string formatting lets attackers change your query. Use parameterized queries.",[
["Which is safe?",["cur.execute(\"SELECT * FROM users WHERE name = ?\", (name,))","cur.execute(f\"SELECT * FROM users WHERE name = '{name}'\")"],0,"Parameters are never run as SQL."],
["Input ' OR '1'='1 in a bad query can:",["Return every row","Do nothing"],0,"The condition is always true."],
["Escaping strings by hand is as good as parameters.",["False","True"],0,"Easy to get wrong. Use parameters."]],"Fix the login query with parameters."],
["Cross-site scripting (XSS)","XSS is when user input runs as script in another user's browser. Escape output. Jinja autoescapes templates by default.",[
["XSS happens when:",["User input is shown as raw HTML","A page loads slowly"],0,"Script tags run."],
["In Jinja, what turns off escaping?",["|safe","|lower"],0,"Use it only on content you trust."],
["Best default defence:",["Escape all output","Block the letter <"],0,"Context-aware escaping."]],"Find the |safe and remove it."],
["Store passwords safely","Never store plain passwords. Use a slow, salted hash like bcrypt, scrypt or argon2.",[
["Store passwords as:",["Salted slow hashes","Plain text","Base64"],0,"Base64 is not encryption."],
["Why slow hashing?",["Makes guessing billions of passwords impractical","Saves space"],0,"Attackers try passwords at huge speed."],
["Werkzeug helpers for this:",["generate_password_hash / check_password_hash","md5()"],0,"MD5 is far too fast."]],"Hash stored passwords."],
["Access control","Check on the server that the user may access this exact thing. Hiding a button is not security.",[
["/invoices/42 shows anyone's invoice. The fix:",["Check the invoice belongs to the logged-in user","Hide the link"],0,"IDs are guessable."],
["Where must permission checks run?",["Server","Browser only"],0,"Anyone can change browser code."],
["Return what for someone else's record?",["403 or 404","200 with data"],0,"404 also hides that it exists."]],"Add an ownership check."],
["CSRF","Cross-site request forgery tricks a logged-in browser into sending a request. Forms need a secret token.",[
["CSRF abuses:",["The browser sending cookies automatically","Weak passwords"],0,"The victim's session does the work."],
["A common defence:",["CSRF tokens in forms","Longer URLs"],0,"Flask-WTF adds them."],
["SameSite cookies help by:",["Not sending cookies on cross-site requests","Encrypting cookies"],0,"Lax is the browser default."]],"Add CSRF protection to forms."],
["Secrets out of code","Keys belong in environment variables or a secrets manager, never in git. A leaked key must be rotated.",[
["You pushed an API key to GitHub. First step?",["Revoke and rotate the key","Delete the commit and relax"],0,"It's already been copied by bots."],
["SECRET_KEY in Flask should come from:",["An environment variable","The source code"],0,"Different per environment."],
["Add .env to:",[".gitignore","README"],0,"Keep it out of commits."]],"Move SECRET_KEY to an env var."],
["Headers and HTTPS","Security headers like Content-Security-Policy and HSTS tell browsers to be stricter. Always serve over HTTPS.",[
["CSP mainly helps against:",["XSS","Slow queries"],0,"It limits where scripts can load from."],
["HSTS tells browsers:",["Always use HTTPS for this site","Cache everything"],0,"Stops downgrade attacks."],
["Session cookies should be:",["Secure and HttpOnly","Readable by JavaScript"],0,"HttpOnly blocks script access."]],"Add security headers."],
["Dependencies","Your libraries can have known vulnerabilities. pip-audit checks them against public databases.",[
["pip-audit checks:",["Installed packages for known vulnerabilities","Code style"],0,"Uses advisory databases."],
["Run dependency checks:",["In CI on every push","Once a year"],0,"New advisories appear all the time."],
["Pinning versions helps:",["Repeatable builds","Nothing"],0,"Update deliberately."]],"Run pip-audit and upgrade one package."],
["Logins and logging","Rate-limit login attempts, log security events, and never log secrets.",[
["Rate-limiting logins stops:",["Password guessing at scale","Typos"],0,"Brute force."],
["Good security event to log:",["Failed logins with time and IP","The password typed"],0,"Never log passwords."],
["\"Invalid username or password\" is better than \"user not found\" because:",["It doesn't reveal which accounts exist","It's shorter"],0,"Prevents account enumeration."]],"Add login rate limiting."]
]},
{id:"int",name:"Interview prep and portfolio",prefix:"INT",project:"a DSA pattern tracker plus a polished portfolio",
why:"This is the bridge from learning to offers: patterns for coding rounds, plus proof of work.",
wins:["Polish one portfolio project: README, screenshots, live link","Rewrite your resume with 3 action + impact bullets from these projects"],
units:[
["Patterns over problems","Most interview problems reuse about 15 patterns. Two pointers: one at each end, moving inward.",[
["Two pointers works well on:",["Sorted arrays","Random graphs"],0,"Like finding a pair that sums to a target."],
["Why learn patterns instead of memorising problems?",["Patterns transfer to new problems","Interviewers repeat problems"],0,"You recognise the shape."],
["Checking if a string is a palindrome uses:",["Two pointers","Binary search"],0,"Compare ends, move inward."]],"Start your pattern tracker with two-pointer problems."],
["Hash maps","A dict gives O(1) average lookup. Two Sum: store each number's index, check if target minus number was seen.",[
["Average lookup time in a hash map:",["O(1)","O(n)"],0,"That's why they show up everywhere."],
["Two Sum with a dict runs in:",["O(n)","O(n²)"],0,"One pass."],
["Counting items fast in Python:",["collections.Counter","list.sort"],0,"It's a dict of counts."]],"Solve Two Sum and log it."],
["Sliding window","For contiguous subarrays or substrings, grow the right side and shrink the left to keep a valid window.",[
["Sliding window fits:",["Longest substring without repeats","Shortest path in a graph"],0,"Contiguous ranges."],
["Typical time complexity:",["O(n)","O(n³)"],0,"Each element enters and leaves once."],
["When the window becomes invalid you:",["Move the left edge","Restart from scratch"],0,"Shrink until valid again."]],"Solve one sliding window problem."],
["Binary search","Halve the search space each step on sorted data. Watch the loop condition and the mid calculation.",[
["Binary search needs:",["Sorted or monotonic data","A linked list"],0,"Order lets you discard half."],
["Time complexity:",["O(log n)","O(n)"],0,"Halving each step."],
["Common bug:",["Off-by-one in lo/hi updates","Too many comments"],0,"Test arrays of size 0, 1 and 2."]],"Solve one binary search problem."],
["BFS and DFS","BFS explores level by level with a queue, which finds shortest paths in unweighted graphs. DFS goes deep with a stack or recursion.",[
["Shortest path in an unweighted grid:",["BFS","DFS"],0,"Levels equal distance."],
["BFS uses a:",["Queue","Stack"],0,"collections.deque."],
["Avoid infinite loops in graphs by:",["Tracking visited nodes","Using bigger graphs"],0,"Cycles otherwise loop forever."]],"Solve Number of Islands."],
["Talk about Big-O","Say the time and space cost of your solution and why. Interviewers want reasoning, not just code.",[
["Nested loops over n items is usually:",["O(n²)","O(n)"],0,"n times n."],
["Space complexity measures:",["Extra memory used","File size"],0,"A dict of n items is O(n) space."],
["Sorting first adds:",["O(n log n)","O(1)"],0,"Worth it if it unlocks a faster method."]],"Write Big-O for your last 3 solutions."],
["Think out loud","A simple frame: clarify, examples, brute force, improve, code, test. Talking through it is half the score.",[
["First thing to do with a new problem:",["Ask clarifying questions","Start typing"],0,"Inputs, sizes, edge cases."],
["Saying a brute-force idea first is:",["Good: then improve it","Bad: looks weak"],0,"It shows a path."],
["After coding, you should:",["Walk through a test case","Say done"],0,"Catch bugs before they do."]],"Do one timed problem while talking out loud. Record it."],
["Resume bullets","Strong bullets: action verb + what you built + result or number. \"Built X using Y, which did Z.\"",[
["Which bullet is stronger?",["Worked on a website","Built a Flask app with tests and CI; deployed on Cloud Run with 99% uptime"],1,"Specific, tools, result."],
["Start bullets with:",["Action verbs","\"Responsible for\""],0,"Built, designed, fixed, shipped."],
["Use numbers when you can, like:",["Coverage %, users, speedups","Your GPA everywhere"],0,"Numbers are memorable."]],"Write 3 bullets from your projects in this app."],
["Portfolio README","Your README sells the project in 30 seconds: what, why, screenshot, how to run, what you learned.",[
["The top of a README should show:",["What it does and a screenshot or demo","The license"],0,"Recruiters skim."],
["Pin your best repos on:",["Your GitHub profile","Nowhere"],0,"Up to 6 pinned repos."],
["A short \"what I learned\" section shows:",["Growth and reflection","Weakness"],0,"Interviewers love talking about it."]],"Polish one README."],
["Behavioral stories","Use STAR: Situation, Task, Action, Result. Have 5 stories ready: a bug, a conflict, a failure, a win, learning fast.",[
["STAR stands for:",["Situation, Task, Action, Result","Start, Try, Again, Repeat"],0,"Keep each part short."],
["Spend most of the answer on:",["Your actions","The situation"],0,"What you did, specifically."],
["Can you use school or personal projects?",["Yes","No"],0,"Especially early in your career."]],"Write 2 STAR stories."]
]},
{id:"com",name:"Communication and product sense",prefix:"COM",project:"the documents behind one portfolio project",
why:"Clear writing and caring about users are what turn a good junior into the one who gets hired.",
wins:["Add your problem statement and design doc to a portfolio repo","Record a 2-minute demo video of a project"],
units:[
["Problem statement","Before building, say who has the problem, what it is, and why it matters now. Two or three sentences.",[
["A problem statement focuses on:",["The user's pain","The tech stack"],0,"Solutions come later."],
["Which is a problem statement?",["New grads lose track of which skills they've practised","We'll use React"],0,"It names a user and a pain."],
["Why write it first?",["Keeps the project focused","Makes it longer"],0,"Every feature should serve it."]],"Write a problem statement for your project."],
["User stories","\"As a [user], I want [action] so that [benefit].\" Stories keep features tied to people.",[
["The \"so that\" part explains:",["The benefit","The code"],0,"Why it matters."],
["Good user story:",["As a job seeker, I want daily reminders so that I keep my streak","Add a cron job"],0,"User, action, benefit."],
["Acceptance criteria say:",["How you'll know the story is done","Who wrote it"],0,"Testable conditions."]],"Write 5 user stories."],
["The PRD","A product requirements doc lists goals, non-goals, users, requirements and success metrics.",[
["Non-goals are:",["Things you deliberately won't do","Failed goals"],0,"They stop scope creep."],
["A success metric is:",["A number that shows it worked","A feeling"],0,"Like weekly active users."],
["Who reads a PRD?",["Engineers, designers and stakeholders","Only managers"],0,"It aligns everyone."]],"Draft a one-page PRD."],
["Design docs","A design doc explains how you'll build it: context, options, the choice and its risks.",[
["Why list options you didn't pick?",["Shows trade-offs were considered","Fills space"],0,"Reviewers trust the decision more."],
["A design doc is written:",["Before the big build","After shipping"],0,"Cheap to change on paper."],
["Risks section covers:",["What could go wrong and the plan","Your salary"],0,"Plus how you'd notice."]],"Write a short design doc."],
["Bottom line up front","Put the conclusion or ask first, then the details. Busy readers stop early.",[
["BLUF means:",["Bottom line up front","Big long update format"],0,"Lead with the point."],
["Best first line of an update:",["Login fix shipped; one bug left, fixed by Friday","So, on Monday I started looking at..."],0,"Result first."],
["Short sentences are:",["Easier to read","Unprofessional"],0,"Clarity wins."]],"Rewrite a long message BLUF style."],
["Prioritise","Compare impact and effort. Do high-impact, low-effort first. Say no to the rest for now.",[
["Quick wins are:",["High impact, low effort","Low impact, high effort"],0,"Do these first."],
["Saying \"not now\" to a feature is:",["Normal and healthy","Rude"],0,"Focus ships products."],
["A simple tool for this:",["Impact vs effort grid","Alphabetical list"],0,"2 by 2."]],"Prioritise your backlog on a 2x2."],
["Metrics","Pick a few numbers that show users are getting value, not vanity numbers.",[
["Vanity metric example:",["Total sign-ups ever","Weekly returning users"],0,"It only goes up and says little."],
["Retention measures:",["Users who come back","Page load time"],0,"Strong sign of value."],
["Good metric count to start:",["2 or 3","20"],0,"Few, clear, tracked."]],"Choose 3 metrics for your project."],
["Demo script","A good demo tells a story: the problem, the user, the happy path, one wow moment, what's next.",[
["Open a demo with:",["The problem","The folder structure"],0,"Why should they care?"],
["Demo length to aim for:",["About 2 minutes","20 minutes"],0,"Short and rehearsed."],
["Before a live demo:",["Rehearse and have a backup recording","Wing it"],0,"Demos break."]],"Write and rehearse a 2-minute demo script."],
["Status updates","Good updates say: done, next, blocked. Short, regular and honest.",[
["Three parts of an update:",["Done, next, blockers","Mood, weather, lunch"],0,"Easy to scan."],
["When you're blocked you should:",["Say so early with what you need","Wait silently"],0,"Asking early is a strength."],
["Honest updates about slips build:",["Trust","Trouble"],0,"Surprises hurt more than slips."]],"Write this week's update for your project."],
["Retro","A retro looks back: what went well, what didn't, what to change. Blameless and specific.",[
["A retro's goal is:",["Improve next time","Find who to blame"],0,"Blameless."],
["Good action item:",["Write tests before each feature next sprint","Be better"],0,"Specific and checkable."],
["Celebrating wins in a retro is:",["Important","A waste of time"],0,"It's how you see progress."]],"Write a retro of your learning so far."]
]}
];
