import increment_problem from '../assets/increment_problem.jpg';
import atm_system from '../pdf_folder/atm_system.pdf';
import student_age_analyzer from '../pdf_folder/student_age_analyzer.pdf';
import variables_activity from '../pdf_folder/variables_activity.pdf';
import operators_activity from '../pdf_folder/operators_activity.pdf';
import wallet_system from '../pdf_folder/wallet_system.pdf';
import grade_evaluation from '../pdf_folder/grade_evaluation.pdf';
import expense_tracker from '../pdf_folder/expense_tracker.pdf';

// ------------------------------------------------------------------
// REUSABLE PDF COMPONENT (Handles Mobile vs Desktop rendering)
// ------------------------------------------------------------------
function ResponsivePDF({ file, title }) {
  return (
    <div className="w-full mb-4">
      {/* DESKTOP VIEW */}
      <div className="hidden md:block w-full h-[500px] rounded-md overflow-hidden border border-slate-300 shadow-sm">
        <iframe src={file} className="w-full h-full" title={title} />
      </div>

      {/* MOBILE VIEW */}
      <div className="block md:hidden bg-slate-100 p-6 rounded-md text-center border border-slate-300 shadow-sm">
        <p className="text-slate-600 mb-4 text-sm">
          PDF viewing is optimized for desktop. Tap below to read the document.
        </p>
        <a 
          href={file} 
          target="_blank" 
          rel="noreferrer"
          className="inline-block bg-slate-800 text-white font-bold py-3 px-6 rounded-md hover:bg-slate-700 transition-colors w-full"
        >
          📄 Open {title}
        </a>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// MAIN MIDTERM PAGE COMPONENT
// ------------------------------------------------------------------
function Midterm() {
  return (
    // Fixed the px-34 bug to a valid tailwind class (px-32)
    <div className="px-4 py-8 md:px-32">
      
      {/* ======================= QUIZZES ======================= */}
      <h1 className="text-4xl text-center font-bold mb-8">MIDTERM QUIZZES</h1>

      <section className='py-6 w-full md:w-[48rem] mx-auto rounded-lg mb-8'>
        <h3 className=" text-center md:text-left mb-3 text-xl font-bold">Midterm Quiz #1</h3>
        <div className="flex flex-col-reverse md:flex-row gap-6">
          <div className="w-full md:w-2/3">
            <p className="text-justify text-slate-700">
              I think this quiz was about introduction of Object Oriented Programming.
              This quiz had questions about the history of Java including its creator, former name, and versions.
              The quiz also included questions about basic OOP principles. I did not get a perfect score but I
              learned from my mistakes and I got to know more about Java. 
            </p>
          </div>
        </div>
      </section>

      <section className='py-6 w-full md:w-[48rem] mx-auto rounded-lg mb-16'>
        <h3 className=" text-center md:text-left mb-3 text-xl font-bold">Midterm Quiz #2</h3>
        <div className="flex flex-col-reverse md:flex-row gap-6 items-start">
          <div className="w-full md:w-1/3">
            <p className="text-justify text-slate-700">
              This quiz is mostly about Java syntax and OOP decision making concepts such as if-else.
              There were also questions about different control statements such as for and while loops, switch case, continue and break statements, arrays, using a scanner, and such.
              The quiz was a bit hard since it consists of 45 questions. But overall, I did well on this one.
            </p>
          </div>
          <div className="w-full md:w-2/3">
            <pre className='w-full bg-slate-800 text-slate-100 rounded-md py-4 px-4 overflow-x-auto text-sm shadow-md'>
{`// Example of a method that uses if-else      
public void withdraw(double amount) {
    if (amount <= balance) {
        balance -= amount;
        System.out.println("Withdrawal successful.");
    } else {
        System.out.println("Insufficient funds.");
    }
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* ======================= SEATWORKS ======================= */}
      <h1 className="text-4xl text-center font-bold mb-8">MIDTERM SEATWORKS</h1>
      
      <section className='py-6 w-full md:w-[48rem] mx-auto rounded-lg mb-12'>
        <h3 className=" text-center md:text-left mb-3 text-xl font-bold">Midterm Seatwork #1 | Increment Problem</h3>
        <div className="flex flex-col-reverse md:flex-row gap-6 items-start">
          <div className="w-full md:w-1/3">
            <p className="text-justify text-slate-700">
              This activity tested my understanding of how Java prioritizes operators and the order of operations in expressions
              particularly with the <strong>INCREMENT/DECREMENT UNARY OPERATORS</strong>. This seatwork was challenging and I had and even encountered the same
              problem during the midterm exam. Overall, I learned and understood how Java prioritizes operators as well as how
              Java uses pre-increment and post-increment. I learned that with pre-increment, the value is added immediately while post-increments adds the value only after the operation.
            </p>
          </div>
          <div className="w-full md:w-2/3 flex justify-center">
            <img className='border rounded-md shadow-md max-h-[300px] object-contain' src={increment_problem} alt="increment-problem" />
          </div>
        </div>
      </section>

      <section className='py-6 w-full md:w-[48rem] mx-auto rounded-lg mb-12'>
        <h3 className=" text-center md:text-left mb-3 text-xl font-bold">Midterm Seatwork #2 | ATM System</h3>
        <div className="flex flex-col-reverse md:flex-row gap-6 items-start">
          <div className="w-full md:w-1/3">
            <p className="text-justify text-slate-700 mb-4">
              This activity is about creating a simple ATM system using Java. In this activity, I had to apply the use of the Scanner class,
              as well as use if-else statements and switch case statements, arithmetic conditions, and increments. I also had to use loops to allow the user to perform multiple transactions until they choose to exit.
            </p>
          </div>
          <div className="w-full md:w-2/3">
            <ResponsivePDF file={atm_system} title="ATM System PDF" />
          </div>
        </div>

        <div className="w-full mt-4">
          <pre className='w-full h-80 bg-slate-800 text-slate-100 rounded-md py-4 px-4 overflow-auto text-sm shadow-md'>
{`import java.util.Scanner;

public class ATMTransactionCounterMedina {
    public static void main(String[] args) {
        String another = "n"; // Stores user answer if user will enter another transaction
        double balance = 8000;
        int transaction = 0; //Counter for number of transactions
        double deposit = 0;
        double withdraw = 0;
        Scanner s = new Scanner(System.in); //Scanner to scan user input

        // Do while loop for continuous transaction
        do {
            int choice;

            System.out.println("\\n===== ATM MENU ====="); //Prints the ATM Menu
            System.out.println("1. Check Balance");
            System.out.println("2. Deposit");
            System.out.println("3. Withdraw");
            System.out.println("4. Exit");
            System.out.print("Enter choice: ");
            choice = s.nextInt();
            s.nextLine();

            // Switch case for menu selection
            switch (choice){
                case 1:
                    transaction++; // Increment transaction count
                    System.out.println("\\nTransaction " + transaction + ":"); //Displays number of transactions performed
                    System.out.println("Choice: " + choice);
                    System.out.println("Output: Balance = " + balance);
                    break;
                case 2:
                    transaction++; // Increment transaction count
                    System.out.println("\\nTransaction " + transaction + ":"); //Displays number of transactions performed
                    System.out.println("Choice: " + choice);
                    System.out.print("Deposit: ");
                    deposit = s.nextDouble();
                    s.nextLine();
                    balance += deposit;
                    System.out.println("Output: New Balance = " + balance);
                    break;
                case 3:
                    transaction++; // Increment transaction count
                    System.out.println("\\nTransaction " + transaction + ":"); //Displays number of transactions performed
                    System.out.println("Choice: " + choice);
                    System.out.print("Withdraw: ");
                    withdraw = s.nextDouble();
                    s.nextLine();

                    //Checks if withdraw amount exceeds 2000
                    if (withdraw > 2000){
                        System.out.println("Output: Exceeds maximum withdrawal");
                        break;
                    }

                    //Checks if withdraw amount exceeds current balance
                    if (withdraw > balance){
                        System.out.println("Output: Amount exceeds balance");
                        break;
                    }

                    balance -= withdraw;

                    System.out.println("Output: Withdraw = " + withdraw);
                    System.out.println("Output: New Balance = " + balance);
                    break;
                case 4:
                    System.exit(0);
                    break;

                default:
                    System.out.println("Invalid menu option.");
                    break;
            }

            System.out.print("Enter another transaction (Y/N): ");
            another = s.nextLine().toLowerCase();

        } while (another.equals("y"));

        s.close(); // Closes the scanner
    }
}`}
          </pre>
        </div>
      </section>

      <section className='py-6 w-full md:w-[48rem] mx-auto rounded-lg mb-16'>
        <h3 className=" text-center md:text-left mb-3 text-xl font-bold">Midterm Seatwork #3 | Student Age Analyzer</h3>
        <div className="flex flex-col-reverse md:flex-row gap-6 items-start">
          <div className="w-full md:w-1/3">
            <p className="text-justify text-slate-700 mb-4">
              This activity is about creating a simple ATM system using Java. In this activity, I had to apply the use of the Scanner class,
              as well as use if-else statements and switch case statements, arithmetic conditions, and increments. I also had to use loops to allow the user to perform multiple transactions until they choose to exit.
            </p>
          </div>
          <div className="w-full md:w-2/3">
            <ResponsivePDF file={student_age_analyzer} title="Age Analyzer PDF" />
          </div>
        </div>

        <div className="w-full mt-4">
          <pre className='w-full h-80 bg-slate-800 text-slate-100 rounded-md py-4 px-4 overflow-auto text-sm shadow-md'>
{`import java.util.Scanner;

public class StudentAgeAnalyzerMedina {

    public static void main(String[] args) {
        Scanner s = new Scanner(System.in);

        System.out.print("Enter Student Name: ");
        String studentName = s.nextLine();

        System.out.print("Enter Age: ");
        int age = s.nextInt();

        String ageCategory = getAgeCategory(age);

        printStudent(studentName, age, ageCategory);

        s.close();
    }

    public static String getAgeCategory(int age) {
        String category;

        if (age >= 0 && age <= 12) {
            category = "Child";
        } else if (age >= 13 && age <= 19) {
            category = "Teenager";
        } else if (age >= 20 && age <= 59) {
            category = "Adult";
        } else if (age >= 60) {
            category = "Senior Citizen";
        } else {
            category = "Invalid Age entered.";
        }
        return category;
    }

    public static void printStudent(String studentName, int age, String ageCategory) {
        System.out.println("\\n--Midterm SW#3 | Student Age Analyzer--");
        System.out.println("\\tStudent Name: " + studentName);
        System.out.println("\\tAge: " + age);
        System.out.println("\\tAgeCategory: " + ageCategory);
    }
}`}
          </pre>
        </div>
      </section>

      {/* ======================= ACTIVITIES ======================= */}
      <h1 className="text-4xl text-center font-bold mb-8">MIDTERM ACTIVITIES</h1>

      <section className='py-6 w-full md:w-[48rem] mx-auto rounded-lg mb-12'>
        <h3 className=" text-center md:text-left mb-3 text-xl font-bold">Midterm Activity #1</h3>
        {/* Fixed missing md:flex-row and gap-6 classes here and below */}
        <div className="flex flex-col-reverse md:flex-row gap-6 items-start">
          <div className="w-full md:w-1/3">
            <p className="text-justify text-slate-700 mt-4">
              This activity is about Java data types, variable types, and memory principles.
              I learned that reference types like objects are stored in the STACK while instances such as local variables are stored in the HEAP.
              I also learned how accessing and updating values inside an object work.
            </p>
          </div>
          <div className="w-full md:w-2/3 mt-4 md:mt-0">
            <ResponsivePDF file={variables_activity} title="Variables Activity PDF" />
          </div>
        </div>
      </section>

      <section className='py-6 w-full md:w-[48rem] mx-auto rounded-lg mb-12'>
        <h3 className=" text-center md:text-left mb-3 text-xl font-bold">Midterm Activity #2 | Operators</h3>
        <div className="flex flex-col-reverse md:flex-row gap-6 items-start">
          <div className="w-full md:w-1/2">
            <p className="text-justify text-slate-700 mb-4">
              This activity is about Java operators and operator precedence. This activity is divided into 2 parts.
            </p>

            <p className='text-justify text-slate-700 mb-2'>
              In the first part, I had to create a Java program using bitwise operators that will produce the output: true, 10, false, 15.
              I finded this part a bit hard since I am not very familiar with bitwise operators.
            </p>

            <pre className='w-full bg-slate-800 text-slate-100 rounded-md mb-6 py-4 px-4 overflow-x-auto text-xs shadow-md'>
{`public class Main { 
   public static void main (String[] args) { 
       // part 1: bitwise operators problem || result: true, 10, false, 15. 
 
       boolean output1 = (true & true); 
       int output2 = 40 >> 2; 
       boolean output3 = (true ^ true); 
       int output4 = 7 | 8; 
 
       System.out.println(output1); 
       System.out.println(output2); 
       System.out.println(output3); 
       System.out.println(output4); 
   } 
}`}
            </pre>

            <p className='text-justify text-slate-700 mb-2'>
              I also had to create a program that uses ternary operator that will produce the output: true, false, 25, 30.
              This one was quite easy since I am familiar with ternary operators and how they work.
            </p>

            <pre className='w-full bg-slate-800 text-slate-100 rounded-md mb-6 py-4 px-4 overflow-x-auto text-xs shadow-md'>
{`public class Main { 
   public static void main (String[] args) { 
       // part 2: ternary operator problem || result: true, false, 25, 30 
 
       boolean output1 = (6 < 7) ? true : false; 
       boolean output2 = (6 >= 10) ? true : false; 
       int output3 = (25 > 10) ? 25 : 0; 
       int output4 = (30 < 45) ? 30 : 45; 
 
       System.out.println(output1); 
       System.out.println(output2); 
       System.out.println(output3); 
       System.out.println(output4); 
   } 
}`}
            </pre>

            <p className='text-justify text-slate-700 mb-2'>
              I also had to create a program that will produce the output: Addition: 120, Subtraction, 70, Multiplication: 144, Division: 16.
              This one is quite easy as well since I am familiar with arithmetic operators.
            </p>

            <pre className='w-full bg-slate-800 text-slate-100 rounded-md mb-6 py-4 px-4 overflow-x-auto text-xs shadow-md'>
{`public class Main { 
   public static void main (String[] args) { 
       // part 3: assignment operator problem
       int output1 = 100; 
       output1 += 20; 
 
       int output2 = 100; 
       output2 -= 30; 
 
       int output3 = 12; 
       output3 *= 12; 
 
       int output4 = 256; 
       output4 /= 16; 
 
       System.out.println("Addition: " + output1); 
       System.out.println("Subtraction: " + output2); 
       System.out.println("Multiplication: " + output3); 
       System.out.println("Division: " + output4); 
   } 
}`}
            </pre>

            <p className='text-justify text-slate-700 mb-2'>
              For part 2, I had to create a Java program that evaluates a student's grade including their
              final exam score after +5 points, their average exam score, average GWA, remarks whether they pass or fail
              as well as a tricky increment problem. I did not have a hard time coding this since the requirements are simple.
            </p>

            <pre className='w-full bg-slate-800 text-slate-100 rounded-md mb-4 py-4 px-4 overflow-x-auto text-xs shadow-md'>
{`public class Main { 
   public static void main (String[] args) { 
       // part 2 
       int midtermScore = 45; // 45 out of 60 
       int finalsScore = 49; 
       finalsScore += 5; 
       int avgExamScore = (midtermScore + finalsScore) / 2;
       boolean isPerfect = (avgExamScore == 60) ? true : false; 
 
       double firstSemGWA = 1.75; 
       double secondSemGWA = 1.5; 
       double avgGrade = (firstSemGWA + secondSemGWA) / 2;
       boolean studentGrade = (avgGrade <= 3.00) ? true : false; 
 
       // tricky increment 
       int k = 9; 
       int trickyResult = k++ + --k; // numeric result 4: tricky increment 
                                     // output: 18 | 10 (post increment) + 8(pre increment) 
 
       System.out.println("Student Finals Score: " + finalsScore); 
       System.out.println("Student Average Exam Score: " + avgExamScore); 
       System.out.println("Student received perfect score?: " + isPerfect); 
       System.out.println("\\nStudent Average GWA: " + avgGrade); 
       System.out.println("Student passed?: " + studentGrade); 
       System.out.println("\\nTricky Increment Result: " + trickyResult); 
   } 
}`}
            </pre>
          </div>
          <div className="w-full md:w-1/2">
            <ResponsivePDF file={operators_activity} title="Operators Activity PDF" />
          </div>
        </div>
      </section>

      <section className='py-6 w-full md:w-[48rem] mx-auto rounded-lg mb-12'>
        <h3 className=" text-center md:text-left mb-3 text-xl font-bold">Midterm Activity #3 | Simple Wallet System</h3>
        <div className="flex flex-col-reverse md:flex-row gap-6 items-start">
          <div className="w-full md:w-1/2">
            <p className="text-justify text-slate-700 mb-4">
              In this activity, I created a simple wallet system. 
              I coded this program using a different methods, Scanner class, while loop, switch-case, if-else statements, and such. 
              This program prints a menu where users can view the different options such as viewing their balance, add money, and spend money.
              The program also tracks how many transactions has the user made.
            </p>
            <pre className='w-full h-96 bg-slate-800 text-slate-100 rounded-md py-4 px-4 overflow-auto text-xs shadow-md'>
{`import java.util.Scanner; 
 
public class SimpleWalletMedina { 
   public static void main(String[] args) { 
 
       Scanner s = new Scanner(System.in); 
 
       double balance = 3000.0; 
       int transactionAttempt = 1; 
       int successfulTransactions = 0; //Counter for number of transactions 
       boolean isRunning = true; 
 
       while (isRunning) { 
           System.out.println("\\nTransaction " + transactionAttempt + ":"); 
           System.out.println("===== WALLET MENU ====="); 
           System.out.println("1. View Balance"); 
           System.out.println("2. Add Money"); 
           System.out.println("3. Spend Money"); 
           System.out.println("4. Exit"); 
           System.out.print("Choice: "); 
 
           int choice = s.nextInt(); 
           s.nextLine(); 
 
           switch (choice) { 
               case 1: 
                   System.out.println("Output: Balance = " + balance); 
                   successfulTransactions++; 
                   transactionAttempt++; 
                   break; 
 
               case 2: 
                   System.out.print("Add: "); 
                   double addAmount = s.nextDouble(); 
                   s.nextLine(); 
 
                   if (addAmount > 0) { 
                       balance += addAmount; 
                       System.out.println("Output: New Balance = " + balance); 
                       successfulTransactions++; 
                   } else { 
                       System.out.println("Output: Invalid amount. Must be greater than 0."); 
                   } 
                   transactionAttempt++; 
                   break; 
 
               case 3: 
                   System.out.print("Spend: "); 
                   double spendAmount = s.nextDouble(); 
                   s.nextLine(); 
 
                   if (spendAmount > 1000) { 
                       System.out.println("Output: Exceeds maximum spend"); 
                   } else if (spendAmount > balance) { 
                       System.out.println("Output: Amount exceeds balance"); 
                   } else if (spendAmount <= 0) { 
                       System.out.println("Output: Invalid amount."); 
                   } else { 
                       balance -= spendAmount; 
                       System.out.println("Output: New Balance = " + balance); 
                       successfulTransactions++; 
                   } 
                   transactionAttempt++; 
                   break; 
 
               case 4: 
                   System.out.println("Transaction Count: " + successfulTransactions); 
                   isRunning = false; 
                   break; 
 
               default: 
                   System.out.println("Output: Invalid choice. Please select 1-4."); 
                   break; 
           } 
       } 
       s.close(); 
   } 
}`}
            </pre>
          </div>
          <div className="w-full md:w-1/2">
            <ResponsivePDF file={wallet_system} title="Wallet System PDF" />
          </div>
        </div>
      </section>

      <section className='py-6 w-full md:w-[48rem] mx-auto rounded-lg mb-12'>
        <h3 className=" text-center md:text-left mb-3 text-xl font-bold">Midterm Activity #4 | Grade Evaluation System</h3>
        <div className="flex flex-col-reverse md:flex-row gap-6 items-start">
          <div className="w-full md:w-1/2">
            <p className="text-justify text-slate-700 mb-4">
              For this activity, I created a simple grade evaluation program. It calculates the average grade of the student
              based on their prelim, midterm, and final grades. The values are hard coded and does not accept user input. 
              The program uses if-else statement to evaluation the remark of the student based on their average grade whether
              they are excellent, good, fair, or failed. 
            </p>
            <pre className='w-full h-80 bg-slate-800 text-slate-100 rounded-md py-4 px-4 overflow-auto text-xs shadow-md'>
{`public class GradeEvaluationMedina { 
   public static void main(String[] args){ 
       double prelim = 85; 
       double midterm = 78; 
       double finals = 90; 
 
       double average = (prelim + midterm + finals) / 3; 
 
       String remark = ""; 
       
       if(average >= 90 && average <= 100){ 
           remark = "Excellent"; 
       } else if (average >= 80 && average < 90){ 
           remark = "Good"; 
       } else if (average >= 75 && average < 80) { 
           remark = "Fair"; 
       } else if (average >= 0 && average < 75) { 
           remark = "Failed"; 
       } else { 
           System.out.println("Cannot identify remark."); 
       } 
 
       System.out.println("Prelim Grade: " + prelim); 
       System.out.println("Midterm Grade: " + midterm); 
       System.out.println("Final Grade: " + finals); 
       System.out.println(); 
       System.out.printf("Average: %.2f\\n", average); 
       System.out.println("Remark: " + remark); 
   } 
}`}
            </pre>
          </div>
          <div className="w-full md:w-1/2">
            <ResponsivePDF file={grade_evaluation} title="Grade Evaluation PDF" />
          </div>
        </div>
      </section>

      <section className='py-6 w-full md:w-[48rem] mx-auto rounded-lg mb-12'>
        <h3 className=" text-center md:text-left mb-3 text-xl font-bold">Midterm Activity #5 | Expense Tracker</h3>
        <div className="flex flex-col-reverse md:flex-row gap-6 items-start">
          <div className="w-full md:w-1/2">
            <p className="text-justify text-slate-700 mb-4">
              This activity is about creating a simple expense tracker program. This program uses different variables
              to keep track of the total expenses for each expense type such as food, transportation, rent, electricity, water, and other expenses. 
              The program also has a budget amount that the user can set and the program will check if the total expenses exceeds the budget amount or not. 
              Although the program works as expected, the implementation may not be optimal.
            </p>
            <pre className='w-full h-96 bg-slate-800 text-slate-100 rounded-md py-4 px-4 overflow-auto text-xs shadow-md'>
{`import java.util.Scanner;

public class ExpenseTrackerMedina {

    static Scanner s = new Scanner(System.in); 

    static double budget;
    static double transportationExpense = 0;
    static double foodExpense = 0;
    static double rentExpense = 0;
    static double electricityExpense = 0;
    static double waterExpense = 0;
    static double otherExpense = 0;

    public static void main(String[] args) {
        displayTitle();
        while(true){
            printMenu(); 

            if(s.hasNextInt()) {
                int choice = s.nextInt();
                s.nextLine();

                switch (choice){
                    case 1 -> {
                        double total = calculateTotalExpenses(foodExpense, transportationExpense, (rentExpense + electricityExpense + waterExpense + otherExpense));
                        String status = checkBudgetStatus(total, budget);
                        displayTotalAndStatus(total, status);
                    }
                    case 2 -> {
                        Expense expense = enterExpense();
                        computeExpense(expense);
                    }
                    case 3 -> setBudgetAmount();
                    case 4 -> {
                        s.close();
                        System.out.println("Program closed");
                        System.exit(0);
                    }
                    default -> System.out.println("Invalid choice");
                }
            } else {
                System.out.println("Please enter a valid number");
                s.nextLine();
            }
        }
    }

    public static class Expense {
        String expenseType;
        double expenseTotal;

        public Expense(String expenseDetails, double expenseAmount) {
            this.expenseType = expenseDetails;
            this.expenseTotal = expenseAmount;
        }
    }

    public static void displayTitle() {
        System.out.println("\\n--Midterm Activity # 5 | Expense Tracker--");
    }

    public static double calculateTotalExpenses(double food, double transportation, double other) {
        return food + transportation + other;
    }

    public static String checkBudgetStatus(double totalExpense, double budgetAmount) {
        if (budgetAmount == 0) {
            return "No budget set";
        } else if (budgetAmount >= totalExpense) {
            return "Total expense is under budget amount of " + budgetAmount + " (Remaining: " + (budgetAmount - totalExpense) + ")";
        } else {
            return "Total expense is exceeds budget amount of " + budgetAmount + " (Over by: " + (totalExpense - budgetAmount) + ")";
        }
    }

    public static void displayTotalAndStatus(double total, String status) {
        System.out.println("--Expense Summary--");
        System.out.printf("Food: %.2f", foodExpense);
        System.out.printf("Transportation: %.2f", transportationExpense);
        System.out.printf("Rent: %.2f", rentExpense);
        System.out.printf("Electricity: %.2f", electricityExpense);
        System.out.printf("Water: %.2f", waterExpense);
        System.out.printf("Other: %.2f", otherExpense);
        System.out.println("--------------------");
        System.out.printf("Total expenses: %.2f\\n", total);
        System.out.println("Budget status: " + status);
    }

    public static void printMenu(){
        System.out.println("1. Display all expenses");
        System.out.println("2. Enter expense");
        System.out.println("3. Set budget amount");
        System.out.println("4. Exit");
        System.out.print("Enter choice: ");
    }

    public static Expense enterExpense(){
        System.out.print("Enter expense type (food, transportation, rent, electricity, water, other): ");
        String type = s.nextLine().toLowerCase();

        System.out.print("Enter expense amount: ");
        double amount = s.nextDouble();
        s.nextLine();

        return new Expense(type, amount);
    }

    public static void computeExpense(Expense expense){
        switch (expense.expenseType) {
            case "food" -> foodExpense += expense.expenseTotal;
            case "transportation" -> transportationExpense += expense.expenseTotal;
            case "rent" -> rentExpense += expense.expenseTotal;
            case "electricity" -> electricityExpense += expense.expenseTotal;
            case "water" -> waterExpense += expense.expenseTotal;
            default -> otherExpense += expense.expenseTotal;
        }
    }

    public static void setBudgetAmount(){
        System.out.print("Enter budget amount: ");
        budget = s.nextDouble();
        s.nextLine();
    }
}`}
            </pre>
          </div>
          <div className="w-full md:w-1/2">
            <ResponsivePDF file={expense_tracker} title="Expense Tracker PDF" />
          </div>
        </div>
      </section>

      {/* ======================= MIDTERMS ======================= */}
      <h1 className="text-4xl text-center font-bold mb-8">MIDTERM EXAM</h1>

      <section className='py-6 w-full md:w-[48rem] mx-auto rounded-lg mb-8'>
        <h3 className=" text-center md:text-left mb-3 text-xl font-bold">Midterm Exam</h3>
        <div className="flex flex-col-reverse md:flex-row gap-6">
          <div className="w-full md:w-2/3">
            <p className="text-justify text-slate-700">
              The midterm exam covered all the topics included in this portfolio from Java history to
              Java concepts including operators, classes, different statements syntax, and such. The exam was
              quite hard since it consisted TRUE or FALSE questions with a twist wherein I have to get both
              statements correct which is a bit tricky since I lose 1 point if I don't get the other statement. 
              The multiple choice portion was okay. The coding portion had 2 parts. The 1st part was quite hard
              and its about the increment problem which is a bit tricky and I had a hard time understanding it. 
              The 2nd part was really easy since it is just fill-in the blank complete the code problem and I knew
              how to solve it. Overall, I feel like I did okay in the exam and I hope that I would pass this midterms.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Midterm;