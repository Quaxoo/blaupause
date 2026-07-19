/* ═══════════════════════════════════════════════════════════════════
   EXAM CHEATSHEET DATA — the six exam-guaranteed EIST themes.
   AUTHORED + ADVERSARIALLY VERIFIED (author->reviewer per theme).
   Do not hand-edit lightly; regenerate via the content workflow.
   Schema per theme:
     { id, title, tagline, examTips: [string],
       sections: [{ h, blocks: [
         { kind: "text",    md }
         { kind: "code",    lang, caption?, code }
         { kind: "table",   cols: [], rows: [[]] }
         { kind: "callout", tone: "tip|warn|exam|info", md }
       ]}] }
   ═══════════════════════════════════════════════════════════════════ */
export const CHEATSHEET = [
  {
    "id": "junit",
    "title": "JUnit 5 — Unit Testing",
    "tagline": "Annotations, assertions, lifecycle, parameterized, exception & timeout testing, assumptions, TDD/AAA, run via Gradle.",
    "examTips": [
      "`@BeforeAll`/`@AfterAll` MUST be `static` (run ONCE, e.g. open a DB connection) — UNLESS the class is annotated `@TestInstance(Lifecycle.PER_CLASS)`, which allows non-static lifecycle methods. `@BeforeEach`/`@AfterEach` are instance methods and run before/after EVERY test. Forgetting `static` is the #1 trap.",
      "JUnit 5 = **Jupiter**: import from `org.junit.jupiter.api.*` and assertions are STATIC methods on `org.junit.jupiter.api.Assertions`. JUnit 4 used `org.junit.*`, `@Before/@After`, `@RunWith`, and `assertEquals(actual, expected, msg)` with the message LAST — do NOT mix them.",
      "`assertEquals(expected, actual)` — order matters for the failure message. For objects it uses `.equals()`; for floating point pass a **delta**: `assertEquals(0.3, x, 1e-9)`. Without a delta, `assertEquals(0.1+0.2, 0.3)` FAILS (exact `double` compare).",
      "`assertThrows(Ex.class, () -> code)` RETURNS the caught exception — capture it to assert on `getMessage()`. It PASSES for `Ex` or any **subclass**; use `assertThrowsExactly` to require the exact type. It FAILS if nothing (or a wrong type) is thrown.",
      "`assertSame` = reference identity (`==`); `assertEquals` = value equality (`.equals`). Examiners love swapping these.",
      "`assertAll` groups assertions so ALL run and every failure is reported together — a plain sequence stops at the FIRST failed assert.",
      "`assertTimeout(dur, exec)` runs the code in the SAME thread and only reports slowness AFTER it finishes; `assertTimeoutPreemptively(dur, exec)` runs it in a SEPARATE thread and ABORTS as soon as the deadline passes. Prefer preemptive for possibly-hanging code.",
      "**Assume vs assert:** `assumeTrue(cond)` (from `Assumptions`) ABORTS the test as *skipped* when false — it does NOT fail it. Use assumptions for environment preconditions, assertions for the actual verification.",
      "A new test instance is created PER test method by default (`Lifecycle.PER_METHOD`), so fields reset each test — don't rely on state leaking between tests."
    ],
    "sections": [
      {
        "h": "Big Picture: TDD, AAA, Test Model",
        "blocks": [
          {
            "kind": "text",
            "md": "JUnit (Beck & Gamma) is Java's standard **test framework**, designed **test first**. The **TDD cycle** is: write a failing **test** -> write **code** to pass it -> **refactor** (keep tests green). A unit test isolates the smallest unit (a class/method) — the **SUT** (system under test)."
          },
          {
            "kind": "text",
            "md": "The **test model** = **test cases** + **input data** + an **Oracle** (predicts the expected output) + the **test system** (JUnit runs it and compares). Each test method should follow **AAA**: **Arrange** (set up objects/inputs), **Act** (call the method under test), **Assert** (check the result against the Oracle)."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "AAA structure of a single test",
            "code": "@Test\nvoid deposit_increasesBalance() {\n    // Arrange\n    BankAccount acc = new BankAccount(100);\n    // Act\n    acc.deposit(50);\n    // Assert\n    assertEquals(150, acc.getBalance());\n}"
          },
          {
            "kind": "callout",
            "tone": "info",
            "md": "**Testing levels** (progression): **unit** -> **integration** -> **system** -> **acceptance**. Integration strategies: **top-down** needs **Stubs** (fake lower modules), **bottom-up** needs **Drivers** (fake callers), **sandwich** mixes both. JUnit is primarily the tool for **unit** (and integration) testing."
          },
          {
            "kind": "callout",
            "tone": "tip",
            "md": "**Test doubles** (replace real collaborators): a **Dummy** is passed but unused; a **Stub** returns canned answers; a **Fake** is a lightweight working impl (e.g. in-memory DB); a **Spy** records how it was called; a **Mock** has pre-programmed expectations and is **verified**. Plain JUnit gives you asserts — mocking frameworks (EasyMock/Mockito) supply mocks."
          }
        ]
      },
      {
        "h": "Annotations Reference",
        "blocks": [
          {
            "kind": "table",
            "cols": [
              "Annotation",
              "Meaning / when it runs",
              "Notes"
            ],
            "rows": [
              [
                "`@Test`",
                "Marks a test method",
                "`void`, no args (unless parameterized)"
              ],
              [
                "`@BeforeEach`",
                "Runs before EVERY `@Test`",
                "Fresh setup per test (Arrange)"
              ],
              [
                "`@AfterEach`",
                "Runs after EVERY `@Test`",
                "Teardown/cleanup"
              ],
              [
                "`@BeforeAll`",
                "Runs ONCE before all tests",
                "**`static`** (unless `@TestInstance(PER_CLASS)`)"
              ],
              [
                "`@AfterAll`",
                "Runs ONCE after all tests",
                "**`static`** (unless `@TestInstance(PER_CLASS)`)"
              ],
              [
                "`@Timeout(1)`",
                "Fails test if it runs longer than N seconds",
                "`@Timeout(value = 500, unit = MILLISECONDS)`"
              ],
              [
                "`@Disabled(\"why\")`",
                "Skips the test (or whole class)",
                "Reported as skipped, not failed"
              ],
              [
                "`@DisplayName(\"...\")`",
                "Human-readable name in reports",
                "Spaces/emoji allowed"
              ],
              [
                "`@Nested`",
                "Groups related tests in an inner class",
                "Inner class must be **non-static**"
              ],
              [
                "`@RepeatedTest(n)`",
                "Runs the same test `n` times",
                "Inject `RepetitionInfo` for the index"
              ],
              [
                "`@TestInstance(Lifecycle.PER_CLASS)`",
                "One instance for the whole class",
                "Lets `@BeforeAll`/`@AfterAll` be non-static"
              ],
              [
                "`@TestMethodOrder(...)`",
                "Fix method order (e.g. `@Order`)",
                "Default order is deterministic but unspecified"
              ],
              [
                "`@ParameterizedTest`",
                "Runs the test once per argument set",
                "Replaces `@Test`; needs a source"
              ],
              [
                "`@ValueSource` / `@CsvSource` / `@MethodSource`",
                "Supplies args to a parameterized test",
                "See parameterized section"
              ]
            ]
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Standard imports (JUnit 5 = Jupiter)",
            "code": "import org.junit.jupiter.api.*;                    // @Test, lifecycle, @Nested...\nimport static org.junit.jupiter.api.Assertions.*;   // static asserts\nimport static org.junit.jupiter.api.Assumptions.*;  // assumeTrue, assumeFalse\nimport org.junit.jupiter.params.ParameterizedTest;\nimport org.junit.jupiter.params.provider.*;         // @ValueSource, @CsvSource...\nimport static java.util.concurrent.TimeUnit.MILLISECONDS;"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "**Trap:** `@BeforeAll`/`@AfterAll` without `static` -> the test class fails to initialise. They are static because they run once, before any instance exists. The ONLY exception is `@TestInstance(Lifecycle.PER_CLASS)`, where a single shared instance exists so they may be non-static."
          }
        ]
      },
      {
        "h": "Lifecycle Order",
        "blocks": [
          {
            "kind": "text",
            "md": "For a class with two `@Test` methods, the exact execution order is:"
          },
          {
            "kind": "code",
            "lang": "text",
            "caption": "Execution trace",
            "code": "@BeforeAll        (once, static)\n  @BeforeEach     (before test 1)\n  @Test test1\n  @AfterEach      (after test 1)\n  @BeforeEach     (before test 2)\n  @Test test2\n  @AfterEach      (after test 2)\n@AfterAll         (once, static)"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Lifecycle demo",
            "code": "class LifecycleTest {\n    @BeforeAll  static void initAll()  { System.out.println(\"open DB\"); }\n    @BeforeEach void init()            { System.out.println(\"arrange\"); }\n    @Test       void t1()              { System.out.println(\"test 1\"); }\n    @Test       void t2()              { System.out.println(\"test 2\"); }\n    @AfterEach  void tearDown()        { System.out.println(\"cleanup\"); }\n    @AfterAll   static void tearAll()  { System.out.println(\"close DB\"); }\n}"
          },
          {
            "kind": "callout",
            "tone": "warn",
            "md": "Tests must be **independent** and order-independent — JUnit does not guarantee method execution order (unless you add `@TestMethodOrder`). A new test instance is created per method by default, so instance fields set in `@BeforeEach` are the reliable way to share Arrange state."
          }
        ]
      },
      {
        "h": "Assertion Catalogue",
        "blocks": [
          {
            "kind": "table",
            "cols": [
              "Assertion",
              "Passes when",
              "Example"
            ],
            "rows": [
              [
                "`assertEquals(exp, act)`",
                "`exp.equals(act)` / primitives equal",
                "`assertEquals(150, acc.getBalance())`"
              ],
              [
                "`assertEquals(exp, act, delta)`",
                "floats within `delta`",
                "`assertEquals(0.3, x, 1e-9)`"
              ],
              [
                "`assertTrue(cond)`",
                "`cond` is `true`",
                "`assertTrue(acc.getBalance() > 0)`"
              ],
              [
                "`assertFalse(cond)`",
                "`cond` is `false`",
                "`assertFalse(list.isEmpty())`"
              ],
              [
                "`assertNull(obj)`",
                "`obj == null`",
                "`assertNull(map.get(\"x\"))`"
              ],
              [
                "`assertNotNull(obj)`",
                "`obj != null`",
                "`assertNotNull(repo.find(1))`"
              ],
              [
                "`assertSame(exp, act)`",
                "same reference (`==`)",
                "`assertSame(a, b)`"
              ],
              [
                "`assertNotSame(exp, act)`",
                "different references",
                "`assertNotSame(a, copy)`"
              ],
              [
                "`assertArrayEquals(exp, act)`",
                "arrays element-wise equal",
                "`assertArrayEquals(new int[]{1,2}, r)`"
              ],
              [
                "`assertIterableEquals(exp, act)`",
                "iterables element-wise equal",
                "`assertIterableEquals(List.of(1,2), r)`"
              ],
              [
                "`assertLinesMatch(exp, act)`",
                "lines match (literal or regex)",
                "`assertLinesMatch(List.of(\"a\", \"\\\\d+\"), out)`"
              ],
              [
                "`assertInstanceOf(T.class, obj)`",
                "`obj` is a `T` (returns narrowed)",
                "`assertInstanceOf(String.class, o)`"
              ],
              [
                "`assertThrows(T.class, exec)`",
                "`exec` throws `T` or subclass (returns it)",
                "see exception section"
              ],
              [
                "`assertThrowsExactly(T.class, exec)`",
                "`exec` throws EXACTLY `T`",
                "rejects subclasses"
              ],
              [
                "`assertDoesNotThrow(exec)`",
                "`exec` throws nothing",
                "`assertDoesNotThrow(() -> parse(\"1\"))`"
              ],
              [
                "`assertAll(exec...)`",
                "ALL grouped asserts pass",
                "see below"
              ],
              [
                "`assertTimeout(dur, exec)`",
                "`exec` finishes within `dur` (same thread)",
                "see below"
              ],
              [
                "`assertTimeoutPreemptively(dur, exec)`",
                "`exec` finishes within `dur` (aborts early)",
                "for possibly-hanging code"
              ],
              [
                "`fail(\"msg\")`",
                "always fails",
                "unreached branch / not-yet-impl"
              ]
            ]
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Message + lazy lambda message supplier",
            "code": "// eager String message (built even if it passes):\nassertEquals(150, acc.getBalance(), \"balance after deposit\");\n\n// lazy Supplier<String> — only built on FAILURE (cheaper):\nassertTrue(acc.getBalance() > 0,\n           () -> \"expected positive but was \" + acc.getBalance());"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "assertAll — every assertion runs, all failures reported",
            "code": "@Test\nvoid account_hasCorrectState() {\n    BankAccount acc = new BankAccount(100);\n    assertAll(\"account\",\n        () -> assertEquals(100, acc.getBalance()),\n        () -> assertTrue(acc.isActive()),\n        () -> assertNotNull(acc.getOwner())\n    );\n}"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "assertTimeout vs assertTimeoutPreemptively",
            "code": "// same thread: waits for slowLookup() to finish, THEN checks the duration\nString r = assertTimeout(Duration.ofMillis(100), () -> slowLookup());\nassertEquals(\"ok\", r);\n\n// separate thread: interrupts and fails the moment 100ms elapses\nassertTimeoutPreemptively(Duration.ofMillis(100), () -> maybeHangs());"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "**Trap:** `assertEquals(expected, actual)` — **expected first**. Swapping them still passes/fails correctly but the failure message reads backwards. For `double`/`float` you almost always need the **delta** overload; `assertEquals(0.1 + 0.2, 0.3)` FAILS without one. Note JUnit 5 puts the optional message **last**; JUnit 4 put it first."
          }
        ]
      },
      {
        "h": "Exception Testing with assertThrows",
        "blocks": [
          {
            "kind": "code",
            "lang": "java",
            "caption": "Assert a type is thrown AND inspect its message",
            "code": "@Test\nvoid withdraw_moreThanBalance_throws() {\n    BankAccount acc = new BankAccount(100);\n\n    // assertThrows RETURNS the caught exception (passes for T or a subclass)\n    IllegalArgumentException ex = assertThrows(\n        IllegalArgumentException.class,\n        () -> acc.withdraw(200));          // the Executable (lambda)\n\n    assertEquals(\"insufficient funds\", ex.getMessage());\n}"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "**Trap:** `assertThrows` FAILS if the executable throws **nothing**, or throws an **unrelated** type — but it PASSES for `T` or any **subclass** of `T`. Use `assertThrowsExactly(T.class, exec)` when the exact runtime type matters. Put ONLY the throwing call inside the lambda — keep Arrange code before it, so a setup exception isn't mistaken for the expected one. Use `assertDoesNotThrow` for the opposite direction."
          }
        ]
      },
      {
        "h": "Parameterized Tests",
        "blocks": [
          {
            "kind": "code",
            "lang": "java",
            "caption": "@ValueSource — one arg per run",
            "code": "@ParameterizedTest\n@ValueSource(ints = {2, 4, 100, -6})\nvoid isEven(int n) {\n    assertTrue(n % 2 == 0);\n}"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "@CsvSource — multiple args, comma-separated rows",
            "code": "@ParameterizedTest\n@CsvSource({\n    \"100, 50, 150\",\n    \"0,   0,   0\",\n    \"200, 25, 225\"\n})\nvoid deposit(int start, int amount, int expected) {\n    BankAccount acc = new BankAccount(start);\n    acc.deposit(amount);\n    assertEquals(expected, acc.getBalance());\n}"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "@MethodSource — a static method streams Arguments",
            "code": "@ParameterizedTest\n@MethodSource(\"depositCases\")\nvoid deposit(int start, int amount, int expected) {\n    BankAccount acc = new BankAccount(start);\n    acc.deposit(amount);\n    assertEquals(expected, acc.getBalance());\n}\n\nstatic Stream<Arguments> depositCases() {\n    return Stream.of(\n        Arguments.of(100, 50, 150),\n        Arguments.of(0,   0,   0)\n    );\n}"
          },
          {
            "kind": "table",
            "cols": [
              "Source",
              "Supplies",
              "Note"
            ],
            "rows": [
              [
                "`@ValueSource`",
                "A single arg per run",
                "`ints`/`longs`/`doubles`/`strings`/`booleans`/`chars`/`classes`"
              ],
              [
                "`@CsvSource`",
                "Multiple args per row (inline)",
                "Custom `delimiter`; `nullValues` for nulls"
              ],
              [
                "`@CsvFileSource`",
                "Rows read from a `.csv` resource",
                "`resources = \"/data.csv\"`, `numLinesToSkip`"
              ],
              [
                "`@MethodSource`",
                "A factory `Stream`/`Collection`/`Iterable`",
                "**static**; `Arguments` for multiple params"
              ],
              [
                "`@EnumSource(E.class)`",
                "Enum constants (opt. `names`/`mode`)",
                "Iterate over an enum's values"
              ],
              [
                "`@NullSource`",
                "A single `null` argument",
                "Reference params only"
              ],
              [
                "`@EmptySource`",
                "An empty `String`/collection/array",
                "Combine as `@NullAndEmptySource`"
              ]
            ]
          },
          {
            "kind": "callout",
            "tone": "tip",
            "md": "Use `@ParameterizedTest` (NOT `@Test`) — pairing it with `@Test` runs the method twice/wrongly. A `@MethodSource` factory must be **static** (unless `@TestInstance(PER_CLASS)`) and return `Stream`/`Collection`/`Iterable` (of `Arguments` when the test has multiple params)."
          }
        ]
      },
      {
        "h": "Assumptions (Precondition Guards)",
        "blocks": [
          {
            "kind": "text",
            "md": "**Assumptions** let a test bail out gracefully when its preconditions aren't met. Unlike a failed assertion, a failed assumption **aborts** the test — it is reported as *skipped*, not *failed*. Import statically from `org.junit.jupiter.api.Assumptions`."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "assumeTrue / assumingThat",
            "code": "@Test\nvoid runsOnlyOnCi() {\n    // aborts (skips) the whole test if the condition is false\n    assumeTrue(\"CI\".equals(System.getenv(\"ENV\")));\n    assertEquals(\"ok\", deploy());\n}\n\n@Test\nvoid conditionalBlock() {\n    // runs the lambda's asserts ONLY if the assumption holds;\n    // the rest of the test always runs\n    assumingThat(isWindows(),\n        () -> assertTrue(path.contains(\"\\\\\")));\n    assertNotNull(path);\n}"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "**Assert vs assume:** `assertTrue(false)` -> test **FAILS** (red). `assumeTrue(false)` -> test is **ABORTED/skipped** (neither pass nor fail). Use assumptions for \"this test doesn't apply here\", assertions for the actual verification."
          }
        ]
      },
      {
        "h": "Worked Exam Task: BankAccount (full solution)",
        "blocks": [
          {
            "kind": "text",
            "md": "**Task:** Given the `BankAccount` class below, write a JUnit 5 test class that: shares a fresh account via `@BeforeEach`; tests deposit and withdraw with `@DisplayName`; verifies that withdrawing more than the balance throws `IllegalArgumentException` with message `\"insufficient funds\"`; uses `assertAll` and a `@ParameterizedTest`."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "SUT — the class under test",
            "code": "public class BankAccount {\n    private int balance;\n    public BankAccount(int initial) { this.balance = initial; }\n    public int getBalance() { return balance; }\n\n    public void deposit(int amount) {\n        if (amount < 0) throw new IllegalArgumentException(\"negative deposit\");\n        balance += amount;\n    }\n    public void withdraw(int amount) {\n        if (amount > balance) throw new IllegalArgumentException(\"insufficient funds\");\n        balance -= amount;\n    }\n}"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Complete solution test class",
            "code": "import org.junit.jupiter.api.*;\nimport org.junit.jupiter.params.ParameterizedTest;\nimport org.junit.jupiter.params.provider.CsvSource;\nimport static org.junit.jupiter.api.Assertions.*;\n\nclass BankAccountTest {\n\n    private BankAccount acc;\n\n    @BeforeAll\n    static void initAll() { System.out.println(\"start suite\"); }\n\n    @BeforeEach\n    void setUp() { acc = new BankAccount(100); }   // Arrange (fresh per test)\n\n    @Test\n    @DisplayName(\"deposit increases the balance\")\n    void deposit_increasesBalance() {\n        acc.deposit(50);                            // Act\n        assertEquals(150, acc.getBalance());        // Assert\n    }\n\n    @Test\n    @DisplayName(\"withdraw decreases the balance\")\n    void withdraw_decreasesBalance() {\n        acc.withdraw(40);\n        assertEquals(60, acc.getBalance());\n    }\n\n    @Test\n    @DisplayName(\"overdraw throws with the right message\")\n    void withdraw_tooMuch_throws() {\n        IllegalArgumentException ex = assertThrows(\n            IllegalArgumentException.class,\n            () -> acc.withdraw(200));\n        assertEquals(\"insufficient funds\", ex.getMessage());\n    }\n\n    @Test\n    void state_afterOperations() {\n        acc.deposit(50);\n        acc.withdraw(30);\n        assertAll(\n            () -> assertEquals(120, acc.getBalance()),\n            () -> assertTrue(acc.getBalance() > 0),\n            () -> assertNotSame(new BankAccount(120), acc)\n        );\n    }\n\n    @ParameterizedTest\n    @CsvSource({ \"100,50,150\", \"100,0,100\", \"100,900,1000\" })\n    void deposit_variousAmounts(int start, int amount, int expected) {\n        BankAccount a = new BankAccount(start);\n        a.deposit(amount);\n        assertEquals(expected, a.getBalance());\n    }\n\n    @AfterAll\n    static void tearAll() { System.out.println(\"end suite\"); }\n}"
          }
        ]
      },
      {
        "h": "Running Tests via Gradle",
        "blocks": [
          {
            "kind": "table",
            "cols": [
              "Command",
              "Effect"
            ],
            "rows": [
              [
                "`./gradlew test`",
                "Compile and run all tests"
              ],
              [
                "`./gradlew test --tests BankAccountTest`",
                "Run one test class"
              ],
              [
                "`./gradlew test --tests \"*deposit*\"`",
                "Run tests matching a pattern"
              ],
              [
                "`./gradlew build`",
                "Compile + test + assemble"
              ],
              [
                "`./gradlew clean test`",
                "Fresh rebuild then test"
              ]
            ]
          },
          {
            "kind": "text",
            "md": "Results/HTML report land in `build/reports/tests/test/index.html`. A non-zero exit code means a test failed (useful in CI). By default Gradle skips a test task if inputs are unchanged (**UP-TO-DATE**); use `clean` or `--rerun-tasks` to force a re-run."
          },
          {
            "kind": "code",
            "lang": "gradle",
            "caption": "build.gradle — JUnit 5 setup",
            "code": "plugins { id 'java' }\n\nrepositories { mavenCentral() }\n\ndependencies {\n    testImplementation platform('org.junit:junit-bom:5.10.2')\n    testImplementation 'org.junit.jupiter:junit-jupiter'\n}\n\ntest {\n    useJUnitPlatform()   // REQUIRED so Gradle runs JUnit 5\n}"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "**Trap:** forgetting `useJUnitPlatform()` -> Gradle runs zero JUnit 5 tests (BUILD SUCCESSFUL, but nothing ran). On Windows the wrapper is `gradlew.bat`; on Unix/CI it is `./gradlew`."
          }
        ]
      }
    ]
  },
  {
    "id": "doubles",
    "title": "Test Doubles & EasyMock",
    "tagline": "Dummy, Fake, Stub, Mock, Spy — and the EasyMock record-replay-verify recipe, end to end.",
    "examTips": [
      "**Memorize the taxonomy by what each does:** Dummy = fills a parameter slot, never used; Fake = working shortcut (in-memory DB); Stub = canned return values, *provides the interface* (top-down integration); Mock = canned values **+ verifies the exact calls/sequence**; Spy = wraps a real object and records how it was called.",
      "The **only** double that fails a test on wrong *interactions* is the **Mock** (via `verify`). A Stub fails only via `assertEquals` on state. This state-vs-behavior distinction is the classic exam question (Fowler, *Mocks Aren't Stubs*).",
      "EasyMock order is fixed: `expect().andReturn()` (record) -> `replay(mock)` -> run SUT -> `assertEquals` (state) -> `verify(mock)` (interactions). Get the order wrong and you lose marks.",
      "**`replay` flips record->replay.** *Before* `replay`, `mock.m(...)` is a **recording** that returns a default (`0`/`null`), not a real call. **Forgetting `replay`** leaves the mock in record mode: the SUT's calls silently return defaults, and the next expectation setup throws `IllegalStateException: missing behavior definition for the preceding method call`.",
      "`createNiceMock` returns defaults (`0`/`null`/`false`) for unexpected calls; `createMock` throws `AssertionError`; `createStrictMock` additionally enforces **call order**. `@Mock` = default (`createMock`) semantics.",
      "Void methods use `expectLastCall()` in EasyMock (NOT `expect(...)` — `expect` needs a return value). In Mockito use `doThrow(...).when(mock).method()` for void, and `verify(mock).method()` needs no `replay`.",
      "`verify` checks that **every recorded expectation happened the expected number of times** — a recorded call that never occurs makes `verify` fail. `times(n)` sets the exact count; `times(min,max)` a range; `anyTimes()` = 0+; default is exactly `once()`.",
      "**Argument-matcher all-or-nothing rule:** if you use one matcher (`anyObject()`, `eq(x)`) for a call, **every** argument must be a matcher — mixing a raw literal with a matcher throws `IllegalStateException` in EasyMock / `InvalidUseOfMatchersException` in Mockito. Wrap literals with `eq(...)`.",
      "Trap: `@TestSubject` field must be **instantiated** (`= new Service()`) — EasyMock injects `@Mock` fields into it by type/name but does NOT construct it for you. A **Spy** is stubbed with `doReturn(v).when(spy).m()`, never `when(spy.m())` (which would call the real method)."
    ],
    "sections": [
      {
        "h": "Why doubles: SUT vs collaborators",
        "blocks": [
          {
            "kind": "text",
            "md": "The **System Under Test (SUT)** is the unit you want to test. It talks to **collaborators** (other objects/subsystems). In a unit test those collaborators are replaced by **Test Doubles** (Meszaros' term) — stand-ins that are cheaper, deterministic, and don't drag in a DB, network, RNG, or an unfinished class. Doubles let you (a) isolate the SUT, (b) force edge cases (exceptions, specific return values), and (c) test *top-down* before lower components exist."
          },
          {
            "kind": "callout",
            "tone": "info",
            "md": "**Two things a test can check.** *State verification*: run SUT, then `assertEquals(expected, observed)` on the resulting state — Stubs/Fakes support this. *Behavior verification*: check the SUT called the collaborator with the right args, right number of times, right order — this is what a **Mock** adds via `verify`."
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "**Stub vs Driver (top-down integration).** In top-down testing a **stub** replaces a *lower* component the SUT calls, while a **driver** replaces a *higher* component that calls the SUT. Sandwich testing needs **both**. Stubs must handle every condition under test, which is why writing many stubs is hard."
          }
        ]
      },
      {
        "h": "The five doubles (taxonomy — memorize)",
        "blocks": [
          {
            "kind": "table",
            "cols": [
              "Double",
              "What it does",
              "Has logic?",
              "Verifies calls?",
              "Typical use"
            ],
            "rows": [
              [
                "**Dummy**",
                "Only fills a parameter list; never actually used",
                "No",
                "No",
                "Satisfy a required argument you don't care about"
              ],
              [
                "**Fake**",
                "Working *shortcut* implementation, not production-safe",
                "Yes (real-ish)",
                "No",
                "In-memory DB, in-memory repository"
              ],
              [
                "**Stub**",
                "Returns **canned / pre-programmed** answers; *provides the interface*",
                "Trivial (hard-coded)",
                "No",
                "Deterministic RNG (always same roll); **top-down integration**"
              ],
              [
                "**Mock**",
                "Mimics real object **and knows/verifies the exact sequence of calls** it should receive",
                "Recorded expectations",
                "**Yes**",
                "Behavior verification with EasyMock/Mockito"
              ],
              [
                "**Spy**",
                "Wraps a **real** object and records **how it was called** (args, counts) for later assertion",
                "Real (delegates)",
                "Yes (post-hoc)",
                "Assert interactions while keeping real behaviour"
              ]
            ]
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "The exam loves the **Stub vs Mock** line: a **Stub** just feeds inputs and you assert on the SUT's resulting *state*; a **Mock** additionally asserts the SUT's *interactions* (which methods it called, how often, in what order). If the question says \"verify that method X was called\", the answer is a **Mock** (or Spy), not a Stub."
          }
        ]
      },
      {
        "h": "Hand-written Stub (canned answers)",
        "blocks": [
          {
            "kind": "text",
            "md": "A Stub implements the collaborator interface and returns fixed values. Here the SUT `DiceGame` depends on a `RandomSource`; the stub makes the \"random\" roll deterministic so we can assert on state."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Hand-written Stub — deterministic RNG",
            "code": "interface RandomSource {           // collaborator interface\n    double next();                 // real impl uses Math.random(), i.e. [0,1)\n}\n\nclass DiceGame {                   // SUT\n    private final RandomSource rng;\n    DiceGame(RandomSource rng) { this.rng = rng; }\n    int roll() { return (int) (rng.next() * 6) + 1; } // 1..6\n}\n\n// --- Stub: always returns the same canned value ---\nclass StubRandom implements RandomSource {\n    public double next() { return 0.5; } // 0.5*6=3.0 -> roll() -> 4\n}\n\n@Test\nvoid rollUsesRng() {\n    DiceGame game = new DiceGame(new StubRandom());\n    assertEquals(4, game.roll());   // STATE verification only\n}"
          },
          {
            "kind": "callout",
            "tone": "tip",
            "md": "A stub returns a value in the collaborator's *legal* range (`next()` must be in `[0,1)`), then you assert on the SUT's resulting state. The stub never checks *that* it was called — that is a Mock's job."
          }
        ]
      },
      {
        "h": "Hand-written Fake (in-memory shortcut)",
        "blocks": [
          {
            "kind": "text",
            "md": "A Fake is a *real, working* implementation with a shortcut — e.g. a `Map`-backed repository instead of JPA/SQL. It has behavior (store, look up, overwrite) but is not production-safe (no persistence, no concurrency, no transactions)."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Hand-written Fake — in-memory repository",
            "code": "interface UserRepository {\n    void save(User u);\n    User findById(long id);\n}\n\n// --- Fake: a working Map-backed DB (not production-safe) ---\nclass InMemoryUserRepository implements UserRepository {\n    private final Map<Long, User> store = new HashMap<>();\n    public void save(User u)      { store.put(u.getId(), u); }\n    public User findById(long id) { return store.get(id); }\n}\n\n@Test\nvoid saveThenFind() {\n    UserRepository repo = new InMemoryUserRepository();\n    User u = new User(1L, \"Max\");\n    repo.save(u);\n    assertEquals(\"Max\", repo.findById(1L).getName());\n}"
          },
          {
            "kind": "callout",
            "tone": "tip",
            "md": "**Fake has real logic; Stub does not.** A Fake could pass a whole test suite as a substitute DB. A Stub only returns constants and would break the moment you exercise a case it wasn't programmed for."
          }
        ]
      },
      {
        "h": "Dummy & Spy — the two often skipped",
        "blocks": [
          {
            "kind": "text",
            "md": "A **Dummy** is passed only to satisfy a signature and is never exercised on the code path under test — frequently just `null` or a trivial no-op. A **Spy** wraps a *real* object: real methods run, but the spy records interactions so you can `verify` them, and you may selectively stub single methods."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Dummy — fills a parameter slot, never used",
            "code": "// AuditedService(logger) needs a Logger, but computeWithoutLogging()\n// never touches it -> pass a dummy just to satisfy the constructor.\nLogger dummy = null;                         // or a no-op stand-in\nvar service = new AuditedService(dummy);\nassertEquals(42, service.computeWithoutLogging());"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Spy (Mockito) — real behaviour + interaction check",
            "code": "import static org.mockito.Mockito.*;\nimport static org.junit.jupiter.api.Assertions.*;\nimport java.util.*;\nimport org.junit.jupiter.api.Test;\n\nclass SpyExampleTest {\n    @Test\n    void spyWrapsRealObject() {\n        List<String> spy = spy(new ArrayList<String>()); // wraps a REAL object\n\n        spy.add(\"a\");                       // runs the REAL add\n        spy.add(\"b\");\n\n        // Stub ONE method with doReturn (NOT when(spy.get(0)) -> that calls real get)\n        doReturn(\"stubbed\").when(spy).get(0);\n\n        assertEquals(\"stubbed\", spy.get(0));            // stubbed\n        assertEquals(2, spy.size());                    // real behaviour kept\n        verify(spy, times(2)).add(anyString());         // interaction check\n    }\n}"
          },
          {
            "kind": "callout",
            "tone": "warn",
            "md": "On a spy, `when(spy.get(0)).thenReturn(x)` **executes the real `get(0)` first** (which can throw on an empty list). Always stub a spy with `doReturn(x).when(spy).get(0)`. EasyMock has no direct spy; the nearest tool is a **partial mock**: `partialMockBuilder(C.class).addMockedMethod(\"m\").createMock()` mocks only the named method and runs the real code elsewhere."
          }
        ]
      },
      {
        "h": "Mock objects & the record-play metaphor",
        "blocks": [
          {
            "kind": "text",
            "md": "A **mock** is a proxy collaborator generated by a framework (EasyMock). You first **record** the calls you expect and what they return, then switch it to **replay**, run the SUT against it, and finally **verify** that the SUT actually made exactly those calls. Lecture analogy: the *orchestra* (real collaborator, too expensive) records its music onto the mock; during rehearsal the SUT performs against the recorded playback. A mock can check both the **state** of objects and the **interaction** between objects."
          },
          {
            "kind": "code",
            "lang": "text",
            "caption": "The 5-step record-replay-verify lifecycle",
            "code": "1) create   -> mock = createMock(Collaborator.class)   (or @Mock)\n2) record   -> expect(mock.call(args)).andReturn(value)  // expectations\n3) replay   -> replay(mock)                              // stop recording\n4) execute  -> run the SUT, which calls the mock\n5) verify   -> assertEquals(expected, observed)          // state\n               verify(mock)                              // interactions"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "**Before `replay`**, calling `mock.call(...)` is a *recording*, not a real call, and it returns a default. **After `replay`**, it returns the programmed value. Skipping `replay` -> the mock stays in record mode: calls return default `null`/`0` and the next expectation setup throws `IllegalStateException: missing behavior definition for the preceding method call`."
          }
        ]
      },
      {
        "h": "FULL worked EasyMock test (the lecture example)",
        "blocks": [
          {
            "kind": "text",
            "md": "SUT `EnrollmentService.enroll(student, course)` adds a course to the student and must call `course.addStudent(student)` **exactly once**. `Course` is the collaborator, replaced by a `@Mock`. This mirrors the L06 `EnrollmentService` example one-to-one."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Production code — SUT + collaborator interface",
            "code": "// ---- Collaborator (real impl hits the DB; mocked in the test) ----\npublic interface Course {\n    int getCapacity();\n    void addStudent(Student s);\n}\n\n// ---- SUT ----\npublic class EnrollmentService {\n    public void enroll(Student student, Course course) {\n        if (student.getCourses().size() >= course.getCapacity()) {\n            throw new IllegalStateException(\"Student overloaded\");\n        }\n        student.addCourse(course);   // updates SUT-side state\n        course.addStudent(student);  // collaborator interaction we verify\n    }\n}"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "EasyMock test — JUnit 5, @TestSubject / @Mock",
            "code": "import static org.easymock.EasyMock.*;\nimport static org.junit.jupiter.api.Assertions.*;\nimport org.easymock.Mock;\nimport org.easymock.TestSubject;\nimport org.easymock.EasyMockExtension;\nimport org.junit.jupiter.api.Test;\nimport org.junit.jupiter.api.extension.ExtendWith;\n\n@ExtendWith(EasyMockExtension.class)          // JUnit5 (JUnit4: @RunWith(EasyMockRunner.class))\nclass EnrollmentServiceTest {\n\n    @TestSubject                               // 1) SUT — MUST be instantiated\n    private EnrollmentService service = new EnrollmentService();\n\n    @Mock                                      // 2) collaborator mock\n    private Course courseMock;\n\n    @Test\n    void testEnrollStudentSuccessful() {\n        Student student = new Student();\n        int expectedSize = 1;\n\n        // 3) RECORD expected behaviour\n        expect(courseMock.getCapacity()).andReturn(30);\n        courseMock.addStudent(student);        // void call -> record by just calling it\n        expectLastCall();                      // (optional) expect it exactly once\n\n        // 4) REPLAY — mock ready to play\n        replay(courseMock);\n\n        // 5) EXECUTE the SUT (mock passed as argument)\n        service.enroll(student, courseMock);\n\n        // 6) COMPARE observed vs expected state\n        assertEquals(expectedSize, student.getCourses().size());\n\n        // 7) VERIFY the interactions actually happened\n        verify(courseMock);\n    }\n}"
          },
          {
            "kind": "callout",
            "tone": "warn",
            "md": "For a **void** method (`addStudent`) you record it by just *calling it* in record mode, then optionally `expectLastCall()` (needed if you want `.times(n)` / `.andThrow(...)`). Never write `expect(courseMock.addStudent(s))` — that won't compile, `expect` needs a return value."
          },
          {
            "kind": "callout",
            "tone": "info",
            "md": "Here the mock is used as a **method argument**, so `@TestSubject` field injection is not what wires it in. `@Mock`/`@TestSubject` injection matters when the collaborator is a **field** of the SUT — EasyMock then injects the mock by type (then name). Non-injectable mocks are simply left unused, not an error."
          }
        ]
      },
      {
        "h": "andThrow, times, expectLastCall",
        "blocks": [
          {
            "kind": "code",
            "lang": "java",
            "caption": "Exceptions and call counts",
            "code": "// force the collaborator to throw (unchecked -> always legal)\nexpect(courseMock.getCapacity()).andThrow(new IllegalStateException(\"full\"));\n\n// return-then-throw sequence across successive calls\nexpect(mock.next()).andReturn(1).andReturn(2).andThrow(new RuntimeException());\n\n// exact / ranged number of invocations\nexpect(mock.get()).andReturn(42).times(3);       // exactly 3 times\nexpect(mock.get()).andReturn(42).times(1, 4);    // between 1 and 4 (inclusive)\nexpect(mock.get()).andReturn(42).atLeastOnce();  // 1..many\nexpect(mock.get()).andReturn(42).anyTimes();     // 0..many\nexpect(mock.get()).andReturn(42).once();         // default\n\n// void method throwing, exactly once\ncourseMock.addStudent(anyObject());\nexpectLastCall().andThrow(new IllegalArgumentException()).times(1);\n\n// verify a void call happened exactly twice\ncourseMock.addStudent(student);\nexpectLastCall().times(2);"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Assert the SUT propagates a collaborator exception",
            "code": "@Test\nvoid enrollThrowsWhenCourseFull() {\n    Student s = new Student();\n    expect(courseMock.getCapacity()).andThrow(new IllegalStateException(\"full\"));\n    replay(courseMock);\n    assertThrows(IllegalStateException.class,\n                 () -> service.enroll(s, courseMock));   // (Type.class, executable)\n    verify(courseMock);\n}"
          },
          {
            "kind": "callout",
            "tone": "tip",
            "md": "`assertThrows(ExpectedType.class, executable)` returns the caught exception, so you can chain `assertEquals(\"full\", ex.getMessage())`. The `executable` is a `() -> ...` lambda (`org.junit.jupiter.api.function.Executable`)."
          }
        ]
      },
      {
        "h": "createMock vs Nice vs Strict",
        "blocks": [
          {
            "kind": "table",
            "cols": [
              "Factory / annotation",
              "Unexpected call",
              "Enforces call order?"
            ],
            "rows": [
              [
                "`createMock(C.class)` / `@Mock`",
                "Throws `AssertionError`",
                "No"
              ],
              [
                "`createNiceMock(C.class)` / `@Mock(type = MockType.NICE)`",
                "Returns default (`0` / `null` / `false`)",
                "No"
              ],
              [
                "`createStrictMock(C.class)` / `@Mock(type = MockType.STRICT)`",
                "Throws `AssertionError`",
                "**Yes** — exact sequence"
              ]
            ]
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Creating each type + strict order example",
            "code": "Course def    = createMock(Course.class);       // default\nCourse nice   = createNiceMock(Course.class);   // tolerant of extras\nCourse strict = createStrictMock(Course.class); // order-sensitive\n\n// STRICT: calls must occur in the recorded order\nexpect(strict.getCapacity()).andReturn(30);\nstrict.addStudent(anyObject());\nreplay(strict);\n// SUT calling addStudent() BEFORE getCapacity() -> AssertionError\n\n// annotation form (as class fields)\n@Mock(type = MockType.NICE)   private Course niceCourse;\n@Mock(type = MockType.STRICT) private Course strictCourse;"
          },
          {
            "kind": "callout",
            "tone": "tip",
            "md": "Use **nice** when the SUT makes incidental calls you don't want to record (logging, getters). Use **strict** only when call *sequence* is part of the contract you're testing — otherwise it makes tests brittle."
          }
        ]
      },
      {
        "h": "Argument matchers & multi-mock verify",
        "blocks": [
          {
            "kind": "text",
            "md": "When you record a call with specific arguments, EasyMock matches by `equals`. To relax that, use **argument matchers** — but the **all-or-nothing rule** applies: within one call, either *every* argument is a matcher or *none* is."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Matchers + the all-or-nothing rule",
            "code": "import static org.easymock.EasyMock.*;\n\nexpect(mock.transfer(eq(\"acc-1\"), anyInt())).andReturn(true); // OK: both matchers\nexpect(mock.transfer(\"acc-1\", anyInt())).andReturn(true);     // WRONG: mixed ->\n//   IllegalStateException: 1 matchers expected, 2 recorded  (wrap literal with eq)\n\n// common matchers: anyObject(), anyInt(), anyString(), eq(x), isA(Type.class),\n//                  isNull(), same(ref), capture(cap)\n\n// --- multiple mocks in one test ---\nreplay(courseMock, studentMock);   // varargs replay\n// ... run SUT ...\nverify(courseMock, studentMock);   // varargs verify\n// or, extending EasyMockSupport:  replayAll();  ...  verifyAll();"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "Mixing a raw literal with a matcher is a top exam trap: **EasyMock** throws `IllegalStateException` (matcher count mismatch), **Mockito** throws `InvalidUseOfMatchersException`. Fix by wrapping literals: `eq(\"acc-1\")`."
          }
        ]
      },
      {
        "h": "Setup & reset (@BeforeEach)",
        "blocks": [
          {
            "kind": "text",
            "md": "With the EasyMock/Mockito JUnit 5 extensions, annotated mocks are **re-created fresh for every `@Test`**, so no manual reset is usually needed. If you build mocks by hand (`createMock`) in a `@BeforeEach`, or reuse a mock across phases, use `reset(mock)` to clear recorded expectations."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Manual setup + reset",
            "code": "private Course courseMock;\n\n@BeforeEach                       // runs before EACH test (instance method)\nvoid setUp() {\n    courseMock = createMock(Course.class);\n}\n\n// reset(mock)     -> clear expectations, keep the mock's current type\n// resetToNice(m)  -> reset and switch to nice behaviour\n// resetToStrict(m)-> reset and switch to strict behaviour\n\n// Note: @BeforeAll / @AfterAll are STATIC (run once per class);\n//       @BeforeEach / @AfterEach are instance methods (run per test)."
          },
          {
            "kind": "callout",
            "tone": "warn",
            "md": "`@BeforeAll` and `@AfterAll` **must be `static`** in JUnit 5 (unless the class is `@TestInstance(Lifecycle.PER_CLASS)`). Per-test fixtures belong in `@BeforeEach`. Don't confuse the JUnit 4 names (`@Before`/`@After`/`@BeforeClass`) with the JUnit 5 (Jupiter) ones."
          }
        ]
      },
      {
        "h": "Mockito equivalent (allowed alternative)",
        "blocks": [
          {
            "kind": "table",
            "cols": [
              "Concept",
              "EasyMock",
              "Mockito"
            ],
            "rows": [
              [
                "Create mock",
                "`createMock(C.class)` / `@Mock`",
                "`mock(C.class)` / `@Mock`"
              ],
              [
                "Inject into SUT",
                "`@TestSubject`",
                "`@InjectMocks`"
              ],
              [
                "Runner / ext (JUnit5)",
                "`@ExtendWith(EasyMockExtension.class)`",
                "`@ExtendWith(MockitoExtension.class)`"
              ],
              [
                "Stub return",
                "`expect(m.f(a)).andReturn(v)`",
                "`when(m.f(a)).thenReturn(v)`"
              ],
              [
                "Stub throw",
                "`expect(m.f(a)).andThrow(e)`",
                "`when(m.f(a)).thenThrow(e)`"
              ],
              [
                "Void throw",
                "`expectLastCall().andThrow(e)`",
                "`doThrow(e).when(m).f(a)`"
              ],
              [
                "Spy",
                "*(no direct spy; partial mock)*",
                "`spy(obj)` / `@Spy`"
              ],
              [
                "Switch to play",
                "`replay(m)`  (**required**)",
                "— (no replay needed)"
              ],
              [
                "Verify called",
                "`verify(m)` (all expectations)",
                "`verify(m).f(a)`  (per call)"
              ],
              [
                "Verify count",
                "`.times(n)` in record",
                "`verify(m, times(n)).f(a)`"
              ],
              [
                "Arg matchers",
                "`anyObject()`, `eq(x)`, `anyInt()`",
                "`any()`, `eq(x)`, `anyInt()`"
              ]
            ]
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Same test in Mockito — no record/replay",
            "code": "import static org.mockito.Mockito.*;\nimport static org.junit.jupiter.api.Assertions.*;\nimport org.mockito.InjectMocks;\nimport org.mockito.Mock;\nimport org.mockito.junit.jupiter.MockitoExtension;\nimport org.junit.jupiter.api.Test;\nimport org.junit.jupiter.api.extension.ExtendWith;\n\n@ExtendWith(MockitoExtension.class)\nclass EnrollmentServiceTest {\n\n    @InjectMocks private EnrollmentService service = new EnrollmentService();\n    @Mock        private Course courseMock;\n\n    @Test\n    void testEnrollStudentSuccessful() {\n        Student student = new Student();\n        when(courseMock.getCapacity()).thenReturn(30);   // stub (no replay!)\n\n        service.enroll(student, courseMock);             // execute SUT\n\n        assertEquals(1, student.getCourses().size());    // state\n        verify(courseMock).addStudent(student);          // interaction\n        verify(courseMock, times(1)).getCapacity();\n    }\n}"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "Biggest cross-framework trap: **Mockito has no `replay`** and verifies **per-call after** the fact (`verify(m).f()`); **EasyMock records expectations first, needs `replay`, and `verify(m)` checks them all**. Mixing the two orders (e.g. writing `when(...)` then `replay`) is a guaranteed lost mark. Mockito's `import org.mockito.Mock` differs from EasyMock's `import org.easymock.Mock` — same annotation name, different package."
          }
        ]
      },
      {
        "h": "Worked exam-style task + solution",
        "blocks": [
          {
            "kind": "text",
            "md": "**Task.** A `PaymentService` charges an order through a `PaymentGateway` collaborator. `process(order)` must: call `gateway.charge(order.getTotal())` exactly once; on success set the order to `PAID` and return `true`; if the gateway throws `GatewayException`, set the order to `FAILED` and return `false`. Write an EasyMock JUnit5 test for **both** the success and failure paths, verifying the interaction in each."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "SUT + collaborator",
            "code": "public interface PaymentGateway {\n    String charge(int amountCents) throws GatewayException; // returns txn id\n}\npublic class GatewayException extends Exception {}          // checked exception\n\npublic class PaymentService {\n    public boolean process(Order order) {\n        try {\n            String txn = order.getGateway().charge(order.getTotal());\n            order.setStatus(Status.PAID);\n            order.setTxnId(txn);\n            return true;\n        } catch (GatewayException e) {\n            order.setStatus(Status.FAILED);\n            return false;\n        }\n    }\n}"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Solution — success + failure paths",
            "code": "import static org.easymock.EasyMock.*;\nimport static org.junit.jupiter.api.Assertions.*;\nimport org.easymock.Mock;\nimport org.easymock.TestSubject;\nimport org.easymock.EasyMockExtension;\nimport org.junit.jupiter.api.Test;\nimport org.junit.jupiter.api.extension.ExtendWith;\n\n@ExtendWith(EasyMockExtension.class)\nclass PaymentServiceTest {\n\n    @TestSubject private PaymentService service = new PaymentService();\n    @Mock        private PaymentGateway gateway;\n\n    @Test\n    void processSucceeds() throws GatewayException {\n        Order order = new Order(2500, gateway);          // total = 2500 cents\n\n        expect(gateway.charge(2500)).andReturn(\"TXN-1\"); // record\n        replay(gateway);\n\n        boolean ok = service.process(order);             // execute\n\n        assertTrue(ok);                                  // state\n        assertEquals(Status.PAID, order.getStatus());\n        assertEquals(\"TXN-1\", order.getTxnId());\n        verify(gateway);                                 // charge() called once\n    }\n\n    @Test\n    void processFailsOnGatewayException() throws GatewayException {\n        Order order = new Order(2500, gateway);\n\n        expect(gateway.charge(2500)).andThrow(new GatewayException());\n        replay(gateway);\n\n        boolean ok = service.process(order);\n\n        assertFalse(ok);\n        assertEquals(Status.FAILED, order.getStatus());\n        verify(gateway);\n    }\n}"
          },
          {
            "kind": "callout",
            "tone": "warn",
            "md": "Because `charge` declares `throws GatewayException`, the **record line** (`expect(gateway.charge(...))`) is a compile-time call to `charge`, so each test method must declare `throws GatewayException` (or catch it) — otherwise the recording won't compile. `andThrow` on a **checked** exception is legal only because the interface declares that exception."
          }
        ]
      }
    ]
  },
  {
    "id": "patterns",
    "title": "Design Patterns (EIST L05)",
    "tagline": "Reusable solutions to recurring design problems — Adapter, Observer, Strategy in depth, plus Facade, Singleton, Factory, Decorator, State, MVC and a recognition cheat table.",
    "examTips": [
      "**Recognition first, code second.** Exam Qs usually describe a scenario and ask *which pattern* + implement it. Learn the clue table: `interface conversion/legacy reuse` -> Adapter, `one-to-many auto-update` -> Observer, `switchable algorithm at runtime` -> Strategy, `simplified subsystem interface` -> Facade. L05 explicitly implements the first three.",
      "**Adapter vs Facade trap.** Adapter converts **one** incompatible interface to the one the client expects (legacy reuse, 1:1 wrapper). Facade provides a **new simplified** interface over a **whole subsystem** (many classes). If they say *convert/incompatible* -> Adapter; if they say *simplify/unified* -> Facade.",
      "**Strategy vs State trap.** Both delegate to an interface via a Context. **Strategy** = the *client* picks an interchangeable algorithm; strategies don't know about each other and don't transition. **State** = the object changes its *own* behavior when its internal state changes, and the state objects can trigger transitions to the next state.",
      "**Observer: always `detach`.** Forgetting to detach dead observers is the classic memory-leak / lapsed-listener bug examiners plant. Subject keeps a `List<Observer>` and calls `update()` on every element in `notifyObservers()`. Know push (data passed in `update(x)`) vs pull (observer queries subject) vs hybrid — L05 lists all three.",
      "**Singleton pitfalls.** `private` constructor + `private static` field + `getInstance()`. Naive lazy init is **not thread-safe**; use `synchronized`, a static holder, or best an `enum`. Double-checked locking **requires `volatile`** on the instance field, or a partially-constructed object can leak.",
      "**Decorator is not inheritance.** Decorator adds behavior at **runtime** by *wrapping* an object that implements the same interface (`new Sugar(new Milk(new Espresso()))`), avoiding a subclass explosion. Both the decorator and its target share the component interface.",
      "**MVC roles:** Model = data + business logic (no UI); View = display only; Controller = handles input, updates Model and/or View. Observer often links Model->View (View observes Model) — L05 maps push=Model->View, pull=View queries Model."
    ],
    "sections": [
      {
        "h": "Overview & Taxonomy",
        "blocks": [
          {
            "kind": "text",
            "md": "A **Design Pattern** is a reusable, named solution to a commonly recurring design problem — a template, not finished code. It captures intent, participants, and trade-offs so designs stay flexible, maintainable, and communicable. GoF taxonomy by purpose (the three categories named in L05):"
          },
          {
            "kind": "table",
            "cols": [
              "Category",
              "Concern",
              "Patterns (examples)"
            ],
            "rows": [
              [
                "**Creational**",
                "*How objects are created* (decouple construction from use)",
                "**Factory Method**, **Singleton**, **Builder**"
              ],
              [
                "**Structural**",
                "*How objects/classes are composed* into larger structures",
                "**Adapter**, **Facade**, **Decorator**, **Composite**"
              ],
              [
                "**Behavioral**",
                "*How objects interact* and distribute responsibility",
                "**Observer**, **Strategy**, **State**, **Command**"
              ]
            ]
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "L05 Part III implements exactly **three** patterns end-to-end — expect full-implementation tasks on **Adapter**, **Observer**, **Strategy**. Know their participant names cold: a partial-credit rubric checks for `Target`/`Adaptee`/`Adapter`, `Subject`/`Observer`, and `Context`/`Strategy`/`ConcreteStrategy`."
          },
          {
            "kind": "table",
            "cols": [
              "Also-listed pattern",
              "One-line intent",
              "Category"
            ],
            "rows": [
              [
                "**Builder**",
                "Construct a complex object step-by-step, separating construction from representation.",
                "Creational"
              ],
              [
                "**Composite**",
                "Treat individual objects and compositions (trees) uniformly via a shared component interface.",
                "Structural"
              ],
              [
                "**Command**",
                "Encapsulate a request as an object (undo/redo, queuing, logging).",
                "Behavioral"
              ]
            ]
          }
        ]
      },
      {
        "h": "Adapter (structural — \"wrapper\")",
        "blocks": [
          {
            "kind": "text",
            "md": "**Intent:** convert the interface of an existing class (**Adaptee**) into the interface a client expects (**Target**), so otherwise-incompatible classes can work together. Enables **reuse of legacy/third-party code** without modifying it — useful in interface- and re-engineering projects. **Participants:** `Target` (interface the client uses) · `Adaptee` (existing incompatible class) · `Adapter` (implements `Target`, **holds a reference** to the `Adaptee`, translates calls) · `Client`. L05's example: a voltage adapter delivering `charge()` from a `provide110()`/`provide230()` socket."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Adapter — power-plug charge() over incompatible sockets (complete, runnable)",
            "code": "// Target: interface the client (device) expects\ninterface Charger {\n    void charge();\n}\n\n// Adaptees: existing, incompatible classes we cannot change\nclass EuropeanSocket {\n    int provide230() { return 230; }\n}\nclass USSocket {\n    int provide110() { return 110; }\n}\n\n// Adapter implements Target, wraps an Adaptee, converts the call\nclass EuropeanSocketAdapter implements Charger {\n    private final EuropeanSocket socket;\n    EuropeanSocketAdapter(EuropeanSocket socket) { this.socket = socket; }\n    public void charge() {\n        int v = socket.provide230();               // adaptee call\n        System.out.println(\"Charging @ \" + v + \"V (EU)\");\n    }\n}\nclass USSocketAdapter implements Charger {\n    private final USSocket socket;\n    USSocketAdapter(USSocket socket) { this.socket = socket; }\n    public void charge() {\n        int v = socket.provide110();               // adaptee call\n        System.out.println(\"Charging @ \" + v + \"V (US)\");\n    }\n}\n\npublic class AdapterDemo {\n    public static void main(String[] args) {\n        Charger eu = new EuropeanSocketAdapter(new EuropeanSocket());\n        Charger us = new USSocketAdapter(new USSocket());\n        eu.charge();   // Charging @ 230V (EU)\n        us.charge();   // Charging @ 110V (US)\n    }\n}"
          },
          {
            "kind": "callout",
            "tone": "tip",
            "md": "**Object adapter** (shown, uses composition — a reference to the adaptee) is preferred over **class adapter** (uses inheritance — `extends Adaptee implements Target`) because Java has single inheritance and composition adapts more flexibly (can adapt subclasses, swap adaptees at runtime)."
          }
        ]
      },
      {
        "h": "Observer (behavioral — publish/subscribe)",
        "blocks": [
          {
            "kind": "text",
            "md": "**Intent:** define a **one-to-many** dependency so that when one object (**Subject**) changes state, all its dependents (**Observers**) are notified and updated automatically — keeping redundant views consistent and extensible (add a new view without recompiling the subject). Gives **loose coupling**: the Subject knows only the `Observer` interface. **Participants:** `Subject` (`attach`/`detach`/`notify`, holds `List<Observer>`) · `Observer` (`update()`) · `ConcreteSubject` (state) · `ConcreteObserver`. **Variants (L05):** *push* (subject passes data into `update(data)`), *pull* (observer queries the subject), *hybrid* (both)."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Observer — one stock price updating many UIs (push style, complete)",
            "code": "import java.util.ArrayList;\nimport java.util.List;\n\ninterface Observer { void update(double price); }\n\ninterface Subject {\n    void attach(Observer o);\n    void detach(Observer o);\n    void notifyObservers();\n}\n\nclass Stock implements Subject {                     // ConcreteSubject\n    private final List<Observer> observers = new ArrayList<>();\n    private double price;\n\n    public void attach(Observer o) { observers.add(o); }\n    public void detach(Observer o) { observers.remove(o); }\n    public void notifyObservers() {\n        for (Observer o : observers) o.update(price); // push data\n    }\n    public void setPrice(double price) {              // state change\n        this.price = price;\n        notifyObservers();                            // auto-update all\n    }\n}\n\nclass MobileUI implements Observer {\n    public void update(double price) { System.out.println(\"Mobile: \" + price); }\n}\nclass WebUI implements Observer {\n    public void update(double price) { System.out.println(\"Web: \" + price); }\n}\n\npublic class ObserverDemo {\n    public static void main(String[] args) {\n        Stock stock = new Stock();\n        Observer m = new MobileUI(), w = new WebUI();\n        stock.attach(m); stock.attach(w);\n        stock.setPrice(101.5);   // Mobile: 101.5 / Web: 101.5\n        stock.detach(w);         // unsubscribe -> avoid leak\n        stock.setPrice(99.0);    // Mobile: 99.0 only\n    }\n}"
          },
          {
            "kind": "callout",
            "tone": "warn",
            "md": "Java's built-in `java.util.Observer`/`Observable` is **deprecated since Java 9** — implement your own interfaces (as above) or use `PropertyChangeListener`/reactive streams. Also: if an observer detaches itself *during* notification you get a `ConcurrentModificationException` — iterate a **copy** (`new ArrayList<>(observers)`) when observers may self-detach."
          }
        ]
      },
      {
        "h": "Strategy (behavioral)",
        "blocks": [
          {
            "kind": "text",
            "md": "**Intent:** define a family of **interchangeable algorithms**, encapsulate each one, and make them selectable/swappable at **runtime** based on the context and a policy. A `Context` **delegates** to a `Strategy` interface; `ConcreteStrategy` classes implement each algorithm — so a new algorithm is added *without* modifying the Context or the other strategies. Favors **composition over inheritance** and removes big conditional (`if`/`switch`) blocks. **Participants:** `Strategy` (interface) · `ConcreteStrategy` · `Context` (holds a `Strategy`, exposes `setStrategy`). L05's example is a `NavigationSystem` choosing `FastestRoute`/`ShortestRoute`/`EcoRoute`."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Strategy — navigation route algorithms switched at runtime (complete)",
            "code": "interface RouteStrategy {\n    int computeRoute(String from, String to);   // returns ETA minutes\n}\n\nclass FastestRoute implements RouteStrategy {\n    public int computeRoute(String from, String to) {\n        System.out.println(\"Fastest \" + from + \"->\" + to); return 30;\n    }\n}\nclass ShortestRoute implements RouteStrategy {\n    public int computeRoute(String from, String to) {\n        System.out.println(\"Shortest \" + from + \"->\" + to); return 45;\n    }\n}\nclass EcoRoute implements RouteStrategy {\n    public int computeRoute(String from, String to) {\n        System.out.println(\"Eco \" + from + \"->\" + to); return 40;\n    }\n}\n\nclass Navigator {                                 // Context (a.k.a. NavigationSystem)\n    private RouteStrategy strategy;\n    Navigator(RouteStrategy s) { this.strategy = s; }\n    void setStrategy(RouteStrategy s) { this.strategy = s; }   // swap at runtime\n    int navigate(String from, String to) {\n        return strategy.computeRoute(from, to);   // delegate\n    }\n}\n\npublic class StrategyDemo {\n    public static void main(String[] args) {\n        Navigator nav = new Navigator(new FastestRoute());\n        System.out.println(\"ETA \" + nav.navigate(\"A\", \"B\"));  // 30\n        nav.setStrategy(new EcoRoute());          // runtime switch\n        System.out.println(\"ETA \" + nav.navigate(\"A\", \"B\"));  // 40\n    }\n}"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "Since `RouteStrategy` is a single-method (functional) interface, Java lets you pass a **lambda**: `nav.setStrategy((f, t) -> 20);`. Mentioning this scores points and shows you grasp that a Strategy is essentially a function object."
          }
        ]
      },
      {
        "h": "Facade, Singleton, Factory Method, Decorator",
        "blocks": [
          {
            "kind": "text",
            "md": "**Facade (structural):** one simplified, unified interface in front of a complex subsystem; clients avoid touching many classes. Reduces coupling to the subsystem's internals."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Facade — one start() hides a subsystem",
            "code": "class CPU    { void start() { System.out.println(\"CPU start\"); } }\nclass Memory { void load()  { System.out.println(\"Memory load\"); } }\nclass Disk   { void read()  { System.out.println(\"Disk read\"); } }\n\nclass ComputerFacade {                       // unified simple interface\n    private final CPU cpu = new CPU();\n    private final Memory mem = new Memory();\n    private final Disk disk = new Disk();\n    void start() { cpu.start(); mem.load(); disk.read(); }\n}\n// Client:  new ComputerFacade().start();   // no subsystem knowledge needed"
          },
          {
            "kind": "text",
            "md": "**Singleton (creational):** guarantee **exactly one** instance + a global access point. Private constructor, private static field, `getInstance()`. The four idiomatic forms — pick the holder or enum form unless a lock is unavoidable:"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Singleton — four idiomatic forms",
            "code": "// 1) Thread-safe lazy (simple, but locks on every call)\nclass Config {\n    private static Config instance;\n    private Config() {}\n    public static synchronized Config getInstance() {\n        if (instance == null) instance = new Config();\n        return instance;\n    }\n}\n// 2) Double-checked locking — MUST mark the field volatile\nclass Service {\n    private static volatile Service instance;    // volatile is required\n    private Service() {}\n    public static Service getInstance() {\n        if (instance == null) {                  // no lock on fast path\n            synchronized (Service.class) {\n                if (instance == null) instance = new Service();\n            }\n        }\n        return instance;\n    }\n}\n// 3) Initialization-on-demand holder (lazy, no locking, JVM-guaranteed)\nclass Registry {\n    private Registry() {}\n    private static class Holder { static final Registry INSTANCE = new Registry(); }\n    public static Registry getInstance() { return Holder.INSTANCE; }\n}\n// 4) Enum singleton (best: serialization- & reflection-safe)\nenum Cache { INSTANCE; void put(String k, String v) { /* ... */ } }"
          },
          {
            "kind": "text",
            "md": "**Factory Method (creational):** define an interface for creating an object but let subclasses decide which class to instantiate — defer instantiation to an overridable method."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Factory Method — subclass chooses the product",
            "code": "interface Button { void render(); }\nclass WinButton implements Button { public void render(){ System.out.println(\"Win\"); } }\nclass MacButton implements Button { public void render(){ System.out.println(\"Mac\"); } }\n\nabstract class Dialog {\n    abstract Button createButton();          // <-- factory method\n    void render() { createButton().render(); }\n}\nclass WinDialog extends Dialog { Button createButton(){ return new WinButton(); } }\nclass MacDialog extends Dialog { Button createButton(){ return new MacButton(); } }\n// new MacDialog().render();  -> Mac"
          },
          {
            "kind": "text",
            "md": "**Decorator (structural):** attach responsibilities to an object **dynamically** by wrapping it in objects that share its interface — a flexible alternative to subclassing."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Decorator — stack coffee add-ons at runtime",
            "code": "interface Coffee { double cost(); String desc(); }\nclass Espresso implements Coffee {\n    public double cost() { return 2.0; }\n    public String desc() { return \"Espresso\"; }\n}\nabstract class CoffeeDecorator implements Coffee {  // wraps a Coffee\n    protected final Coffee inner;\n    CoffeeDecorator(Coffee inner) { this.inner = inner; }\n}\nclass Milk extends CoffeeDecorator {\n    Milk(Coffee c){ super(c); }\n    public double cost(){ return inner.cost()+0.5; }\n    public String desc(){ return inner.desc()+\" + Milk\"; }\n}\nclass Sugar extends CoffeeDecorator {\n    Sugar(Coffee c){ super(c); }\n    public double cost(){ return inner.cost()+0.2; }\n    public String desc(){ return inner.desc()+\" + Sugar\"; }\n}\n// Coffee c = new Sugar(new Milk(new Espresso()));\n// c.desc() -> \"Espresso + Milk + Sugar\",  c.cost() -> 2.7"
          }
        ]
      },
      {
        "h": "State (behavioral — the Strategy look-alike)",
        "blocks": [
          {
            "kind": "text",
            "md": "**Intent:** let an object alter its behavior when its **internal state** changes — the object appears to change its class. Structurally identical to Strategy (a `Context` delegates to a `State` interface), but the intent differs: here the **state objects themselves drive transitions** to the next state, and behavior switches as a consequence of the object's own state, not a client choice. **Participants:** `Context` (holds current `State`, exposes `setState`) · `State` (interface) · `ConcreteState` (behavior + next-state transition)."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "State — a traffic light whose states trigger their own transitions",
            "code": "interface TrafficState {\n    void next(TrafficLight light);   // state decides the transition\n    String color();\n}\n\nclass Red implements TrafficState {\n    public void next(TrafficLight l) { l.setState(new Green()); }\n    public String color() { return \"RED\"; }\n}\nclass Green implements TrafficState {\n    public void next(TrafficLight l) { l.setState(new Yellow()); }\n    public String color() { return \"GREEN\"; }\n}\nclass Yellow implements TrafficState {\n    public void next(TrafficLight l) { l.setState(new Red()); }\n    public String color() { return \"YELLOW\"; }\n}\n\nclass TrafficLight {                          // Context\n    private TrafficState state = new Red();\n    void setState(TrafficState s) { this.state = s; }\n    void next()   { state.next(this); }       // delegate; state self-transitions\n    String color() { return state.color(); }\n}\n\npublic class StateDemo {\n    public static void main(String[] args) {\n        TrafficLight light = new TrafficLight();\n        for (int i = 0; i < 4; i++) {\n            System.out.println(light.color());  // RED, GREEN, YELLOW, RED\n            light.next();\n        }\n    }\n}"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "**Decision rule:** if the question says *\"select/switch an interchangeable algorithm\"* -> **Strategy**; if it says *\"behavior changes as the object moves through internal states\"* or describes a **state machine / transitions** -> **State**. Same code shape, opposite intent."
          }
        ]
      },
      {
        "h": "MVC (Model-View-Controller)",
        "blocks": [
          {
            "kind": "text",
            "md": "An **architectural pattern** that separates concerns into three roles so data, presentation, and input handling evolve independently and become testable/reusable."
          },
          {
            "kind": "table",
            "cols": [
              "Component",
              "Responsibility",
              "Knows about"
            ],
            "rows": [
              [
                "**Model**",
                "Data **and** business logic; validation, persistence. No UI code.",
                "Nothing about View/Controller (may fire change events)"
              ],
              [
                "**View**",
                "Renders/**displays** the Model to the user. No business logic.",
                "The Model (reads it), often **observes** it"
              ],
              [
                "**Controller**",
                "Processes user **input**, updates the Model and selects/updates the View",
                "Both Model and View"
              ]
            ]
          },
          {
            "kind": "callout",
            "tone": "tip",
            "md": "MVC composes patterns: **Observer** links Model->View (View auto-updates on Model change) — L05 maps *push* = Model sends updates to View, *pull* = View requests updates from Model. The point examiners want: *separating data (Model) / logic-input (Controller) / display (View)* -> **MVC**."
          }
        ]
      },
      {
        "h": "Recognition cheat table (clue -> pattern)",
        "blocks": [
          {
            "kind": "table",
            "cols": [
              "Scenario clue in the question",
              "Pattern",
              "Category"
            ],
            "rows": [
              [
                "\"incompatible interface\", \"wrap legacy/3rd-party\", \"make X work with Y\", \"interface conversion\"",
                "**Adapter**",
                "Structural"
              ],
              [
                "\"one-to-many\", \"notify all\", \"auto-update subscribers when state changes\", \"publish/subscribe\"",
                "**Observer**",
                "Behavioral"
              ],
              [
                "\"switch/select algorithm at runtime\", \"interchangeable behaviors\", \"replace if/switch\"",
                "**Strategy**",
                "Behavioral"
              ],
              [
                "\"simplify\", \"single unified entry point to a complex subsystem\"",
                "**Facade**",
                "Structural"
              ],
              [
                "\"add features dynamically\", \"stack/wrap responsibilities\", \"avoid subclass explosion\"",
                "**Decorator**",
                "Structural"
              ],
              [
                "\"exactly one instance\", \"global access point\", \"shared config/registry\"",
                "**Singleton**",
                "Creational"
              ],
              [
                "\"subclass decides which object to create\", \"decouple construction\"",
                "**Factory Method**",
                "Creational"
              ],
              [
                "\"separate data / display / input handling\"",
                "**MVC**",
                "Architectural"
              ],
              [
                "\"behavior changes as the object's own internal state changes\", \"state machine / transitions\"",
                "**State** (not Strategy)",
                "Behavioral"
              ]
            ]
          }
        ]
      },
      {
        "h": "Worked exam-style task + solution",
        "blocks": [
          {
            "kind": "callout",
            "tone": "exam",
            "md": "**Task.** A `WeatherStation` measures temperature. Several displays — a `PhoneDisplay` and a `WindowDisplay` — must **update automatically** whenever the temperature changes, and displays can be added/removed at runtime. (a) Name the pattern and justify. (b) Give a complete Java implementation with a `main` demonstrating attach, a temperature change, detach, and a second change."
          },
          {
            "kind": "text",
            "md": "**(a) Answer:** \"one-to-many\" + \"update automatically when state changes\" + \"add/remove dependents at runtime\" -> **Observer**. `WeatherStation` is the Subject; each display is a ConcreteObserver; loose coupling via the `Observer` interface (subject knows only the interface)."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Solution — Observer pattern (compiles & runs)",
            "code": "import java.util.ArrayList;\nimport java.util.List;\n\ninterface TempObserver { void update(double temperature); }\n\ninterface TempSubject {\n    void register(TempObserver o);\n    void unregister(TempObserver o);\n    void notifyObservers();\n}\n\nclass WeatherStation implements TempSubject {           // Subject\n    private final List<TempObserver> observers = new ArrayList<>();\n    private double temperature;\n\n    public void register(TempObserver o)   { observers.add(o); }\n    public void unregister(TempObserver o) { observers.remove(o); }\n    public void notifyObservers() {\n        for (TempObserver o : new ArrayList<>(observers)) // copy: safe self-detach\n            o.update(temperature);\n    }\n    public void setTemperature(double t) {               // state change\n        this.temperature = t;\n        notifyObservers();                               // push update\n    }\n}\n\nclass PhoneDisplay implements TempObserver {\n    public void update(double t) { System.out.println(\"Phone: \" + t + \" C\"); }\n}\nclass WindowDisplay implements TempObserver {\n    public void update(double t) { System.out.println(\"Window: \" + t + \" C\"); }\n}\n\npublic class WeatherDemo {\n    public static void main(String[] args) {\n        WeatherStation station = new WeatherStation();\n        TempObserver phone = new PhoneDisplay();\n        TempObserver window = new WindowDisplay();\n\n        station.register(phone);\n        station.register(window);\n        station.setTemperature(21.5);   // Phone: 21.5 C / Window: 21.5 C\n\n        station.unregister(window);     // remove at runtime\n        station.setTemperature(23.0);   // Phone: 23.0 C   (window silent)\n    }\n}"
          },
          {
            "kind": "callout",
            "tone": "tip",
            "md": "Rubric-safe extras that earn marks: name all participants (`Subject`/`Observer`/`Concrete...`), keep `WeatherStation` unaware of concrete display classes (loose coupling), iterate a **copy** in `notifyObservers()` to allow self-detach, and mention **push vs pull vs hybrid** as an explicit design choice."
          }
        ]
      }
    ]
  },
  {
    "id": "sync",
    "title": "Concurrency & Synchronization",
    "tagline": "Race conditions and the five ways to fix a counter, plus every java.util.concurrent primitive you must recognize.",
    "examTips": [
      "**Always `unlock()` in a `finally`** — otherwise an exception inside the critical section leaks the lock and every other thread deadlocks. This is the #1 thing examiners check on `ReentrantLock` code.",
      "`i++` is **NOT atomic** — it is read-modify-write (3 steps). `volatile` fixes visibility but NOT atomicity, so `volatile int` counters are still broken. Use `AtomicInteger.incrementAndGet()` or a lock.",
      "`wait()`/`notify()` MUST be called while holding the object's monitor (inside `synchronized`), and `wait()` MUST sit in a **`while` loop**, never an `if` (spurious wakeups + lost-wakeup races). The `Lock`/`Condition` analog is `await()`/`signal()` — same `while`-loop rule.",
      "**`CountDownLatch` is one-shot; `CyclicBarrier` resets and is reusable.** Latch: threads wait for N *events*. Barrier: N *threads* wait for each other. Mixing these up is a classic trap.",
      "`Semaphore(1)` = a mutex, but it is **not reentrant** and has **no owner** (any thread can `release()`), unlike `ReentrantLock`/`synchronized`.",
      "Deadlock needs **all four** Coffman conditions simultaneously (mutual exclusion, hold-and-wait, no preemption, circular wait). Break any one — global **lock ordering** breaks circular wait.",
      "Always shut a pool down: `shutdown()` stops accepting tasks and lets running ones finish; `shutdownNow()` interrupts them; then `awaitTermination(t, unit)` blocks for completion. Forgetting `shutdown()` leaves non-daemon pool threads alive so the JVM never exits.",
      "Prefer high-level `java.util.concurrent` (`AtomicInteger`, `ExecutorService`) over hand-rolled `wait`/`notify`; write the low-level version only if the task explicitly asks."
    ],
    "sections": [
      {
        "h": "1. The Race Condition (broken counter)",
        "blocks": [
          {
            "kind": "text",
            "md": "A **race condition** occurs when two+ threads access shared mutable state concurrently and at least one writes, so the result depends on **interleaving/timing**. The offending code is a **critical section** that needs **mutual exclusion** (only one thread inside at a time). `count++` compiles to three steps — read, add, write — that can interleave and lose updates."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "BrokenCounter.java — loses increments, prints < 200000",
            "code": "import java.util.concurrent.*;\n\npublic class BrokenCounter {\n    private int count = 0;              // shared mutable state\n    public void inc() { count++; }      // NOT atomic: read-modify-write\n    public int get() { return count; }\n\n    public static void main(String[] a) throws InterruptedException {\n        BrokenCounter c = new BrokenCounter();\n        Runnable job = () -> { for (int i = 0; i < 100_000; i++) c.inc(); };\n        Thread t1 = new Thread(job), t2 = new Thread(job);\n        t1.start(); t2.start();\n        t1.join();  t2.join();          // wait for both to finish\n        System.out.println(c.get());    // EXPECT 200000, GET e.g. 143721\n    }\n}"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "Why < 200000? Both threads read the same old value, both add 1, both write back the same new value — one increment is **lost**. If asked to *name the bug*: \"lost update due to a data race on a non-atomic read-modify-write of `count`.\""
          }
        ]
      },
      {
        "h": "2. Five fixes for the counter",
        "blocks": [
          {
            "kind": "code",
            "lang": "java",
            "caption": "Fix 1 — synchronized method (intrinsic lock = the object's monitor)",
            "code": "class Counter {\n    private int count = 0;\n    public synchronized void inc() { count++; }   // locks 'this'\n    public synchronized int get() { return count; } // read must sync too (visibility)\n}"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Fix 2 — synchronized block (lock only the critical section; can use a private lock object)",
            "code": "class Counter {\n    private int count = 0;\n    private final Object lock = new Object();   // dedicated monitor\n    public void inc() {\n        // do non-critical work here without holding the lock\n        synchronized (lock) { count++; }        // narrow critical section\n    }\n    public int get() { synchronized (lock) { return count; } }\n}"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Fix 3 — ReentrantLock (explicit lock/unlock; ALWAYS unlock in finally)",
            "code": "import java.util.concurrent.locks.*;\n\nclass Counter {\n    private int count = 0;\n    private final ReentrantLock lock = new ReentrantLock();\n    public void inc() {\n        lock.lock();\n        try { count++; }            // critical section\n        finally { lock.unlock(); }  // MUST be in finally, else leaked lock -> deadlock\n    }\n    public int get() {\n        lock.lock();\n        try { return count; } finally { lock.unlock(); }\n    }\n}"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Fix 4 — AtomicInteger (lock-free, uses CAS in hardware; usually fastest)",
            "code": "import java.util.concurrent.atomic.AtomicInteger;\n\nclass Counter {\n    private final AtomicInteger count = new AtomicInteger(0);\n    public void inc()  { count.incrementAndGet(); }   // atomic ++\n    public int  get()  { return count.get(); }\n    // compareAndSet(expected, new): sets only if current == expected, returns success\n    // e.g. custom CAS loop: int o; do { o = count.get(); } while(!count.compareAndSet(o, o+1));\n}"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Fix 5 — Semaphore(1) used as a binary mutex (acquire = wait/P, release = signal/V)",
            "code": "import java.util.concurrent.Semaphore;\n\nclass Counter {\n    private int count = 0;\n    private final Semaphore mutex = new Semaphore(1); // 1 permit == mutual exclusion\n    public void inc() throws InterruptedException {\n        mutex.acquire();               // decrement permits, block if 0\n        try { count++; }\n        finally { mutex.release(); }    // increment permits (finally!)\n    }\n}"
          },
          {
            "kind": "callout",
            "tone": "tip",
            "md": "Ranking for a plain counter: `AtomicInteger` (best, lock-free) > `synchronized` (simple, JVM-optimized) > `ReentrantLock` (use when you need `tryLock`, fairness, or `lockInterruptibly`) > `Semaphore(1)` (overkill as a mutex — reserve semaphores for counting resources)."
          }
        ]
      },
      {
        "h": "3. ReentrantReadWriteLock",
        "blocks": [
          {
            "kind": "text",
            "md": "**Readers-writer lock**: allow **unlimited concurrent readers** OR **exactly one writer** (never both). Use when reads vastly outnumber writes. `readLock()` is shared; `writeLock()` is exclusive and also blocks all readers."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "SharedMap with ReentrantReadWriteLock",
            "code": "import java.util.*;\nimport java.util.concurrent.locks.*;\n\nclass SharedMap<K,V> {\n    private final Map<K,V> map = new HashMap<>();\n    private final ReentrantReadWriteLock rw = new ReentrantReadWriteLock();\n    private final Lock r = rw.readLock();\n    private final Lock w = rw.writeLock();\n\n    public V get(K key) {                 // many threads concurrently\n        r.lock();\n        try { return map.get(key); } finally { r.unlock(); }\n    }\n    public void put(K key, V val) {        // exclusive, blocks all readers\n        w.lock();\n        try { map.put(key, val); } finally { w.unlock(); }\n    }\n}"
          },
          {
            "kind": "callout",
            "tone": "warn",
            "md": "You can **downgrade** (hold write lock, acquire read lock, release write) but you **cannot upgrade** a read lock to a write lock — attempting it deadlocks. Acquire the write lock from the start if you may need to write."
          }
        ]
      },
      {
        "h": "4. Semaphore as a bounded resource pool",
        "blocks": [
          {
            "kind": "text",
            "md": "A **Semaphore** is a counter of **permits**. `acquire()` (= `wait`/P) decrements and blocks at 0; `release()` (= `signal`/V) increments. Both operations are **atomic**. With N permits it caps concurrency at N — e.g. a connection pool or rate limiter."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "ConnectionPool — at most 3 threads use a resource at once",
            "code": "import java.util.concurrent.*;\n\nclass ConnectionPool {\n    private final Semaphore permits = new Semaphore(3); // 3 concurrent users max\n\n    public void useResource() throws InterruptedException {\n        permits.acquire();          // blocks if 3 already in use\n        try {\n            // ... use the limited resource (DB connection, etc.) ...\n            Thread.sleep(100);\n        } finally {\n            permits.release();      // hand the permit back (finally!)\n        }\n    }\n\n    public static void main(String[] a) {\n        ConnectionPool pool = new ConnectionPool();\n        ExecutorService ex = Executors.newFixedThreadPool(10);\n        for (int i = 0; i < 10; i++)\n            ex.submit(() -> { try { pool.useResource(); } catch (InterruptedException e) { Thread.currentThread().interrupt(); } });\n        ex.shutdown();\n    }\n}"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "A semaphore has **no ownership**: the thread that `release()`s need not be the one that `acquire()`d — this is a feature for producer/consumer signalling but a footgun as a mutex. `tryAcquire()` returns `false` instead of blocking."
          }
        ]
      },
      {
        "h": "5. CountDownLatch vs CyclicBarrier",
        "blocks": [
          {
            "kind": "code",
            "lang": "java",
            "caption": "CountDownLatch — one-shot: main waits until N tasks finish",
            "code": "import java.util.concurrent.*;\n\nCountDownLatch latch = new CountDownLatch(3);   // count = 3\nExecutorService ex = Executors.newFixedThreadPool(3);\nfor (int i = 0; i < 3; i++) {\n    ex.submit(() -> {\n        // ... do work ...\n        latch.countDown();      // decrement; does NOT block\n    });\n}\nlatch.await();                  // blocks until count reaches 0\nSystem.out.println(\"all workers done\");\nex.shutdown();                  // latch CANNOT be reset/reused"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "CyclicBarrier — reusable: N threads rendezvous, then all proceed (optional barrier action)",
            "code": "import java.util.concurrent.*;\n\nCyclicBarrier barrier = new CyclicBarrier(3, () -> System.out.println(\"phase complete\"));\n// runnable runs ONCE per trip when the last thread arrives\nRunnable worker = () -> {\n    try {\n        for (int phase = 0; phase < 2; phase++) {\n            // ... compute this phase ...\n            barrier.await();    // block until all 3 arrive, then ALL continue (barrier resets)\n        }\n    } catch (InterruptedException | BrokenBarrierException e) { Thread.currentThread().interrupt(); }\n};\nfor (int i = 0; i < 3; i++) new Thread(worker).start();"
          },
          {
            "kind": "table",
            "cols": [
              "Aspect",
              "CountDownLatch",
              "CyclicBarrier"
            ],
            "rows": [
              [
                "Waits for",
                "N **events** (any threads counting down)",
                "N **threads** reaching a point"
              ],
              [
                "Reusable",
                "No — one-shot, cannot reset",
                "**Yes** — resets after each trip"
              ],
              [
                "Who counts",
                "Anyone calls `countDown()` (may differ from waiters)",
                "Each waiting thread calls `await()`"
              ],
              [
                "Key methods",
                "`countDown()`, `await()`",
                "`await()` (returns arrival index)"
              ],
              [
                "Barrier action",
                "None",
                "Optional `Runnable` runs when last arrives"
              ],
              [
                "Broken state",
                "N/A",
                "`await()` throws `BrokenBarrierException` if a party is interrupted/times out"
              ],
              [
                "Use case",
                "Start gate / wait-for-startup or shutdown",
                "Iterative/phased parallel algorithms"
              ]
            ]
          }
        ]
      },
      {
        "h": "6. wait / notify and Lock Conditions — producer-consumer",
        "blocks": [
          {
            "kind": "text",
            "md": "`wait()`, `notify()`, `notifyAll()` are the **intrinsic condition queue** on every object, callable **only while holding that object's monitor** (`synchronized`). `wait()` **releases** the monitor and blocks; `notify()` wakes one waiter, `notifyAll()` wakes all. Always re-check the condition in a **`while`** loop (spurious wakeups)."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Bounded buffer with wait/notifyAll",
            "code": "import java.util.*;\n\nclass BoundedBuffer<T> {\n    private final Queue<T> q = new LinkedList<>();\n    private final int cap;\n    BoundedBuffer(int cap) { this.cap = cap; }\n\n    public synchronized void put(T item) throws InterruptedException {\n        while (q.size() == cap) wait();   // buffer full -> release lock & wait\n        q.add(item);\n        notifyAll();                      // wake consumers\n    }\n    public synchronized T take() throws InterruptedException {\n        while (q.isEmpty()) wait();        // buffer empty -> wait\n        T item = q.remove();\n        notifyAll();                      // wake producers\n        return item;\n    }\n}"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "Two classic bugs: (1) using `if` instead of `while` — a spurious/late wakeup proceeds on a false condition; (2) calling `wait()`/`notify()` outside `synchronized` -> `IllegalMonitorStateException`. Prefer `notifyAll()` over `notify()` unless you can prove one waiter suffices."
          },
          {
            "kind": "text",
            "md": "The `ReentrantLock` analog is a **`Condition`** (`lock.newCondition()`), with `await()`/`signal()`/`signalAll()` replacing `wait()`/`notify()`/`notifyAll()`. Same rules apply (hold the lock; loop on the predicate), but one lock can own **multiple** conditions — so you can wake exactly the right waiters (`notFull` vs `notEmpty`) instead of the intrinsic monitor's single wait set."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Same bounded buffer with two Conditions — precise, targeted signalling",
            "code": "import java.util.*;\nimport java.util.concurrent.locks.*;\n\nclass BoundedBuffer<T> {\n    private final Queue<T> q = new LinkedList<>();\n    private final int cap;\n    private final ReentrantLock lock = new ReentrantLock();\n    private final Condition notFull  = lock.newCondition();\n    private final Condition notEmpty = lock.newCondition();\n    BoundedBuffer(int cap) { this.cap = cap; }\n\n    public void put(T item) throws InterruptedException {\n        lock.lock();\n        try {\n            while (q.size() == cap) notFull.await();  // releases lock, waits\n            q.add(item);\n            notEmpty.signal();                        // wake ONE consumer\n        } finally { lock.unlock(); }\n    }\n    public T take() throws InterruptedException {\n        lock.lock();\n        try {\n            while (q.isEmpty()) notEmpty.await();\n            T item = q.remove();\n            notFull.signal();                         // wake ONE producer\n            return item;\n        } finally { lock.unlock(); }\n    }\n}"
          }
        ]
      },
      {
        "h": "7. Deadlock — 4 Coffman conditions + fix",
        "blocks": [
          {
            "kind": "text",
            "md": "A **deadlock** is a cycle of threads each holding a lock the next one needs. It requires **all four Coffman conditions** to hold **simultaneously** — break any one to prevent it."
          },
          {
            "kind": "table",
            "cols": [
              "#",
              "Coffman condition",
              "Meaning"
            ],
            "rows": [
              [
                "1",
                "Mutual exclusion",
                "A resource is held in a non-shareable mode"
              ],
              [
                "2",
                "Hold and wait",
                "A thread holds one lock while waiting for another"
              ],
              [
                "3",
                "No preemption",
                "Locks cannot be forcibly taken away"
              ],
              [
                "4",
                "Circular wait",
                "A cycle exists: T1 waits on T2 waits on ... on T1"
              ]
            ]
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Deadlock (BAD) — T1 locks A then B, T2 locks B then A",
            "code": "// helper: sleep(ms) = Thread.sleep(ms) wrapped to swallow InterruptedException\nfinal Object A = new Object(), B = new Object();\nThread t1 = new Thread(() -> {\n    synchronized (A) { sleep(50); synchronized (B) { /* work */ } }\n});\nThread t2 = new Thread(() -> {\n    synchronized (B) { sleep(50); synchronized (A) { /* work */ } }  // opposite order\n});\nt1.start(); t2.start();\n// t1 holds A and waits for B; t2 holds B and waits for A -> circular wait, stuck forever"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Fix — global LOCK ORDERING breaks circular wait (both acquire A then B)",
            "code": "// Rule: every thread acquires locks in the SAME global order.\nvoid transfer(Object A, Object B) {\n    synchronized (A) {\n        synchronized (B) { /* work */ }\n    }\n}\n// Both threads call transfer(A, B) -> no cycle possible.\n// Alt fixes: tryLock() with timeout+backoff (breaks 'no preemption');\n//            a single coarse lock (breaks 'hold and wait').\n\n// Ordering by identity hash when locks are dynamic:\nObject first  = System.identityHashCode(A) <= System.identityHashCode(B) ? A : B;\nObject second = (first == A) ? B : A;\nsynchronized (first) { synchronized (second) { /* ... */ } }\n// NOTE: identity hashes can collide; a real impl adds a tie-breaker lock\n// (acquired first) for the rare equal-hash case."
          }
        ]
      },
      {
        "h": "8. Thread creation & primitives cheat-table",
        "blocks": [
          {
            "kind": "code",
            "lang": "java",
            "caption": "Three ways to run code on a thread",
            "code": "// 1) Subclass Thread (rarely preferred)\nclass MyThread extends Thread { public void run() { /* work */ } }\nnew MyThread().start();          // start() spawns; run() would NOT\n\n// 2) Runnable (preferred: separates task from thread)\nRunnable r = () -> System.out.println(\"hi\");\nnew Thread(r).start();\n\n// 3) ExecutorService (BEST: pooled, manageable, supports Callable/Future)\nimport java.util.concurrent.*;\nExecutorService pool = Executors.newFixedThreadPool(4);\nFuture<Integer> f = pool.submit(() -> 6 * 7);   // Callable returns a value\nInteger result = f.get();                        // 42 (blocks)\npool.shutdown();                                 // stop accepting; drain"
          },
          {
            "kind": "table",
            "cols": [
              "Primitive",
              "Java class",
              "Key methods",
              "Use case"
            ],
            "rows": [
              [
                "Mutex (method/block)",
                "`synchronized` (intrinsic monitor)",
                "`synchronized`, `wait`/`notify`",
                "Simplest mutual exclusion on one object"
              ],
              [
                "Mutex (explicit)",
                "`ReentrantLock`",
                "`lock()`, `unlock()`, `tryLock()`",
                "Need timeout, fairness, interruptible, multiple conditions"
              ],
              [
                "Condition var",
                "`Condition` (`lock.newCondition()`)",
                "`await()`, `signal()`, `signalAll()`",
                "Wait/notify tied to a `Lock`; multiple wait sets"
              ],
              [
                "Readers-writer",
                "`ReentrantReadWriteLock`",
                "`readLock()`, `writeLock()`",
                "Many reads, few writes"
              ],
              [
                "Semaphore",
                "`Semaphore(permits)`",
                "`acquire()`, `release()`, `tryAcquire()`",
                "Bounded resource pool; `Semaphore(1)`=mutex"
              ],
              [
                "Barrier",
                "`CyclicBarrier(parties)`",
                "`await()`",
                "N threads rendezvous, reusable phases"
              ],
              [
                "Latch",
                "`CountDownLatch(count)`",
                "`countDown()`, `await()`",
                "Wait for N one-shot events (startup/done)"
              ],
              [
                "Atomic",
                "`AtomicInteger` / `AtomicLong`",
                "`incrementAndGet()`, `compareAndSet()`",
                "Lock-free counters/flags"
              ],
              [
                "Visibility",
                "`volatile` field",
                "(read/write)",
                "Publish a flag/reference; NOT atomic for `++`"
              ],
              [
                "Thread pool",
                "`ExecutorService`",
                "`submit()`, `shutdown()`, `Future.get()`",
                "Manage/reuse threads, get results"
              ]
            ]
          },
          {
            "kind": "callout",
            "tone": "tip",
            "md": "`ReentrantLock` and `synchronized` are **reentrant**: the same thread may re-acquire a lock it already holds (counted). `Semaphore` is **not** reentrant — re-acquiring your own permit can self-deadlock."
          }
        ]
      },
      {
        "h": "9. Worked exam task",
        "blocks": [
          {
            "kind": "text",
            "md": "**Task.** A ticket shop sells a fixed stock of tickets to many concurrent buyers. Implement `TicketShop` so that (a) it **never oversells** (total sold <= initial stock) and (b) `sold()` returns the exact count sold, with zero lost updates under high concurrency. Then start 8 threads each trying to buy 1000 tickets from a stock of 5000 and print the final sold count. Solve it **twice**: once with a lock, once lock-free."
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Solution A — ReentrantLock (guards the check-then-act atomically)",
            "code": "import java.util.concurrent.*;\nimport java.util.concurrent.locks.*;\n\nclass TicketShop {\n    private int stock, sold = 0;\n    private final ReentrantLock lock = new ReentrantLock();\n    TicketShop(int stock) { this.stock = stock; }\n\n    /** @return true if a ticket was sold, false if sold out */\n    public boolean buy() {\n        lock.lock();\n        try {\n            if (stock == 0) return false;   // check-then-act MUST be atomic\n            stock--; sold++;\n            return true;\n        } finally { lock.unlock(); }\n    }\n    public int sold() { lock.lock(); try { return sold; } finally { lock.unlock(); } }\n\n    public static void main(String[] a) throws InterruptedException {\n        TicketShop shop = new TicketShop(5000);\n        ExecutorService ex = Executors.newFixedThreadPool(8);\n        for (int t = 0; t < 8; t++)\n            ex.submit(() -> { for (int i = 0; i < 1000; i++) shop.buy(); });\n        ex.shutdown();\n        ex.awaitTermination(1, TimeUnit.MINUTES);\n        System.out.println(shop.sold());   // exactly 5000, never more\n    }\n}"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Solution B — lock-free with AtomicInteger + CAS loop",
            "code": "import java.util.concurrent.atomic.AtomicInteger;\n\nclass TicketShop {\n    private final AtomicInteger remaining;   // decrement toward 0\n    private final int total;\n    TicketShop(int stock) { this.total = stock; this.remaining = new AtomicInteger(stock); }\n\n    public boolean buy() {\n        int cur;\n        do {\n            cur = remaining.get();\n            if (cur == 0) return false;              // sold out\n        } while (!remaining.compareAndSet(cur, cur - 1)); // retry if another thread won\n        return true;\n    }\n    public int sold() { return total - remaining.get(); }\n}"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "The graded point is that **`buy()` is a check-then-act** (`if (stock>0) stock--`). Making only `stock--` atomic is **not enough** — the check and the decrement must be one atomic unit, hence the lock or the `compareAndSet` retry loop. A bare `AtomicInteger.decrementAndGet()` without the CAS guard can drive stock negative -> oversell."
          }
        ]
      }
    ]
  },
  {
    "id": "git",
    "title": "Git — Distributed Version Control",
    "tagline": "The full everyday Git command set, merge vs rebase, and end-to-end conflict resolution for EIST L08 practical tasks.",
    "examTips": [
      "**Reset keeps different things**: `--soft` keeps index + working dir, `--mixed` (default) keeps working dir only (unstages), `--hard` keeps NOTHING. `--hard` is the only one that can lose uncommitted work — examiners test this.",
      "**`revert` vs `reset`**: `revert` creates a NEW commit that undoes a change (safe on shared/pushed history); `reset` moves the branch pointer backwards (rewrites history — never on pushed public branches).",
      "**`git pull` = `git fetch` + `git merge`**. If you want rebase instead of merge, use `git pull --rebase`. A plain `pull` on diverged branches creates a merge commit.",
      "**First push of a new branch needs `-u`**: `git push -u origin feature` sets upstream so later `git push`/`git pull` work with no args. Forgetting `-u` gives `fatal: The current branch has no upstream branch`.",
      "**`HEAD~2` vs `HEAD^2` differ**: `~` walks first-parent generations back (`HEAD~2` = grandparent); `^2` selects the SECOND parent of a merge commit. `HEAD^` == `HEAD~1` == `HEAD~`.",
      "**Rebase rewrites SHAs**: every rebased commit gets a new hash. NEVER rebase commits you've already pushed to a shared branch. Golden rule: don't rebase public history.",
      "**Detached HEAD**: checking out a commit/tag (not a branch) detaches HEAD. New commits there become unreachable once you switch away unless you `git branch <name>` to save them — recover via `git reflog`.",
      "**Never `git rebase -i` across a merge commit** with a plain range: it linearizes and DROPS the merge (and its second-parent changes). Reword a pre-merge commit with `--amend` while it is still the tip, or use `git rebase -i --rebase-merges`."
    ],
    "sections": [
      {
        "h": "The Git Model — 3 Trees + Remote",
        "blocks": [
          {
            "kind": "text",
            "md": "Git is a **distributed version control system (DVCS)**: every clone is a full repository with complete history. Data flows through four areas. A **commit** is a full **snapshot** (not a diff) identified by a 40-hex **SHA-1** hash. **HEAD** is a pointer to the current commit (normally via the current branch). A **branch** is just a movable pointer to a commit."
          },
          {
            "kind": "code",
            "lang": "text",
            "caption": "Data flow: the three trees + remote",
            "code": "Working Directory      Staging Area (Index)     Local Repo (.git)        Remote (origin)\n  edited files   ──add──▶   staged snapshot  ──commit──▶  commit + SHA  ──push──▶   remote branch\n       ▲                                                       │                       │\n       └───────────────── restore / checkout ─────────────────┘◀──── fetch / pull ─────┘\n\nHEAD ──▶ branch (e.g. main) ──▶ commit SHA  (movable pointer)"
          },
          {
            "kind": "table",
            "cols": [
              "Term",
              "Meaning"
            ],
            "rows": [
              [
                "Working directory",
                "Your actual files on disk (modified, untracked)"
              ],
              [
                "Staging area / index",
                "Snapshot staged for the next commit (`git add`)"
              ],
              [
                "Local repository",
                "`.git/` — all commits, branches, tags"
              ],
              [
                "`HEAD`",
                "Pointer to current commit; usually points at a branch"
              ],
              [
                "Branch",
                "Lightweight movable pointer to a commit"
              ],
              [
                "`origin`",
                "Default name of the remote you cloned from"
              ],
              [
                "Fast-forward",
                "Merge where the branch pointer just slides forward (no merge commit)"
              ],
              [
                "Detached HEAD",
                "HEAD points directly at a commit, not a branch"
              ]
            ]
          }
        ]
      },
      {
        "h": "Setup & Config",
        "blocks": [
          {
            "kind": "table",
            "cols": [
              "Command",
              "Purpose"
            ],
            "rows": [
              [
                "`git init`",
                "Create a new repo in current dir (`.git/`)"
              ],
              [
                "`git clone <url> [dir]`",
                "Copy remote repo + full history, sets up `origin`"
              ],
              [
                "`git config --global user.name \"..\"`",
                "Set commit author name (all repos)"
              ],
              [
                "`git config --global user.email \"..\"`",
                "Set commit author email"
              ],
              [
                "`git config --local ..`",
                "Per-repo override (in `.git/config`)"
              ],
              [
                "`git config --list`",
                "Show effective config"
              ]
            ]
          },
          {
            "kind": "code",
            "lang": "bash",
            "caption": "Init, identity, and clone via HTTPS or SSH (Artemis)",
            "code": "# New repo\ngit init\n\n# Identity (do this once per machine)\ngit config --global user.name \"Ada Lovelace\"\ngit config --global user.email \"ada@tum.de\"\n\n# Clone over HTTPS\ngit clone https://github.com/user/repo.git\n\n# Clone over SSH (Artemis homework — needs an SSH key added to Artemis first)\ngit clone git@bitbucket.ase.in.tum.de:some/exercise-ada.git myexercise\n\n# --- SSH key setup (one-time) ---\nssh-keygen -t ed25519 -C \"ada@tum.de\"     # press Enter for defaults\ncat ~/.ssh/id_ed25519.pub                   # copy this PUBLIC key into Artemis > Account > SSH Keys\nssh -T git@bitbucket.ase.in.tum.de         # test the connection"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "**SSH vs HTTPS URL forms**: SSH uses `git@host:path/repo.git` (colon, no `//`); HTTPS uses `https://host/path/repo.git`. Cloning Artemis homework by SSH requires your **public** key (`.pub`) uploaded to Artemis — never share the private key. Wrong key/URL scheme gives `Permission denied (publickey)`."
          }
        ]
      },
      {
        "h": "Snapshotting — add, status, commit, diff",
        "blocks": [
          {
            "kind": "table",
            "cols": [
              "Command",
              "Purpose"
            ],
            "rows": [
              [
                "`git status`",
                "Show staged, unstaged, untracked files"
              ],
              [
                "`git status -s`",
                "Short format (`XY path`)"
              ],
              [
                "`git add <file>`",
                "Stage a file"
              ],
              [
                "`git add .` / `git add -A`",
                "Stage all changes in tree"
              ],
              [
                "`git add -p`",
                "Interactively stage hunks"
              ],
              [
                "`git commit -m \"msg\"`",
                "Commit staged snapshot"
              ],
              [
                "`git commit -am \"msg\"`",
                "Stage all **tracked** modified files + commit"
              ],
              [
                "`git commit --amend`",
                "Replace last commit (edit msg / add files)"
              ],
              [
                "`git diff`",
                "Unstaged changes (working dir vs index)"
              ],
              [
                "`git diff --staged`",
                "Staged changes (index vs HEAD) — aka `--cached`"
              ],
              [
                "`git diff HEAD`",
                "All changes vs last commit"
              ],
              [
                "`git rm <file>`",
                "Delete + stage removal"
              ],
              [
                "`git mv a b`",
                "Rename + stage"
              ]
            ]
          },
          {
            "kind": "code",
            "lang": "bash",
            "caption": "Typical snapshot cycle",
            "code": "git status -s                 # what changed?\ngit add src/Main.java         # stage one file\ngit add .                     # or stage everything\ngit diff --staged             # review exactly what will be committed\ngit commit -m \"Add greeting feature\"\n\n# Fix the message / forgot a file — amend the LAST commit (only if not pushed!)\ngit add forgotten.java\ngit commit --amend -m \"Add greeting feature and helper\""
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "`git diff` (no flag) shows **working dir vs index (staged)** — it shows nothing for changes you already `git add`-ed. To see staged changes use `git diff --staged` / `--cached`. Mixing these two up is the classic diff trap. `git commit -am` only stages **tracked** files — brand-new untracked files still need an explicit `git add`."
          }
        ]
      },
      {
        "h": "Branching — branch, switch, checkout, merge",
        "blocks": [
          {
            "kind": "table",
            "cols": [
              "Command",
              "Purpose"
            ],
            "rows": [
              [
                "`git branch`",
                "List local branches (`*` = current)"
              ],
              [
                "`git branch -a`",
                "List local + remote-tracking branches"
              ],
              [
                "`git branch <name>`",
                "Create branch (does NOT switch)"
              ],
              [
                "`git switch <name>`",
                "Switch to branch (modern)"
              ],
              [
                "`git switch -c <name>`",
                "Create + switch (modern)"
              ],
              [
                "`git checkout <name>`",
                "Switch (classic)"
              ],
              [
                "`git checkout -b <name>`",
                "Create + switch (classic)"
              ],
              [
                "`git branch -d <name>`",
                "Delete merged branch"
              ],
              [
                "`git branch -D <name>`",
                "Force-delete unmerged branch"
              ],
              [
                "`git branch -m old new`",
                "Rename branch"
              ],
              [
                "`git merge <branch>`",
                "Merge `<branch>` into current"
              ],
              [
                "`git merge --no-ff <b>`",
                "Force a merge commit even if FF possible"
              ],
              [
                "`git merge --abort`",
                "Cancel an in-progress conflicted merge"
              ]
            ]
          },
          {
            "kind": "code",
            "lang": "bash",
            "caption": "Feature branch workflow + merge",
            "code": "git switch -c feature/login      # create + switch (or: git checkout -b feature/login)\n# ... edit, add, commit on the branch ...\ngit commit -am \"Implement login\"\n\ngit switch main                  # back to main\ngit merge feature/login          # fast-forward if main hasn't moved\n\n# Keep an explicit merge commit for history clarity:\ngit merge --no-ff feature/login -m \"Merge login feature\"\n\ngit branch -d feature/login      # cleanup after merge"
          },
          {
            "kind": "code",
            "lang": "text",
            "caption": "Fast-forward vs merge commit",
            "code": "Fast-forward — main had NO new commits since the branch point:\n\n  before:   A---B---C   (feature)          after 'git merge feature' on main:\n            ^                                A---B---C   (main, feature)\n           main                             main just slid A -> C : linear, no merge commit\n\nMerge commit — main ALSO advanced (or --no-ff forces it):\n\n  before:   A---B---C   (feature)          after 'git merge feature' on main:\n             \\                               A---B---C\n              D   (main)                       \\       \\\n                                                D-------M   (main)   M = merge commit, 2 parents"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "A **fast-forward** happens only when the target branch (e.g. `main`) has **no new commits** since the feature branched — Git just slides the pointer forward, leaving a **linear** history with **no merge commit**. If both branches advanced, Git must create a **merge commit** (a 3-way merge). Use `--no-ff` to force a merge commit even when FF is possible (preserves feature-branch topology)."
          }
        ]
      },
      {
        "h": "Merge Conflicts — worked walkthrough",
        "blocks": [
          {
            "kind": "text",
            "md": "A **conflict** occurs when the same lines were changed differently on both branches (or a file was edited on one side and deleted on the other). Git pauses the merge, marks the file with **conflict markers**, and waits for you to resolve, stage, and commit."
          },
          {
            "kind": "code",
            "lang": "text",
            "caption": "Conflict marker anatomy inside the file",
            "code": "<<<<<<< HEAD            (your current branch's version)\nint tax = price * 19;\n=======                 (divider)\nint tax = price * 7;\n>>>>>>> feature/rates   (the incoming branch's version)"
          },
          {
            "kind": "code",
            "lang": "bash",
            "caption": "End-to-end conflict resolution",
            "code": "git switch main\ngit merge feature/rates\n# Auto-merging Tax.java\n# CONFLICT (content): Merge conflict in Tax.java\n# Automatic merge failed; fix conflicts and then commit the result.\n\ngit status                       # lists 'both modified: Tax.java'\n\n# 1. Open Tax.java, remove <<<<<<< ======= >>>>>>> markers,\n#    keep the correct/combined code:\n#        int tax = price * 19;   (chosen final line)\n\n# 2. Stage the resolved file to mark the conflict resolved\ngit add Tax.java\n\n# 3. Complete the merge (opens editor with default merge message)\ngit commit                       # or: git commit -m \"Merge feature/rates\"\n\n# --- Bail out entirely if you want to start over ---\ngit merge --abort                # restores pre-merge state\n\n# --- Take one whole side without hand-editing ---\ngit checkout --ours   Tax.java   # keep current branch's version\ngit checkout --theirs Tax.java   # keep incoming branch's version\ngit add Tax.java"
          },
          {
            "kind": "callout",
            "tone": "warn",
            "md": "During a merge, **`--ours` = the branch you are ON** (e.g. `main`) and **`--theirs` = the branch being merged in**. During a **rebase this is swapped** (ours = the branch you're replaying onto, theirs = your commits) because rebase replays your commits on top of the other branch. This reversal is a favorite trap."
          }
        ]
      },
      {
        "h": "Rebase — replay commits & merge-vs-rebase",
        "blocks": [
          {
            "kind": "text",
            "md": "**Rebase** moves your commits to a new base, **rewriting** them with new SHAs, producing **linear** history (no merge commit). **Merge** preserves the true branching topology with a merge commit. Use rebase to tidy **local** work before pushing; use merge to integrate **shared** branches."
          },
          {
            "kind": "table",
            "cols": [
              "",
              "Merge",
              "Rebase"
            ],
            "rows": [
              [
                "History",
                "Non-linear, keeps merge commit",
                "Linear, no merge commit"
              ],
              [
                "Commit SHAs",
                "Unchanged",
                "Rewritten (new hashes)"
              ],
              [
                "Safe on pushed/shared?",
                "Yes",
                "No — rewrites history"
              ],
              [
                "Traceability",
                "Shows when/where integrated",
                "Cleaner but loses branch context"
              ],
              [
                "Command",
                "`git merge feature`",
                "`git rebase main`"
              ]
            ]
          },
          {
            "kind": "code",
            "lang": "bash",
            "caption": "Rebase feature onto updated main",
            "code": "git switch feature\ngit rebase main            # replay feature's commits on top of main's tip\n# conflicts? fix file, then:\ngit add <file>\ngit rebase --continue      # (or --abort to bail, --skip to drop a commit)\n\n# Now main can fast-forward:\ngit switch main\ngit merge feature          # clean FF, linear history\n\n# Rebase ONTO a different base (move commits between branches):\n# take commits that are on 'topic' since 'oldbase' and replant on 'newbase'\ngit rebase --onto newbase oldbase topic\n\n# Interactive rebase — squash/reword/reorder last 3 commits:\ngit rebase -i HEAD~3\n#   pick   a1b2c3 Add parser\n#   squash d4e5f6 fix typo        (fold into previous commit)\n#   reword 789abc Add tests       (edit this commit's message)"
          },
          {
            "kind": "code",
            "lang": "text",
            "caption": "Before/after rebase",
            "code": "Before:  A---B---C  main                After rebase (feature onto main):\n              \\                          A---B---C  main\n               D---E  feature                     \\\n                                                    D'--E'  feature   (D',E' = new SHAs)"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "**Golden rule of rebasing: never rebase commits that exist outside your local repo** (i.e. already pushed to a shared branch). Rewriting shared history forces teammates into painful re-syncs. On the exam: if a branch is described as pushed/shared, choose **merge** or **revert**, not rebase/reset."
          }
        ]
      },
      {
        "h": "Remotes — fetch, pull, push",
        "blocks": [
          {
            "kind": "table",
            "cols": [
              "Command",
              "Purpose"
            ],
            "rows": [
              [
                "`git remote -v`",
                "List remotes + URLs"
              ],
              [
                "`git remote add <name> <url>`",
                "Add a remote (e.g. `origin`)"
              ],
              [
                "`git remote remove <name>`",
                "Remove a remote"
              ],
              [
                "`git fetch [origin]`",
                "Download commits, DON'T merge"
              ],
              [
                "`git pull`",
                "`fetch` + `merge` into current branch"
              ],
              [
                "`git pull --rebase`",
                "`fetch` + `rebase` (linear)"
              ],
              [
                "`git push`",
                "Upload current branch to its upstream"
              ],
              [
                "`git push -u origin <branch>`",
                "Push + set upstream (first time)"
              ],
              [
                "`git push origin --delete <b>`",
                "Delete a remote branch"
              ],
              [
                "`git push --tags`",
                "Push tags (not pushed by default)"
              ]
            ]
          },
          {
            "kind": "code",
            "lang": "bash",
            "caption": "Wire up a remote and sync",
            "code": "git remote add origin git@github.com:ada/repo.git\ngit remote -v\n\n# First push of a new branch — set the upstream with -u:\ngit push -u origin main         # later just 'git push' / 'git pull' work\n\n# Get remote changes without touching your working branch:\ngit fetch origin\ngit log --oneline main..origin/main   # what's incoming\ngit merge origin/main                 # or: git rebase origin/main\n\n# Shorthand: fetch + integrate in one step\ngit pull                # = fetch + merge\ngit pull --rebase       # = fetch + rebase (avoids merge commits on sync)"
          },
          {
            "kind": "callout",
            "tone": "tip",
            "md": "`git fetch` is always safe — it only updates remote-tracking branches (`origin/main`) and never changes your working files. Prefer `fetch` + inspect + `merge`/`rebase` over a blind `pull` when you want to see what's incoming first."
          }
        ]
      },
      {
        "h": "Inspection — log, diff, blame, show",
        "blocks": [
          {
            "kind": "table",
            "cols": [
              "Command",
              "Purpose"
            ],
            "rows": [
              [
                "`git log`",
                "Full commit history"
              ],
              [
                "`git log --oneline`",
                "One line per commit (short SHA + subject)"
              ],
              [
                "`git log --oneline --graph --all`",
                "ASCII graph of all branches"
              ],
              [
                "`git log -p`",
                "Show patch (diff) per commit"
              ],
              [
                "`git log --stat`",
                "Files changed + line counts"
              ],
              [
                "`git log -n 5`",
                "Last 5 commits"
              ],
              [
                "`git log --author=\"Ada\"`",
                "Filter by author"
              ],
              [
                "`git show <sha>`",
                "Show a commit's diff + metadata"
              ],
              [
                "`git blame <file>`",
                "Who last changed each line"
              ],
              [
                "`git diff A..B`",
                "Diff between two commits/branches"
              ]
            ]
          },
          {
            "kind": "code",
            "lang": "bash",
            "caption": "The go-to history view",
            "code": "git log --oneline --graph --all --decorate\n# * a1b2c3 (HEAD -> main, origin/main) Merge feature/login\n# |\\\n# | * f4e5d6 (feature/login) Implement login\n# |/\n# * 9c8b7a Initial commit\n\ngit show HEAD           # last commit's full diff\ngit diff main..feature  # what feature adds over main"
          }
        ]
      },
      {
        "h": "Undoing — restore, reset, revert, stash",
        "blocks": [
          {
            "kind": "table",
            "cols": [
              "Command",
              "Effect",
              "Working dir",
              "Index"
            ],
            "rows": [
              [
                "`git restore <file>`",
                "Discard unstaged changes to file",
                "reverted",
                "—"
              ],
              [
                "`git restore --staged <f>`",
                "Unstage (keep edits)",
                "kept",
                "reverted"
              ],
              [
                "`git reset --soft <c>`",
                "Move branch ptr only",
                "kept",
                "kept"
              ],
              [
                "`git reset --mixed <c>`",
                "Move ptr + unstage (default)",
                "kept",
                "reset"
              ],
              [
                "`git reset --hard <c>`",
                "Move ptr, wipe changes",
                "LOST",
                "reset"
              ],
              [
                "`git revert <c>`",
                "New commit undoing `<c>`",
                "safe",
                "safe"
              ],
              [
                "`git stash push`",
                "Shelve changes, clean tree",
                "cleaned",
                "cleaned"
              ],
              [
                "`git stash pop`",
                "Reapply latest stash",
                "restored",
                "—"
              ]
            ]
          },
          {
            "kind": "code",
            "lang": "bash",
            "caption": "Common undo scenarios (memorize these)",
            "code": "# Undo last commit, KEEP changes staged:\ngit reset --soft HEAD~1\n\n# Undo last commit, KEEP changes but UNSTAGE them (default):\ngit reset --mixed HEAD~1     # or just: git reset HEAD~1\n\n# Undo last commit and THROW AWAY changes (destructive!):\ngit reset --hard HEAD~1\n\n# Discard unstaged edits to a file:\ngit restore Main.java\n\n# Unstage a file but keep the edits:\ngit restore --staged Main.java   # or: git reset Main.java\n\n# Safely undo a PUSHED commit (creates a new inverse commit):\ngit revert HEAD\n\n# Shelve WIP to switch branches, then restore:\ngit stash push -m \"wip parser\"\ngit switch main\n# ... do stuff ...\ngit switch feature\ngit stash pop           # reapply + drop; 'git stash list' to see all"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "Memorize the reset table: **`--soft` keeps index AND working dir** (changes stay staged), **`--mixed` keeps working dir only** (changes unstaged), **`--hard` keeps nothing** (changes destroyed). Only `--hard` can lose work. For undoing something **already pushed**, use **`revert`** (safe, adds a commit) — never `reset --hard` + force-push on a shared branch."
          }
        ]
      },
      {
        "h": "Advanced — cherry-pick, tag, reflog, HEAD notation",
        "blocks": [
          {
            "kind": "table",
            "cols": [
              "Command",
              "Purpose"
            ],
            "rows": [
              [
                "`git cherry-pick <sha>`",
                "Apply one commit onto current branch"
              ],
              [
                "`git tag`",
                "List tags"
              ],
              [
                "`git tag v1.0`",
                "Lightweight tag on HEAD"
              ],
              [
                "`git tag -a v1.0 -m \"..\"`",
                "Annotated tag (author, date, msg)"
              ],
              [
                "`git tag -d v1.0`",
                "Delete tag"
              ],
              [
                "`git reflog`",
                "Log of where HEAD has been (recovery!)"
              ],
              [
                "`git clean -fd`",
                "Delete untracked files + dirs"
              ]
            ]
          },
          {
            "kind": "code",
            "lang": "bash",
            "caption": "Cherry-pick, tags, and recovery via reflog",
            "code": "# Grab a single bugfix commit from another branch:\ngit cherry-pick 9f8e7d6\n\n# Release tags:\ngit tag -a v1.0 -m \"First release\"\ngit push origin v1.0        # tags aren't pushed by default\n\n# Recover a 'lost' commit after a bad reset --hard:\ngit reflog                  # find the SHA, e.g. a1b2c3 HEAD@{1}\ngit reset --hard a1b2c3     # or: git branch recovered a1b2c3"
          },
          {
            "kind": "table",
            "cols": [
              "Ref",
              "Means"
            ],
            "rows": [
              [
                "`HEAD`",
                "Current commit"
              ],
              [
                "`HEAD~1` / `HEAD^` / `HEAD~`",
                "Parent (1 back, first-parent)"
              ],
              [
                "`HEAD~2`",
                "Grandparent (2 first-parent generations back)"
              ],
              [
                "`HEAD^2`",
                "**Second** parent of a merge commit"
              ],
              [
                "`HEAD@{2}`",
                "Where HEAD was 2 moves ago (reflog)"
              ],
              [
                "`main..feature`",
                "Commits on `feature` not on `main`"
              ]
            ]
          },
          {
            "kind": "callout",
            "tone": "tip",
            "md": "**`git reflog` is your safety net.** Reset, rebase, and deleted-branch tips all leave reflog entries. By default reachable reflog entries persist ~90 days and unreachable ones ~30 days, so a mistaken `reset --hard` is almost always recoverable: `git reflog` shows the prior HEAD SHA to restore."
          }
        ]
      },
      {
        "h": ".gitignore",
        "blocks": [
          {
            "kind": "text",
            "md": "`.gitignore` lists patterns for **untracked** files Git should ignore. It does **not** affect files already tracked — you must `git rm --cached <file>` to stop tracking something already committed. Patterns are gitignore-glob, one per line."
          },
          {
            "kind": "code",
            "lang": "bash",
            "caption": ".gitignore syntax (Java/Gradle project)",
            "code": "# Comment line\n*.class            # ignore all compiled classes\n*.log              # any .log file, any dir\nbuild/             # trailing slash = directory only\n.gradle/\n!important.log      # '!' negates — DO track this despite *.log\n/target            # leading slash = repo-root-relative only\ndoc/**/tmp         # ** matches nested dirs\n.idea/\n.env"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "`.gitignore` only ignores **untracked** files. If a file is **already committed**, adding it to `.gitignore` does nothing — stop tracking it with `git rm --cached <file>` then commit. Order matters: a later `!pattern` can re-include a file excluded by an earlier pattern, but you cannot re-include a file if its parent directory is already excluded."
          }
        ]
      },
      {
        "h": "Worked Exam Task — full solution",
        "blocks": [
          {
            "kind": "callout",
            "tone": "exam",
            "md": "**Task**: You cloned an Artemis exercise. On `main` there is `Calc.java`. (a) Create a branch `feature/multiply`, add a `multiply` method, commit. (b) Meanwhile `main` also changed the same method region, so merging conflicts — resolve keeping both methods. (c) You realize the commit message on the feature branch had a typo — fix it before it was pushed. (d) Push the feature branch to `origin` for the first time. Give the exact commands."
          },
          {
            "kind": "code",
            "lang": "bash",
            "caption": "(a) Branch + implement + commit (with typo)",
            "code": "git switch -c feature/multiply\n# edit Calc.java, add the multiply method\ngit add Calc.java\ngit commit -m \"Add multiplly method\"        # note the typo, fixed in (c)"
          },
          {
            "kind": "code",
            "lang": "java",
            "caption": "Calc.java after resolving the conflict in (b) — both methods kept",
            "code": "public class Calc {\n    public int add(int a, int b) {\n        return a + b;\n    }\n\n    public int multiply(int a, int b) {   // from feature/multiply\n        return a * b;\n    }\n\n    public int subtract(int a, int b) {   // from main\n        return a - b;\n    }\n}"
          },
          {
            "kind": "code",
            "lang": "bash",
            "caption": "(c) fix the typo, then (b) merge & resolve, then (d) push",
            "code": "# (c) The typo is on the CURRENT TIP commit and it is NOT yet pushed,\n#     so the simplest safe rewrite is --amend (no rebase needed):\ngit commit --amend -m \"Add multiply method\"\n\n# (b) Now merge main into feature/multiply and resolve the conflict:\ngit merge main\n# CONFLICT (content): Merge conflict in Calc.java\n# -> open Calc.java, delete <<<<<<< ======= >>>>>>> markers,\n#    keep BOTH multiply() and subtract() (see Java block above)\ngit add Calc.java\ngit commit -m \"Merge main into feature/multiply\"\n\n# (d) First push of the branch — set upstream with -u:\ngit push -u origin feature/multiply"
          },
          {
            "kind": "callout",
            "tone": "warn",
            "md": "**Fix the typo while the multiply commit is still the branch tip.** Because it is unpushed, `git commit --amend` is the simplest safe rewrite. If you only notice the typo AFTER creating the merge commit, that commit is no longer the tip — do **not** run a plain `git rebase -i HEAD~2`: rebase linearizes and would **drop the merge commit** (losing `main`'s `subtract()`). To reword a pre-merge commit safely, use `git rebase -i --rebase-merges HEAD~2` (the `--rebase-merges` flag re-creates the merge). `amend`/`rebase` are safe here only because nothing was pushed yet."
          },
          {
            "kind": "text",
            "md": "Key decision points the grader checks: used `switch -c`/`checkout -b` to branch; fixed the **unpushed** typo with **`--amend`** (or `rebase -i --rebase-merges ... reword` if done after the merge) rather than a destructive rewrite of shared history; **staged then committed** the resolved file to finish the merge, keeping **both** methods; and used **`push -u`** because it is the branch's first push."
          }
        ]
      }
    ]
  },
  {
    "id": "docker",
    "title": "Docker",
    "tagline": "Build, ship, and run apps in containers — images, layers, the canonical EIST Flask Dockerfile, CLI, Compose, volumes, multi-stage builds, and when to reach for Kubernetes.",
    "examTips": [
      "**Order COPY by change frequency**: `COPY requirements.txt .` + `RUN pip install` BEFORE `COPY . .`. Editing your source then only busts the last layers, so the pip-install layer stays cached. Reversing the two lines is the classic trap — every code change re-installs all dependencies.",
      "**`docker run -p HOST:CONTAINER`** — left is host, right is container. `EXPOSE 5000` is pure documentation; it does NOT publish the port. Without `-p 5000:5000` nothing is reachable from the host even though the app listens inside.",
      "**`CMD` vs `ENTRYPOINT`**: `CMD` is fully overridden by args after `docker run img ...`; `ENTRYPOINT` is the fixed executable and run-args become its arguments. Use exec form `[\"python\",\"app.py\"]` (no shell, correct signal handling), never shell form `python app.py`.",
      "**Non-root** (the #1 best-practice deduction): create a group+user (`addgroup -S`/`adduser -S`). The EIST example switches `USER app` **early** and installs with `pip install --user` (packages go to the user's `~/.local`). Alternative: install system-wide as root, then `USER app` just before `CMD`. What actually fails is a system-wide `pip install` (no `--user`) run as a non-root user.",
      "**Image vs container**: image = immutable read-only template (layers); container = a running (or stopped) writable instance. `docker images` lists images, `docker ps` lists containers. `docker rmi` removes images, `docker rm` removes containers.",
      "**`ADD` vs `COPY`**: prefer `COPY` (plain file copy). `ADD` additionally auto-extracts local tar archives and can fetch URLs — surprising side effects, so only use it when you actually want tar extraction.",
      "**Kubernetes overhead is ~2GB RAM** — the exam's decision axis: use K8s for many microservices, high availability, variable/bursty load, multiple teams, canary/blue-green, or multi-cloud. For a monolith, 1-3 services, a small team (<5 devs), or the learning phase, use Docker Compose / PaaS / serverless instead.",
      "**Data is ephemeral**: a container's writable layer dies with `docker rm`. Persist DB data in a **named volume** (`-v dbdata:/var/lib/postgresql/data`); use a **bind mount** (`-v \"$PWD\":/app`) to live-edit source in dev. `docker compose down` keeps named volumes; `down -v` also deletes them."
    ],
    "sections": [
      {
        "h": "Big picture: build → ship → run",
        "blocks": [
          {
            "kind": "text",
            "md": "Docker packages an app plus all its dependencies into a **container** so it runs identically on any host with a Docker engine — solving *works on my machine*. Three verbs: **build** an image from a `Dockerfile`, **ship** it by `push`/`pull` through a **Registry** (Docker Hub, GitHub Container Registry, a private registry), and **run** it as a container."
          },
          {
            "kind": "table",
            "cols": [
              "Term",
              "Meaning"
            ],
            "rows": [
              [
                "**Image**",
                "Immutable, read-only template built from a `Dockerfile`. Made of stacked **layers**. Identified by name:tag (e.g. `myapp:1.0`) and a content hash."
              ],
              [
                "**Container**",
                "A running (or stopped) writable **instance** of an image. Many containers can share one image. Gets a thin writable layer on top."
              ],
              [
                "**Dockerfile**",
                "Text recipe of instructions; each instruction that changes the filesystem creates one **layer**."
              ],
              [
                "**Registry**",
                "Store/distribute images. `docker push` uploads, `docker pull` downloads. Default is Docker Hub."
              ],
              [
                "**Layer**",
                "One filesystem diff. Cached and shared between images; the unit of the **build cache**."
              ]
            ]
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "Know the exact difference cold: an **image** is the template, a **container** is a live instance. `docker images` vs `docker ps`; `docker rmi` (remove image) vs `docker rm` (remove container). Examiners love asking which command targets which. Containers virtualize at the **OS level** (share the host kernel) — lighter than a VM, which virtualizes hardware."
          }
        ]
      },
      {
        "h": "THE canonical Dockerfile (Flask) — line by line",
        "blocks": [
          {
            "kind": "code",
            "lang": "dockerfile",
            "caption": "Dockerfile — the exact EIST L09 Flask example",
            "code": "FROM python:3.11-alpine          # 1. base image: minimal Python 3.11 on Alpine Linux\n\nWORKDIR /app                     # 2. set working dir; created if absent; all following\n                                 #    COPY/RUN/CMD run relative to /app\n\nRUN addgroup -S app \\            # 3. create a system group 'app' ...\n    && adduser  -S app -G app    #    ... and a system user 'app' in it (least privilege)\n\nUSER app                         # 4. drop root NOW; everything below runs as 'app'\n\nCOPY requirements.txt .          # 5. copy ONLY the dependency manifest first (cache!)\nRUN pip install --user --no-cache-dir -r requirements.txt   # 6. install into ~/.local\n\nCOPY . .                         # 7. now copy the rest of the source (changes often)\n\nEXPOSE 5000                      # 8. DOCUMENTS the listening port (does not publish it)\n\nCMD [\"python\", \"app.py\"]         # 9. default process to run; exec form (no shell)"
          },
          {
            "kind": "table",
            "cols": [
              "Line",
              "Why it is there"
            ],
            "rows": [
              [
                "`FROM python:3.11-alpine`",
                "Chooses the **base image**. `alpine` = tiny (~50MB) so the final image is small and has less attack surface."
              ],
              [
                "`WORKDIR /app`",
                "Sets the working directory; auto-created. Avoids `cd` and keeps paths clean and absolute."
              ],
              [
                "`addgroup`/`adduser` (`-S` = system)",
                "Creates a non-login **group + user** so we can stop running as root — least privilege best practice."
              ],
              [
                "`USER app`",
                "Switches to the unprivileged user **immediately**. Works here because installs use `pip install --user` (writes to the user's home), and `COPY` runs as root internally regardless of `USER`."
              ],
              [
                "`COPY requirements.txt .`",
                "Copies **only** the manifest first so the expensive install layer is cached independently of source edits."
              ],
              [
                "`RUN pip install --user --no-cache-dir ...`",
                "Installs dependencies in their **own layer**. `--user` installs to `~/.local` (owned by `app`, so no root needed); `--no-cache-dir` keeps the image smaller."
              ],
              [
                "`COPY . .`",
                "Copies application source. Placed **after** install because source changes far more often than deps."
              ],
              [
                "`EXPOSE 5000`",
                "**Documentation** of the listening port for humans/tools. Does NOT open it to the host."
              ],
              [
                "`CMD [\"python\",\"app.py\"]`",
                "The default command; **exec form** (JSON array) → PID 1 is python directly, so signals (Ctrl-C, `docker stop`) reach it."
              ]
            ]
          },
          {
            "kind": "code",
            "lang": "bash",
            "caption": "Build and run it",
            "code": "# build: -t tags the image 'flaskapp'; '.' is the build context (dir with Dockerfile)\ndocker build -t flaskapp .\n\n# run: -p HOST:CONTAINER maps host 5000 -> container 5000\ndocker run -p 5000:5000 flaskapp\n\n# now http://localhost:5000 reaches the Flask app inside the container"
          },
          {
            "kind": "callout",
            "tone": "warn",
            "md": "Two valid non-root patterns — do not conflate them. **(a) EIST style:** switch `USER app` early and install with `pip install --user`, which writes packages into the user's home (`~/.local`), a directory `app` owns. **(b) Root-then-drop:** keep root through a system-wide `RUN pip install`, then `USER app` just before `CMD`. The build only fails with *permission denied* if you drop to a non-root user and then run a **system-wide** `pip install` (no `--user`). Note `COPY` itself always works after `USER` because it copies as root internally (files land root-owned but world-readable)."
          }
        ]
      },
      {
        "h": "Layers & the build cache — why COPY requirements first",
        "blocks": [
          {
            "kind": "text",
            "md": "Every `FROM`/`RUN`/`COPY`/`ADD` creates a **layer**. On rebuild Docker reuses a cached layer **only if that instruction and all layers before it are unchanged**. The moment one layer changes, every layer after it is rebuilt. So put what changes **least** (dependencies) early and what changes **most** (source code) late."
          },
          {
            "kind": "code",
            "lang": "dockerfile",
            "caption": "WRONG order — kills the cache",
            "code": "COPY . .                                 # any source edit invalidates this layer ...\nRUN pip install -r requirements.txt      # ... so pip re-installs EVERYTHING every build"
          },
          {
            "kind": "code",
            "lang": "dockerfile",
            "caption": "RIGHT order — cache-friendly",
            "code": "COPY requirements.txt .                  # changes rarely\nRUN pip install -r requirements.txt      # cached until requirements.txt changes\nCOPY . .                                 # source edits only bust this cheap layer"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "Classic exam question: *You change one line of `app.py` and rebuild — why is it slow / how do you fix it?* Answer: the `COPY . .` came before `pip install`, so the edit invalidates the install layer. Fix by copying `requirements.txt` and running `pip install` **before** `COPY . .`. Use a `.dockerignore` (excluding `.git`, `__pycache__`, `venv`) to keep the build context small and stop noise from busting the cache."
          }
        ]
      },
      {
        "h": "Dockerfile instruction reference",
        "blocks": [
          {
            "kind": "table",
            "cols": [
              "Instruction",
              "Purpose / note"
            ],
            "rows": [
              [
                "`FROM img:tag`",
                "Base image; first non-comment instruction. Multi-stage: `FROM img AS builder`."
              ],
              [
                "`WORKDIR /path`",
                "Set working dir for later instructions (auto-created)."
              ],
              [
                "`COPY src dst`",
                "Copy files from build context into the image. **Preferred** for plain copies. `--chown=user:group` sets ownership."
              ],
              [
                "`ADD src dst`",
                "Like `COPY` but also auto-extracts local tar archives and can fetch URLs. Use only when you need that."
              ],
              [
                "`RUN cmd`",
                "Execute a command at **build time**, creating a new layer (e.g. install packages)."
              ],
              [
                "`ENV KEY=val`",
                "Set an environment variable available at build AND runtime."
              ],
              [
                "`ARG KEY=val`",
                "Build-time-only variable, passed via `--build-arg`. Not present at runtime."
              ],
              [
                "`EXPOSE port`",
                "**Documents** the listening port. Does not publish — you still need `-p`."
              ],
              [
                "`USER name`",
                "Run subsequent `RUN`/`CMD`/`ENTRYPOINT` (and the container) as this user (drop root). Does not change `COPY`'s default ownership."
              ],
              [
                "`CMD [\"a\",\"b\"]`",
                "**Default** command/args; overridden by args after `docker run img ...`. Only the last `CMD` takes effect."
              ],
              [
                "`ENTRYPOINT [\"a\"]`",
                "Fixed executable; run-time args are **appended** to it. Combine with `CMD` for default args."
              ],
              [
                "`VOLUME /data`",
                "Declare a mount point for persistent/external data (data outlives the container)."
              ],
              [
                "`HEALTHCHECK CMD ...`",
                "Command Docker runs to mark the container healthy/unhealthy."
              ]
            ]
          },
          {
            "kind": "code",
            "lang": "dockerfile",
            "caption": "CMD vs ENTRYPOINT — the interaction",
            "code": "ENTRYPOINT [\"python\", \"app.py\"]   # fixed program\nCMD [\"--port\", \"5000\"]             # default args, overridable\n# docker run img               -> python app.py --port 5000\n# docker run img --port 8080   -> python app.py --port 8080   (CMD replaced)"
          }
        ]
      },
      {
        "h": "docker CLI command reference",
        "blocks": [
          {
            "kind": "table",
            "cols": [
              "Command",
              "What it does / example"
            ],
            "rows": [
              [
                "`docker build -t name .`",
                "Build image `name` from Dockerfile in `.` (the build context)."
              ],
              [
                "`docker run -p 5000:5000 name`",
                "Create + start a container; map host:container ports. Add `-d` (detached), `--name web`, `-e K=V` (env), `--restart unless-stopped`."
              ],
              [
                "`docker ps`",
                "List **running** containers. `docker ps -a` includes stopped ones."
              ],
              [
                "`docker images`",
                "List local **images** (name, tag, size, id)."
              ],
              [
                "`docker exec -it web sh`",
                "Run a command inside a running container (`-it` = interactive TTY; Alpine has `sh`, not `bash`)."
              ],
              [
                "`docker logs web`",
                "Show a container's stdout/stderr. `-f` to follow."
              ],
              [
                "`docker stop web` / `docker start web`",
                "Gracefully stop / restart a container."
              ],
              [
                "`docker rm web`",
                "Remove a **stopped container**. `-f` force-removes a running one."
              ],
              [
                "`docker rmi name`",
                "Remove an **image**."
              ],
              [
                "`docker pull name:tag`",
                "Download an image from a registry."
              ],
              [
                "`docker tag src name:tag`",
                "Add a new tag (needed before pushing, e.g. `user/app:1.0`)."
              ],
              [
                "`docker push user/app:1.0`",
                "Upload a tagged image to a registry."
              ]
            ]
          },
          {
            "kind": "code",
            "lang": "bash",
            "caption": "Ship an image to a registry (tag → push)",
            "code": "docker build -t flaskapp .\ndocker tag flaskapp myuser/flaskapp:1.0     # registry-qualified name\ndocker login                                 # authenticate\ndocker push myuser/flaskapp:1.0              # upload\n# elsewhere:\ndocker pull myuser/flaskapp:1.0\ndocker run -d -p 5000:5000 myuser/flaskapp:1.0"
          }
        ]
      },
      {
        "h": "docker-compose.yml — multi-container apps",
        "blocks": [
          {
            "kind": "text",
            "md": "**Docker Compose** defines and runs a multi-container app from one YAML file. Ideal for 1-3 services on a single host (the recommended alternative to Kubernetes for small setups). `docker compose up -d` starts everything; `docker compose down` tears it down. Services reach each other by **service name** as hostname (built-in DNS)."
          },
          {
            "kind": "code",
            "lang": "text",
            "caption": "docker-compose.yml — Flask web + Postgres",
            "code": "services:\n  web:\n    build: .                    # build from local Dockerfile\n    ports:\n      - \"5000:5000\"            # host:container\n    environment:\n      - DATABASE_URL=postgresql://app:secret@db:5432/appdb\n    depends_on:\n      - db                      # start db first (start order only)\n    restart: unless-stopped\n\n  db:\n    image: postgres:16-alpine   # pull prebuilt image\n    environment:\n      - POSTGRES_USER=app\n      - POSTGRES_PASSWORD=secret\n      - POSTGRES_DB=appdb\n    volumes:\n      - dbdata:/var/lib/postgresql/data   # persist data across restarts\n\nvolumes:\n  dbdata:                       # named volume managed by Docker"
          },
          {
            "kind": "callout",
            "tone": "tip",
            "md": "In Compose the `web` service connects to Postgres at host `db` (the service name via built-in DNS), not `localhost`. **Caveat:** `depends_on` only controls **start order** — it does NOT wait for Postgres to be **ready** to accept connections (add a `healthcheck` + `depends_on: { db: { condition: service_healthy } }`, or retry in the app). Named **volumes** (`dbdata`) survive `docker compose down`; use `down -v` to also delete them. `restart: unless-stopped` brings a crashed service back but keeps it down if you deliberately stop it."
          }
        ]
      },
      {
        "h": "Volumes, bind mounts & housekeeping",
        "blocks": [
          {
            "kind": "text",
            "md": "A container's writable layer is **ephemeral** — deleted with the container (`docker rm`). To persist or share data you mount storage. Two main kinds: a **named volume** (Docker-managed — the default choice for databases) and a **bind mount** (maps a host directory in — ideal for live-reloading source in dev)."
          },
          {
            "kind": "table",
            "cols": [
              "Mount",
              "Syntax / note"
            ],
            "rows": [
              [
                "**Named volume**",
                "`docker run -v dbdata:/var/lib/postgresql/data ...` — Docker-managed under `/var/lib/docker/volumes`. Survives container removal. `docker volume create/ls/rm/prune`."
              ],
              [
                "**Bind mount**",
                "`docker run -v \"$PWD\":/app ...` (or `--mount type=bind,src=...,dst=...`). Maps a host dir into the container — host edits appear live. Great for dev."
              ],
              [
                "**tmpfs**",
                "`--tmpfs /tmp` — in-memory, never written to disk. For secrets / scratch data."
              ]
            ]
          },
          {
            "kind": "code",
            "lang": "bash",
            "caption": "Housekeeping & inspection",
            "code": "docker volume ls                 # list volumes\ndocker network ls                # list networks (bridge / host / none + user nets)\ndocker inspect web               # full JSON config of a container/image\ndocker stats                     # live CPU / memory / IO per container\ndocker system df                 # disk usage by images/containers/volumes\ndocker system prune -a           # remove unused images, containers, networks\ndocker volume prune              # remove unused (dangling) volumes"
          },
          {
            "kind": "callout",
            "tone": "info",
            "md": "`--restart` sets the **restart policy**: `no` (default), `on-failure[:max]`, `always`, `unless-stopped`. In production prefer `unless-stopped` so containers survive a daemon restart but stay down when you deliberately stop them. Anything you must keep goes in a **volume** — the writable layer is lost on `docker rm`."
          }
        ]
      },
      {
        "h": "Multi-stage builds — smaller images",
        "blocks": [
          {
            "kind": "text",
            "md": "A **multi-stage build** uses several `FROM` stages: a fat **builder** stage compiles/installs, then a slim **final** stage `COPY --from=builder` only the artifacts it needs. Build tools, compilers and caches are left behind → dramatically smaller, more secure final image."
          },
          {
            "kind": "code",
            "lang": "dockerfile",
            "caption": "Multi-stage build — Java Spring Boot (Gradle) with non-root runtime",
            "code": "# ---- Stage 1: build the jar (has JDK + Gradle, ~600MB) ----\nFROM gradle:8.7-jdk17 AS builder\nWORKDIR /src\nCOPY build.gradle settings.gradle ./\nCOPY src ./src\nRUN gradle bootJar --no-daemon           # produces build/libs/app.jar\n\n# ---- Stage 2: tiny runtime (JRE only, no Gradle/JDK) ----\nFROM eclipse-temurin:17-jre-alpine\nWORKDIR /app\nRUN addgroup -S app && adduser -S app -G app\nCOPY --from=builder /src/build/libs/*.jar app.jar   # copy ONLY the jar\nUSER app\nEXPOSE 8080\nENTRYPOINT [\"java\", \"-jar\", \"app.jar\"]"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "Key line: `COPY --from=builder <path> <dst>` pulls artifacts out of a named earlier stage. Only the **last** stage becomes the shipped image; everything in `builder` (JDK, Gradle, source, caches) is discarded. Because `bootJar` runs alone (not the plain `jar` task), exactly one jar matches the wildcard."
          }
        ]
      },
      {
        "h": "Orchestration & when to use Kubernetes",
        "blocks": [
          {
            "kind": "text",
            "md": "**Orchestration** automates deploying, scaling and managing many containers across many hosts (Netflix runs 700+ microservices — manual deployment does not scale). Core functions the exam expects: **scheduling** (decide which node runs which container), **service discovery** (find each other by name, not IP), **load balancing** (distribute traffic), **self-healing** (restart failed containers, replace unhealthy nodes), **scaling** (adjust container count with load), and **rolling updates** (zero-downtime deploys). Orchestrators: **Kubernetes** (Google — industry standard, most features), **Docker Swarm** (simpler, integrated with Docker), **AWS ECS**, **Nomad** (HashiCorp — lightweight)."
          },
          {
            "kind": "table",
            "cols": [
              "Use Kubernetes when…",
              "Do NOT use K8s (use Compose / VMs / PaaS / serverless) when…"
            ],
            "rows": [
              [
                "**Many services / microservices** (Netflix: 700+)",
                "A **monolith** or only **1-3 services** (often better with VMs)"
              ],
              [
                "**High availability** required (auto-failover)",
                "Small hobby / internal project"
              ],
              [
                "**Variable / bursty load** needing autoscale",
                "Steady low load; **limited resources** (~2GB RAM K8s overhead)"
              ],
              [
                "**Multiple teams** deploying independently (namespace isolation)",
                "A **small team** (<5 developers)"
              ],
              [
                "**Complex deployments**: canary / blue-green",
                "**Learning phase** — the added complexity isn't worth it"
              ],
              [
                "**Multi-cloud** portability (avoid vendor lock-in)",
                "A single host is enough → **Docker Compose**"
              ]
            ]
          },
          {
            "kind": "callout",
            "tone": "warn",
            "md": "K8s carries roughly **2GB of RAM** control-plane overhead plus steep operational complexity. For small apps that cost outweighs the benefit — the expected answer is **Docker Compose**, a **PaaS**, or **serverless**. Don't use Kubernetes just because it's popular; use it when the criteria above actually apply."
          }
        ]
      },
      {
        "h": "Worked exam task — full solution",
        "blocks": [
          {
            "kind": "text",
            "md": "**Task.** You are given a Python Flask app: `app.py` (listens on port `5000`) and `requirements.txt`. Write a production-quality `Dockerfile` that (a) uses a small base image, (b) is **cache-friendly** for dependency installs, (c) does **not run as root**, and (d) documents its port. Then give the commands to build the image as `webapp` and run it so the app is reachable at `http://localhost:8080`."
          },
          {
            "kind": "code",
            "lang": "dockerfile",
            "caption": "Solution — Dockerfile (EIST style)",
            "code": "FROM python:3.11-alpine\nWORKDIR /app\n\n# non-root user (least privilege)\nRUN addgroup -S app && adduser -S app -G app\nUSER app\n\n# dependencies first -> layer stays cached when only source changes\nCOPY requirements.txt .\nRUN pip install --user --no-cache-dir -r requirements.txt\n\n# then the application source\nCOPY . .\n\nEXPOSE 5000\nCMD [\"python\", \"app.py\"]"
          },
          {
            "kind": "code",
            "lang": "bash",
            "caption": "Solution — build & run (host 8080 → container 5000)",
            "code": "docker build -t webapp .\ndocker run -d -p 8080:5000 --name web webapp\n\n# verify\ndocker ps                 # container 'web' is up\ndocker logs -f web        # follow app output\n# browse http://localhost:8080"
          },
          {
            "kind": "callout",
            "tone": "exam",
            "md": "Grading points: (1) `alpine` base, (2) `requirements.txt` copied + installed **before** `COPY . .`, (3) group+user created and running as `USER app` — EIST switches early and installs with `pip install --user`, (4) `EXPOSE 5000`, (5) exec-form `CMD`. The run maps **host 8080 → container 5000**, so the port map is `-p 8080:5000`, NOT `5000:5000` — the container still listens on 5000 internally."
          }
        ]
      }
    ]
  }
];
