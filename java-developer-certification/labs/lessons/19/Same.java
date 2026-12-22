public class Same {
  public static void main(String[] args) {
    Book a = new Book("Dune", 310);
    Book b = new Book("Dune", 310);
    System.out.println((a == b) + " " + a.equals(b) + " " + (a.hashCode() == b.hashCode()));
    Loan x = new Loan(new int[] {14});
    Loan y = new Loan(new int[] {14});
    System.out.println(x.equals(y) + " " + x.equals(new Loan(x.days())));
  }
}

record Book(String title, int pages) {}

record Loan(int[] days) {}
