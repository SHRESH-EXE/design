import {
  StudentProfile,
  UnifiedPlatform,
  SubjectAttendance,
  ScheduleItem,
  DeadlineItem,
  NoticeItem,
  WayfindingStep,
  CodingTestCase,
  OASQuestion
} from '../types';

export const mockStudent: StudentProfile = {
  name: "Shreyansh Kumar Singh",
  regNo: "12604821",
  rollNo: "RK23SEA42",
  program: "B.Tech Computer Science & Engineering",
  specialization: "AI & Machine Learning Core",
  section: "K23SE",
  semester: 1,
  batch: "2023 - 2027",
  school: "School of Computer Science & Engineering (SCSE)",
  hostel: "Boys Hostel 4 (BH-4)",
  roomNo: "Room 312, 3rd Floor",
  cgpa: "9.18",
  bloodGroup: "O+",
  emergencyContact: "+91 98765-43210",
  mentor: "Dr. Sandeep Sharma (Block 34, Cabin 408)",
  mentorEmail: "sandeep.sharma@lpu.co.in",
  uid: "lpu_sso_12604821_auth",
  avatarUrl: "./avatar.jpg"
};

export const mockPlatforms: UnifiedPlatform[] = [
  {
    id: 'ums',
    name: 'UMS',
    fullName: 'University Management System',
    description: 'Academic records, fee receipts, registration & mentor notes',
    status: 'connected',
    lastSync: 'Synced 1 min ago',
    tokenExpiry: 'Session active (Auto-refresh)',
    features: ['Fee Status', 'Marks Portal', 'Certificates']
  },
  {
    id: 'myclass',
    name: 'MyClass',
    fullName: 'LPU Learning Management System',
    description: 'Lecture recordings, assignments, syllabus progress & slides',
    status: 'connected',
    lastSync: 'Synced 3 mins ago',
    tokenExpiry: 'Session active (Auto-refresh)',
    features: ['Syllabus Tracker', 'Lecture PPTs', 'Assignments']
  },
  {
    id: 'lpulive',
    name: 'LPU Live',
    fullName: 'Campus Communication & Announcements',
    description: 'AI-filtered critical circulars, events, and department notices',
    status: 'connected',
    lastSync: 'Live WebSocket Stream',
    tokenExpiry: 'Session active',
    features: ['AI Filtered Inbox', 'Priority Alerts', 'Broadcasts']
  },
  {
    id: 'neocolab',
    name: 'NeoColab',
    fullName: 'Collaborative Coding & Lab Platform',
    description: 'C++, Python, DSA automated compiler & code evaluations',
    status: 'connected',
    lastSync: 'Local Autosave Synced',
    tokenExpiry: 'SSO Zero-Auth Active',
    features: ['Split-Pane IDE', 'Offline Autosave', 'Instant Receipts']
  },
  {
    id: 'oas',
    name: 'OAS',
    fullName: 'Online Assessment System',
    description: 'Proctored quizzes, Continuous Assessments & terminal exams',
    status: 'connected',
    lastSync: 'Pre-flight verified',
    tokenExpiry: 'Proctored SSO Token Active',
    features: ['Pre-Flight Checks', 'Math MCQ Engine', 'Cryptographic Receipt']
  },
  {
    id: 'seating',
    name: 'Seating Plan',
    fullName: 'Examination Hall & Seat Allocation',
    description: 'Mid-term & end-term room allotment with direct 3D wayfinding',
    status: 'connected',
    lastSync: 'Updated today',
    tokenExpiry: 'Active for Mid-Term 2026',
    features: ['Desk Row Allotment', 'Hall Ticket', 'Navigation Link']
  },
  {
    id: 'digitalid',
    name: 'Digital ID',
    fullName: 'Smart University Digital Pass',
    description: 'Rotating dynamic QR pass for hostel gate, labs & library',
    status: 'connected',
    lastSync: 'Active Live Ticker',
    tokenExpiry: 'Dynamic Token rotates every 30s',
    features: ['Anti-Screenshot Ticker', 'Hostel Gate Pass', 'Lab Entry']
  }
];

export const mockSubjectAttendance: SubjectAttendance[] = [
  {
    code: "CSE111",
    title: "Computer Programming (C++ & DSA)",
    faculty: "Dr. Amitesh Verma",
    attended: 25,
    conducted: 29,
    percentage: 86.2,
    type: "Lecture",
    credits: 4,
    nextClassTime: "Tomorrow, 10:00 AM",
    room: "Room 401",
    block: "Block 34"
  },
  {
    code: "MTH165",
    title: "Mathematics for Engineers",
    faculty: "Dr. Rajesh Sharma",
    attended: 20,
    conducted: 26,
    percentage: 76.9, // Borderline!
    type: "Lecture",
    credits: 4,
    nextClassTime: "Starts in 12 mins",
    room: "Room 402",
    block: "Block 34"
  },
  {
    code: "INT335",
    title: "Database Management Systems",
    faculty: "Prof. Sunita Rao",
    attended: 21,
    conducted: 25,
    percentage: 84.0,
    type: "Lecture",
    credits: 3,
    nextClassTime: "Tomorrow, 02:00 PM",
    room: "Room 305",
    block: "Block 33"
  },
  {
    code: "ECE249",
    title: "Basic Electrical & Electronics Lab",
    faculty: "Er. Harpreet Singh",
    attended: 16,
    conducted: 20,
    percentage: 80.0,
    type: "Lab",
    credits: 2,
    nextClassTime: "Today, 01:30 PM",
    room: "Lab 206",
    block: "Block 34"
  },
  {
    code: "PEL121",
    title: "Advanced Communication Skills",
    faculty: "Dr. Kavita Nair",
    attended: 18,
    conducted: 22,
    percentage: 81.8,
    type: "Lecture",
    credits: 2,
    nextClassTime: "Thursday, 09:00 AM",
    room: "Room 102",
    block: "Block 32"
  }
];

export const mockSchedule: ScheduleItem[] = [
  {
    id: "sch-1",
    courseCode: "PEL121",
    courseTitle: "Advanced Communication Skills",
    startTime: "09:00 AM",
    endTime: "10:00 AM",
    block: "Block 32",
    room: "Room 102",
    floor: 1,
    status: "completed",
    faculty: "Dr. Kavita Nair",
    type: "Theory",
    wing: "West Wing"
  },
  {
    id: "sch-2",
    courseCode: "CSE111",
    courseTitle: "Computer Programming Lecture",
    startTime: "10:00 AM",
    endTime: "11:00 AM",
    block: "Block 34",
    room: "Room 401",
    floor: 4,
    status: "completed",
    faculty: "Dr. Amitesh Verma",
    type: "Theory",
    wing: "East Wing"
  },
  {
    id: "sch-3",
    courseCode: "MTH165",
    courseTitle: "Mathematics for Engineers (Calculus & Linear Algebra)",
    startTime: "11:30 AM",
    endTime: "12:30 PM",
    block: "Block 34",
    room: "Room 402",
    floor: 4,
    status: "upcoming",
    faculty: "Dr. Rajesh Sharma",
    type: "Theory",
    countdownMinutes: 12,
    wing: "East Wing (Lift B)"
  },
  {
    id: "sch-4",
    courseCode: "ECE249",
    courseTitle: "Electrical & Electronics Hardware Lab",
    startTime: "01:30 PM",
    endTime: "03:30 PM",
    block: "Block 34",
    room: "Lab 206",
    floor: 2,
    status: "upcoming",
    faculty: "Er. Harpreet Singh",
    type: "Lab",
    countdownMinutes: 132,
    wing: "Central Lab Wing"
  }
];

export const mockWayfindingSteps: WayfindingStep[] = [
  {
    step: 1,
    instruction: "Exit Boys Hostel 4 (BH-4) Main Gate, turn right along the University Boulevard towards the Uni-Mall corridor.",
    distance: "180 meters",
    time: "2 mins walk",
    icon: "walk"
  },
  {
    step: 2,
    instruction: "Enter Block 34 (School of Computer Science & Engineering) through the South Atrium revolving entrance.",
    distance: "120 meters",
    time: "1.5 mins walk",
    icon: "door"
  },
  {
    step: 3,
    instruction: "Pass the SCSE Innovation Gallery and head towards Elevator Bank B (or central express staircase). Take lift to Floor 4.",
    distance: "40 meters",
    time: "1 min lift",
    icon: "elevator"
  },
  {
    step: 4,
    instruction: "Exit Elevator Bank B on 4th floor, take immediate left into East Academic Wing. Room 402 is on your right side (Opposite HOD Cabin 408).",
    distance: "35 meters",
    time: "30 secs walk",
    icon: "marker"
  }
];

export const mockDeadlines: DeadlineItem[] = [
  {
    id: "dl-1",
    title: "CSE111 Lab 08: Recursion & Binary Search Trees in C++",
    courseCode: "CSE111",
    courseName: "Computer Programming",
    platform: "NeoColab",
    platformId: "neocolab",
    dueDate: "Today, 25 Nov",
    dueTime: "11:59 PM",
    relativeDue: "Tonight (11h remaining)",
    category: "Labs",
    urgent: true,
    status: "pending",
    pointsOrWeightage: "10% Continuous Lab Marks",
    workspaceTarget: "neocolab"
  },
  {
    id: "dl-2",
    title: "MTH165 Continuous Assessment Mid-Quiz (Proctored CA-3)",
    courseCode: "MTH165",
    courseName: "Mathematics for Engineers",
    platform: "OAS",
    platformId: "oas",
    dueDate: "Today, 25 Nov",
    dueTime: "04:00 PM",
    relativeDue: "Live Now (Closes at 4 PM)",
    category: "Exams",
    urgent: true,
    status: "active_now",
    pointsOrWeightage: "25 Marks CA Score",
    workspaceTarget: "oas"
  },
  {
    id: "dl-3",
    title: "INT335 ER-Diagram & Relational Schema Case Study",
    courseCode: "INT335",
    courseName: "Database Management Systems",
    platform: "MyClass",
    platformId: "myclass",
    dueDate: "Tomorrow, 26 Nov",
    dueTime: "05:00 PM",
    relativeDue: "Tomorrow afternoon",
    category: "Assignments",
    urgent: false,
    status: "pending",
    pointsOrWeightage: "15% Weightage"
  },
  {
    id: "dl-4",
    title: "End-Term Theory Examination Seating Allotment Verification",
    courseCode: "EXAM-2026",
    courseName: "Office of Controller of Examination",
    platform: "Seating Plan",
    platformId: "seating",
    dueDate: "28 Nov 2026",
    dueTime: "06:00 PM",
    relativeDue: "In 3 days",
    category: "Administrative",
    urgent: false,
    status: "pending",
    pointsOrWeightage: "Mandatory Hall Pass",
    workspaceTarget: "seating"
  },
  {
    id: "dl-5",
    title: "UMS Academic Term Fee Receipt & Anti-Ragging Affidavit",
    courseCode: "REG101",
    courseName: "Division of Student Welfare",
    platform: "UMS",
    platformId: "ums",
    dueDate: "30 Nov 2026",
    dueTime: "11:59 PM",
    relativeDue: "In 5 days",
    category: "Administrative",
    urgent: false,
    status: "pending",
    pointsOrWeightage: "Portal Clearance"
  }
];

export const mockNotices: NoticeItem[] = [
  {
    id: "not-1",
    title: "URGENT: MTH165 Mid-Term Seating & Hall Allotment Released",
    category: "urgent_academic",
    department: "Division of Examination & Evaluations",
    date: "25 Nov 2026",
    time: "08:15 AM",
    read: false,
    pinned: true,
    urgencyBadge: "Critical",
    tags: ["Exams", "MTH165", "Seating Plan"],
    referenceNo: "LPU/COE/2026/MID-SEM/1149",
    aiSummary: "MTH165 Mid-Term theory seating plan is published. Shreyansh Kumar Singh has been allotted Block 34, Floor 4, Room 402, Row C, Seat 14. Exam date: 28 Nov at 10:00 AM. Bring your Digital ID QR pass.",
    fullBody: `OFFICIAL CIRCULAR — DIVISION OF EXAMINATION & EVALUATIONS\n\nReference: LPU/COE/2026/MID-SEM/1149\nDate: 25th November 2026\n\nSubject: Seating Plan Allocation for Mid-Term Examination Autumn Term 2026\n\nAll B.Tech CSE Semester-1 students are hereby notified that the final physical seating allotment for Course MTH165 (Mathematics for Engineers) scheduled for 28th November 2026 (Morning Session: 10:00 AM – 12:00 PM) has been finalized.\n\nStudent Specific Allotment:\n• Candidate: Shreyansh Kumar Singh (Reg: 12604821)\n• Exam Centre: Block 34 (School of Computer Science & Engineering)\n• Room Allotment: Room 402 (4th Floor, East Wing)\n• Row / Desk: Row C — Desk No. 14\n• Reporting Time: 09:30 AM (Strict closure of gates at 09:45 AM)\n\nRules & Regulations:\n1. Digital Student ID with dynamic verification QR code will be scanned at the building turnstiles.\n2. Smartwatches, programmable calculators, and unauthorized electronics are strictly prohibited under Ordinance VIII (UFM Regulations).\n3. Any dispute regarding seating should be reported to the Chief Invigilator, Block 34 Control Room (Room 101).\n\nSd/-\nController of Examinations\nLovely Professional University`
  },
  {
    id: "not-2",
    title: "Lab Evaluation Reschedule: ECE249 Slot Adjusted for Section K23SE",
    category: "urgent_academic",
    department: "Department of Electronics & Electrical Engineering",
    date: "24 Nov 2026",
    time: "04:30 PM",
    read: false,
    pinned: true,
    urgencyBadge: "Important",
    tags: ["Lab", "ECE249", "Rescheduled"],
    referenceNo: "LPU/SCSE/ECE/2026/CIRC-88",
    aiSummary: "ECE249 hardware lab continuous evaluation slot for Section K23SE today is confirmed for 01:30 PM – 03:30 PM in Block 34 Lab 206 with Er. Harpreet Singh. Ensure breadboard component kits are checked out.",
    fullBody: `DEPARTMENTAL ANNOUNCEMENT\n\nTo: Section K23SE (B.Tech CSE Year-1)\nFrom: Er. Harpreet Singh, Course Coordinator ECE249\nDate: 24th November 2026\n\nSubject: Clarification on Lab Practical Continuous Evaluation\n\nKindly note that today's practical evaluation on Digital Logic Gates & Op-Amp Circuitry will commence sharply at 01:30 PM in Block 34, Lab 206.\n\nRequirements:\n1. Hardware breadboard kit and lab observation notebook must be pre-signed.\n2. Viva questions will focus on K-Maps and Logic Gate IC configurations.\n3. Lab attendance is mandatory for 75% internal CA calculation.\n\nDean, School of Electronics & Electrical Engineering`
  },
  {
    id: "not-3",
    title: "OneHub AI Notice Filter: 47 Spams Blocked from Campus Feeds",
    category: "urgent_academic",
    department: "OneHub Academic AI Gateway",
    date: "24 Nov 2026",
    time: "02:00 PM",
    read: true,
    pinned: false,
    urgencyBadge: "Notice",
    tags: ["OneHub", "Security", "AI Guard"],
    referenceNo: "ONEHUB/SYS/2026/0921",
    aiSummary: "OneHub AI Notice Filter automatically suppressed 47 promotional bulk emails and spam broadcast messages from external vendor kiosks and third-party club flyers, preserving only verified academic circulars.",
    fullBody: `OneHub Intelligence Gateway Status Report\n\nYour inbox has automatically filtered out noisy promotional broadcasts, food court discount blast messages, and unverified commercial flyers. Only official circulars signed with cryptographic keys from University Registrar, COE, or your Section Faculty are placed in this priority stream.`
  },
  {
    id: "not-4",
    title: "YouthVibe 2026 & Hack-a-League Hackathon Registrations Open",
    category: "general_events",
    department: "Division of Youth & Cultural Affairs",
    date: "23 Nov 2026",
    time: "06:00 PM",
    read: true,
    pinned: false,
    urgencyBadge: "Event",
    tags: ["Cultural", "Hackathon", "Prizes"],
    referenceNo: "DYCA/YV/2026/INT-04",
    aiSummary: "Registrations for YouthVibe 2026 Global Fest and the 36-hour Hack-a-League national hackathon (₹5 Lakh prize pool) are now live on OneHub. SCSE students receive fast-track mentorship.",
    fullBody: `LOVELY PROFESSIONAL UNIVERSITY\nDivision of Youth Affairs\n\nAnnouncing YouthVibe 2026 — Northern India's Largest Inter-University Cultural & Tech Fest!\n\nEvents Highlight:\n• Hack-a-League: 36-hour National Hackathon sponsored by Google Cloud & AWS\n• Battle of Bands & Celebrity Musical Night at Shanti Devi Mittal Auditorium\n• Robotics Arena (Robo-Wars, Drone Racing)\n\nRegistration Deadline: 5th December 2026 via OneHub Events Portal.`
  },
  {
    id: "not-5",
    title: "Central Library Extended Overnight Reading Rooms for Mid-Terms",
    category: "general_events",
    department: "Central Library Administration",
    date: "22 Nov 2026",
    time: "11:00 AM",
    read: true,
    pinned: false,
    urgencyBadge: "Notice",
    tags: ["Library", "Mid-Term", "Study"],
    referenceNo: "LIB/CIRC/2026/NOV-18",
    aiSummary: "Central Library Reference & Digital Section (Floors 3 & 4) will remain open 24x7 from 26th Nov to 10th Dec. Use your Digital ID card to scan turnstiles after 10:00 PM.",
    fullBody: `CENTRAL UNIVERSITY LIBRARY NOTIFICATION\n\nIn view of the upcoming Mid-Term Examinations, the Central Library will operate round-the-clock (24/7) starting Wednesday, 26th November 2026.\n\nGuidelines for Night Access:\n• Turnstiles require active Digital ID QR Pass with 'Library' clearance token.\n• Silent zones are strictly enforced on Floor 4.\n• Cafeteria on Ground Floor will serve hot beverages until 04:00 AM.`
  }
];

export const mockCodingProblem = {
  id: "NC-CSE111-204",
  title: "Reverse a Singly Linked List & Find Middle Node",
  course: "CSE111 — Computer Programming & Data Structures",
  labNo: "Lab Practical 08",
  difficulty: "Medium",
  timeLimit: "1.0s",
  memoryLimit: "256 MB",
  tags: ["Linked List", "Pointers", "Recursion", "Two-Pointers"],
  problemDescription: `Given the head of a singly linked list, reverse the list, and return the reversed list along with the value of the middle node.

If there are two middle nodes (i.e. even length list), return the second middle node as per standard IEEE conventions.

Your implementation must run in O(N) time complexity and use O(1) auxiliary space (iterative pointer manipulation).`,
  constraints: [
    "The number of nodes in the list is in the range [1, 5000].",
    "-5000 <= Node.val <= 5000",
    "Must not allocate additional arrays or dynamic heap buffers for storing nodes."
  ],
  sampleCases: [
    {
      id: 1,
      input: "head = [1, 2, 3, 4, 5]",
      expectedOutput: "Reversed: [5, 4, 3, 2, 1] | Middle Node: 3",
      passed: true,
      actualOutput: "Reversed: [5, 4, 3, 2, 1] | Middle Node: 3",
      executionTime: "12ms"
    },
    {
      id: 2,
      input: "head = [1, 2, 3, 4, 5, 6]",
      expectedOutput: "Reversed: [6, 5, 4, 3, 2, 1] | Middle Node: 4",
      passed: true,
      actualOutput: "Reversed: [6, 5, 4, 3, 2, 1] | Middle Node: 4",
      executionTime: "14ms"
    }
  ],
  hiddenTestCasesCount: 18,
  starterCodes: {
    cpp: `/**
 * LPU NeoColab Online IDE
 * Course: CSE111 - Computer Programming (C++)
 * Student: Shreyansh Kumar Singh (Reg: 12604821)
 * Local Offline Autosave: Synced
 */

#include <iostream>
using namespace std;

struct ListNode {
    int val;
    ListNode *next;
    ListNode(int x) : val(x), next(nullptr) {}
};

class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode* prev = nullptr;
        ListNode* curr = head;
        while (curr != nullptr) {
            ListNode* nextTemp = curr->next;
            curr->next = prev;
            prev = curr;
            curr = nextTemp;
        }
        return prev;
    }

    int findMiddle(ListNode* head) {
        ListNode* slow = head;
        ListNode* fast = head;
        while (fast != nullptr && fast->next != nullptr) {
            slow = slow->next;
            fast = fast->next->next;
        }
        return slow ? slow->val : -1;
    }
};

int main() {
    // NeoColab automated driver code
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    cout << "NeoColab Test Harness Ready" << endl;
    return 0;
}`,
    python: `"""
LPU NeoColab Online IDE
Course: CSE111 - Python / DSA Module
Student: Shreyansh Kumar Singh (Reg: 12604821)
"""

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def reverseList(self, head: ListNode) -> ListNode:
        prev = None
        curr = head
        while curr:
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
        return prev

    def findMiddle(self, head: ListNode) -> int:
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        return slow.val if slow else -1
`,
    java: `/**
 * LPU NeoColab Online IDE
 * Course: CSE111 - Java Module
 * Student: Shreyansh Kumar Singh (Reg: 12604821)
 */
import java.util.*;

public class Solution {
    public static class ListNode {
        int val;
        ListNode next;
        ListNode(int x) { val = x; }
    }

    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        while (curr != null) {
            ListNode nextTemp = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nextTemp;
        }
        return prev;
    }
}
`
  }
};

export const mockOASQuestions: OASQuestion[] = [
  {
    id: 1,
    question: "Evaluate the partial derivative ∂²f / ∂x∂y for the multivariable scalar function f(x, y) = x³ · sin(2y) + e^(x·y) at point (0, π/4):",
    latex: "f(x, y) = x^3 \\sin(2y) + e^{xy}",
    options: [
      { id: "A", label: "A", text: "1", isCorrect: true },
      { id: "B", label: "B", text: "0" },
      { id: "C", label: "C", text: "π / 2" },
      { id: "D", label: "D", text: "2 + e" }
    ],
    markedForReview: false,
    selectedOption: null
  },
  {
    id: 2,
    question: "Find the eigenvalues of the 2×2 symmetric transformation matrix A = [[4, 2], [2, 1]]:",
    latex: "A = \\begin{pmatrix} 4 & 2 \\\\ 2 & 1 \\end{pmatrix}",
    options: [
      { id: "A", label: "A", text: "λ₁ = 5, λ₂ = 0", isCorrect: true },
      { id: "B", label: "B", text: "λ₁ = 4, λ₂ = 1" },
      { id: "C", label: "C", text: "λ₁ = 3, λ₂ = 2" },
      { id: "D", label: "D", text: "λ₁ = 2, λ₂ = -2" }
    ],
    markedForReview: false,
    selectedOption: null
  }
];

export const mockSeatingPlan = {
  examTitle: "Mid-Term Examination — Autumn Term 2026",
  courseCode: "MTH165",
  courseName: "Mathematics for Engineers",
  date: "28 November 2026",
  time: "10:00 AM – 12:00 PM",
  reportingTime: "09:30 AM",
  venue: "Block 34 (School of Computer Science & Engineering)",
  floor: "4th Floor",
  room: "Room 402",
  row: "Row C",
  desk: "Desk No. 14",
  invigilator: "Dr. K. S. Verma (Cabin 412) & Er. Preeti Paul",
  status: "Confirmed & Cryptographically Verified",
  seatLayout: [
    { row: "A", desks: ["A-1", "A-2", "A-3", "A-4", "A-5", "A-6"] },
    { row: "B", desks: ["B-7", "B-8", "B-9", "B-10", "B-11", "B-12"] },
    { row: "C", desks: ["C-13", "C-14 (Shreyansh)", "C-15", "C-16", "C-17", "C-18"] },
    { row: "D", desks: ["D-19", "D-20", "D-21", "D-22", "D-23", "D-24"] }
  ]
};
