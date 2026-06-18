const employees = [
{
id: 1,
firstName: "Rahul",
email: "rahul@example.com",
password: "123",
taskCounts: {
active: 2,
newTask: 1,
completed: 1,
failed: 0
},
tasks: [
{
active: true,
newTask: true,
completed: false,
failed: false,
taskTitle: "Create Login Page",
taskDescription: "Build responsive login page.",
taskDate: "2026-06-18",
category: "Development"
},
{
active: true,
newTask: false,
completed: false,
failed: false,
taskTitle: "Fix Navbar",
taskDescription: "Resolve navbar issues.",
taskDate: "2026-06-20",
category: "Bug Fix"
},
{
active: false,
newTask: false,
completed: true,
failed: false,
taskTitle: "Design Landing Page",
taskDescription: "Create landing page UI.",
taskDate: "2026-06-10",
category: "Design"
}
]
},

{
id: 2,
firstName: "Priya",
email: "priya@example.com",
password: "123",
taskCounts: {
active: 2,
newTask: 1,
completed: 1,
failed: 1
},
tasks: [
{
active: true,
newTask: true,
completed: false,
failed: false,
taskTitle: "Product Research",
taskDescription: "Research trending products.",
taskDate: "2026-06-19",
category: "Research"
},
{
active: false,
newTask: false,
completed: true,
failed: false,
taskTitle: "Competitor Analysis",
taskDescription: "Analyze competitor pricing.",
taskDate: "2026-06-11",
category: "Marketing"
},
{
active: false,
newTask: false,
completed: false,
failed: true,
taskTitle: "Customer Survey",
taskDescription: "Collect customer feedback.",
taskDate: "2026-06-12",
category: "Survey"
},
{
active: true,
newTask: false,
completed: false,
failed: false,
taskTitle: "Instagram Content",
taskDescription: "Create content plan.",
taskDate: "2026-06-22",
category: "Social Media"
}
]
},

{
id: 3,
firstName: "Aman",
email: "aman@example.com",
password: "123",
taskCounts: {
active: 3,
newTask: 2,
completed: 1,
failed: 1
},
tasks: [
{
active: true,
newTask: true,
completed: false,
failed: false,
taskTitle: "API Integration",
taskDescription: "Connect frontend with APIs.",
taskDate: "2026-06-18",
category: "Backend"
},
{
active: false,
newTask: false,
completed: true,
failed: false,
taskTitle: "Database Setup",
taskDescription: "Configure MongoDB Atlas.",
taskDate: "2026-06-08",
category: "Database"
},
{
active: false,
newTask: false,
completed: false,
failed: true,
taskTitle: "Deploy App",
taskDescription: "Deploy project to Vercel.",
taskDate: "2026-06-09",
category: "Deployment"
},
{
active: true,
newTask: false,
completed: false,
failed: false,
taskTitle: "Authentication",
taskDescription: "Implement JWT authentication.",
taskDate: "2026-06-21",
category: "Security"
},
{
active: true,
newTask: true,
completed: false,
failed: false,
taskTitle: "Payment Gateway",
taskDescription: "Integrate Razorpay.",
taskDate: "2026-06-23",
category: "Payment"
}
]
},

{
id: 4,
firstName: "Neha",
email: "neha@example.com",
password: "123",
taskCounts: {
active: 2,
newTask: 1,
completed: 1,
failed: 0
},
tasks: [
{
active: false,
newTask: false,
completed: true,
failed: false,
taskTitle: "Logo Design",
taskDescription: "Create logo concepts.",
taskDate: "2026-06-05",
category: "Design"
},
{
active: true,
newTask: true,
completed: false,
failed: false,
taskTitle: "Banner Design",
taskDescription: "Design homepage banner.",
taskDate: "2026-06-20",
category: "Graphics"
},
{
active: true,
newTask: false,
completed: false,
failed: false,
taskTitle: "Packaging Mockup",
taskDescription: "Prepare packaging design.",
taskDate: "2026-06-24",
category: "Branding"
}
]
},

{
id: 5,
firstName: "Vikas",
email: "vikas@example.com",
password: "123",
taskCounts: {
active: 2,
newTask: 1,
completed: 1,
failed: 1
},
tasks: [
{
active: true,
newTask: true,
completed: false,
failed: false,
taskTitle: "Inventory Update",
taskDescription: "Update stock records.",
taskDate: "2026-06-18",
category: "Inventory"
},
{
active: false,
newTask: false,
completed: true,
failed: false,
taskTitle: "Order Processing",
taskDescription: "Process pending orders.",
taskDate: "2026-06-07",
category: "Operations"
},
{
active: false,
newTask: false,
completed: false,
failed: true,
taskTitle: "Vendor Contact",
taskDescription: "Contact suppliers.",
taskDate: "2026-06-10",
category: "Procurement"
},

{
active: true,
newTask: false,
completed: false,
failed: false,
taskTitle: "Warehouse Audit",
taskDescription: "Verify inventory.",
taskDate: "2026-06-25",
category: "Audit"
}
]
}
];
const admin = [
  {
    id: 1,
    firstName: "Admin",
    email: "admin@example.com",
    password: "123"
  }
];  


export const setLocalStorage = () =>{
    localStorage.setItem('employees' ,JSON.stringify(employees))
     localStorage.setItem('admin' ,JSON.stringify(admin))
}


export const getLocalStorage = () =>{
    const employees = JSON.parse(localStorage.getItem('employees'))
     const admin = JSON.parse(localStorage.getItem('admin'))
     return {employees,admin}

};
