/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Topic {
  id: string;
  title: string;
  problemCount: number;
}

export interface Phase {
  id: string;
  title: string;
  description: string;
  topics: Topic[];
}

export const ROADMAP_DATA: Phase[] = [
  {
    id: "phase-1",
    title: "Phase 1: Building the Foundation",
    description: "Essential logic and linear data structures for foundational coding capability.",
    topics: [
      { id: "basics", title: "Learn the Basics", problemCount: 54 },
      { id: "sorting", title: "Sorting Techniques", problemCount: 7 },
      { id: "arrays-e", title: "Arrays", problemCount: 40 },
      { id: "linked-lists", title: "Linked Lists", problemCount: 31 },
      { id: "bit-manipulation", title: "Bit Manipulation", problemCount: 18 },
    ],
  },
  {
    id: "phase-2",
    title: "Phase 2: Logic Refinement & Optimization",
    description: "Advanced manipulation techniques and efficiency-focused algorithms.",
    topics: [
      { id: "binary-search", title: "Binary Search", problemCount: 32 },
      { id: "strings", title: "Strings", problemCount: 24 },
      { id: "recursion", title: "Recursion", problemCount: 25 },
      { id: "stacks-queues", title: "Stacks and Queues", problemCount: 30 },
      { id: "sliding-window", title: "Sliding Window & Two Pointers", problemCount: 12 },
    ],
  },
  {
    id: "phase-3",
    title: "Phase 3: Advanced Data Structures & Algorithms",
    description: "High-leverage architectural patterns for Tier-1 engineering roles.",
    topics: [
      { id: "heaps", title: "Heaps", problemCount: 17 },
      { id: "greedy", title: "Greedy Algorithms", problemCount: 15 },
      { id: "trees-binary", title: "Binary Trees", problemCount: 38 },
      { id: "trees-bst", title: "Binary Search Trees", problemCount: 16 },
      { id: "graphs", title: "Graphs", problemCount: 53 },
      { id: "dp", title: "Dynamic Programming", problemCount: 55 },
      { id: "tries", title: "Tries", problemCount: 7 },
    ],
  },
];
