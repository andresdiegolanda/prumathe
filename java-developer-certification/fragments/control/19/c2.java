public class Main {
  public static void main(String[] args) {
    int[] days = {14};
    Loan a = new Loan(days);
    Loan b = new Loan(days.clone());
    boolean same = a.equals(b);
    days[0] = 7;
    int first = a.days()[0];
    System.out.println(first + " " + same);
  }
}

record Loan(int[] days) {}
