const DSA_PROBLEMS = [
  {
    id: "two-sum",
    title: "Two Sum",
    category: "Arrays",
    difficulty: "Easy",
    tags: ["array", "hash-map", "two-pointers"],
    description:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    examples: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "nums[0] + nums[1] = 2 + 7 = 9" },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]", explanation: "nums[1] + nums[2] = 2 + 4 = 6" },
    ],
    constraints: ["2 <= nums.length <= 10^4", "-10^9 <= nums[i] <= 10^9", "Only one valid answer exists"],
    approach: "Use a hash map to store complement values. For each number, check if its complement exists in the map.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    solutions: {
      javascript: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`,
      python: `def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`,
      cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> map;
    for (int i = 0; i < nums.size(); i++) {
        int complement = target - nums[i];
        if (map.count(complement)) {
            return {map[complement], i};
        }
        map[nums[i]] = i;
    }
    return {};
}`,
    },
    visualSteps: [
      { step: 1, description: "Start with an empty hash map", highlight: "init" },
      { step: 2, description: "For each element, compute complement = target - element", highlight: "compute" },
      { step: 3, description: "Check if complement exists in map", highlight: "check" },
      { step: 4, description: "If yes → return indices. If no → store current element in map", highlight: "store" },
    ],
  },
  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    category: "Stack",
    difficulty: "Easy",
    tags: ["stack", "string"],
    description:
      "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    examples: [
      { input: 's = "()"', output: "true", explanation: "Open and close brackets match" },
      { input: 's = "()[]{}"', output: "true", explanation: "All brackets match in order" },
      { input: 's = "(]"', output: "false", explanation: "Mismatched brackets" },
    ],
    constraints: ["1 <= s.length <= 10^4", "s consists of parentheses only '()[]{}'"],
    approach:
      "Use a stack. Push opening brackets. When closing bracket found, check if top of stack matches.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    solutions: {
      javascript: `function isValid(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };
  for (const char of s) {
    if ('({['.includes(char)) {
      stack.push(char);
    } else {
      if (stack.pop() !== map[char]) return false;
    }
  }
  return stack.length === 0;
}`,
      python: `def is_valid(s):
    stack = []
    mapping = {')': '(', '}': '{', ']': '['}
    for char in s:
        if char in mapping:
            top = stack.pop() if stack else '#'
            if mapping[char] != top:
                return False
        else:
            stack.append(char)
    return not stack`,
      cpp: `bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '{' || c == '[') st.push(c);
        else {
            if (st.empty()) return false;
            if (c == ')' && st.top() != '(') return false;
            if (c == '}' && st.top() != '{') return false;
            if (c == ']' && st.top() != '[') return false;
            st.pop();
        }
    }
    return st.empty();
}`,
    },
    visualSteps: [
      { step: 1, description: "Initialize an empty stack", highlight: "init" },
      { step: 2, description: "Iterate over each character", highlight: "iterate" },
      { step: 3, description: "If opening bracket → push to stack", highlight: "push" },
      { step: 4, description: "If closing bracket → pop and check match", highlight: "pop" },
      { step: 5, description: "Return true only if stack is empty at end", highlight: "return" },
    ],
  },
  {
    id: "binary-search",
    title: "Binary Search",
    category: "Binary Search",
    difficulty: "Easy",
    tags: ["array", "binary-search", "divide-and-conquer"],
    description:
      "Given an array of integers nums sorted in ascending order, and an integer target, write a function to search for target in nums. Return the index if found, otherwise return -1.",
    examples: [
      { input: "nums = [-1,0,3,5,9,12], target = 9", output: "4", explanation: "9 exists at index 4" },
      { input: "nums = [-1,0,3,5,9,12], target = 2", output: "-1", explanation: "2 does not exist" },
    ],
    constraints: ["1 <= nums.length <= 10^4", "All values are unique", "nums is sorted in ascending order"],
    approach: "Use two pointers (left, right). Calculate mid, compare with target, adjust pointers.",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    solutions: {
      javascript: `function search(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    else if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
      python: `def search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
      cpp: `int search(vector<int>& nums, int target) {
    int left = 0, right = nums.size() - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        else if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`,
    },
    visualSteps: [
      { step: 1, description: "Set left = 0, right = n-1", highlight: "init" },
      { step: 2, description: "Compute mid = (left + right) / 2", highlight: "mid" },
      { step: 3, description: "If nums[mid] == target → found!", highlight: "found" },
      { step: 4, description: "If target > nums[mid] → search right half", highlight: "right" },
      { step: 5, description: "If target < nums[mid] → search left half", highlight: "left" },
    ],
  },
  {
    id: "merge-intervals",
    title: "Merge Intervals",
    category: "Arrays",
    difficulty: "Medium",
    tags: ["array", "sorting", "intervals"],
    description:
      "Given an array of intervals where intervals[i] = [start_i, end_i], merge all overlapping intervals.",
    examples: [
      {
        input: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
        output: "[[1,6],[8,10],[15,18]]",
        explanation: "Intervals [1,3] and [2,6] overlap",
      },
    ],
    constraints: ["1 <= intervals.length <= 10^4", "intervals[i].length == 2"],
    approach: "Sort by start time. Merge current interval with last merged if they overlap.",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    solutions: {
      javascript: `function merge(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const result = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const last = result[result.length - 1];
    if (intervals[i][0] <= last[1]) {
      last[1] = Math.max(last[1], intervals[i][1]);
    } else {
      result.push(intervals[i]);
    }
  }
  return result;
}`,
      python: `def merge(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = [intervals[0]]
    for start, end in intervals[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged`,
      cpp: `vector<vector<int>> merge(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> res = {intervals[0]};
    for (int i = 1; i < intervals.size(); i++) {
        if (intervals[i][0] <= res.back()[1])
            res.back()[1] = max(res.back()[1], intervals[i][1]);
        else
            res.push_back(intervals[i]);
    }
    return res;
}`,
    },
    visualSteps: [
      { step: 1, description: "Sort intervals by start time", highlight: "sort" },
      { step: 2, description: "Push first interval to result", highlight: "init" },
      { step: 3, description: "For each next interval, check overlap with last in result", highlight: "check" },
      { step: 4, description: "If overlap → merge by extending end", highlight: "merge" },
      { step: 5, description: "If no overlap → push as new interval", highlight: "push" },
    ],
  },
  {
    id: "lru-cache",
    title: "LRU Cache",
    category: "Design",
    difficulty: "Medium",
    tags: ["hash-map", "linked-list", "design"],
    description:
      "Design a data structure that follows Least Recently Used (LRU) cache constraints. Implement get and put operations in O(1) time.",
    examples: [
      {
        input: 'LRUCache(2); put(1,1); put(2,2); get(1); put(3,3); get(2)',
        output: "1, -1",
        explanation: "After put(3,3), key 2 is evicted as least recently used",
      },
    ],
    constraints: ["1 <= capacity <= 3000", "0 <= key <= 10^4", "Operations must be O(1)"],
    approach: "Combine HashMap (O(1) lookup) + Doubly Linked List (O(1) insert/delete). Most recent at head.",
    timeComplexity: "O(1)",
    spaceComplexity: "O(capacity)",
    solutions: {
      javascript: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
  }
  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }
  put(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    else if (this.map.size >= this.capacity)
      this.map.delete(this.map.keys().next().value);
    this.map.set(key, value);
  }
}`,
      python: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.cache = OrderedDict()
    
    def get(self, key):
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)
        return self.cache[key]
    
    def put(self, key, value):
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.capacity:
            self.cache.popitem(last=False)`,
      cpp: `class LRUCache {
    int cap;
    list<pair<int,int>> lst;
    unordered_map<int, list<pair<int,int>>::iterator> mp;
public:
    LRUCache(int capacity) : cap(capacity) {}
    int get(int key) {
        if (!mp.count(key)) return -1;
        lst.splice(lst.begin(), lst, mp[key]);
        return mp[key]->second;
    }
    void put(int key, int value) {
        if (mp.count(key)) lst.erase(mp[key]);
        else if (lst.size() == cap) {
            mp.erase(lst.back().first);
            lst.pop_back();
        }
        lst.push_front({key, value});
        mp[key] = lst.begin();
    }
};`,
    },
    visualSteps: [
      { step: 1, description: "HashMap maps key → node in doubly linked list", highlight: "init" },
      { step: 2, description: "GET: move accessed node to head (most recent)", highlight: "get" },
      { step: 3, description: "PUT: add new key at head", highlight: "put" },
      { step: 4, description: "If over capacity → evict tail node (least recent)", highlight: "evict" },
    ],
  },
  {
    id: "climbing-stairs",
    title: "Climbing Stairs",
    category: "Dynamic Programming",
    difficulty: "Easy",
    tags: ["dp", "memoization", "fibonacci"],
    description:
      "You are climbing a staircase. It takes n steps to reach the top. Each time you can climb 1 or 2 steps. How many distinct ways can you climb to the top?",
    examples: [
      { input: "n = 2", output: "2", explanation: "1+1 or 2" },
      { input: "n = 3", output: "3", explanation: "1+1+1, 1+2, or 2+1" },
    ],
    constraints: ["1 <= n <= 45"],
    approach: "Classic DP. dp[i] = dp[i-1] + dp[i-2]. Same recurrence as Fibonacci.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    solutions: {
      javascript: `function climbStairs(n) {
  if (n <= 2) return n;
  let prev2 = 1, prev1 = 2;
  for (let i = 3; i <= n; i++) {
    [prev2, prev1] = [prev1, prev1 + prev2];
  }
  return prev1;
}`,
      python: `def climb_stairs(n):
    if n <= 2:
        return n
    prev2, prev1 = 1, 2
    for _ in range(3, n + 1):
        prev2, prev1 = prev1, prev1 + prev2
    return prev1`,
      cpp: `int climbStairs(int n) {
    if (n <= 2) return n;
    int prev2 = 1, prev1 = 2;
    for (int i = 3; i <= n; i++) {
        int curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`,
    },
    visualSteps: [
      { step: 1, description: "Base cases: 1 step → 1 way, 2 steps → 2 ways", highlight: "base" },
      { step: 2, description: "For each step i, ways = ways(i-1) + ways(i-2)", highlight: "recurrence" },
      { step: 3, description: "Only need last two values — O(1) space", highlight: "optimize" },
    ],
  },
];

module.exports = DSA_PROBLEMS;
