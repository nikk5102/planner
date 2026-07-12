const scheduleSlots = [
  [
    "07:00 - 07:30",
    "Wake up + fresh start",
    "Wake up, water, freshen up, get ready. No phone scrolling."
  ],
  [
    "07:30 - 09:00",
    "Gym / workout",
    "Strength training + cardio. Come back with energy before study starts."
  ],
  [
    "09:00 - 09:30",
    "Breakfast + setup",
    "Protein breakfast, clean desk, open planner, check today’s target."
  ],
  [
    "09:30 - 10:00",
    "Yesterday revision",
    "Revise mistakes, pending problems, and notes from yesterday."
  ],
  [
    "10:00 - 12:00",
    "DSA Learning Block 1",
    "Learn today's A2Z topic. Make short notes + dry run examples."
  ],
  [
    "12:00 - 01:15",
    "DSA Practice Block 1",
    "Solve first problem targets without looking at solution first."
  ],
  [
    "01:15 - 02:00",
    "Lunch + reset",
    "Eat, walk 5 minutes, no reels."
  ],
  [
    "02:00 - 04:00",
    "DSA Practice Block 2",
    "Continue checklist problems. Write brute, better, and optimal notes."
  ],
  [
    "04:00 - 04:30",
    "Break",
    "Stretch, tea/coffee, reset brain."
  ],
  [
    "04:30 - 06:00",
    "Core Subject",
    "Daily OS/DBMS/CN/OOP topic + interview questions."
  ],
  [
    "06:00 - 07:00",
    "English Speaking",
    "Read aloud, record one answer, repeat with confidence formula."
  ],
  [
    "07:00 - 08:00",
    "Dinner / family break",
    "Rest without guilt."
  ],
  [
    "08:00 - 09:30",
    "DSA Practice Block 3",
    "Finish remaining problems or revise wrong ones."
  ],
  [
    "09:30 - 10:30",
    "Project / Resume / HR",
    "Resume points, project explanation, STAR answers, company prep."
  ],
  [
    "10:30 - 11:00",
    "Night Revision",
    "Update checklist, write 3 mistakes, mark tomorrow's hardest topic."
  ],
  [
    "11:00 - 12:00",
    "Stretch Block",
    "Optional: use only for pending problems, mocks, or wrong-problem revision."
  ]
];

const days = [
  {
    "day": 1,
    "date": "1",
    "week": "Week 1",
    "theme": "A2Z Basics + C++ STL Sprint",
    "dsa": "Step 1: Patterns, time complexity, basic math, recursion intro, hashing intro, STL revision",
    "core": "OS: Process vs program, process states, thread vs process, context switching",
    "english": "Tell me about yourself + explain your 30-day goal",
    "project": "Create notebook sections: DSA, OS, DBMS, CN, OOP, English, mistakes",
    "problems": [
      "Print name N times",
      "Print 1 to N",
      "Print N to 1",
      "Sum of first N numbers",
      "Factorial of N",
      "Reverse an array",
      "Check palindrome string",
      "Fibonacci number",
      "Count digits",
      "Reverse number",
      "Check palindrome number",
      "Armstrong number",
      "GCD/HCF",
      "Check prime",
      "Print all divisors",
      "Basic hashing frequency"
    ],
    "milestone": "Finish A2Z Step 1 foundation"
  },
  {
    "day": 2,
    "date": "2",
    "week": "Week 1",
    "theme": "Sorting + Recursion Base",
    "dsa": "Step 2 sorting: selection, bubble, insertion, merge, quick; recursion dry runs",
    "core": "OS: CPU scheduling FCFS, SJF, Round Robin, priority scheduling",
    "english": "Explain recursion in simple English",
    "project": "Write clean C++ template file for DSA",
    "problems": [
      "Selection sort",
      "Bubble sort",
      "Insertion sort",
      "Merge sort",
      "Quick sort",
      "Recursive bubble sort",
      "Recursive insertion sort",
      "Merge two sorted arrays basic",
      "Count inversions idea",
      "Find missing number",
      "Find single number",
      "Find duplicate using frequency",
      "Maximum consecutive ones",
      "Remove duplicates sorted array"
    ],
    "milestone": "Complete sorting basics + recursion confidence"
  },
  {
    "day": 3,
    "date": "3",
    "week": "Week 1",
    "theme": "Arrays Easy Full Sprint",
    "dsa": "A2Z Arrays Easy: traversal, two pointer, hashing, prefix sum",
    "core": "DBMS: DBMS vs file system, schema, table, row, column, keys overview",
    "english": "Explain arrays and two pointers",
    "project": "Update resume headline + skills section",
    "problems": [
      "Largest element in array",
      "Second largest element",
      "Check if array is sorted",
      "Remove duplicates from sorted array",
      "Left rotate array by one",
      "Left rotate array by D places",
      "Move zeroes to end",
      "Linear search",
      "Union of two sorted arrays",
      "Intersection of two sorted arrays",
      "Find missing number",
      "Maximum consecutive ones",
      "Find number that appears once",
      "Longest subarray with sum K positives",
      "Longest subarray with sum K positives and negatives"
    ],
    "milestone": "Finish A2Z Arrays Easy"
  },
  {
    "day": 4,
    "date": "4",
    "week": "Week 1",
    "theme": "Arrays Medium Part 1",
    "dsa": "A2Z Arrays Medium: two sum, sort colors, majority, Kadane, stock",
    "core": "DBMS: Primary key, foreign key, unique, not null, candidate key, composite key",
    "english": "Explain Kadane and stock problem",
    "project": "Write strongest project 5-line intro",
    "problems": [
      "Two Sum",
      "Sort 0s 1s 2s",
      "Majority Element n/2",
      "Kadane maximum subarray",
      "Print maximum subarray",
      "Stock buy and sell",
      "Rearrange array by sign",
      "Next permutation",
      "Leaders in an array",
      "Longest consecutive sequence",
      "Set matrix zeroes",
      "Rotate matrix 90 degrees"
    ],
    "milestone": "Arrays Medium half complete"
  },
  {
    "day": 5,
    "date": "5",
    "week": "Week 1",
    "theme": "Arrays Medium Part 2 + Matrix",
    "dsa": "A2Z Arrays Medium: matrix, spiral, Pascal, subarray count",
    "core": "DBMS: Normalization 1NF, 2NF, 3NF + why redundancy is bad",
    "english": "Explain DBMS keys with example",
    "project": "Prepare project challenge answer",
    "problems": [
      "Spiral traversal of matrix",
      "Count subarrays with sum K",
      "Pascal triangle type 1",
      "Pascal triangle type 2",
      "Pascal triangle full row",
      "Majority Element n/3",
      "3 Sum",
      "4 Sum",
      "Largest subarray with 0 sum",
      "Count subarrays with given XOR K",
      "Merge overlapping intervals",
      "Merge two sorted arrays without extra space"
    ],
    "milestone": "Finish Arrays Medium"
  },
  {
    "day": 6,
    "date": "6",
    "week": "Week 1",
    "theme": "Arrays Hard + Interview Revision",
    "dsa": "A2Z Arrays Hard: merge intervals, reverse pairs, missing/repeating",
    "core": "DBMS: Joins inner/left/right/full + simple SQL practice",
    "english": "Explain SQL joins",
    "project": "Clean GitHub profile and add project README bullets",
    "problems": [
      "Find repeating and missing number",
      "Count inversions",
      "Reverse pairs",
      "Maximum product subarray",
      "Subarray with XOR K revision",
      "Merge intervals revision",
      "Grid unique paths combinatorics",
      "Majority n/3 revision",
      "Stock revision",
      "Kadane revision",
      "Set matrix zeroes revision",
      "Mock: 90-minute arrays test"
    ],
    "milestone": "Finish Arrays Hard + one mock"
  },
  {
    "day": 7,
    "date": "7",
    "week": "Week 1",
    "theme": "Week 1 Mega Revision",
    "dsa": "Revise basics, sorting, arrays; solve weak problems again",
    "core": "DBMS: ACID, transactions, indexing intro",
    "english": "5-minute self introduction recording",
    "project": "Weekly review: mark weak DSA patterns",
    "problems": [
      "Redo 3 wrong easy array problems",
      "Redo 3 wrong medium array problems",
      "Redo 2 hard array problems",
      "Write arrays templates",
      "Dry run merge sort",
      "Dry run quick sort",
      "Mock: 2 array medium",
      "Mock: 1 array hard",
      "Revise hashing patterns",
      "Revise prefix sum patterns",
      "Revise two pointer patterns",
      "Weekly mixed quiz"
    ],
    "milestone": "Week 1 locked"
  },
  {
    "day": 8,
    "date": "8",
    "week": "Week 2",
    "theme": "Binary Search 1D",
    "dsa": "A2Z Binary Search on 1D arrays: boundaries, lower/upper bound",
    "core": "OS: Deadlock, four conditions, prevention, avoidance",
    "english": "Explain binary search with low/high/mid",
    "project": "Revise one full-stack project architecture",
    "problems": [
      "Binary search",
      "Implement lower bound",
      "Implement upper bound",
      "Search insert position",
      "Floor and ceil in sorted array",
      "First and last occurrence",
      "Count occurrences",
      "Search in rotated sorted array I",
      "Search in rotated sorted array II",
      "Minimum in rotated sorted array",
      "Find rotation count",
      "Single element in sorted array",
      "Find peak element"
    ],
    "milestone": "Finish BS on 1D arrays"
  },
  {
    "day": 9,
    "date": "9",
    "week": "Week 2",
    "theme": "Binary Search on Answers",
    "dsa": "A2Z BS on answers: min/max answer pattern",
    "core": "OS: Mutex vs semaphore, race condition, critical section",
    "english": "Explain 'binary search on answer'",
    "project": "Write weakness answer using STAR style",
    "problems": [
      "Square root of number",
      "Nth root of number",
      "Koko eating bananas",
      "Minimum days to make bouquets",
      "Find smallest divisor",
      "Capacity to ship packages",
      "Aggressive cows",
      "Book allocation",
      "Painter's partition",
      "Split array largest sum",
      "Minimize maximum distance gas stations",
      "Median of two sorted arrays intro"
    ],
    "milestone": "Finish BS answer pattern"
  },
  {
    "day": 10,
    "date": "10",
    "week": "Week 2",
    "theme": "2D Binary Search + Strings Easy",
    "dsa": "A2Z 2D matrix BS + string basics",
    "core": "CN: OSI model, TCP/IP model, layers and examples",
    "english": "Explain OSI model simply",
    "project": "Prepare DB/design answer for project",
    "problems": [
      "Search in 2D matrix I",
      "Search in 2D matrix II",
      "Find peak element in 2D matrix",
      "Median in row-wise sorted matrix",
      "Remove outermost parentheses",
      "Reverse words in string",
      "Largest odd number in string",
      "Longest common prefix",
      "Isomorphic strings",
      "Rotate string",
      "Valid anagram",
      "Sort characters by frequency"
    ],
    "milestone": "Finish 2D BS + start strings"
  },
  {
    "day": 11,
    "date": "11",
    "week": "Week 2",
    "theme": "Strings Medium",
    "dsa": "A2Z Strings medium: substrings, anagram, Roman, atoi, KMP idea",
    "core": "CN: HTTP vs HTTPS, request/response, methods GET/POST/PUT/DELETE",
    "english": "Explain your project in 2 minutes",
    "project": "Create project Q&A flashcards",
    "problems": [
      "Maximum nesting depth parentheses",
      "Roman to integer",
      "String to integer atoi",
      "Count substrings with k distinct idea",
      "Longest substring without repeating characters",
      "Longest repeating character replacement",
      "Group anagrams",
      "Valid palindrome II",
      "Rabin Karp idea",
      "KMP LPS array intro",
      "Find first occurrence in string",
      "Longest palindromic substring"
    ],
    "milestone": "Finish core strings list"
  },
  {
    "day": 12,
    "date": "12",
    "week": "Week 2",
    "theme": "Linked List Basics",
    "dsa": "A2Z LL: 1D linked list, traversal, delete/insert, reverse",
    "core": "CN: DNS, IP address, domain resolution",
    "english": "Explain linked list using real-life example",
    "project": "Prepare API explanation for project",
    "problems": [
      "Introduction to linked list",
      "Convert array to linked list",
      "Length of linked list",
      "Search in linked list",
      "Delete head",
      "Delete tail",
      "Delete kth node",
      "Insert at head",
      "Insert at tail",
      "Insert at kth position",
      "Reverse linked list iterative",
      "Reverse linked list recursive",
      "Middle of linked list",
      "Merge two sorted linked lists"
    ],
    "milestone": "Finish LL basics"
  },
  {
    "day": 13,
    "date": "13",
    "week": "Week 2",
    "theme": "Linked List Medium + Doubly LL",
    "dsa": "A2Z LL medium: fast-slow, cycle, palindrome, intersection, DLL",
    "core": "OOP: Class, object, constructor, this, static",
    "english": "Explain OOP class/object",
    "project": "Write company motivation answer for Amazon/Google/Microsoft",
    "problems": [
      "Detect cycle in linked list",
      "Starting point of cycle",
      "Length of loop",
      "Check palindrome linked list",
      "Odd even linked list",
      "Remove Nth node from end",
      "Delete middle node",
      "Sort linked list 0 1 2",
      "Intersection of two linked lists",
      "Add two numbers",
      "Doubly linked list insert/delete",
      "Reverse doubly linked list"
    ],
    "milestone": "Finish LL medium + DLL"
  },
  {
    "day": 14,
    "date": "14",
    "week": "Week 2",
    "theme": "Stack + Queue Basics",
    "dsa": "A2Z Stack/Queue: implementation, monotonic stack basics",
    "core": "OOP: Encapsulation, abstraction, inheritance, polymorphism",
    "english": "Explain stack and queue",
    "project": "Week 2 project/resume polish",
    "problems": [
      "Implement stack using arrays",
      "Implement queue using arrays",
      "Implement stack using queue",
      "Implement queue using stack",
      "Valid parentheses",
      "Min stack",
      "Next greater element I",
      "Next greater element II",
      "Next smaller element",
      "Previous smaller element",
      "Sort a stack",
      "Celebrity problem",
      "LRU cache idea"
    ],
    "milestone": "Finish stack queue basics"
  },
  {
    "day": 15,
    "date": "15",
    "week": "Week 3",
    "theme": "Monotonic Stack + Sliding Window",
    "dsa": "A2Z Stack hard + sliding window/two pointers",
    "core": "OS: Memory management, paging, segmentation, virtual memory",
    "english": "Explain sliding window",
    "project": "Revise frontend project performance/security",
    "problems": [
      "Largest rectangle in histogram",
      "Maximal rectangle",
      "Trapping rainwater",
      "Sum of subarray minimums",
      "Asteroid collision",
      "Sliding window maximum",
      "Longest substring without repeating revision",
      "Max consecutive ones III",
      "Fruit into baskets",
      "Longest repeating character replacement revision",
      "Binary subarray with sum",
      "Count nice subarrays"
    ],
    "milestone": "Finish monotonic stack + sliding window"
  },
  {
    "day": 16,
    "date": "16",
    "week": "Week 3",
    "theme": "Recursion + Backtracking",
    "dsa": "A2Z Recursion: subsequences, combination, permutation, backtracking",
    "core": "DBMS: Indexing, B-tree idea, clustered vs non-clustered basics",
    "english": "Explain backtracking template",
    "project": "Write failure STAR answer",
    "problems": [
      "Generate all subsequences",
      "Subsequence with sum K",
      "Combination Sum I",
      "Combination Sum II",
      "Subset Sum I",
      "Subset Sum II",
      "Permutations",
      "N Queens",
      "Sudoku solver idea",
      "Rat in a maze",
      "Palindrome partitioning",
      "M Coloring problem"
    ],
    "milestone": "Finish recursion/backtracking core"
  },
  {
    "day": 17,
    "date": "17",
    "week": "Week 3",
    "theme": "Bit Manipulation + Maths",
    "dsa": "A2Z Bit manipulation: basics, xor, subsets, tricks",
    "core": "CN: TCP vs UDP, three-way handshake, reliability",
    "english": "Explain XOR tricks",
    "project": "Prepare networking answer for web project",
    "problems": [
      "Convert decimal to binary",
      "Convert binary to decimal",
      "Check ith bit",
      "Set ith bit",
      "Clear ith bit",
      "Toggle ith bit",
      "Check power of two",
      "Count set bits",
      "Single number I",
      "Single number II",
      "Single number III",
      "Power set using bits",
      "XOR from 1 to N",
      "XOR in range"
    ],
    "milestone": "Finish bit manipulation"
  },
  {
    "day": 18,
    "date": "18",
    "week": "Week 3",
    "theme": "Greedy Algorithms",
    "dsa": "A2Z Greedy: intervals, scheduling, coins, jobs",
    "core": "OOP: Overloading vs overriding, runtime vs compile-time polymorphism",
    "english": "Explain greedy choice",
    "project": "Write challenge STAR answer",
    "problems": [
      "Assign cookies",
      "Fractional knapsack",
      "Lemonade change",
      "Valid parenthesis string",
      "N meetings in one room",
      "Minimum platforms",
      "Job sequencing problem",
      "Candy",
      "Insert interval",
      "Non-overlapping intervals",
      "Minimum number of coins",
      "Jump Game I",
      "Jump Game II",
      "Merge intervals revision"
    ],
    "milestone": "Finish greedy basics and medium"
  },
  {
    "day": 19,
    "date": "19",
    "week": "Week 3",
    "theme": "Heaps + Priority Queue",
    "dsa": "A2Z Heaps: heapify, min/max heap, top K, stream",
    "core": "OS: File system basics, cache, I/O, interrupts",
    "english": "Explain heap vs priority queue",
    "project": "Revise data model/database design",
    "problems": [
      "Min heap and max heap implementation",
      "Heapify algorithm",
      "Kth largest element",
      "Kth smallest element",
      "Sort k sorted array",
      "Merge k sorted arrays",
      "Merge k sorted linked lists",
      "Top K frequent elements",
      "Find median from data stream",
      "Task scheduler",
      "Replace elements by rank",
      "Hands of straights"
    ],
    "milestone": "Finish heaps"
  },
  {
    "day": 20,
    "date": "20",
    "week": "Week 3",
    "theme": "Binary Trees Traversal",
    "dsa": "A2Z Binary Trees: traversal, height, balanced, views intro",
    "core": "DBMS: SQL practice select/where/group/order/having",
    "english": "Explain tree traversal",
    "project": "Prepare final-year project answer",
    "problems": [
      "Inorder traversal recursive",
      "Preorder traversal recursive",
      "Postorder traversal recursive",
      "Level order traversal",
      "Iterative preorder",
      "Iterative inorder",
      "Iterative postorder",
      "Maximum depth",
      "Balanced binary tree",
      "Diameter of binary tree",
      "Maximum path sum",
      "Same tree",
      "Zigzag traversal"
    ],
    "milestone": "Finish tree traversal + basics"
  },
  {
    "day": 21,
    "date": "21",
    "week": "Week 3",
    "theme": "Binary Trees Medium/Hard",
    "dsa": "A2Z Binary Trees: views, LCA, serialize, burn tree",
    "core": "CN: Cookies, sessions, cache, CORS basics",
    "english": "Explain LCA and tree views",
    "project": "GitHub and resume check",
    "problems": [
      "Boundary traversal",
      "Vertical order traversal",
      "Top view",
      "Bottom view",
      "Right side view",
      "Left view",
      "Symmetric tree",
      "Root to node path",
      "Lowest common ancestor",
      "Children sum property",
      "Serialize deserialize tree",
      "Time to burn binary tree",
      "Morris inorder traversal"
    ],
    "milestone": "Finish binary tree medium/hard"
  },
  {
    "day": 22,
    "date": "22",
    "week": "Week 4",
    "theme": "BST Full Sprint",
    "dsa": "A2Z BST: search, validate, LCA, iterator, two sum, recover",
    "core": "OOP: Abstract class vs interface, access modifiers",
    "english": "Explain BST property",
    "project": "Prepare scalability answer",
    "problems": [
      "Search in BST",
      "Ceil in BST",
      "Floor in BST",
      "Insert into BST",
      "Delete node in BST",
      "Kth smallest in BST",
      "Kth largest in BST",
      "Validate BST",
      "LCA in BST",
      "Construct BST from preorder",
      "BST iterator",
      "Two sum in BST",
      "Recover BST",
      "Largest BST in binary tree"
    ],
    "milestone": "Finish BST"
  },
  {
    "day": 23,
    "date": "23",
    "week": "Week 4",
    "theme": "Graphs BFS DFS",
    "dsa": "A2Z Graphs: representation, BFS, DFS, grid problems",
    "core": "OS: Final OS interview question revision",
    "english": "Explain BFS vs DFS",
    "project": "Practice resume walkthrough",
    "problems": [
      "Graph representation adjacency list",
      "BFS traversal",
      "DFS traversal",
      "Number of provinces",
      "Number of islands",
      "Flood fill",
      "Rotten oranges",
      "Nearest 1 in matrix",
      "Surrounded regions",
      "Number of enclaves",
      "Cycle detection undirected BFS",
      "Cycle detection undirected DFS",
      "Bipartite graph BFS/DFS"
    ],
    "milestone": "Finish graph BFS/DFS basics"
  },
  {
    "day": 24,
    "date": "24",
    "week": "Week 4",
    "theme": "Graphs Topo + Shortest Path",
    "dsa": "A2Z Graphs: directed cycle, topo, shortest path, MST intro",
    "core": "DBMS: Final DBMS interview revision",
    "english": "Explain topological sort and Dijkstra",
    "project": "Prepare backend/API answer",
    "problems": [
      "Cycle detection directed DFS",
      "Topological sort DFS",
      "Kahn algorithm",
      "Course schedule I",
      "Course schedule II",
      "Alien dictionary",
      "Shortest path in DAG",
      "Shortest path in unweighted graph",
      "Word ladder I",
      "Dijkstra algorithm",
      "Shortest path binary maze",
      "Path with minimum effort",
      "Bellman Ford",
      "Floyd Warshall"
    ],
    "milestone": "Finish topo + shortest path"
  },
  {
    "day": 25,
    "date": "25",
    "week": "Week 4",
    "theme": "Graphs MST + DSU",
    "dsa": "A2Z Graphs: MST, DSU, advanced graph patterns",
    "core": "CN: Final CN interview revision",
    "english": "Explain DSU simply",
    "project": "Prepare final pitch",
    "problems": [
      "Prim's algorithm",
      "Kruskal algorithm",
      "Disjoint set union by rank",
      "Disjoint set union by size",
      "Number of operations to connect network",
      "Most stones removed",
      "Accounts merge",
      "Number of islands II",
      "Making a large island",
      "Swim in rising water idea",
      "Bridges in graph",
      "Articulation points",
      "Kosaraju SCC"
    ],
    "milestone": "Finish advanced graphs"
  },
  {
    "day": 26,
    "date": "26",
    "week": "Week 4",
    "theme": "DP Basics + 1D",
    "dsa": "A2Z DP: recursion to memoization to tabulation, 1D DP",
    "core": "OOP: Final OOP interview revision",
    "english": "Explain DP state and transition",
    "project": "Review mistakes from mocks",
    "problems": [
      "Climbing stairs",
      "Frog jump",
      "Frog jump with K distance",
      "Maximum sum non-adjacent",
      "House robber I",
      "House robber II",
      "Ninja training",
      "Grid unique paths DP",
      "Grid unique paths with obstacles",
      "Minimum path sum grid",
      "Triangle minimum path sum",
      "Falling path sum",
      "Cherry pickup II idea"
    ],
    "milestone": "Finish DP basics + grid DP"
  },
  {
    "day": 27,
    "date": "27",
    "week": "Week 4",
    "theme": "DP Subsequences + Knapsack",
    "dsa": "A2Z DP: subsequence, subset, knapsack, coin change",
    "core": "Full core mixed revision: OS + DBMS + CN + OOP",
    "english": "Mock technical explanation",
    "project": "Revise all project questions",
    "problems": [
      "Subset sum equal to target",
      "Partition equal subset sum",
      "Minimum subset sum difference",
      "Count subsets with sum K",
      "Count partitions with given difference",
      "0/1 Knapsack",
      "Minimum coins",
      "Coin change II",
      "Target sum",
      "Rod cutting",
      "Unbounded knapsack",
      "Longest common subsequence",
      "Print LCS",
      "Longest common substring"
    ],
    "milestone": "Finish DP subsequence/knapsack"
  },
  {
    "day": 28,
    "date": "28",
    "week": "Week 4",
    "theme": "DP Strings + LIS",
    "dsa": "A2Z DP: strings, LIS, stocks, matrix chain basics",
    "core": "Full core mock: answer 40 questions",
    "english": "Full English mock",
    "project": "Create weak-topic list",
    "problems": [
      "Shortest common supersequence",
      "Distinct subsequences",
      "Edit distance",
      "Wildcard matching",
      "Best time stock I",
      "Best time stock II",
      "Best time stock III",
      "Best time stock with cooldown",
      "Best time stock with transaction fee",
      "Longest increasing subsequence",
      "Print LIS",
      "Largest divisible subset",
      "Longest string chain",
      "Matrix chain multiplication",
      "Palindrome partitioning II"
    ],
    "milestone": "Finish DP advanced"
  },
  {
    "day": 29,
    "date": "29",
    "week": "Week 5",
    "theme": "Trie + Advanced Revision",
    "dsa": "A2Z Trie + revise weak graph/DP/tree problems",
    "core": "Core rapid revision notes only",
    "english": "Explain your resume end-to-end",
    "project": "Final resume + project polish",
    "problems": [
      "Implement Trie I",
      "Implement Trie II",
      "Longest word with all prefixes",
      "Number of distinct substrings",
      "Maximum XOR of two numbers",
      "Maximum XOR with queries",
      "Redo 2 weak graph problems",
      "Redo 2 weak DP problems",
      "Redo 2 weak tree problems",
      "Redo 2 weak array problems",
      "Mock: 2-hour DSA mixed",
      "Prepare top 20 templates"
    ],
    "milestone": "Finish Trie + weak repair"
  },
  {
    "day": 30,
    "date": "30",
    "week": "Week 5",
    "theme": "Final A2Z Mock + Interview Day",
    "dsa": "Full Striver A2Z revision: patterns, templates, mistakes, mocks",
    "core": "Core final rapid revision OS/DBMS/CN/OOP",
    "english": "Full interview simulation",
    "project": "Plan July: company-wise SDE prep and applications",
    "problems": [
      "Mock interview DSA 1",
      "Mock interview DSA 2",
      "Mock graph/DP problem",
      "Mock tree/array problem",
      "Revise all templates",
      "Revise all mistake notes",
      "Revise all core flashcards",
      "Resume walkthrough mock",
      "Project deep dive mock",
      "HR mock: why company",
      "Create final pending list",
      "Plan next 15 days revision"
    ],
    "milestone": "A2Z 30-day sprint complete"
  }
];

const coreNotes = [
  {
    "subject": "Operating System",
    "topics": [
      "Process vs Program",
      "Thread vs Process",
      "Context Switching",
      "CPU Scheduling",
      "Deadlock",
      "Mutex vs Semaphore",
      "Race Condition",
      "Paging",
      "Segmentation",
      "Virtual Memory",
      "File System",
      "I/O and Interrupts"
    ]
  },
  {
    "subject": "DBMS",
    "topics": [
      "DBMS vs File System",
      "Keys",
      "Normalization",
      "Joins",
      "SQL Commands",
      "Indexing",
      "Transactions",
      "ACID",
      "Constraints",
      "Views",
      "Delete vs Truncate vs Drop",
      "Query Optimization basics"
    ]
  },
  {
    "subject": "Computer Networks",
    "topics": [
      "OSI Model",
      "TCP/IP Model",
      "TCP vs UDP",
      "HTTP vs HTTPS",
      "DNS",
      "IP Address",
      "REST API",
      "Status Codes",
      "Cookies",
      "Cache",
      "CORS",
      "What happens when you type google.com"
    ]
  },
  {
    "subject": "OOP",
    "topics": [
      "Class and Object",
      "Constructor",
      "this/static",
      "Encapsulation",
      "Abstraction",
      "Inheritance",
      "Polymorphism",
      "Overloading vs Overriding",
      "Interface vs Abstract Class",
      "Access Modifiers",
      "Exception Handling",
      "SOLID basics"
    ]
  }
];

const striverSteps = [
  {
    "step": "Step 1",
    "title": "Learn the Basics",
    "days": "Day 1-2",
    "items": [
      "Time complexity",
      "C++ STL",
      "Basic maths",
      "Basic recursion",
      "Hashing"
    ]
  },
  {
    "step": "Step 2",
    "title": "Sorting",
    "days": "Day 2",
    "items": [
      "Selection",
      "Bubble",
      "Insertion",
      "Merge",
      "Quick sort"
    ]
  },
  {
    "step": "Step 3",
    "title": "Arrays",
    "days": "Day 3-7",
    "items": [
      "Easy arrays",
      "Medium arrays",
      "Hard arrays",
      "Matrix",
      "Prefix/XOR",
      "Intervals"
    ]
  },
  {
    "step": "Step 4",
    "title": "Binary Search",
    "days": "Day 8-10",
    "items": [
      "1D BS",
      "BS on answer",
      "2D matrix BS"
    ]
  },
  {
    "step": "Step 5",
    "title": "Strings",
    "days": "Day 10-11",
    "items": [
      "Easy strings",
      "Medium strings",
      "KMP/Rabin Karp idea"
    ]
  },
  {
    "step": "Step 6",
    "title": "Linked List",
    "days": "Day 12-13",
    "items": [
      "Singly LL",
      "Doubly LL",
      "Fast-slow",
      "Cycle",
      "Merge",
      "Add numbers"
    ]
  },
  {
    "step": "Step 7",
    "title": "Recursion + Backtracking",
    "days": "Day 16",
    "items": [
      "Subsequences",
      "Combination Sum",
      "Permutations",
      "N-Queens",
      "Maze",
      "M-coloring"
    ]
  },
  {
    "step": "Step 8",
    "title": "Bit Manipulation",
    "days": "Day 17",
    "items": [
      "Bit operations",
      "XOR",
      "Power set",
      "Single number patterns"
    ]
  },
  {
    "step": "Step 9",
    "title": "Stack + Queue",
    "days": "Day 14-15",
    "items": [
      "Implementation",
      "Monotonic stack",
      "Histogram",
      "Rainwater",
      "Sliding window"
    ]
  },
  {
    "step": "Step 10",
    "title": "Greedy",
    "days": "Day 18",
    "items": [
      "Scheduling",
      "Intervals",
      "Coins",
      "Jump game",
      "Platforms",
      "Job sequencing"
    ]
  },
  {
    "step": "Step 11",
    "title": "Heaps",
    "days": "Day 19",
    "items": [
      "Heapify",
      "Top K",
      "Median stream",
      "Merge K",
      "Priority queue"
    ]
  },
  {
    "step": "Step 12",
    "title": "Binary Trees",
    "days": "Day 20-21",
    "items": [
      "Traversals",
      "Views",
      "LCA",
      "Serialize",
      "Morris",
      "Burn tree"
    ]
  },
  {
    "step": "Step 13",
    "title": "BST",
    "days": "Day 22",
    "items": [
      "Search/insert/delete",
      "Validate",
      "LCA",
      "Iterator",
      "Recover",
      "Largest BST"
    ]
  },
  {
    "step": "Step 14",
    "title": "Graphs",
    "days": "Day 23-25",
    "items": [
      "BFS/DFS",
      "Topo",
      "Shortest path",
      "MST",
      "DSU",
      "Bridges/SCC"
    ]
  },
  {
    "step": "Step 15",
    "title": "Dynamic Programming",
    "days": "Day 26-28",
    "items": [
      "1D",
      "Grid",
      "Subsequence",
      "Knapsack",
      "Strings",
      "LIS",
      "Stocks",
      "MCM"
    ]
  },
  {
    "step": "Step 16",
    "title": "Trie + Final Revision",
    "days": "Day 29-30",
    "items": [
      "Trie",
      "Maximum XOR",
      "Mocks",
      "Templates",
      "Mistake revision"
    ]
  }
];

const englishTopics = days.map(d => ({day:d.day, date:d.date, topic:d.english}));

const plannerStart = { year: 2026, monthIndex: 7, date: 10 };
