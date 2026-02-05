import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const ProblemSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String },
  problemStatement: { type: String },
  inputFormat: { type: String },
  outputFormat: { type: String },
  sampleInput: { type: String },
  sampleOutput: { type: String },
  likes: { type: Number, default: 10 },
  dislikes: { type: Number, default: 0 },
  order: { type: Number },
  category: { type: String },
  constraints: { type: String },
  companies: { type: [String], default: [] },
  starterCode: { type: String },
  difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], default: "Easy" },
  solution: { type: String },
  videoId: { type: String },
  testCases: [
    {
      input: { type: [String], required: true },
      output: { type: [String], required: true },
    },
  ],
});

const Problem = mongoose.models?.Problem || mongoose.model("Problem", ProblemSchema);

const problems = [
  {
    id: "two-sum",
    title: "Two Sum",
    problemStatement: `<p class='mt-3'>
Given an array of integers <code>nums</code> and an integer <code>target</code>, return
<em>indices of the two numbers such that they add up to</em> <code>target</code>.
</p>
<p class='mt-3'>
You may assume that each input would have <strong>exactly one solution</strong>, and you
may not use the same element twice.
</p>
<p class='mt-3'>You can return the answer in any order.</p>`,
    inputFormat: "First line contains n (size of array) and target.\nSecond line contains n space-separated integers.",
    outputFormat: "Two space-separated indices (0-indexed).",
    sampleInput: "4 9\n2 7 11 15",
    sampleOutput: "0 1",
    difficulty: "Easy",
    category: "Array",
    order: 1,
    constraints: `<li class='mt-2'>
<code>2 ≤ nums.length ≤ 10<sup>4</sup></code>
</li>
<li class='mt-2'>
<code>-10<sup>9</sup> ≤ nums[i] ≤ 10<sup>9</sup></code>
</li>
<li class='mt-2'>
<code>-10<sup>9</sup> ≤ target ≤ 10<sup>9</sup></code>
</li>
<li class='mt-2 text-sm'>
<strong>Only one valid answer exists.</strong>
</li>`,
    companies: ["Google", "Amazon", "Microsoft", "Facebook", "Apple"],
    starterCode: `function twoSum(nums, target) {
  // Write your code here
}`,
    solution: `function twoSum(nums, target) {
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
    testCases: [
      { input: ["4 9", "2 7 11 15"], output: ["0 1"] },
      { input: ["3 6", "3 2 4"], output: ["1 2"] },
      { input: ["2 6", "3 3"], output: ["0 1"] },
    ],
  },
  {
    id: "reverse-string",
    title: "Reverse String",
    problemStatement: `<p class='mt-3'>
Write a function that reverses a string. The input string is given as an array of characters <code>s</code>.
</p>
<p class='mt-3'>
You must do this by modifying the input array <a href="https://en.wikipedia.org/wiki/In-place_algorithm" target="_blank" rel="noopener noreferrer" class="text-blue-500 hover:underline">in-place</a> with <code>O(1)</code> extra memory.
</p>`,
    inputFormat: "A string s.",
    outputFormat: "The reversed string.",
    sampleInput: "hello",
    sampleOutput: "olleh",
    difficulty: "Easy",
    category: "String",
    order: 2,
    constraints: `<li class='mt-2'>
<code>1 ≤ s.length ≤ 10<sup>5</sup></code>
</li>
<li class='mt-2'>
<code>s[i]</code> is a printable ASCII character.
</li>`,
    companies: ["Amazon", "Microsoft", "Apple"],
    starterCode: `function reverseString(s) {
  // Write your code here
}`,
    solution: `function reverseString(s) {
  let left = 0, right = s.length - 1;
  while (left < right) {
    [s[left], s[right]] = [s[right], s[left]];
    left++;
    right--;
  }
  return s;
}`,
    testCases: [
      { input: ["hello"], output: ["olleh"] },
      { input: ["Hannah"], output: ["hannaH"] },
      { input: ["a"], output: ["a"] },
    ],
  },
  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    problemStatement: `<p class='mt-3'>
Given a string <code>s</code> containing just the characters <code>'('</code>, <code>')'</code>, <code>'{'</code>, <code>'}'</code>, <code>'['</code> and <code>']'</code>, determine if the input string is valid.
</p>
<p class='mt-3'>An input string is valid if:</p>
<ul class='mt-2 ml-4'>
<li>Open brackets must be closed by the same type of brackets.</li>
<li>Open brackets must be closed in the correct order.</li>
<li>Every close bracket has a corresponding open bracket of the same type.</li>
</ul>`,
    inputFormat: "A string s containing only parentheses characters.",
    outputFormat: "true if valid, false otherwise.",
    sampleInput: "()[]{}",
    sampleOutput: "true",
    difficulty: "Easy",
    category: "Stack",
    order: 3,
    constraints: `<li class='mt-2'>
<code>1 ≤ s.length ≤ 10<sup>4</sup></code>
</li>
<li class='mt-2'>
<code>s</code> consists of parentheses only <code>'()[]{}'</code>.
</li>`,
    companies: ["Google", "Amazon", "Facebook", "Bloomberg"],
    starterCode: `function isValid(s) {
  // Write your code here
}`,
    solution: `function isValid(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };
  for (const char of s) {
    if (char in map) {
      if (stack.pop() !== map[char]) return false;
    } else {
      stack.push(char);
    }
  }
  return stack.length === 0;
}`,
    testCases: [
      { input: ["()"], output: ["true"] },
      { input: ["()[]{}"], output: ["true"] },
      { input: ["(]"], output: ["false"] },
      { input: ["([)]"], output: ["false"] },
      { input: ["{[]}"], output: ["true"] },
    ],
  },
  {
    id: "merge-two-sorted-lists",
    title: "Merge Two Sorted Lists",
    problemStatement: `<p class='mt-3'>
You are given the heads of two sorted linked lists <code>list1</code> and <code>list2</code>.
</p>
<p class='mt-3'>
Merge the two lists into one <strong>sorted</strong> list. The list should be made by splicing together the nodes of the first two lists.
</p>
<p class='mt-3'>Return the head of the merged linked list.</p>`,
    inputFormat: "Two space-separated sorted arrays representing linked lists.",
    outputFormat: "The merged sorted array.",
    sampleInput: "1 2 4\n1 3 4",
    sampleOutput: "1 1 2 3 4 4",
    difficulty: "Easy",
    category: "Linked List",
    order: 4,
    constraints: `<li class='mt-2'>
The number of nodes in both lists is in the range <code>[0, 50]</code>.
</li>
<li class='mt-2'>
<code>-100 ≤ Node.val ≤ 100</code>
</li>
<li class='mt-2'>
Both <code>list1</code> and <code>list2</code> are sorted in <strong>non-decreasing</strong> order.
</li>`,
    companies: ["Amazon", "Microsoft", "Apple", "Adobe"],
    starterCode: `function mergeTwoLists(list1, list2) {
  // Write your code here
}`,
    solution: `function mergeTwoLists(list1, list2) {
  const result = [];
  let i = 0, j = 0;
  while (i < list1.length && j < list2.length) {
    if (list1[i] <= list2[j]) {
      result.push(list1[i++]);
    } else {
      result.push(list2[j++]);
    }
  }
  while (i < list1.length) result.push(list1[i++]);
  while (j < list2.length) result.push(list2[j++]);
  return result;
}`,
    testCases: [
      { input: ["1 2 4", "1 3 4"], output: ["1 1 2 3 4 4"] },
      { input: ["", ""], output: [""] },
      { input: ["", "0"], output: ["0"] },
    ],
  },
  {
    id: "maximum-subarray",
    title: "Maximum Subarray",
    problemStatement: `<p class='mt-3'>
Given an integer array <code>nums</code>, find the subarray with the largest sum, and return its sum.
</p>`,
    inputFormat: "First line contains n (size of array).\nSecond line contains n space-separated integers.",
    outputFormat: "The maximum subarray sum.",
    sampleInput: "9\n-2 1 -3 4 -1 2 1 -5 4",
    sampleOutput: "6",
    difficulty: "Medium",
    category: "Dynamic Programming",
    order: 5,
    constraints: `<li class='mt-2'>
<code>1 ≤ nums.length ≤ 10<sup>5</sup></code>
</li>
<li class='mt-2'>
<code>-10<sup>4</sup> ≤ nums[i] ≤ 10<sup>4</sup></code>
</li>`,
    companies: ["Amazon", "Microsoft", "LinkedIn", "Apple", "Google"],
    starterCode: `function maxSubArray(nums) {
  // Write your code here
}`,
    solution: `function maxSubArray(nums) {
  let maxSum = nums[0];
  let currentSum = nums[0];
  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    maxSum = Math.max(maxSum, currentSum);
  }
  return maxSum;
}`,
    testCases: [
      { input: ["9", "-2 1 -3 4 -1 2 1 -5 4"], output: ["6"] },
      { input: ["1", "1"], output: ["1"] },
      { input: ["5", "5 4 -1 7 8"], output: ["23"] },
    ],
  },
  {
    id: "climbing-stairs",
    title: "Climbing Stairs",
    problemStatement: `<p class='mt-3'>
You are climbing a staircase. It takes <code>n</code> steps to reach the top.
</p>
<p class='mt-3'>
Each time you can either climb <code>1</code> or <code>2</code> steps. In how many distinct ways can you climb to the top?
</p>`,
    inputFormat: "A single integer n.",
    outputFormat: "The number of distinct ways to climb to the top.",
    sampleInput: "3",
    sampleOutput: "3",
    difficulty: "Easy",
    category: "Dynamic Programming",
    order: 6,
    constraints: `<li class='mt-2'>
<code>1 ≤ n ≤ 45</code>
</li>`,
    companies: ["Amazon", "Google", "Microsoft", "Adobe"],
    starterCode: `function climbStairs(n) {
  // Write your code here
}`,
    solution: `function climbStairs(n) {
  if (n <= 2) return n;
  let prev1 = 2, prev2 = 1;
  for (let i = 3; i <= n; i++) {
    const current = prev1 + prev2;
    prev2 = prev1;
    prev1 = current;
  }
  return prev1;
}`,
    testCases: [
      { input: ["2"], output: ["2"] },
      { input: ["3"], output: ["3"] },
      { input: ["5"], output: ["8"] },
    ],
  },
  {
    id: "binary-search",
    title: "Binary Search",
    problemStatement: `<p class='mt-3'>
Given an array of integers <code>nums</code> which is sorted in ascending order, and an integer <code>target</code>, write a function to search <code>target</code> in <code>nums</code>. If <code>target</code> exists, then return its index. Otherwise, return <code>-1</code>.
</p>
<p class='mt-3'>
You must write an algorithm with <code>O(log n)</code> runtime complexity.
</p>`,
    inputFormat: "First line contains n (size of array) and target.\nSecond line contains n space-separated sorted integers.",
    outputFormat: "Index of target or -1 if not found.",
    sampleInput: "6 9\n-1 0 3 5 9 12",
    sampleOutput: "4",
    difficulty: "Easy",
    category: "Binary Search",
    order: 7,
    constraints: `<li class='mt-2'>
<code>1 ≤ nums.length ≤ 10<sup>4</sup></code>
</li>
<li class='mt-2'>
<code>-10<sup>4</sup> < nums[i], target < 10<sup>4</sup></code>
</li>
<li class='mt-2'>
All integers in <code>nums</code> are <strong>unique</strong>.
</li>
<li class='mt-2'>
<code>nums</code> is sorted in ascending order.
</li>`,
    companies: ["Amazon", "Microsoft", "Google", "Facebook"],
    starterCode: `function search(nums, target) {
  // Write your code here
}`,
    solution: `function search(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
    testCases: [
      { input: ["6 9", "-1 0 3 5 9 12"], output: ["4"] },
      { input: ["6 2", "-1 0 3 5 9 12"], output: ["-1"] },
      { input: ["1 5", "5"], output: ["0"] },
    ],
  },
  {
    id: "longest-common-subsequence",
    title: "Longest Common Subsequence",
    problemStatement: `<p class='mt-3'>
Given two strings <code>text1</code> and <code>text2</code>, return the length of their longest common subsequence. If there is no common subsequence, return <code>0</code>.
</p>
<p class='mt-3'>
A <strong>subsequence</strong> of a string is a new string generated from the original string with some characters (can be none) deleted without changing the relative order of the remaining characters.
</p>
<p class='mt-3'>
For example, <code>"ace"</code> is a subsequence of <code>"abcde"</code>.
</p>
<p class='mt-3'>
A <strong>common subsequence</strong> of two strings is a subsequence that is common to both strings.
</p>`,
    inputFormat: "Two strings on separate lines.",
    outputFormat: "Length of the longest common subsequence.",
    sampleInput: "abcde\nace",
    sampleOutput: "3",
    difficulty: "Medium",
    category: "Dynamic Programming",
    order: 8,
    constraints: `<li class='mt-2'>
<code>1 ≤ text1.length, text2.length ≤ 1000</code>
</li>
<li class='mt-2'>
<code>text1</code> and <code>text2</code> consist of only lowercase English characters.
</li>`,
    companies: ["Amazon", "Google", "Microsoft"],
    starterCode: `function longestCommonSubsequence(text1, text2) {
  // Write your code here
}`,
    solution: `function longestCommonSubsequence(text1, text2) {
  const m = text1.length, n = text2.length;
  const dp = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  return dp[m][n];
}`,
    testCases: [
      { input: ["abcde", "ace"], output: ["3"] },
      { input: ["abc", "abc"], output: ["3"] },
      { input: ["abc", "def"], output: ["0"] },
    ],
  },
  {
    id: "container-with-most-water",
    title: "Container With Most Water",
    problemStatement: `<p class='mt-3'>
You are given an integer array <code>height</code> of length <code>n</code>. There are <code>n</code> vertical lines drawn such that the two endpoints of the <code>i<sup>th</sup></code> line are <code>(i, 0)</code> and <code>(i, height[i])</code>.
</p>
<p class='mt-3'>
Find two lines that together with the x-axis form a container, such that the container contains the most water.
</p>
<p class='mt-3'>
Return the maximum amount of water a container can store.
</p>
<p class='mt-3'>
<strong>Notice</strong> that you may not slant the container.
</p>`,
    inputFormat: "First line contains n.\nSecond line contains n space-separated integers representing heights.",
    outputFormat: "The maximum amount of water.",
    sampleInput: "9\n1 8 6 2 5 4 8 3 7",
    sampleOutput: "49",
    difficulty: "Medium",
    category: "Two Pointers",
    order: 9,
    constraints: `<li class='mt-2'>
<code>n == height.length</code>
</li>
<li class='mt-2'>
<code>2 ≤ n ≤ 10<sup>5</sup></code>
</li>
<li class='mt-2'>
<code>0 ≤ height[i] ≤ 10<sup>4</sup></code>
</li>`,
    companies: ["Amazon", "Google", "Facebook", "Microsoft", "Apple"],
    starterCode: `function maxArea(height) {
  // Write your code here
}`,
    solution: `function maxArea(height) {
  let left = 0, right = height.length - 1;
  let maxWater = 0;
  while (left < right) {
    const width = right - left;
    const h = Math.min(height[left], height[right]);
    maxWater = Math.max(maxWater, width * h);
    if (height[left] < height[right]) left++;
    else right--;
  }
  return maxWater;
}`,
    testCases: [
      { input: ["9", "1 8 6 2 5 4 8 3 7"], output: ["49"] },
      { input: ["2", "1 1"], output: ["1"] },
    ],
  },
  {
    id: "trapping-rain-water",
    title: "Trapping Rain Water",
    problemStatement: `<p class='mt-3'>
Given <code>n</code> non-negative integers representing an elevation map where the width of each bar is <code>1</code>, compute how much water it can trap after raining.
</p>`,
    inputFormat: "First line contains n.\nSecond line contains n space-separated non-negative integers.",
    outputFormat: "The amount of water trapped.",
    sampleInput: "12\n0 1 0 2 1 0 1 3 2 1 2 1",
    sampleOutput: "6",
    difficulty: "Hard",
    category: "Two Pointers",
    order: 10,
    constraints: `<li class='mt-2'>
<code>n == height.length</code>
</li>
<li class='mt-2'>
<code>1 ≤ n ≤ 2 * 10<sup>4</sup></code>
</li>
<li class='mt-2'>
<code>0 ≤ height[i] ≤ 10<sup>5</sup></code>
</li>`,
    companies: ["Amazon", "Google", "Facebook", "Microsoft", "Goldman Sachs"],
    starterCode: `function trap(height) {
  // Write your code here
}`,
    solution: `function trap(height) {
  let left = 0, right = height.length - 1;
  let leftMax = 0, rightMax = 0;
  let water = 0;
  while (left < right) {
    if (height[left] < height[right]) {
      if (height[left] >= leftMax) leftMax = height[left];
      else water += leftMax - height[left];
      left++;
    } else {
      if (height[right] >= rightMax) rightMax = height[right];
      else water += rightMax - height[right];
      right--;
    }
  }
  return water;
}`,
    testCases: [
      { input: ["12", "0 1 0 2 1 0 1 3 2 1 2 1"], output: ["6"] },
      { input: ["6", "4 2 0 3 2 5"], output: ["9"] },
    ],
  },
];

async function seed() {
  try {
    const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URL;
    
    if (!mongoUri) {
      console.error("Error: MONGODB_URI or MONGO_URL environment variable is not set");
      console.log("Please add MONGODB_URI to your .env file");
      process.exit(1);
    }

    console.log("Connecting to MongoDB...");
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB");

    console.log("Clearing existing problems...");
    await Problem.deleteMany({});

    console.log("Seeding problems...");
    for (const problem of problems) {
      await Problem.create(problem);
      console.log(`  ✓ Created: ${problem.title}`);
    }

    console.log(`\n✅ Successfully seeded ${problems.length} problems!`);
  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  }
}

seed();
