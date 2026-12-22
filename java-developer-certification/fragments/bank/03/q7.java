public class Main {
  public static void main(String[] args) {
    close(new Loan());
  }
  static void close(final Loan l) {
    l.days = 0;
    l.days++;
    System.out.println(l.days);
    l = null;
  }
}

class Loan {
  int days;
}
